# Save / Share Button UI Upgrade — Runnable Project

Recreation of the uploaded **“SAVE / SHARE BUTTON UI UPGRADE — HTML | CSS | JS”** video.

## Video UI recreated

### Basic Button UI
- Compact white rounded panel.
- Green Save button with bookmark icon.
- Blue Share button with share-nodes icon.
- Save toggles between “Save” and “Saved”.

### Premium Button UI
- Soft pale-green panel with rounded corners.
- Green Save pill and blue Share pill.
- Gooey liquid hover layer using an SVG filter.
- Hover ripple/orbit animation.
- Green and blue gradient button colors.
- Saved checkmark indicator and active saved styling.
- Responsive sizing and keyboard focus styles.

## Working interactions
- Basic and Premium Save buttons toggle saved state.
- `aria-pressed` reflects the saved state.
- Share buttons use the browser's native share sheet when available.
- If native sharing is unavailable, the page URL is copied when clipboard access is available.
- Status text reports the action.

## Readable source code transcribed from the video

### HTML (visible structure)

```html
<div class="button-group">
  <article class="panel premium-panel">
    <div class="premium-actions">
      <button class="premium-btn save-premium">
        <span class="gooey-liquid"></span>
        <span class="orbit"></span>
        <span class="premium-icon"></span>
        <span class="premium-label">Save</span>
        <span class="saved-check"></span>
      </button>
      <button class="share-premium"></button>
    </div>
  </article>
</div>
```

### CSS (legible on-screen portions)

```css
.save-premium {
  --button-color: #16845b;
  --button-light: #39ae7e;
}

.share-premium {
  --button-color: #216bd7;
  --button-light: #59a0ff;
}

.gooey-liquid {
  filter: url(#gooey-filter);
}

.gooey-liquid::before {
  background: linear-gradient(
    135deg,
    var(--button-light),
    var(--button-color)
  );
}

.premium-btn:hover .gooey-liquid::before {
  animation: gooey-pill .55s cubic-bezier(.22, 1, .36, 1) forwards;
}

.premium-btn:hover .orbit {
  animation: share-ripple;
}
```

### JavaScript (legible on-screen portion)

```js
premiumSaveBtn.addEventListener("click", () => {
  const isSaved = premiumSaveBtn.classList.toggle("is-saved");
  premiumSaveBtn.setAttribute("aria-pressed", isSaved);
  premiumSaveBtn.querySelector(".premium-label").textContent =
    isSaved ? "Saved" : "Save";
});
```

The visible code uses a gooey SVG filter, liquid hover animation, orbit ripple, and a saved-state toggle. The project preserves the legible source fragments; supporting HTML, CSS and JavaScript are completed/reconstructed for a standalone working demo.

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Open `http://localhost:8000`.

## Project structure

```text
save-share-button-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

This is a runnable recreation based on the visible UI and readable code fragments, not a byte-for-byte extraction of the creator's complete original source project.
