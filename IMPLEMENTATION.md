# Implementation Guide

<!-- Author: Molla Samser | https://rskworld.in | 2026 -->

Step-by-step guide to use the CSS Animation Gallery in your project.

---

## 1. Get the Files

- Download the project (e.g. as a zip) or clone the repo.
- You need at least **styles.css** for components to work.
- Optional: **copy.js** (for Copy buttons), **app.js** (for smooth scroll, back-to-top, click-to-animate).

---

## 2. Link the CSS

In your HTML `<head>`:

```html
<link rel="stylesheet" href="path/to/styles.css">
```

Replace `path/to/` with the actual path to `styles.css` in your project.

---

## 3. Copy Component HTML

1. Open **index.html** in a browser (or the live demo on rskworld.in).
2. Find the component you want (Loading, Hover, Keyframes, Transitions, Effects, Buttons, Text, Advanced, or Interactive).
3. Click **Copy code** next to that component.
4. Paste the HTML into your page where you want the animation to appear.

Example — adding a spinner:

```html
<div class="spinner"></div>
```

Example — adding a hover card:

```html
<div class="hover-scale card card-mini">
  <div class="card-inner">Hover me</div>
</div>
```

No JavaScript is required for the animations themselves.

---

## 4. Optional: Copy Button on Your Site

If you are hosting the gallery (or a similar docs page) and want “Copy code” to work:

```html
<script src="path/to/copy.js"></script>
```

Place it before `</body>`.

---

## 5. Optional: App Enhancements

For smooth scroll, back-to-top button, nav highlight, and “click to animate” behavior, include:

```html
<script src="path/to/copy.js"></script>
<script src="path/to/app.js"></script>
```

- **Smooth scroll:** applies to all `#anchor` links (e.g. quick nav).
- **Back-to-top:** show/hide and scroll for `#back-to-top`.
- **Nav highlight:** add `.active` to the link matching the current section (use class `.quick-nav a` and sections with `id`).
- **Click to animate:** elements with `data-animate-on-click` and `data-animate-duration` get a one-shot animation on click.

---

## 6. Customization

- **Colors:** edit CSS variables in `styles.css` (`:root`):
  - `--primary`, `--primary-dark`, `--accent`
  - `--bg-dark`, `--bg-card`, `--text`, `--text-muted`
- **Timing:** adjust `--transition-fast`, `--transition-normal`, `--transition-slow` or animation durations in keyframes.
- **Sizes:** change `padding`, `font-size`, or dimensions on the component classes.

---

## 7. Browser Support

- Modern browsers that support CSS3 animations, transitions, and transforms.
- **Glassmorphism** uses `backdrop-filter` — check support if targeting older browsers.
- **Conic gradients** and **mask** are used in some advanced components — test in your target browsers.

---

## Quick Checklist

- [ ] Add `<link rel="stylesheet" href="...styles.css">` in `<head>`
- [ ] Copy the component HTML from the demo and paste into your page
- [ ] (Optional) Add `copy.js` if you need Copy buttons
- [ ] (Optional) Add `app.js` if you need smooth scroll, back-to-top, or click-to-animate

---

© 2026 rskworld.in — Free Programming Resources & Source Code
