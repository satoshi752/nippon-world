# NIPPON WORLD 日本

An editorial, multilingual Japan discovery experience built with semantic HTML, CSS, and lightweight JavaScript modules.

## Preview

With Node.js installed, start the included static preview server from this folder:

```powershell
node preview-server.cjs
```

Then open `http://127.0.0.1:4173`.

## Included interactions

- Russian, English, and Japanese interface with saved language preference.
- Seasonal recommendations, interactive city map, historical timeline, and food gallery.
- City guides for nine destinations with neighbourhoods, a day route, seasonal advice, quieter places, verified addresses, current published visitor hours, and official sources with review dates.
- Open named route stops in maps for live public transport directions; search nearby cafés, stations, parks, and attractions without hardcoding changing hours.
- Save individual route stops and synchronize the itinerary, checklist, currency, and budget across devices through a private shared link.
- Practical guide topics covering trains, IC cards, rail passes, stays, connectivity, etiquette, phrases, and costs.
- Culture biographies connected to related cities and films, with a link to the official Ghibli Museum site.
- A seven-film anime selection with individual AnimeGo title links.
- Editable currency conversion and persistent checklist.
- A lazy, lightweight Three.js torii and Fuji scene with a CSS fallback.
- Reduced motion styles, responsive mobile navigation, image captions, keyboard support, and search.

The design uses remotely hosted photographs, AnimeGo poster images, Google Fonts, and Three.js from jsDelivr. The site remains usable without the 3D module; the art-directed fallback scene is shown instead.

## Shared trip storage

Shared collections use the existing Supabase project. The `nippon_trip_shares` table has RLS enabled and grants no direct browser access. The `trip-share` Edge Function checks the project publishable key, validates a compact trip payload, and accesses the table with a server-side key. Links are bearer links: anyone with a collection URL can view and edit that collection. Unchanged collections expire after 180 days. The browser refreshes shared state every 15 seconds and when it returns to the tab.

The official destination facts in `destination-data.js` were checked on 2026-12-23. Always use each linked official venue page for later schedule changes.

