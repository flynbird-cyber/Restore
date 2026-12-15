# Restore

![README views](https://visitor-badge.laobi.icu/badge?page_id=flynbird-cyber.Restore&left_text=README%20views) [![Git clones](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fflynbird-cyber%2FRestore%2Fmain%2F.github%2Ftraffic%2Fclones.json&query=%24.message&label=Git%20clones&color=blue)](https://github.com/flynbird-cyber/Restore/blob/main/.github/traffic/clones.json) [![AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue)](LICENSE)

An extension for **Stable Diffusion web UI** · **stable-diffusion-webui** · **Web UI** (AUTOMATIC1111, A1111, SD WebUI, Auto1111).

**txt2img Gallery Recovery for Stable Diffusion web UI (AUTOMATIC1111).** Restore up to **5,000 saved PNGs** and their generation metadata to the txt2img gallery so you can pick up where you left off.

[Install](#installation) · [Update](#updating-restore) · [First restore](#first-restore) · [Demo](#restore-201-walkthrough) · [한국어](README_KO.md)

[v2.01 release notes](https://github.com/flynbird-cyber/Restore/releases/tag/v2.01) · [Commercial licensing inquiries](#developer-and-contact) · [Collaboration welcome](#developer-and-contact)

![Restore Gallery after loading 5,000 images, with the original image in the main preview and the thumbnail strip below](docs/images/restore-v2.01/restored-gallery.webp)

**5,000 PNGs in 21.3 seconds** in one Windows test. [Test environment and the 1.0.0 upgrade check](CHANGELOG.md#verification)

<a name="3-installation"></a>

## Installation

1. Open Stable Diffusion web UI.
2. Select the **Extensions** tab.
3. Select **Install from URL**.
4. Enter `https://github.com/flynbird-cyber/Restore.git` in **URL for extension's git repository**. Leave the other fields blank.
5. Click **Install**.
6. After installation is complete, select the **Installed** tab.
7. Verify that Restore is installed and its checkbox is enabled.
8. Click **Apply and restart UI** and follow the one-time startup steps below.

### Updating Restore

If you already have 1.0.0, update your existing installation with these steps.

1. Open **Extensions → Installed** and click **Check for updates**.
2. If the Restore row shows **new commits**, make sure its checkbox in the **Update** column is selected.
3. Click **Apply and restart UI** and follow the one-time startup steps below.

![The Extensions tab with Check for updates and Apply and restart UI outlined in red, and the Restore row with new commits outlined in yellow](docs/images/restore-v2.01/check-for-update.webp)

### One-time startup after installation or update

1. Wait for the terminal to print a new `Model loaded in …` message, then wait about five more seconds.

   ![The Web UI terminal with Model loaded in 6.2s outlined in yellow near the bottom](docs/images/restore-v2.01/model-loaded.webp)

   *The boxed line is near the bottom of the terminal. The 6.2 seconds shown is how long the model took to load in this test.*

2. Close the Web UI browser tab and the terminal running Web UI. Start Web UI again.
3. Wait for `Model loaded in …` in the new terminal, then wait about five more seconds. Open Web UI in the browser and refresh the page once.
4. Open **txt2img**, check that **Restore Gallery** is available, and start working.

Use these steps once after installation or an update. Start Web UI as usual on later launches. If model loading at startup is disabled, wait for `Startup time:` and then about five more seconds at each startup in this procedure.

### Check the installed version

In **txt2img**, expand **Restore Gallery → Restore on GitHub**. Look for **Current version 2.01** on the right.

![The expanded Restore on GitHub section with Current version 2.01 outlined in yellow](docs/images/restore-v2.01/installed-version.webp)

## First restore

1. Open the **txt2img** tab.
2. Expand **Restore Gallery**.
3. Check the source folder under **Image directory**. Restore starts with the image output directory configured in Web UI.
4. Enter the number of images under **Images to restore (1–5,000)** and choose **Newest first** (default) or **Oldest first** under **Sort order**.
   - Range: 1–5,000
   - Default: 1,000
   - Restore first selects up to N of the most recently modified PNG files. It skips files without embedded generation parameters, so the restored count can be lower than N.
5. Click **Restore Images**.

   ![The Restore Gallery panel with sort order and image count outlined in yellow, and Restore Images outlined in red](docs/images/restore-v2.01/restore-controls.webp)

6. Select an image in the thumbnail strip and continue processing.

The main preview opens the original behind the leftmost thumbnail. By default, this is the newest restored image, so you can pick up where you left off. With **Oldest first**, the oldest image in the restored set appears on the left instead. To change the sort order, select the order you want and click **Restore Images** again.

### Reading the restore progress bar

The bar inside **Restore Gallery** shows the current stage. With the Web UI queue enabled, the estimated total and remaining times update as Restore reads the images. At **99%**, Restore is updating the gallery. At **100%**, the main preview and first visible thumbnails are ready, and the bar shows how many images were restored and how long it took.

![The restore progress bar at 25 percent while reading images, with estimated total and remaining times outlined in yellow](docs/images/restore-v2.01/restore-progress.webp)

<a name="5-using-the-restored-gallery"></a>

## From selection to result

**Upscale selected image (✨)** below the gallery runs Hires. fix on the chosen image and skips the initial generation pass.

1. **Select an image in the thumbnail strip.** Check its position under **Selected image**. Set the Hires. fix options you want to use, then click the **✨** button circled below the gallery. This example also uses the optional ADetailer extension.

   ![Image 64 of 5,000 is selected, with the position outlined in yellow and the sparkle upscale button circled in red](docs/images/restore-v2.01/selected-image-and-upscale.webp)

2. **Watch the Web UI progress above the preview.** In this example, Restore has already reached **100%** on the left. The **74%** above the preview belongs to the Hires. fix and ADetailer processing run. The blue face box shows the area detected by ADetailer.

   ![The completed Restore progress at 100 percent and the separate Web UI processing bar at 74 percent, with the face detected by ADetailer](docs/images/restore-v2.01/adetailer-progress.webp)

3. **Check the result in the same gallery position.** After Web UI finishes and the gallery updates, this example still shows **Selected image: 64 / 5000**.

   ![The result is visible in the gallery and the yellow outline shows the same selected position, 64 of 5,000](docs/images/restore-v2.01/upscale-complete.webp)

**Selected image** counts from the left of the restored thumbnail strip. In the example above, `64 / 5000` means the 64th image out of 5,000 restored.
After using **✨**, the upscaled image replaces the selected thumbnail at the same position. The thumbnail strip and **Selected image** continue to follow gallery navigation.

The more images you restore, the longer it may take for the **✨** result to appear in the gallery after processing finishes. This delay is normal. Please wait for the gallery to update.

<a name="demo"></a>

## Restore 2.01 walkthrough

This 47-second recording shows a 5,000-image restore and then demonstrates upscaling after a second restore of 20 images. Waiting time was trimmed.

https://github.com/user-attachments/assets/b1d1c62f-8343-456a-a623-62b19208cf0b

[Download MP4 (47 seconds · 1.8 MB)](https://raw.githubusercontent.com/flynbird-cyber/Restore/main/docs/media/restore-v2.01-demo.mp4)

<details>
<summary>Video timeline</summary>

| Time | What to look for |
| --- | --- |
| 0:00 | Click **Restore Images** with the count set to 5,000 and follow the restore progress to 100%. |
| 0:17 | Restore 20 images for the next example. |
| 0:24 | Check the selected thumbnail and its **Selected image** position, then click **✨** below the preview. |
| 0:29 | Follow Hires. fix and ADetailer progress above the preview. |
| 0:43 | Check that the upscaled image is still at **11 / 20**. |

</details>

## Using the restored gallery

You can inspect generation parameters, transfer images, save files, or run further processing from the txt2img gallery. Web UI and its extensions run the functions below using their current settings. Availability depends on the installed versions, models, and configuration.

<details>
<summary>More screenshots from the Hires. fix and ADetailer run</summary>

*The Web UI preview while processing is at 70%.*

![Web UI processing at 70 percent with Hires. fix enabled](docs/images/restore-v2.01/upscale-in-progress.webp)

*A close-up in the live preview while processing is at 91%.*

![The close-up face preview during Web UI processing at 91 percent](docs/images/restore-v2.01/adetailer-live-preview.webp)

</details>

### Basic gallery functions

- Image preview and selection
- Generation parameters
- Send to img2img
- Send to Inpaint
- Send to Extras
- Save
- Save ZIP
- Download
- Open Folder

### Hires. fix

- Upscaler
- Hires Prompt
- Hires Negative Prompt
- Hires Checkpoint
- Hires Sampler
- Hires Scheduler
- Denoising Strength
- Upscale by
- Resize Width/Height
- Hires Steps
- LoRA (additional network application)
- Automatic reuse of the original seed

### Conditional functions with Hires. fix

| Function | Conditions and settings |
| --- | --- |
| Variation Seed | Applied when a variation seed is recorded in the original image and Variation Strength is greater than zero. |
| Variation Strength | Set the variation strength in the current UI. |
| Seed Resize | Set the seed reference resolution in the current UI. |
| Refiner | Select a refiner model and set the switching point. Set the application stage to Second pass or Both passes. |
| ADetailer | Enable the extension. Set the detection model, correction prompt, and denoising strength. Corrections are applied to detected regions. |
| ControlNet | Enable the extension. Specify a control image, preprocessor, and compatible model. Set the application stage to High res only or Both. |
| FreeU | Enable the extension. Use a compatible model and configure Backbone Scale, Skip Scale, and the applicable step range. |
| Dynamic Prompts | Enable the extension. Enter dynamic syntax or wildcards in the main prompt. Leave Hires Prompt empty or set it to the same text as the main prompt. |

Configure the required functions and parameters, select an image in the restored gallery, and click the **✨ button**.

Additional generation and correction functions use the current Web UI settings.

## Compatibility and troubleshooting

- Designed for Stable Diffusion web UI (AUTOMATIC1111) v1.10.x and Gradio 3.41.x. In this environment, Restore uses the existing txt2img gallery and needs no extra packages.
- With `--no-gradio-queue`, Restore still works normally. The progress bar shows the start and the final result.
- Compatibility with other versions has not been verified.
- Supports PNG files containing embedded generation parameters.
- PNG files without generation parameters are excluded.
- Recent images are selected by file modification time.
- Does not recover deleted or unsaved images.
- Does not restore all Web UI settings.
- Does not modify or delete original image files.
- Intended for trusted local users.
- Do not expose this extension to untrusted remote users.

- If the page renders incorrectly after installation or update, complete the restart and refresh in the [one-time startup steps](#one-time-startup-after-installation-or-update).
- If Restore finds fewer images than expected, check the source folder and the generation metadata in the PNGs.

## Issues

Use GitHub Issues for bug reports and feature requests. Include the host and extension versions, reproduction steps, and relevant logs. The maintainer handles code changes. [Report a bug or request a feature](https://github.com/flynbird-cyber/Restore/issues)

## License

- The [GNU Affero General Public License v3.0 (AGPL-3.0)](LICENSE) permits use, modification, and redistribution, including commercial use, under its terms.
- **Separate commercial license** — [Contact the developer](#developer-and-contact) to discuss terms.

Copyright © 2026 FOR_000

## Developer and contact

[u/FOR_000](https://www.reddit.com/user/FOR_000/) · [for999dev@gmail.com](mailto:for999dev@gmail.com)

Collaboration, consulting, and research inquiries are welcome.

<a name="release-notes"></a>

[Full changelog](CHANGELOG.md)

## Related projects

- [Visual Finisher](https://github.com/flynbird-cyber/Visual-Finisher#readme) — **All-in-one control panel for ComfyUI.** v3.21 generates images, restores up to 20,000 saved images, and finishes a selected image with Hires fix and 8 ADetailer slots, in 12 languages. For ComfyUI only.
- [Enterprise & Research Edition](https://github.com/flynbird-cyber/Visual-Finisher#editions) is a separate design-stage project for reviewing large image collections.

Your **star** gives me the energy to build even better extensions.
