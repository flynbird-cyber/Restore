"""Restore saved AUTOMATIC1111 txt2img PNGs to its output gallery.

Designed for A1111 v1.10.x / Gradio 3.41.x. No original PNGs are modified.
UI is registered via an always-visible Script under txt2img settings.
"""
import heapq
import html
import json
import os
import time
from functools import partial, wraps
from pathlib import Path
from uuid import uuid4

import gradio as gr
from PIL import Image

from modules import script_callbacks, scripts, shared
from modules.infotext_utils import parse_generation_parameters


DEFAULT_RESTORE_COUNT = 1000
MAX_RESTORE_COUNT = 5000
COUNT_LABEL = 'Images to restore'
COUNT_RANGE = f'1–{MAX_RESTORE_COUNT:,}'
COUNT_ERROR = (f'Enter a whole number from 1 to {MAX_RESTORE_COUNT:,}. '
               'Correct the number, or clear the field and enter a new one.')
RESTORE_BUTTON_ID = 'restore-txt2img-gallery-button'
RESTORE_COUNT_SOURCE = f'{Path(__file__).name}.limit-{MAX_RESTORE_COUNT}'
NEWEST_FIRST = 'Newest first'
OLDEST_FIRST = 'Oldest first'
THUMBNAIL_MARKER = 'a1111-restore-thumbnail-source=1'


def _int(value, default=-1):
    try:
        return int(value)
    except (ValueError, TypeError, OverflowError):
        return default


def _restore_count(value):
    digits = str(value)
    if len(digits) <= len(str(MAX_RESTORE_COUNT)) and digits.isascii() and digits.isdecimal():
        count = int(digits)
        if 1 <= count <= MAX_RESTORE_COUNT:
            return count
    return None


def _legacy_restore_count():
    config_path = getattr(getattr(shared, 'cmd_opts', None), 'ui_config_file', None)
    if not config_path:
        return DEFAULT_RESTORE_COUNT
    try:
        settings = json.loads(Path(config_path).read_text(encoding='utf-8'))
    except (OSError, ValueError):
        return DEFAULT_RESTORE_COUNT
    if not isinstance(settings, dict):
        return DEFAULT_RESTORE_COUNT
    keys = [f'customscript/{RESTORE_COUNT_SOURCE}/txt2img/{COUNT_LABEL}/value']
    keys.extend(f'{prefix}txt2img/Last N images/value'
                for prefix in (f'customscript/{RESTORE_COUNT_SOURCE}/', f'customscript/{Path(__file__).name}/', ''))
    for key in keys:
        if key in settings:
            return min(MAX_RESTORE_COUNT, max(1, _int(settings[key], DEFAULT_RESTORE_COUNT)))
    return DEFAULT_RESTORE_COUNT


def _png_candidates(root):
    suffixes = ('.png',) if os.name == 'nt' else ('.png', '.PNG')
    pending = [root]
    while pending:
        folder = pending.pop()
        try:
            entries = os.scandir(folder)
        except (FileNotFoundError, NotADirectoryError, PermissionError):
            if folder == root:
                raise
            continue
        with entries:
            for entry in entries:
                if entry.is_dir(follow_symlinks=False):
                    pending.append(entry.path)
                    continue
                name = entry.name.lower() if os.name == 'nt' else entry.name
                if not name.endswith(suffixes):
                    continue
                try:
                    if entry.is_file():
                        yield entry.stat().st_mtime, entry.path
                except FileNotFoundError:
                    continue
                except OSError:
                    # Match the legacy scan's treatment of invalid file links.
                    if Path(entry.path).is_file():
                        raise


def _progress_bar(percent, label, timing=''):
    return ('<div class="restore-progress-row"><span>Progress Bar</span>'
            f'<div class="restore-progress-track" style="--restore-progress-percent: {percent}%">'
            f'<progress value="{percent}" max="100" aria-label="Restore progress">{percent}%</progress></div>'
            f'<span data-restore-progress-text>{label} · {percent}%{timing}</span></div>')


