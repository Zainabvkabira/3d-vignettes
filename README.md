# Zainab Kabira — 3D Vignettes

A one-page portfolio showcasing 3D vignettes and offering contract 3D work for the web.
Static site (HTML/CSS/JS), no build step. Hosted free on GitHub Pages.

## Structure
- `index.html` — page markup
- `styles.css` — dark-minimal gallery theme
- `main.js` — coverflow gallery, lightbox, and the **editable vignette data** (titles, descriptions, tags)
- `media/` — web-optimised `.mp4` clips + `.jpg` posters

## Editing content
- **Your intro:** edit the `.hero__lede` paragraph in `index.html`.
- **Vignette titles / descriptions / tags:** edit the `VIGNETTES` array at the top of `main.js`.
- **Rates:** edit the `.tiers` section in `index.html`.
- One clip (`untitled-2025`) is a placeholder title — rename it in `main.js`.

## Running locally
```bash
python3 -m http.server 8848
# open http://localhost:8848
```
