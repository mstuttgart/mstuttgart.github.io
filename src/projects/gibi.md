---
name: "Gibi"
tag: "Linux"
description: "A quiet place to read comics on Linux, one page at a time."
url: "https://github.com/mstuttgart/gibi"
order: 2
image: "/gibi.webp"
alt: "A comic page in Gibi on Linux"
---

## Reading one page at a time

Gibi opens local comic archives directly. Fit a page to the window when reading alongside another app, or switch to fullscreen to give the artwork more room.

## File formats

The reader supports CBZ, CBT, CBR and CB7 archives containing JPEG, PNG or WebP pages.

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