def _status(message, *, count=None, skipped_note='', token=''):
    display = f'<span>Restore status: {html.escape(message + skipped_note)}</span>'
    error = (f'<span data-restore-count-limit="{MAX_RESTORE_COUNT}" role="status">'
             f'Restore status: {COUNT_ERROR}</span>')
    if count is None:
        return f'<div class="restore-status-row">{display}{error}</div>'
    return (
        f'<div class="restore-status-row" data-restore-job="{token}" data-restore-count="{count}">'
        f'{display}{error}'
        '<span><strong>NEXT STEP:</strong> Select an image in the txt2img gallery and click ✨.</span>'
        '<strong data-restore-thumbnail-status hidden role="status">Creating thumbnails…</strong>'
        '<span class="restore-upscale-note">The more images you restore, the longer it may take for the ✨ result '
        'to appear in the gallery after processing finishes. This delay is normal. '
        'Please wait for the gallery to update.</span></div>'
    )


def _info(infotexts, params, first_size):
    first = params[0]
    return {
        'prompt': first.get('Prompt', ''),
        'all_prompts': [item.get('Prompt', '') for item in params],
        'negative_prompt': first.get('Negative prompt', ''),
        'all_negative_prompts': [item.get('Negative prompt', '') for item in params],
        'seed': _int(first.get('Seed')),
        'all_seeds': [_int(item.get('Seed')) for item in params],
        'subseed': _int(first.get('Variation seed')),
        'all_subseeds': [_int(item.get('Variation seed')) for item in params],
        'subseed_strength': 0, 'width': first_size[0], 'height': first_size[1],
        'sampler_name': first.get('Sampler', ''),
        'cfg_scale': first.get('CFG scale', 7),
        'steps': _int(first.get('Steps'), 20),
        'batch_size': 1, 'restore_faces': False, 'face_restoration_model': None,
        'sd_model_name': first.get('Model', ''), 'sd_model_hash': first.get('Model hash', ''),
        'sd_vae_name': None, 'sd_vae_hash': None,
        'seed_resize_from_w': 0, 'seed_resize_from_h': 0,
        'denoising_strength': 0, 'extra_generation_params': {}, 'styles': [],
        'job_timestamp': '', 'clip_skip': 1, 'index_of_first_image': 0,
        'infotexts': infotexts, 'is_using_inpainting_conditioning': False, 'version': None,
    }


class _UpscaledRestore(list):
    def __init__(self, images, sources, index):
        super().__init__(images)
        self.sources = sources
        self.index = index


def _preserve_upscale_gallery(demo, _app):
    if demo is None or not gr.__version__.startswith('3.41.'):
        return
    for dep, event in zip(demo.dependencies, demo.fns):
        if (dep['js'] == 'submit_txt2img_upscale' and event.fn and event.outputs
                and getattr(event.outputs[0], 'elem_id', None) == 'txt2img_gallery'):
            break
    else:
        return

    gallery = event.outputs[0]
    upscale, postprocess = event.fn, gallery.postprocess
    if getattr(upscale, '_restore_preserves_gallery', False):
        return

    @wraps(upscale)
    def upscale_restored(*args, **kwargs):
        result = upscale(*args, **kwargs)
        if len(args) < 4 or not result[0]:
            return result
        images, index = args[2:4]
        if (not isinstance(images, list) or not isinstance(index, int)
                or not 0 <= index < len(images) or len(result[0]) < len(images)):
            return result
        sources = [item.get('name', '') if isinstance(item, dict) else '' for item in images]
        if not all(name.endswith(THUMBNAIL_MARKER) for name in sources):
            return result
        return (_UpscaledRestore(result[0], sources, index), *result[1:])

    def postprocess_restored(images):
        result = postprocess(images)
        if not isinstance(images, _UpscaledRestore):
            return result
        added = len(result) - len(images.sources)
        for index, item in enumerate(result):
            file = item[0] if isinstance(item, list) else item
            if index < images.index or index > images.index + added:
                name = images.sources[index if index < images.index else index - added]
            else:
                name = file['name']
                name += ('&' if '?' in name else '?') + THUMBNAIL_MARKER
            file['name'] = name
            gallery.temp_files.add(name)
        return result

    upscale_restored._restore_preserves_gallery = True
    event.fn = upscale_restored
    gallery.postprocess = postprocess_restored


script_callbacks.on_app_started(_preserve_upscale_gallery)


