# Lighthouse Performance Optimization Audit

**Author:** Satadru Nayak | **Date:** December 19, 2026  
**Live Site:** https://satadrunayak.github.io/lighthouse-optimization/  
**Audit Tool:** Google Lighthouse (Mobile, Navigation Mode)

---

## Before vs. After Lighthouse Scores

| Category | Before | After | Improvement |
| :--- | :---: | :---: | :---: |
| **Performance** | 78 | **94** | **+16** |
| **Accessibility** | 72 | **100** | **+28** |
| **Best Practices** | 96 | **96** | — |
| **SEO** | 73 | **100** | **+27** |

### Before Optimization
![Lighthouse Before Scores](before.png)

### After Optimization
![Lighthouse After Scores](after.png)

---

## Top 10 Issues Fixed

### Images
1. **Resized & Converted to Modern Formats (WebP):** Replaced oversized `2400×1400` and `1800×1200` JPEGs with right-sized WebP images (`900×525` hero and `450×300` cards) to cut payload size and speed up Largest Contentful Paint (LCP).
2. **Added Explicit `width` and `height` Attributes:** Defined image dimensions in HTML so the browser reserves space before images load, preventing Cumulative Layout Shift (CLS).
3. **Prioritized Hero & Lazy-Loaded Offscreen Images:** Added `fetchpriority="high"` to the hero image and `loading="lazy"` to below-the-fold card images so critical content loads first.

### Fonts
4. **Added `preconnect` Hints for Google Fonts:** Added `<link rel="preconnect">` for `fonts.googleapis.com` and `fonts.gstatic.com` to establish early network connections.
5. **Trimmed Unused Fonts & Enabled `display=swap`:** Removed the unused `Playfair Display` family and extra font weights, keeping only `Montserrat` (400 & 700) with `display=swap` to avoid invisible text during font loading.

### Scripts
6. **Deferred Non-Blocking JavaScript:** Added the `defer` attribute to `heavy.js` and removed the synchronous main-thread blocking loop, moving initialization into a `window` `load` listener.

### Caching & Mobile Viewport
7. **Configured Mobile Viewport & Static Structure:** Added `<meta name="viewport" content="width=device-width, initial-scale=1.0">` and kept assets static and lightweight for fast repeat loads.

### Accessibility & SEO
8. **Added Document Language & Meta Description:** Added `lang="en"` to `<html>` and a descriptive `<meta name="description">` tag for search engines and screen readers.
9. **Fixed Missing `alt` Text & Low Color Contrast:** Added meaningful `alt` attributes to every image and brightened `.muted` header text (`#cbd5e1` on `#0f172a`) to meet WCAG contrast ratios.
10. **Replaced Generic Link Text:** Changed `"Click here"` and `"Read more"` to descriptive anchor text (`"Explore the Cloud Hosting Guide"` and `"View the Website Speed Audit"`).
