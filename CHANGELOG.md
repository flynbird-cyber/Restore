# Restore changelog

[Back to the README](README.md) · [한글 변경 이력](CHANGELOG_KO.md)

## v2.01 · 2026-12-09

### Improved

- Increased the maximum number of images per restore from 2,000 to 5,000.
- The folder scan now keeps only the most recently modified files needed for the requested count. In a test selecting the newest 4,000 of 32,000 files, selection time fell from 0.657 seconds to 0.087 seconds. The selected files matched the previous method.

### Added

- Added newest-first and oldest-first display orders. The main preview opens with the original behind the leftmost thumbnail.
- Added **Selected image** beside the image count. It shows the selected thumbnail's position in the current sort order and the number of images actually restored.
- Added a collapsed **Restore on GitHub** section below the restore status. Expand it to see the joke and the **Visit GitHub** button, which opens the Restore repository in a new tab.
- Added a restore progress bar. It measures reading against the requested count, shows 99% while updating the gallery, and shows 100% with the actual count once the main preview and the first visible thumbnails are ready. It also shows an approximate total and remaining time while reading and the measured elapsed time on success. The status reports PNGs skipped for missing generation data when applicable. Restore can still run when the progress display is unavailable.

### Changed

- Reworked the Restore panel to fit the Web UI. The directory field fills its row, the compact Restore Images button uses the same primary colors as Generate, and the slim progress indicator starts gray at 0% and fills in deep blue.

### Fixed

- Reduced gallery load after large restores by starting with one original and preparing thumbnails in groups of 200. The status row shows “Creating thumbnails…” while a subsequent group is prepared.
- The Web UI image viewer uses the original PNG when opening or navigating restored images.
- The restore progress bar keeps its gray and deep blue colors when Chrome's Auto Dark feature is enabled.
- Upgrading from 1.0.0 preserves the saved restore count and applies the new 5,000-image limit despite the old slider maximum in the Web UI settings.
- The restore count field shows the 1–5,000 range. If the count is invalid, correct the digits or clear the field and enter a new number.

### Verification

- **Environment** — Windows, Stable Diffusion web UI (AUTOMATIC1111) `v1.10.1-96-g1937682a`, Python 3.10.6.
- **Measured restore** — 5,000 saved PNGs with generation metadata in 21.3 seconds. This is the elapsed time shown when Restore finished, including the first full-size preview and the initial visible thumbnails. [Test screenshot](docs/images/restore-v2.01/restored-gallery.webp)
- **Upgrade path** — Verified 1.0.0 → 2.01 through the Extensions update flow and shared one-time startup steps. Checked thumbnail selection, Hires. fix and ADetailer post-processing, and retention of the selection. [Update instructions](README.md#updating-restore) · [Installed version screenshot](docs/images/restore-v2.01/installed-version.webp)

## v1.0.0 · 2026-11-26

### Added

- First public release of Restore for Stable Diffusion web UI.

- Restored up to 2,000 saved PNGs with generation metadata directly to the existing txt2img gallery.
- Continued Hires. fix and ADetailer with the current Web UI settings while preserving the source files.
- Tested restoration and post-processing with 100 images on Stable Diffusion web UI (AUTOMATIC1111) v1.10.x and Gradio 3.41.x. [1.0.0 GitHub release](https://github.com/flynbird-cyber/Restore/releases/tag/v1.0.0)

### Original 100-image demo

The original public release demo restores 100 saved PNGs and continues with Hires. fix and ADetailer on a selected image.

https://github.com/user-attachments/assets/8f29bc15-23d5-4b40-ad38-addeec152114