class RestoreSavedTxt2imgGallery(scripts.Script):
    def title(self):
        return 'Restore saved txt2img gallery (PNG)'

    def show(self, is_img2img):
        return scripts.AlwaysVisible if not is_img2img else False

    def ui(self, is_img2img):
        if is_img2img:
            return []
        self.supports_restore_events = getattr(gr, '__version__', '').startswith('3.41.')
        self.stream_progress = (self.supports_restore_events
                                and getattr(getattr(shared, 'cmd_opts', None), 'no_gradio_queue', None) is False)
        self.gallery = self.geninfo = self.infohtml = None
        self.restore = None
        self.connected = False
        with gr.Accordion('Restore Gallery', open=False, elem_id='restore-txt2img-panel'):
            output = shared.opts.outdir_samples or shared.opts.outdir_txt2img_samples or 'outputs/txt2img-images'
            with gr.Row(elem_classes=['restore-fields-row', 'restore-directory-row']):
                gr.HTML('<label for="restore-image-directory">Image directory</label>', elem_classes='restore-compact-label')
                self.folder = gr.Textbox(label='Image directory', show_label=False, lines=1,
                                         elem_id='restore-image-directory', value=str(Path(output).resolve()))
            with gr.Row(elem_classes='restore-fields-row'):
                gr.HTML('<span>Sort order</span>', elem_classes='restore-compact-label')
                with gr.Row(elem_classes='restore-options-controls'):
                    self.order = gr.Radio([NEWEST_FIRST, OLDEST_FIRST], label='Sort order', value=NEWEST_FIRST,
                                          show_label=False, elem_id='restore-sort-order', min_width=0)
                    self.order.custom_script_source = Path(__file__).name
                    with gr.Row(elem_classes='restore-count-controls'):
                        self.count = gr.Textbox(label=f'{COUNT_LABEL} ({COUNT_RANGE})', value=str(_legacy_restore_count()),
                                                max_lines=1, elem_id='restore-image-count', min_width=0)
                        self.count.custom_script_source = RESTORE_COUNT_SOURCE
                        gr.HTML('<span role="status">Selected image: <span data-restore-selection>—</span></span>',
                                elem_classes='restore-selection-count')
                    self.restore = gr.Button('Restore Images', variant='primary',
                                             elem_id=RESTORE_BUTTON_ID, scale=0, min_width=0,
                                             elem_classes='restore-events' if self.supports_restore_events else None)
            self.progress = gr.HTML(_progress_bar(0, 'Ready'), elem_id='restore-txt2img-gallery-progress')
            self.status = gr.HTML(_status('Ready'), elem_id='restore-txt2img-gallery-status')
            with gr.Accordion('Restore on GitHub', open=False):
                with gr.Row(elem_classes='restore-github-row'):
                    github = gr.Button('Visit GitHub', variant='secondary', scale=0, min_width=0)
                    gr.Markdown('근손실 정보 · **Q. What happens if I skip my daily click? '
                                '— A. You lose all your muscle gains and die.** 😂')
                    gr.Markdown('Current version 2.01 · Visit GitHub for updates.',
                                elem_classes='restore-github-version', min_width=0)
                github.click(
                    fn=None, queue=False, show_progress=False,
                    _js='() => { window.open("https://github.com/flynbird-cyber/Restore", "_blank", "noopener,noreferrer"); return []; }',
                )
        return []

    def _progress_step(self, percent, label, timing='', *, start=False):
        return (gr.update(), gr.update(), gr.update(), gr.update(),
                _progress_bar(percent, label, timing),
                gr.update(interactive=False) if start else gr.update())

    def _failure(self, message, stream):
        result = (gr.update(), gr.update(), gr.update(), _status(message), _progress_bar(0, 'Restore failed'))
        return result + (gr.update(interactive=True),) if stream else result

    @staticmethod
    def _gallery_value(paths, gallery, defer_thumbnails):
        # Keep the stock A1111 file data and index semantics for save, send and Hires. fix.
        if not defer_thumbnails:
            originals = []
            for path, _ in paths:
                pointer = Image.new('RGB', (1, 1))
                pointer.already_saved_as = str(path)
                originals.append(pointer)
            return gallery.postprocess(originals)
        names = [f'{path}?{version}&{THUMBNAIL_MARKER}' for path, version in paths]
        gallery.temp_files.update(str(path) for path, _ in paths)
        gallery.temp_files.update(names)
        return [{'name': name, 'data': None, 'is_file': True} for name in names]

    def _restore_steps(self, folder, count, order, *, stream, gallery, defer_thumbnails):
        limit = _restore_count(count)
        if limit is None:
            yield self._failure(COUNT_ERROR, stream)
            return
        start = time.monotonic()
        if stream:
            yield self._progress_step(0, 'Scanning folder', start=True)
        try:
            root = Path((folder or '').strip().strip('"')).expanduser().resolve()
            if not root.is_dir():
                yield self._failure(f'Folder not found: {root}', stream)
                return
            newest = heapq.nlargest(limit, _png_candidates(root))
        except (OSError, ValueError) as exc:
            yield self._failure(f'Could not scan folder: {exc}', stream)
            return
        if order == OLDEST_FIRST:
            newest.reverse()

        paths, infotexts, params = [], [], []
        first_size = None
        skipped = last_percent = 0
        reading_started = last_update = time.monotonic()
        for processed, (_, filename) in enumerate(newest, 1):
            path = Path(filename)
            try:
                with Image.open(path) as pic:
                    infotext = pic.info.get('parameters', '')
                    size = pic.size
                    if not infotext:
                        skipped += pic.format == 'PNG'
                if infotext:
                    record = parse_generation_parameters(infotext, [])
                    real_path = path.resolve()
                    stat = real_path.stat()
                    paths.append((real_path, f'{stat.st_mtime_ns}-{stat.st_size}'))
                    infotexts.append(infotext)
                    params.append(record)
                    if first_size is None:
                        first_size = size
            except (OSError, ValueError, KeyError):
                pass
            if stream:
                percent = min(98, len(paths) * 100 // limit)
                now = time.monotonic()
                if now - last_update >= 0.25:
                    remaining = (now - reading_started) * (len(newest) - processed) / processed
                    timing = f' · Estimated total: {now - start + remaining:.0f}s · Remaining: {remaining:.0f}s'
                    last_percent, last_update = percent, now
                    yield self._progress_step(percent, 'Reading images', timing)

        skipped_note = f' Skipped {skipped} PNG{"s" if skipped != 1 else ""} (no generation data).' if skipped else ''
        if not paths:
            yield self._failure('No saved PNGs with generation metadata found.' + skipped_note, stream)
            return
        if stream:
            percent = min(98, len(paths) * 100 // limit)
            if percent > last_percent:
                yield self._progress_step(percent, 'Reading images')
            yield self._progress_step(99, 'Updating gallery')
        token = uuid4().hex
        gallery_value = self._gallery_value(paths, gallery, defer_thumbnails)
        info = json.dumps(_info(infotexts, params, first_size), ensure_ascii=False)
        first_html = '<p>' + '<br>\n'.join(html.escape(line) for line in infotexts[0].split('\n')) + '</p>'
        status = _status(f'Loaded {len(paths)} images.', count=len(paths), skipped_note=skipped_note, token=token)
        result = (gallery_value, info, first_html, status)
        if stream:
            result += (gr.update(), gr.update(interactive=True))
        else:
            result += (_progress_bar(100, 'Restored'),)
        yield result
        if stream:
            # Gradio repeats the final yield at queue completion.
            yield tuple(gr.update() for _ in result)

    def _restore_direct(self, folder, count, order, *, gallery, defer_thumbnails):
        return next(self._restore_steps(folder, count, order, stream=False,
                                        gallery=gallery, defer_thumbnails=defer_thumbnails))

    def _restore_streamed(self, folder, count, order, *, gallery, defer_thumbnails):
        yield from self._restore_steps(folder, count, order, stream=True,
                                       gallery=gallery, defer_thumbnails=defer_thumbnails)

    def after_component(self, component, **kwargs):
        elem_id = getattr(component, 'elem_id', None)
        if elem_id == 'txt2img_gallery':
            self.gallery = component
        elif elem_id == 'generation_info_txt2img':
            self.geninfo = component
        elif elem_id == 'html_info_txt2img':
            self.infohtml = component
        if (getattr(self, 'connected', False) is False and getattr(self, 'restore', None) is not None
                and self.gallery is not None and self.geninfo is not None and self.infohtml is not None):
            outputs = [self.gallery, self.geninfo, self.infohtml, self.status, self.progress]
            handler = self._restore_streamed if self.stream_progress else self._restore_direct
            # A1111's API can call ui() again on this script after the WebUI binds its callbacks.
            restore = partial(handler, gallery=outputs[0], defer_thumbnails=self.supports_restore_events)
            event = self.restore.click(
                fn=restore,
                inputs=[self.folder, self.count, self.order],
                outputs=outputs + [self.restore] if self.stream_progress else outputs,
                show_progress=False, postprocess=False,
            )
            if self.supports_restore_events:
                event.then(fn=None, queue=False, _js='() => { window.restoreGalleryRequestDone?.(); return []; }')
            self.connected = True
            print('[restore_txt2img_gallery] Gallery button connected')
