# NIPPON WORLD 日本

An editorial, multilingual Japan discovery experience built with semantic HTML, CSS, and lightweight JavaScript modules.

## Preview

With Node.js installed, start the included static preview server from this folder:

```powershell
node preview-server.cjs
```

Then open `http://127.0.0.1:4173`.

## Included interactions

- Russian, English, and Japanese interface with saved language preference, including the culture and anime features.
- Seasonal recommendations, city and region map, timeline, and food gallery.
- An editorial culture section with illustrated biographies of Murasaki Shikibu, Natsume Sōseki, Haruki Murakami, and Hayao Miyazaki.
- A seven-film anime selection with individual AnimeGo title links.
- Saved trip itinerary, editable currency conversion, and persistent checklist.
- A lazy, lightweight Three.js torii and Fuji scene with a CSS fallback.
- Reduced motion styles, responsive mobile navigation, image captions, keyboard support, and search.

The design uses remotely hosted photographs, AnimeGo poster images, Google Fonts, and Three.js from jsDelivr. The site remains usable without the 3D module; the art-directed fallback scene is shown instead.

Before public deployment, replace the reserved `.example` host in `robots.txt` and `sitemap.xml` with the final domain.

