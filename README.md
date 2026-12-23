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
- A lazy-loaded OpenStreetMap/Leaflet place map for all nine cities with a sourced landmark, park, café, and station in each; region, city, and place-type filters; addresses, coordinates, source links, checked dates, and open-in-maps actions.
- Save named stops and build a changeable walking/transit sequence that opens each leg in Google Maps for current, date-specific route details. The site does not claim live transit times.
- Synchronize itineraries, saved places, checklist, currency, and budget across devices through an existing shared link. Local edits are kept in a retryable outbox during short connection losses; the server uses revision-checked updates and merges simultaneous route, stop, and checklist additions. Shared links grant anyone who has the link access to that collection.
- Practical guide topics covering trains, IC cards, rail passes, stays, connectivity, etiquette, phrases, and costs.
- Culture biographies connected to related cities and films, with a link to the official Ghibli Museum site.
- A seven-film anime selection with individual AnimeGo title links.
- A multilingual, multi-user community with five discussion rooms, public posts, likes, live room messages, email magic-link authentication, editable display names, and a private report flow. Profiles, posts, and room messages are public; members can delete their own content. Reports are visible only to the reporting user in the app and project administrators in Supabase.
- Editable currency conversion and persistent checklist.
- A lazy, lightweight Three.js torii and Fuji scene with a CSS fallback.
- Reduced motion styles, responsive mobile navigation, image captions, keyboard support, and search.
- A small same-origin offline app shell. Saved local routes, verified addresses, and guide text remain available offline; OSM tiles and live schedules are never advertised or cached for offline use.

The design uses remotely hosted photographs, AnimeGo poster images, Google Fonts, and Three.js from jsDelivr. The site remains usable without the 3D module; the art-directed fallback scene is shown instead.

## Shared trip storage

Shared collections use the existing Supabase project. The `nippon_trip_shares` table has RLS enabled and grants no direct browser access. The `trip-share` Edge Function checks the project publishable key, validates a compact trip payload, and accesses the table with a server-side key. Links are bearer links: anyone with a collection URL can view and edit that collection. Unchanged collections expire after 180 days. The browser refreshes shared state every 15 seconds and when it returns to the tab.

The named venue, address, and published-hours sources in `destination-data.js` and `city-places.js` were reviewed on 2026-12-23. Check linked official pages again for future schedule changes. The map uses OpenStreetMap data and its publicly hosted tiles, with attribution visible in the map.

