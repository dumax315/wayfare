# Wayfare

[Open the travel video editor](https://dumax315.github.io/wayfare/)

Turn a list of places into a downloadable animated globe. Wayfare is a static React and TypeScript site. Three.js draws the globe, Canvas adds labels and paths, and WebCodecs and Mediabunny encode the finished video on the visitor’s device.

## Make a video

1. Open the itinerary menu and choose **Clear itinerary** to start fresh, or click a sample city to edit it. Search cities and IATA airport codes. For other places type a name and decimal coordinates such as `Mt Fuji @ 35.36,138.73`.
2. Set the transport between stops and optionally add arrival dates. Drag the grip to reorder stops or click it to move one step. The list order determines playback. Dates are captions.
3. Choose landscape, portrait or square and a duration from 5 to 30 seconds. Use **Customize** to change the line color, labels and half-second end card. Dragging the globe changes the inspection view only.
4. Press play, then **Export video → Create video**. Keep the tab open until you can click **Download**. Choose 720p on lower-memory devices. Downloads are silent, 30 fps, up to 1080p. MP4/H.264 is preferred, with WebM fallback when supported.

## Text and AI import

Paste a route like `JFK → London → Rome → Cairo` or use one stop per line.

```text
2026-05-03 | New York, US | Start
2026-05-06 | London, GB | Flight
2026-05-10 | Rome, IT | Flight
2026-05-14 | Cairo, EG | Flight
```

Airport codes work alone or with their country (for example `JFK, US`). Markdown escapes on pipes and line endings are accepted. Leave a date blank by keeping the first pipe. Modes are Flight, Train, Drive, Hike, Ferry, Bus and Bike. For each leg, the mode goes on the destination row. **Get AI prompt** provides instructions and an example for a separate assistant. No API key or AI service is connected. Review any ambiguous place names and matches. You can copy your itinerary from **View as text** to take it to another browser.

## Development

Use Node 22.18+ or a current Node LTS and npm.

```sh
npm ci
npm test
npm run dev
```

Run `npm run build` and serve `dist/` from a static HTTPS host. `npm run preview` serves the production build locally. Relative asset paths support deployment under a repository subpath. Maintainers with push access can publish the built files to the gh-pages branch with `npm run deploy`. Configure GitHub Pages to serve that branch from its root.

No database, background queue, VPS, hosted rendering or metered API is required. This site needs WebGL 2, a secure context (HTTPS or localhost) and a compatible WebCodecs encoder. Playback and export speed depend on the device. The project supports up to 120 stops. Route lines show direct great-circle approximations even for ground travel. They are not directions. Exact coverage varies by city and airport. Small settlements and trail sections use representative points. For a precise point use decimal coordinates.

## Privacy

The editor stores the current stops and preferences in this browser’s local storage. Clear the itinerary or remove site data on a shared device. Generated files are created in memory. All static resources, including the global place index, fonts and flags, are served by the same host. Country flag image requests can reveal a country code to the host. Wayfare sends no route, typed query or video to an application server. Any notes you independently share with a separate AI assistant are subject to that service’s practices.

## Credits

- [NASA Earth Observatory Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/) imagery, resized for the browser. Cloud mask derived from the [Three.js planet texture](https://threejs.org/examples/textures/planets/earth_clouds_1024.png).
- [GeoNames cities15000](https://download.geonames.org/export/dump/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), filtered, reordered and rounded for local search. Airport data adapted from [OurAirports](https://ourairports.com/data/), public domain.
- Regional points include adapted station locations from [MLIT Japan railway data](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html) (CC BY 4.0). See [regional credits](public/notices.txt).
- [Flag Icons](https://github.com/lipis/flag-icons) under the MIT license. See [flag license](public/flags/LICENSE.txt).
- Inter and Manrope fonts, Lucide icons, React, Three.js and Mediabunny. See [third-party notices](public/notices.txt). The unmodified Mediabunny package is available as [source](https://github.com/Vanilagy/mediabunny).
