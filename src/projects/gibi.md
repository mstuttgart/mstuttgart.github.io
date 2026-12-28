---
name: "Gibi"
tag: "Linux"
description: "A quiet place to read comics on Linux, one page at a time."
url: "https://github.com/mstuttgart/gibi"
order: 2
image: "/gibi.webp"
alt: "A comic page in Gibi on Linux"
---

## A reader for local comics

Open a comic from the file manager, press **F11** for fullscreen and use **Space** to turn the page. Move the pointer to the top edge to bring the controls back.

## Design philosophy

Gibi follows the Unix idea of doing one thing well. I leave collection management to the file manager and focus on the experience of reading a single page. You can keep your existing folders and open a comic directly, with no import step.

Small details matter here. Page 2 comes before page 10 even when filenames lack leading zeros. If a new comic fails to open, the previous page stays on screen.

## File formats

Gibi opens CBZ, CBT, CBR and CB7 archives containing JPEG, PNG or WebP pages.

## Architecture

Each window owns its reading state. The reader tracks the current page independently of GTK, while the comic handles the archive and sorts its images in natural order.

<figure class="flow" aria-label="Gibi window and archive architecture">
  <div class="node"><b>Application</b>Open a file or activate a window.</div>
  <div class="node"><b>GTK window</b>Coordinate navigation, page loading and display.</div>
  <div class="pair">
    <div><b>Reader</b>Track page position and navigation limits.</div>
    <div><b>Comic</b>Index images and read the requested page.<div class="node"><b>Archive interface</b><code>CBZ · CBT · CBR · CB7</code></div></div>
  </div>
  <figcaption>The window uses Reader and Comic independently. Only Comic needs to know the archive format.</figcaption>
</figure>

### Turning a page

The window asks Comic for the page at the chosen index. Comic returns the image bytes, which the window decodes into a GDK texture for display.

### The trade-off

Gibi reads pages on demand without unpacking the entire comic to disk. There’s no page cache. This keeps the loading path simple, but a large or heavily compressed page can briefly pause the interface while GTK waits for it to load.

[Reading controls and format limitations](https://github.com/mstuttgart/gibi/blob/HEAD/docs/FEATURES.md)
