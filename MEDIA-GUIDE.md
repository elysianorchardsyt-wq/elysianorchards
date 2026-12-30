# Elysian Orchards — Media Update Guide

This site is arranged so you can upload/replace images and videos in bulk without editing website code. **Keep the folder path and filename exactly the same** as the list below. When the file is present, the site will display it in the matching slot automatically.

## 1. Where media goes

All image and video files go inside:

`assets/media/`

Use JPG for the two homepage hero images, WebP for other images where possible, and MP4 (H.264) for videos.

## 2. Homepage images

| Use | Upload file |
|---|---|
| Main homepage hero banner | `assets/media/hero/home-hero-desktop.jpg` |
| Homepage collection image 1 | `assets/media/collection/collection-1.webp` |
| Homepage collection image 2 | `assets/media/collection/collection-2.webp` |

Suggested sizes: hero 2200 × 900 px; collection images 1200 × 1200 px.

## 3. Seven homepage videos

Upload the seven videos using these exact filenames:

- `assets/media/home-videos/home-video-01.mp4`
- `assets/media/home-videos/home-video-02.mp4`
- `assets/media/home-videos/home-video-03.mp4`
- `assets/media/home-videos/home-video-04.mp4`
- `assets/media/home-videos/home-video-05.mp4`
- `assets/media/home-videos/home-video-06.mp4`
- `assets/media/home-videos/home-video-07.mp4`

Videos start muted and each slot has an Unmute / Mute control. Suggested aspect ratio: 4:5 or 3:4. Keep each video compressed and preferably below 20 MB.

## 4. Product images and videos

Each product has three product-image slots per available weight variant and one video slot. Images are shown in the order `1`, `2`, `3` in the product gallery. The selected weight uses only that weight's image set.

### Almonds Salted Crunch
Folder: `assets/media/products/almonds-salted-crunch/`
- `100g-1.webp`, `100g-2.webp`, `100g-3.webp`
- `200g-1.webp`, `200g-2.webp`, `200g-3.webp`
- `product-video.mp4`

### Cashews Roasted & Salted
Folder: `assets/media/products/cashews-roasted-salted/`
- `100g-1.webp`, `100g-2.webp`, `100g-3.webp`
- `200g-1.webp`, `200g-2.webp`, `200g-3.webp`
- `product-video.mp4`

### Cashews Plain Ivory Delight
Folder: `assets/media/products/cashews-plain-ivory-delight/`
- `100g-1.webp`, `100g-2.webp`, `100g-3.webp`
- `200g-1.webp`, `200g-2.webp`, `200g-3.webp`
- `product-video.mp4`

### Dates Kalmi & Safawi
Folder: `assets/media/products/kalmi-safawi-dates/`
- `100g-1.webp`, `100g-2.webp`, `100g-3.webp`
- `200g-1.webp`, `200g-2.webp`, `200g-3.webp`
- `product-video.mp4`

### Flavoured Pecan (single 200g variant)
Folder: `assets/media/products/flavoured-pecan/`
- `200g-1.webp`, `200g-2.webp`, `200g-3.webp`
- `product-video.mp4`

### Mamra Almonds (single 200g variant)
Folder: `assets/media/products/mamra-almonds/`
- `200g-1.webp`, `200g-2.webp`, `200g-3.webp`
- `product-video.mp4`

### Pistachios Salted with Shell
Folder: `assets/media/products/pistachios-salted-shell/`
- `100g-1.webp`, `100g-2.webp`, `100g-3.webp`
- `200g-1.webp`, `200g-2.webp`, `200g-3.webp`
- `product-video.mp4`

### Walnut Kernels
Folder: `assets/media/products/walnut-kernels/`
- `100g-1.webp`, `100g-2.webp`, `100g-3.webp`
- `200g-1.webp`, `200g-2.webp`, `200g-3.webp`
- `product-video.mp4`

Suggested product-image size: 1200 × 1500 px (4:5 portrait). Use a consistent background and product framing across variants. Product videos should preferably be 4:5 portrait, MP4/H.264, muted-safe and compressed.

## 5. Blog thumbnails

Use landscape images with a 16:9 ratio and rounded corners are applied by the website design.

- Blog 1: `assets/media/blogs/dry-fruits-gifting-ideas.webp`
- Blog 2: `assets/media/blogs/dry-fruits-for-growing-kids.webp`

Suggested size: 1600 × 900 px.

## 6. How to upload several files at once using GitHub

The easiest reliable way to upload batches is GitHub.com in a desktop browser (or your phone browser with **Desktop site** enabled):

1. Open your GitHub repository.
2. Browse to the required folder, for example `assets/media/products/almonds-salted-crunch/`.
3. Select **Add file → Upload files**.
4. Select or drag several images for that same folder together.
5. Check that the filenames match the guide exactly.
6. Add a commit message such as `Add almond product images`.
7. Select **Commit changes**.
8. Repeat for the next product folder or media folder.

The official GitHub mobile app's file upload options can vary by app version. If it does not let you select a batch of files, use github.com in your browser or GitHub Desktop on a computer. Do not upload a ZIP of images into the media folder; upload the actual image/video files.

Once Cloudflare Pages is connected to the GitHub repository, each commit to the production branch automatically triggers a redeploy. You do not need to re-upload the website ZIP.

## 7. Image formats

The two homepage hero images must be JPG and use the exact `.jpg` filenames listed above. Product images, collection images and blog thumbnails use the `.webp` filenames listed in this guide. If you prefer JPG/PNG for other images, the relevant paths in `assets/js/products.js` or `assets/js/articles.js` must also be changed.

## 8. Cloudflare file-size note

Cloudflare Pages currently documents a maximum of 25 MiB per static asset file on Pages. Compress videos before uploading. If a video is larger than that, host it on a video platform or suitable object/video storage and then update the relevant path in `assets/js/config.js` or `assets/js/products.js`.

## 9. Replacing the logo

The header uses `assets/media/brand/logo.svg`. You can replace that SVG with your final vector logo using the same filename. If your final logo is PNG or WebP, update the path in the `logoMarkup()` function in `assets/js/app.js`.


## Separate desktop and mobile hero banners

Upload two different JPG images using these exact names:
- `assets/media/hero/home-hero-desktop.jpg` — wide desktop artwork, 16:5 ratio (recommended 2400 × 750 px).
- `assets/media/hero/home-hero-mobile.jpg` — portrait mobile artwork, 4:5 ratio (recommended 1200 × 1500 px).

The hero is image-only: there is no heading, supporting text or gradient overlay. The only element placed over the image is the live **Shop now** button, which links to the Dry Fruits catalogue. Do not bake the button into the image. Keep the focal product/brand details away from the bottom-left area where the button appears.
