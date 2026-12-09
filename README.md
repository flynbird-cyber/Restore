# Restore

An extension for **Stable Diffusion web UI** · **stable-diffusion-webui** · **Web UI** (AUTOMATIC1111, A1111, SD WebUI, Auto1111).

English | [한국어](README_KO.md)

Your **star** gives me the energy to build even better extensions.

![README views](https://visitor-badge.laobi.icu/badge?page_id=flynbird-cyber.Restore&left_text=README%20views) [![Git clones](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fflynbird-cyber%2FRestore%2Fmain%2F.github%2Ftraffic%2Fclones.json&query=%24.message&label=Git%20clones&color=blue)](https://github.com/flynbird-cyber/Restore/blob/main/.github/traffic/clones.json)

## 📢 Restore 2.01 is now available

Restore up to **5,000 saved PNGs** to the txt2img gallery, track restore progress, and browse originals in newest-first or oldest-first order.

[GitHub release](https://github.com/flynbird-cyber/Restore/releases/tag/v2.01) · [Installing Restore](#3-installation) · [Updating Restore](#updating-restore) · [First restore](#first-restore) · [Upscaling a restored image](#from-selection-to-result) · [Demo video](#restore-201-walkthrough)

![Restore Gallery after loading 5,000 images, with the original image in the main preview and the thumbnail strip below](docs/images/restore-v2.01/restored-gallery.webp)

*In this Windows test, Restore loaded 5,000 saved PNGs in 21.3 seconds. The first image opened in the main preview and the gallery was ready to browse.*

### Restore 2.01 walkthrough

This 47-second recording shows a 5,000-image restore and then demonstrates upscaling after a second restore of 20 images. Waiting time was trimmed.

https://github.com/user-attachments/assets/b1d1c62f-8343-456a-a623-62b19208cf0b

[Download the 47-second demo video (MP4, 1.8 MB)](https://raw.githubusercontent.com/flynbird-cyber/Restore/main/docs/media/restore-v2.01-demo.mp4)

| Time | What to look for |
| --- | --- |
| 0:00 | Click **Restore Images** with the count set to 5,000 and follow the restore progress to 100%. |
| 0:17 | Restore 20 images for the next example. |
| 0:24 | Check the selected thumbnail and its **Selected image** position, then click **✨** below the preview. |
| 0:29 | Follow Hires. fix and ADetailer progress above the preview. |
| 0:43 | Check that the upscaled image is still at **11 / 20**. |

## Release Notes

<!-- Add new versions at the top using “version · YYYY-MM-DD”. Use Improved, Added, Changed, and Fixed in that order. Omit empty categories. -->

### v2.01 · 2026-12-09

#### Improved

- Increased the maximum number of images per restore from 2,000 to 5,000.
- The folder scan now keeps only the most recently modified files needed for the requested count. In a test selecting the newest 4,000 of 32,000 files, selection time fell from 0.657 seconds to 0.087 seconds. The selected files matched the previous method.

#### Added

- Added newest-first and oldest-first display orders. The main preview opens with the original behind the leftmost thumbnail.
- Added **Selected image** beside the image count. It shows the selected thumbnail's position in the current sort order and the number of images actually restored.
- Added a collapsed **Restore on GitHub** section below the restore status. Expand it to see the joke and the **Visit GitHub** button, which opens the Restore repository in a new tab.
- Added a restore progress bar. It measures reading against the requested count, shows 99% while updating the gallery, and shows 100% with the actual count once the main preview and the first visible thumbnails are ready. It also shows an approximate total and remaining time while reading and the measured elapsed time on success. The status reports PNGs skipped for missing generation data when applicable. Restore can still run when the progress display is unavailable.

#### Changed

- Reworked the Restore panel to fit AUTOMATIC1111. The directory field fills its row, the compact Restore Images button uses the same primary colors as Generate, and the slim progress indicator starts gray at 0% and fills in deep blue.

#### Fixed

- Reduced gallery load after large restores by starting with one original and preparing thumbnails in groups of 200. The status row shows “Creating thumbnails…” while a subsequent group is prepared.
- The WebUI image viewer uses the original PNG when opening or navigating restored images.
- The restore progress bar keeps its gray and deep blue colors when Chrome's Auto Dark feature is enabled.
- Upgrading from 1.0.0 preserves the saved restore count and applies the new 5,000-image limit despite the old slider maximum in the WebUI settings.
- The restore count field shows the 1–5,000 range. If the count is invalid, correct the digits or clear the field and enter a new number.

### v1.0.0 · 2026-11-26

#### Added

- First public release of Restore for AUTOMATIC1111.

## Now Available: VISUAL FINISHER for ComfyUI v2.05

Thank you very much for your interest in this project and for utilizing the current restoration extension.

The free open-source **Standard Edition** of **VISUAL FINISHER for ComfyUI**, a dedicated post-processing and visual inspection extension, has been released and is now available for download. In direct response to feedback from Reddit users on my threads ([u/FOR_000](https://www.reddit.com/user/FOR_000/)), the gallery capacity has been expanded from 2,000 to **20,000 saved images**.

In addition to gallery restoration and post-processing, the Standard Edition now lets you generate images directly from the Visual Finisher panel: single runs, or batches with **Batch Count** and **Batch Size**, using the extensions connected to your workflow. Building this feature took additional time, and I sincerely appreciate your patience and understanding.

* **Released:** December 3, 2026 (KST) — v2.05 Standard Edition
* **Download:** Only from the [Visual Finisher GitHub repository](https://github.com/flynbird-cyber/Visual-Finisher) · [v2.05 release and installer ZIP](https://github.com/flynbird-cyber/Visual-Finisher/releases/tag/v2.05)

### Standard Edition (Free and Open Source)
* **High-Capacity Gallery Restoration:** Restore up to **20,000 saved images** into the gallery in one click via direct local output folder scanning, supporting smooth browsing during extended continuous generation sessions.
* **Image Generation from the Panel:** Generate images directly from the Visual Finisher panel, as a single run or in batches with **Batch Count** and **Batch Size**, using the extensions connected to your workflow.
* **Intuitive Post-Processing & Visual Inspection:** Provides one-click post-processing for a selected image, before-and-after comparison, and zoom inspection directly within your workflow.
* **Seamless State Preservation:** Retains your last viewed page and selected image when returning to the **Image Gallery** tab in Visual Finisher.

### Enterprise & Research Edition (Design Stage)
A separate edition for organizations that manage large image collections. It is not a scaled-up Standard Edition: it is a separate architecture, designed from the ground up for finding and reviewing the results you need across very large image archives. The design target is to manage records for up to **20 billion images**. It is not included in the Standard Edition. For deployment and technical consulting inquiries, contact `for999dev@gmail.com`.

### Download & Repository Guidance
* **Availability & Download Location** — The Standard Edition is available only from the [Visual Finisher GitHub repository](https://github.com/flynbird-cyber/Visual-Finisher). Installation instructions are in that repository's README.
* **Developer & Community Updates:** [u/FOR_000 on Reddit](https://www.reddit.com/user/FOR_000/)
* **Enterprise, Research & Consulting Inquiries** — For deployment and technical consulting inquiries, contact `for999dev@gmail.com`.

Thank you for your patience and support. Further updates will be posted in the Visual Finisher repository and in this README.

### Release Build (v2.05)

![Visual Finisher panel with 385 restored images, batch generation settings, and post-processing controls](https://github.com/user-attachments/assets/46ca25fd-eb2c-4288-9eee-a839a54fa015)

*The Visual Finisher panel in the release build (`v2.05`): 385 saved images restored in one click, with batch generation and post-processing controls in one place.*

**Watch the demo (24 seconds, MP4):** restore the gallery, post-process a selected image, and compare before and after.

https://github.com/user-attachments/assets/5589fc06-82ba-49ed-aa74-67aaec8acc5b

![Generating a batch of images from the Visual Finisher panel](https://github.com/user-attachments/assets/e197e136-3843-4a33-ae50-c1cb5c22b7a5)

*Generate images directly from the panel with **Batch Count** and **Batch Size**.*

![Live ADetailer face preview and progress bars during post-processing](https://github.com/user-attachments/assets/145935a4-7499-4286-bf65-f8d4f9fb882a)

*Watch ADetailer refine the face in a live preview while the selected image is post-processed.*

![Finish Selected Image button in the ComfyUI selection toolbox above the Save Image node](https://github.com/user-attachments/assets/add6bef5-93f9-47a0-b2be-4f3d065e9ad2)

*Select an image in the Save Image node and click **✦ Finish Selected Image**, right on the ComfyUI canvas.*

---

A txt2img gallery restoration extension for AUTOMATIC1111 Stable Diffusion WebUI.

## Demo

### Original 100-image demo

Restore 100 saved PNG images, select an image, and continue processing with Hires. fix and ADetailer.

Legend says that if you click the Star button, the God of Restoration will bless your workflow and keep your gallery safe. (Of course, that's just a joke!)

Check out the Restore demo below.

https://github.com/user-attachments/assets/8f29bc15-23d5-4b40-ad38-addeec152114

## 1. Purpose

The txt2img output gallery may be cleared after a WebUI restart, browser closure, or error.

Restore loads saved PNG images and their embedded generation information directly into the existing txt2img output gallery, allowing interrupted work to resume.

## 2. Features

- Batch restoration of up to 5,000 images.
- Direct restoration to the existing txt2img output gallery.
- Restoration of embedded PNG generation information.
- No separate gallery tab required.
- Automatic detection of the default image output directory.
- Single-pass selection of the newest PNGs in the specified directory and its subdirectories.
- References original PNG files.
- No regeneration, modification, or deletion of original images.
- No additional dependencies required in the supported environment.
- Free to use.

## 3. Installation

1. Open AUTOMATIC1111 WebUI.
2. Select the **Extensions** tab.
3. Select **Install from URL**.
4. Enter `https://github.com/flynbird-cyber/Restore.git` in **URL for extension's git repository**. Leave the other fields blank.
5. Click **Install**.
6. After installation is complete, select the **Installed** tab.
7. Verify that Restore is installed and its checkbox is enabled.
8. Click **Apply and restart UI** and follow the one-time startup steps below.

### Updating Restore

1. Open **Extensions → Installed** and click **Check for updates**.
2. If the Restore row shows **new commits**, make sure its checkbox in the **Update** column is selected.
3. Click **Apply and restart UI** and follow the one-time startup steps below.

![The Extensions tab with Check for updates and Apply and restart UI outlined in red, and the Restore row with new commits outlined in yellow](docs/images/restore-v2.01/check-for-update.webp)

### One-time startup after installation or update

1. Wait for the terminal to print a new `Model loaded in …` message, then wait about five more seconds.

   ![The WebUI terminal with Model loaded in 6.2s outlined in yellow near the bottom](docs/images/restore-v2.01/model-loaded.webp)

   *The boxed line is near the bottom of the terminal. The 6.2 seconds shown is how long the model took to load in this test.*

2. Close the WebUI browser tab and the terminal running WebUI. Start WebUI again.
3. Wait for `Model loaded in …` in the new terminal, then wait about five more seconds. Open WebUI in the browser and refresh the page once.
4. Open **txt2img**, check that **Restore Gallery** is available, and start working.

Use these steps once after installation or an update. Start WebUI as usual on later launches. If model loading at startup is disabled, wait for `Startup time:` and then about five more seconds at each startup in this procedure.

### Check the installed version

In **txt2img**, expand **Restore Gallery → Restore on GitHub**. Look for **Current version 2.01** on the right.

![The expanded Restore on GitHub section with Current version 2.01 outlined in yellow](docs/images/restore-v2.01/installed-version.webp)

## 4. Usage

### First restore

1. Open the **txt2img** tab.
2. Expand **Restore Gallery**.
3. Check the image directory under **Image directory**.
4. Enter the number of images under **Images to restore (1–5,000)** and choose **Newest first** (default) or **Oldest first** under **Sort order**.
   - Range: 1–5,000
   - Default: 1,000
   - Restore first selects up to N of the most recently modified PNG files. It skips files without embedded generation parameters, so the restored count can be lower than N.
5. Click **Restore Images**.

   ![The Restore Gallery panel with sort order and image count outlined in yellow, and Restore Images outlined in red](docs/images/restore-v2.01/restore-controls.webp)

6. Select an image in the thumbnail strip and continue processing.

For a user-friendly restore experience, the main preview opens the original behind the leftmost thumbnail. By default, this is the newest restored image, so you can pick up where you left off. With **Oldest first**, the oldest image in the restored set appears on the left instead. To change the sort order, select the order you want and click **Restore Images** again.

**Selected image** counts from the left of the restored thumbnail strip. In the screenshots below, `64 / 5000` means the 64th image out of 5,000 restored.
After using **✨**, the upscaled image replaces the selected thumbnail at the same position. The thumbnail strip and **Selected image** continue to follow gallery navigation.

The more images you restore, the longer it may take for the **✨** result to appear in the gallery after processing finishes. This delay is normal. Please wait for the gallery to update.

### Reading the restore progress bar

The bar inside **Restore Gallery** shows the current stage. With the WebUI queue enabled, the estimated total and remaining times update as Restore reads the images. At **99%**, Restore is updating the gallery. At **100%**, the main preview and first visible thumbnails are ready, and the bar shows how many images were restored and how long it took.

![The restore progress bar at 25 percent while reading images, with estimated total and remaining times outlined in yellow](docs/images/restore-v2.01/restore-progress.webp)

## 5. Using the restored gallery

The txt2img output gallery is used not only for viewing images but also for inspecting generation information, transferring images, upscaling, and further image processing.

Select an image in the gallery and click **Upscale selected image (✨)** below the gallery to run Hires. fix on the selected image without repeating the initial image generation pass.

The following guide is intended for users unfamiliar with these functions. It explains why Restore is useful and how existing functions can be used after restoring the gallery.

### From selection to result

1. **Select an image in the thumbnail strip.** Check its position under **Selected image**. Set the Hires. fix options you want to use, then click the **✨** button circled below the gallery. This example also uses the optional ADetailer extension.

   ![Image 64 of 5,000 is selected, with the position outlined in yellow and the sparkle upscale button circled in red](docs/images/restore-v2.01/selected-image-and-upscale.webp)

2. **Watch the WebUI progress above the preview.** In this example, Restore has already reached **100%** on the left. The **74%** above the preview belongs to the Hires. fix and ADetailer processing run. The blue face box shows the area detected by ADetailer.

   ![The completed Restore progress at 100 percent and the separate WebUI processing bar at 74 percent, with the face detected by ADetailer](docs/images/restore-v2.01/adetailer-progress.webp)

3. **Check the result in the same gallery position.** After WebUI finishes and the gallery updates, this example still shows **Selected image: 64 / 5000**.

   ![The result is visible in the gallery and the yellow outline shows the same selected position, 64 of 5,000](docs/images/restore-v2.01/upscale-complete.webp)

<details>
<summary>More screenshots from the Hires. fix and ADetailer run</summary>

*The WebUI preview while processing is at 70%.*

![WebUI processing at 70 percent with Hires. fix enabled](docs/images/restore-v2.01/upscale-in-progress.webp)

*A close-up in the live preview while processing is at 91%.*

![The close-up face preview during WebUI processing at 91 percent](docs/images/restore-v2.01/adetailer-live-preview.webp)

</details>

### 5.1. Basic gallery functions

- Image preview and selection
- Generation parameters
- Send to img2img
- Send to Inpaint
- Send to Extras
- Save
- Save ZIP
- Download
- Open Folder

### 5.2. Hires. fix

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

### 5.3. Conditional functions with Hires. fix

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

Additional generation and correction functions use the current WebUI settings.

## 6. Scope of support

The functions listed in Section 5 are provided by AUTOMATIC1111 and the relevant extensions. They are not implemented or controlled by Restore.

This guide explains why Restore is useful and how the gallery can be used after restoration.

The operation of individual functions depends on the versions, settings, models, and compatibility of AUTOMATIC1111 and the relevant extensions. Restore does not guarantee that these functions will work.

Restore does not automatically restore all previous extension settings.

## 7. Compatibility and limitations

- Designed for AUTOMATIC1111 v1.10.x and Gradio 3.41.x.
- With `--no-gradio-queue`, the progress bar shows the start and final result without live updates.
- Compatibility with other versions has not been verified.
- Supports PNG files containing embedded generation parameters.
- PNG files without generation parameters are excluded.
- Recent images are selected by file modification time.
- Does not recover deleted or unsaved images.
- Does not restore all WebUI settings.
- Does not modify or delete original image files.
- Intended for trusted local users.
- Do not expose this extension to untrusted remote users.

## 8. Issues

Report Restore-specific bugs and feature requests through GitHub Issues.

## 9. Developer

- Developer: FOR_000 (Reddit: u/FOR_000)
- Location: Seoul, Republic of Korea
- Source code: Python (392 lines), JavaScript (496 lines), and CSS (196 lines)

## 10. License

GNU Affero General Public License v3.0 (AGPL-3.0).

Free to use, modify, and redistribute under the terms of the license.

See the [LICENSE](LICENSE) file for details.

Copyright © 2026 FOR_000
