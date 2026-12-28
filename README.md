# Michell Stuttgart

![Home and project gallery](docs/preview.jpg)

Use Node 24. Run `npm ci`, then `npm run dev`. Build with `npm run build` and check with `npm run preview`.

## Editing

Edit the introduction in [index.astro](src/pages/index.astro). Each Markdown file in [src/projects](src/projects) creates a gallery card and a detail page. Its filename sets the URL. The three lowest order values appear on the home page. Copy an existing file, give it a unique filename and order, and set image and alt for a custom banner. Put images in public and use paths like /esp.webp. Add more photos or diagrams with Markdown in the body.

## GitHub Pages

Select GitHub Actions in Settings → Pages and allow the portfolio branch in the github-pages environment. Push to portfolio to build and deploy dist. If using branch-based hosting instead, refresh the static copy after each build with `cp -R dist/. .` and commit the generated pages and images as well.
