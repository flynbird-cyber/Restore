(() => {
    const batchSize = 200;
    const workerLimit = 4;
    const countFieldSelector = "#restore-image-count :is(input, textarea)";
    const countStatusId = "restore-txt2img-gallery-status";
    const rejectedCountEdits = new WeakMap();
    const fileMarker = /[?&]a1111-restore-thumbnail-source=1$/;
    const emptyImage = "data:image/gif;base64,R0lGODlhAQABAAD/ACwAAAAAAQABAAACADs=";
    const imagePrototype = HTMLImageElement.prototype;
    const setAttribute = imagePrototype.setAttribute;
    const sourceProperty = Object.getOwnPropertyDescriptor(imagePrototype, "src");
    const cache = new Map();

    let controller;

    // Gradio 3.41 uses the same file URL in the main preview and every thumbnail.
    // Defer image requests only for this extension's explicitly marked gallery values.
    function deferRestoreSource(image, value) {
        if (typeof value === "string" && value.includes("/file=") && fileMarker.test(value)) {
            if (image.dataset.restoreSource !== value) {
                image.dataset.restoreSource = value;
                setAttribute.call(image, "src", emptyImage);
            }
            return true;
        }
        delete image.dataset.restoreSource;
        return false;
    }

    imagePrototype.setAttribute = function (name, value) {
        if (name !== "src" || !deferRestoreSource(this, value)) {
            return setAttribute.call(this, name, value);
        }
    };

    Object.defineProperty(imagePrototype, "src", {
        ...sourceProperty,
        set(value) {
            if (!deferRestoreSource(this, value)) sourceProperty.set.call(this, value);
        }
    });

    function fileSource(element) {
        return element?.dataset.restoreSource?.replace(fileMarker, "");
    }

    function selectedRestoreThumbnail() {
        const selected = window.selected_gallery_button?.();
        if (!selected || !controller?.gallery?.contains(selected)) return null;
        return selected.querySelector("img[data-restore-source]");
    }

    function installLightboxSource(root) {
        const modalImage = root.getElementById("modalImage") ?? document.getElementById("modalImage");
        if (!modalImage || Object.hasOwn(modalImage, "src")) return;
        let revision = 0;
        Object.defineProperty(modalImage, "src", {
            ...sourceProperty,
            set(value) {
                const request = ++revision;
                if (typeof value !== "string" || !(value === emptyImage || value.startsWith("data:image/jpeg;"))
                    || !selectedRestoreThumbnail()) {
                    sourceProperty.set.call(this, value);
                    return;
                }
                // The native lightbox assigns the thumbnail before Gradio updates the selected button.
                queueMicrotask(() => {
                    if (request !== revision || !this.isConnected) return;
                    const thumbnail = selectedRestoreThumbnail();
                    const original = value === emptyImage || thumbnail?.src === value ? fileSource(thumbnail) : null;
                    const next = original || value;
                    if (this.getAttribute("src") !== next) sourceProperty.set.call(this, next);
                    if (original && this.style.display === "none") {
                        const background = `url("${this.src}")`;
                        if (this.parentElement.style.backgroundImage !== background) {
                            this.parentElement.style.backgroundImage = background;
                        }
                    }
                });
            }
        });
    }

    async function createThumbnail(source, signal) {
        const response = await fetch(source, {signal});
        if (!response.ok) throw new Error("PNG unavailable");
        const image = await createImageBitmap(await response.blob());
        try {
            const scale = Math.min(1, 160 / Math.max(image.width, image.height));
            const canvas = document.createElement("canvas");
            canvas.width = Math.max(1, Math.round(image.width * scale));
            canvas.height = Math.max(1, Math.round(image.height * scale));
            canvas.getContext("2d").drawImage(image, 0, 0, canvas.width, canvas.height);
            return canvas.toDataURL("image/jpeg", 0.72);
        } finally {
            image.close();
        }
    }

    function remember(source, thumbnail) {
        cache.delete(source);
        cache.set(source, thumbnail);
        if (cache.size > 5000) cache.delete(cache.keys().next().value);
    }

    class ThumbnailStrip {
        constructor(owner, token, count) {
            this.owner = owner;
            this.gallery = owner.gallery;
            this.token = token;
            this.count = count;
            this.ready = new Set();
            this.pending = new Set();
            this.loading = new Set();
            this.batches = new Set();
            this.abort = new AbortController();
            this.refresh = () => this.updateViewport();
        }

        destroy() {
            this.abort.abort();
            this.mainLoad?.abort();
            this.strip?.removeEventListener("scroll", this.refresh);
            this.resize?.disconnect();
        }

        attach() {
            const strip = this.gallery.querySelector(".thumbnails");
            if (!strip || (this.strip === strip && this.thumbs.length === strip.childElementCount)) return;
            const thumbs = Array.from(strip.querySelectorAll(".thumbnail-small img"));
            if (!thumbs.length || (!this.strip && thumbs.length !== this.count)) return;
            const firstAttach = !this.strip;
            if (thumbs.length !== this.count) {
                this.count = thumbs.length;
                this.ready.clear();
                this.pending.clear();
                this.batches.clear();
            }
            this.strip?.removeEventListener("scroll", this.refresh);
            this.resize?.disconnect();
            this.strip = strip;
            this.thumbs = thumbs;
            strip.addEventListener("scroll", this.refresh, {passive: true});
            this.resize = new ResizeObserver(this.refresh);
            this.resize.observe(strip);
            for (const index of this.ready) {
                const image = this.thumbs[index];
                const thumbnail = cache.get(fileSource(image));
                if (image && thumbnail) setAttribute.call(image, "src", thumbnail);
            }
            if (firstAttach) strip.scrollLeft = 0;
            this.updateViewport();
        }

        thumbnailChanged(image) {
            const index = this.thumbs?.indexOf(image) ?? -1;
            if (index < 0 || !image.dataset.restoreSource) return;
            this.ready.delete(index);
            if (!this.loading.has(index)) this.pending.add(index);
            this.changedThumbnails = true;
        }

        initialize() {
            const first = this.gallery.querySelector(".thumbnail-item img[data-restore-source]");
            if (!first) return;
            const onScreen = this.gallery.querySelector(".preview img[data-testid='detailed-image']");
            if (!this.initialized || !onScreen) {
                this.initialized = true;
                first.closest("button").click();
            }
            this.attach();
            if (this.changedThumbnails) {
                this.changedThumbnails = false;
                this.work();
            }
            const main = this.gallery.querySelector(".preview img[data-testid='detailed-image']");
            if (!main || !main.dataset.restoreSource) return;
            const source = fileSource(main);
            if (main.getAttribute("src") !== source) {
                this.mainLoad?.abort();
                this.mainLoad = new AbortController();
                const listener = {once: true, signal: this.mainLoad.signal};
                main.addEventListener("load", () => this.checkFirstScreen(), listener);
                main.addEventListener("error", () => this.owner.previewFailed(this), listener);
                setAttribute.call(main, "src", source);
            }
            this.checkFirstScreen();
        }

        visibleRange() {
            const first = this.thumbs[0]?.closest("button");
            const second = this.thumbs[1]?.closest("button");
            const step = Math.max(1, second ? second.offsetLeft - first.offsetLeft : first?.offsetWidth || 75);
            const start = Math.min(this.count - 1, Math.floor(this.strip.scrollLeft / step));
            const end = Math.min(this.count, start + Math.ceil(this.strip.clientWidth / step) + 1);
            return [start, end];
        }

        updateViewport() {
            if (!this.thumbs || !this.thumbs.length || this.abort.signal.aborted) return;
            const [start, end] = this.visibleRange();
            this.firstEnd ??= end;
            const priority = [];
            for (let index = start; index < end; index++) {
                if (!this.ready.has(index) && !this.loading.has(index)) priority.push(index);
            }
            this.pending = new Set([...priority, ...this.pending]);
            const batch = Math.floor(start / batchSize);
            this.prepare(batch);
            if (end + 48 >= (batch + 1) * batchSize) this.prepare(batch + 1);
            this.work();
        }

        prepare(batch) {
            const start = batch * batchSize;
            if (start >= this.count || this.batches.has(batch)) return;
            this.batches.add(batch);
            for (let index = start; index < Math.min(start + batchSize, this.count); index++) {
                if (!this.ready.has(index) && !this.loading.has(index)) this.pending.add(index);
            }
        }

        paint(index, thumbnail) {
            this.ready.add(index);
            const image = this.thumbs[index];
            if (thumbnail && image) {
                if (index < this.firstEnd) image.addEventListener("load", () => this.checkFirstScreen(), {once: true});
                setAttribute.call(image, "src", thumbnail);
            }
            if (index < this.firstEnd && this.token !== this.owner.previousToken) this.owner.showActivity();
        }

        work() {
            if (this.abort.signal.aborted) return;
            while (this.loading.size < workerLimit && this.pending.size) {
                const index = this.pending.values().next().value;
                this.pending.delete(index);
                const source = fileSource(this.thumbs[index]);
                if (!source || this.ready.has(index)) continue;
                if (cache.has(source)) {
                    const thumbnail = cache.get(source);
                    remember(source, thumbnail);
                    this.paint(index, thumbnail);
                    continue;
                }
                this.loading.add(index);
                createThumbnail(source, this.abort.signal).then(thumbnail => {
                    if (!this.abort.signal.aborted) {
                        remember(source, thumbnail);
                        if (fileSource(this.thumbs[index]) === source) this.paint(index, thumbnail);
                    }
                }).catch(() => {
                    if (!this.abort.signal.aborted && fileSource(this.thumbs[index]) === source) this.paint(index, null);
                }).finally(() => {
                    this.loading.delete(index);
                    const current = fileSource(this.thumbs[index]);
                    if (current && current !== source) this.pending.add(index);
                    this.work();
                });
            }
            const thumbnailStatus = this.owner.status.querySelector("[data-restore-thumbnail-status]");
            if (thumbnailStatus) {
                const isLaterThumbnail = index => index >= batchSize;
                thumbnailStatus.hidden = !([...this.loading].some(isLaterThumbnail) || [...this.pending].some(isLaterThumbnail));
            }
            this.checkFirstScreen();
        }

        checkFirstScreen() {
            if (this.completed || !this.firstEnd || this.abort.signal.aborted) return;
            const first = this.gallery.querySelector(".preview img[data-testid='detailed-image']");
            if (!first || !first.dataset.restoreSource
                || first.getAttribute("src") !== fileSource(first) || !first.complete || !first.naturalWidth) return;
            for (let index = 0; index < this.firstEnd; index++) {
                const image = this.thumbs[index];
                if (!this.ready.has(index) || !image.complete) return;
            }
            this.completed = true;
            this.owner.complete(this);
        }
    }

    class RestoreController {
        constructor(root, button) {
            this.button = button;
            this.gallery = root.getElementById("txt2img_gallery");
            this.status = root.getElementById(countStatusId);
            this.progress = root.getElementById("restore-txt2img-gallery-progress");
            this.selection = root.querySelector("#restore-txt2img-panel [data-restore-selection]");
            if (!this.gallery || !this.status) return;
            installLightboxSource(root);
            this.observer = new MutationObserver(records => {
                if (this.current && this.current.token !== this.previousToken) {
                    for (const record of records) {
                        if (record.attributeName === "data-restore-source" && record.target.closest(".thumbnail-small")) {
                            this.current.thumbnailChanged(record.target);
                        }
                    }
                }
                if (records.some(record => record.attributeName !== "class" || record.target.matches(".thumbnail-item"))) {
                    this.scheduleRefresh();
                }
            });
            this.observer.observe(this.gallery, {childList: true, subtree: true,
                attributes: true, attributeFilter: ["data-restore-source", "class"]});
            this.observer.observe(this.status, {childList: true, subtree: true});
            if (this.progress) {
                this.progressObserver = new MutationObserver(() => {
                    const row = this.progress.querySelector(".restore-progress-row");
                    if (row === this.progressRow) return;
                    this.progressRow = row;
                    if (row?.querySelector("progress")?.value < 100) this.showActivity();
                });
                this.progressObserver.observe(this.progress, {childList: true, subtree: true});
            }
        }

        start() {
            this.started = performance.now();
            this.queueDone = false;
            this.finished = false;
            this.previousToken = this.status?.querySelector("[data-restore-job]")?.dataset.restoreJob;
            this.button.dataset.restoreBusy = "true";
            this.updateProgress(0, "Starting");
            this.showActivity();
        }

        scheduleRefresh() {
            if (this.refreshFrame) return;
            this.refreshFrame = requestAnimationFrame(() => {
                this.refreshFrame = null;
                this.refresh();
            });
        }

        refresh() {
            const status = this.status.querySelector("[data-restore-job]");
            const token = status?.dataset.restoreJob;
            if (token && token !== this.current?.token && token !== this.previousToken) {
                this.current?.destroy();
                this.current = new ThumbnailStrip(this, token, Number(status.dataset.restoreCount));
            }
            if (this.current) {
                if (this.gallery.querySelector("img[data-restore-source]")) {
                    this.current.initialize();
                } else if (this.current.initialized) {
                    this.current.destroy();
                    this.current = null;
                    const message = this.status.querySelector("[data-restore-thumbnail-status]");
                    if (message) message.hidden = true;
                }
            }
            this.updateSelection();
            if (this.queueDone && !this.finished && (!token || token === this.previousToken)) {
                this.updateProgress(0, "Restore failed");
                this.finished = true;
                this.release();
            }
        }

        updateSelection() {
            if (!this.selection) return;
            const selected = this.current?.strip?.querySelector(".thumbnail-item.selected img[data-restore-source]");
            const index = selected ? this.current.thumbs.indexOf(selected) : -1;
            const text = index < 0 ? "—" : `${index + 1} / ${this.current.count}`;
            if (this.selection.textContent !== text) this.selection.textContent = text;
        }

        updateProgress(percent, message, timing = "") {
            const bar = this.progress?.querySelector("progress");
            const label = this.progress?.querySelector("[data-restore-progress-text]");
            if (!bar || !label) return;
            bar.value = percent;
            bar.textContent = `${percent}%`;
            bar.parentElement.style.setProperty("--restore-progress-percent", `${percent}%`);
            label.textContent = `${message} · ${percent}%${timing}`;
            delete label.dataset.original;
        }

        showActivity() {
            if (this.finished || !this.progress) return;
            clearTimeout(this.stall);
            clearTimeout(this.expiry);
            const label = this.progress.querySelector("[data-restore-progress-text]");
            if (label?.dataset.original) {
                label.textContent = label.dataset.original;
                delete label.dataset.original;
            }
            this.stall = setTimeout(() => {
                const label = this.progress.querySelector("[data-restore-progress-text]");
                if (!label || !this.button.dataset.restoreBusy) return;
                label.dataset.original = label.textContent;
                label.textContent = label.textContent.split(" · ").slice(0, 2).join(" · ") + " · Awaiting response";
            }, 8000);
            this.expiry = setTimeout(() => {
                if (!this.finished) this.updateProgress(0, "Awaiting response");
                if (this.queueDone) this.release();
            }, 30000);
        }

        previewFailed(job) {
            if (this.current !== job || job.token === this.previousToken || this.finished) return;
            this.updateProgress(0, "Preview unavailable");
            this.finished = true;
            if (this.queueDone) this.release();
        }

        complete(job) {
            if (this.current !== job || job.token === this.previousToken || this.finished) return;
            this.finished = true;
            const elapsed = ((performance.now() - this.started) / 1000).toFixed(1);
            this.updateProgress(100, `${job.count} images restored`, ` · Elapsed: ${elapsed}s`);
            if (this.queueDone) this.release();
        }

        release() {
            clearTimeout(this.stall);
            clearTimeout(this.expiry);
            delete this.button.dataset.restoreBusy;
        }
    }

    function countLimit(field) {
        return Number(field.getRootNode().getElementById(countStatusId)
            ?.querySelector("[data-restore-count-limit]")?.dataset.restoreCountLimit);
    }

    function showCountError(field, invalid) {
        field.setAttribute("aria-invalid", String(invalid));
        field.getRootNode().getElementById(countStatusId)?.toggleAttribute("data-restore-count-invalid", invalid);
    }

    function countDigitsFit(field, value) {
        return /^[0-9]*$/.test(value) && value.length <= String(countLimit(field)).length;
    }

    function checkCountInsertion(event, value) {
        const field = event.composedPath()[0];
        if (!field?.matches?.(countFieldSelector) || value == null || !event.cancelable) return;
        const next = field.value.slice(0, field.selectionStart) + value + field.value.slice(field.selectionEnd);
        if (!countDigitsFit(field, next)) {
            event.preventDefault();
            // Keep a rejected insertion from submitting the unchanged count left on screen.
            rejectedCountEdits.set(field, field.value);
            showCountError(field, true);
        }
    }

    document.addEventListener("focusin", event => {
        const field = event.composedPath()[0];
        if (field?.matches?.(countFieldSelector)) field.inputMode = "numeric";
    }, true);
    document.addEventListener("beforeinput", event => checkCountInsertion(event, event.data), true);
    document.addEventListener("paste", event => checkCountInsertion(event, event.clipboardData?.getData("text/plain")), true);
    document.addEventListener("input", event => {
        const field = event.composedPath()[0];
        if (!field?.matches?.(countFieldSelector)) return;
        rejectedCountEdits.delete(field);
        const invalid = !countDigitsFit(field, field.value);
        if (invalid) field.value = "";
        showCountError(field, invalid);
    }, true);

    document.addEventListener("click", event => {
        const button = event.composedPath().find(element => element.id === "restore-txt2img-gallery-button");
        if (!button) return;
        if (button.dataset.restoreBusy) {
            event.preventDefault();
            event.stopImmediatePropagation();
            return;
        }
        const field = button.getRootNode().querySelector(countFieldSelector);
        if (field && (rejectedCountEdits.get(field) === field.value || !countDigitsFit(field, field.value)
            || Number(field.value) < 1 || Number(field.value) > countLimit(field))) {
            event.preventDefault();
            event.stopImmediatePropagation();
            showCountError(field, true);
            field.focus();
            return;
        }
        if (field) {
            rejectedCountEdits.delete(field);
            showCountError(field, false);
        }
        if (!button.classList.contains("restore-events")) return;
        if (controller?.button !== button) controller = new RestoreController(button.getRootNode(), button);
        controller.start();
    }, true);

    window.restoreGalleryRequestDone = () => {
        if (!controller) return;
        controller.queueDone = true;
        if (controller.finished) controller.release();
        controller.scheduleRefresh();
    };
})();
