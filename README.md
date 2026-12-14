# #143 Image Watermarker — Intermediate

Stamp a text or logo-badge watermark onto your own image, entirely on-device, and download the result as PNG.

## Features
- Upload PNG/JPG/WebP/GIF (max 12 MB) with validation errors for wrong type, empty, or oversize files — or use the built-in canvas-generated sample landscape
- Watermark modes: plain text, or a circular logo badge with your text inside
- Controls: text, opacity (5–100%), colour, size (% of image width), rotation (−60°…60°), 9-point position grid, and tile-across-image mode
- Live canvas preview at the image's real resolution; download as `<name>-watermarked.png`
- Empty state before an image is loaded; settings persist in `localStorage`

## Run
Open `index.html` in any browser (works from `file://`, fully offline, no dependencies).

## Tech
Single self-contained HTML file: inline CSS + vanilla JavaScript, Canvas 2D, `FileReader`, inline SVG logo, `localStorage` for settings only.

## Honest limits
- Output is always PNG (larger than JPG); very large photos are processed at full resolution, which can be slow on weak devices.
- A visible watermark discourages casual reuse but can be cropped/edited out — it is not DRM or invisible steganography.
- Your image never leaves the device; nothing is uploaded.

Built by MITHAIGHAR TOUFIQ
