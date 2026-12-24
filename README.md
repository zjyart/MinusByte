[![MinusByte · A minus button for your files.](docs/img/minus.png)](https://zjyart.github.io/MinusByte/)

[**Download for Mac ↓**](https://github.com/zjyart/MinusByte/releases/download/v0.15.0/MinusByte-0.15.0-Mac.zip)　·　[Explore the app](https://zjyart.github.io/MinusByte/)　·　[简体中文](README.zh-CN.md)　·　[Release notes](https://github.com/zjyart/MinusByte/releases/latest)

Apple Silicon · macOS 15+ · [Not notarized by Apple · First launch](#installation-and-first-launch)

**MinusByte compresses images, videos and PDFs locally on your Mac.** Drop in a file and watch the size estimate change as you adjust the quality. MinusByte saves a separate copy and leaves the original where it was.

## The dot in 12.8

An upload form can tell you if your screenshot is over 5 MB. It won’t tell you if **12.8** now looks like **128**.

That’s why we added **Compare** to the results screen. Slide the divider across the price to see if the decimal point has faded. For a closer look, zoom in on both versions side by side. Or click **Biggest change** to jump to the area with the largest pixel difference in the preview.

Want to try another setting? Each attempt starts from the original. The copies you’ve already made stay put.

## How much smaller?

We tried the blue app icon above at 80% quality in an early test. The exported PNG kept its transparent background.

| Original | Estimate | Saved copy | Reduction |
| ---: | ---: | ---: | ---: |
| 1,680,260 bytes | 560 KB | 560,338 bytes | 66.7% |

That’s one image. The actual size depends on your files and settings.

## What are you sending?

- **Several attachments, 10 MB total.** Drop them in together. In **More options → Size limit**, select **Batch** and enter 10 MB. MinusByte lets you know if the target is out of reach. You can also set a per-file limit.
- **A recorded walkthrough.** Click **Test** and try the few seconds when a menu opens. Check that you can still read the labels before encoding the whole video. Choose a codec, mute the audio or turn on **Keep screen text sharp**.
- **A portfolio with links.** After compression, open **Details → Check text & links** to compare extractable text and link destinations in the two PDFs, page by page.

## New in 0.15.0

- **Small marks in screenshots.** On supported still images, **Protect quality** can retry at a higher setting if small marks fade. The copy may be larger. Zoom in to double-check important numbers.
- **Select multiple subjects in Cutout.** Just the wordmark, or the clouds too? Select subjects in the image or click their thumbnails. Click **+** and draw a box around anything you missed. Export a transparent PNG. Regular compression keeps the background.
- **Deep compression.** Turn it on in **More options** to try additional passes on images, videos and PDFs. This takes longer and may not save any more space.

Save frequent settings as presets. Check the size limit, mute setting and output format carried over from your last batch. If compression saves no space, MinusByte keeps just the original.

## Installation and first launch

**Apple Silicon · macOS 15 or later · 5.1 MB ZIP**

Unzip and move MinusByte to Applications. This build is ad hoc signed and **has not been notarized by Apple**. macOS may block the first launch. Verify the download against [SHA256SUMS.txt](https://github.com/zjyart/MinusByte/releases/download/v0.15.0/SHA256SUMS.txt) before deciding whether to open it.

## Language, updates and privacy

- **Language** — MinusByte opens in English. Choose 简体中文 or System in Settings.
- **Updates** — MinusByte checks GitHub daily. Choose Update Now, Remind Me in 3 Days or Skip Next Version. If MinusByte can’t update in its current folder, choose View Downloads to get the new version on GitHub. Manual checks remain available under Settings → Check for Updates. Save your work before restarting.
- **Privacy** — Compression and cutouts run on your Mac. Usage statistics are on by default. A random installation ID, app and device information and daily usage counts go to zhaojunyu.com. No file contents, names, thumbnails or paths are included. Disable statistics in Settings.

[Report a problem](https://github.com/zjyart/MinusByte/issues) without attaching private files or file paths.

© 2026 Junyu Zhao. MinusByte is proprietary. This repository contains the product site and release information. Third-party notices are available in Settings → Privacy, copyright & licenses.

