# HazeMaze

**Drag a slider and watch the fog vanish: HazeMaze puts hazy photos and their dehazed output side by side, pixel-aligned.**

Live: **[shravanrevanna.me/HazeMaze-Website](http://shravanrevanna.me/HazeMaze-Website/)**

![HazeMaze before/after slider](docs/screenshot.jpg)

## What it does

HazeMaze is the showcase site for an image-dehazing project. Each card stacks a hazy input photo on top of its dehazed output. Drag the divider and the haze wipes away in real time, so you judge the result yourself, edge by edge.

## Why it's cool

- **You see it, you don't take our word for it.** A wipe slider is the most honest way to show image restoration. Every pixel of the input sits directly over the same pixel of the output.
- **Mouse and touch.** It drags smoothly on desktop and phones and clamps at the edges.
- **Zero build step.** Plain HTML, CSS and about 70 lines of JS. GitHub Pages serves it straight from `main`.
- **Add a result in one line.** Drop two images in `images/` and add a `{ inputSrc, outputSrc, name }` entry. The page builds the slider for you.

## How it works

```mermaid
flowchart LR
  A[imagePairs array in index.html] --> B[builds one slider card per pair]
  B --> C[output image at the bottom, input image in a .resize layer on top]
  C --> D[script.js drags: mouse or touch moves .divider]
  D --> E[.resize width follows the divider, revealing the dehazed output]
```

1. `index.html` holds an `imagePairs` array and turns each pair into a `.comparison-slider` card.
2. The dehazed output fills the card. The hazy input sits in a `.resize` layer on top of it, and `script.js` sizes that layer to the card.
3. `drags()` listens for `mousedown` and `touchstart` on the divider. It tracks the pointer, clamps it inside the card, and sets the divider position and the `.resize` width as a percentage, so the slider stays correct when the window resizes.

## Quickstart

```bash
git clone https://github.com/myselfshravan/HazeMaze-Website.git
cd HazeMaze-Website
python3 -m http.server 8000      # open http://localhost:8000
```

Add your own result:

```js
// index.html -> imagePairs
{ inputSrc: "images/42_hazy.png", outputSrc: "images/42_hazy_dehazed.png", name: "Image 5" },
```

Run the checks (Node 18 or newer, no install):

```bash
node --check script.js
node --test tests/site.test.mjs   # every image pair exists, assets are wired, page is mobile-ready
```

## Tech stack

HTML5 · CSS3 · JavaScript and jQuery 3 · Node's built-in test runner · GitHub Actions · GitHub Pages

## Credits

The drag-slider logic is adapted from [Ege Görgülü's CodePen](https://codepen.io/bamf/pen/jEpxOX).
