# Wayfare

[Open the travel video editor](https://dumax315.github.io/wayfare/)

Turn a list of places into a downloadable animated globe. Wayfare is a static React and TypeScript site. Three.js draws the globe, Canvas adds labels and paths, and WebCodecs and Mediabunny encode the finished video on the visitor’s device.

## Make a video

1. Open the itinerary menu and choose **Clear itinerary** to start fresh, or click a sample city to edit it. Search cities and IATA airport codes. For other places type a name and decimal coordinates such as `Mt Fuji @ 35.36,138.73`.
2. Set the transport between stops and optionally add arrival dates. Drag the grip to reorder stops or click it to move one step. The list order determines playback. Dates are captions.
3. New projects open in 9:16 portrait for Instagram Reels. Choose portrait, landscape or square and a duration from 5 to 60 seconds in five-second steps. Use **Customize** to change local zoom, 3D terrain, line color, labels and the half-second end card. Dragging the globe changes the inspection view only.
4. Press play, then **Export video → Create video**. Keep the tab open until you can click **Download**. Choose 720p on lower-memory devices. Downloads are silent, 30 fps, up to 1080p. MP4/H.264 is preferred, with WebM fallback when supported.

## GPS coordinates

Choose **Add stop → GPS coordinates** or edit a stop to paste a decimal pair from a map. Latitude comes first. South and west are negative. Add an optional label and two-letter country code to control the name and flag. If you omit the label, the marker reads “GPS pin”.

When pasting an itinerary, put coordinates in the place field. These formats also work in search.

```text
| SFO, US | Start
| 16th St. Mission, US @ 37.765062, -122.419694 | Train
| 37.77004, -122.38879 | Bike | 0.75x
```

Explicit coordinates override place search on that row. If a name has no match in the index, you can reuse an earlier custom point in the same import by repeating its name and country. **View as text** includes the coordinates of custom stops, so review the text before sharing. The editor does no external geocoding.

## Leg speeds

Use the multiplier beside each transport mode. The default is 1×. Slower speeds give a leg more time within the chosen video duration. At equal distances, a 0.5× leg takes about twice as long as a 1× leg. The editor shows the resulting time next to each selector. Very short legs display a frame count. Every leg gets at least one frame.

Speeds are relative. To slow down the entire route or change the length of a single-leg trip, change the video duration. You can also add an optional fourth field when pasting text, such as `2026-05-06 | London, GB | Flight | 1.5x`. Changing a stop keeps its speed, and copying the route as text includes non-default speeds.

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

No database, background queue, VPS, hosted rendering or metered API is required. This site needs WebGL 2, a secure context (HTTPS or localhost) and a compatible WebCodecs encoder. Playback and export speed depend on the device. The project supports up to 120 stops. Exact coverage varies by city and airport. Small settlements and trail sections use representative points. For a precise point use decimal coordinates.

## Driving routes

Select **Drive** on the destination row. When stops are at least 25 km apart in a straight line, Wayfare looks for a plausible highway route in the browser. **Roads** means the car, route line, camera and distance counter follow the estimated route in preview and export. **Direct** means the trip is short, the road file was unavailable or the planner found no suitable connection. Other modes use great-circle arcs.

The browser downloads a 3.7 MB world road network on the first eligible drive. A web worker searches it locally, favoring major highways and joining each pin to a nearby road. The network simplifies bends and junctions, omits many local roads and ignores one-way restrictions, closures and traffic. Use it for animation only.

The built graph is included in the repository. To regenerate it, install NumPy, SciPy, Shapely 2 and pyshp in Python 3, download [Natural Earth Roads](https://naturalearth.s3.amazonaws.com/10m_cultural/ne_10m_roads.zip) and run `python scripts/build-roads.py path/to/ne_10m_roads.zip` from the repository root.

## Camera and elevation

Short trips open on a local view. During playback and export, the camera follows the route and tilts toward the landscape as it gets closer. **Customize → Local zoom** offers Wide, Close (default) and Extra close. Disable **3D terrain** for a top-down view. The camera anticipates scale changes across the full timeline and eases the pan and zoom through consecutive stops. On short timelines, isolated local legs may stay wider to keep transitions smooth.

The terrain renderer displaces a Three.js grid using elevation data. The route, icons and place markers are projected into that view. Vertical relief is exaggerated for readability. Terrain is illustrative.

The app serves its own elevation tiles. The global layer uses [NOAA ETOPO 2022](https://www.ncei.noaa.gov/products/etopo-global-relief-model) at 60 arc seconds, about 1.85 km north to south. The Kii Peninsula and Alishan have regional elevation grids at roughly 60 m and higher-detail Sentinel imagery. San Francisco Bay has a roughly 30 m elevation grid and three levels of imagery. A compressed outer mosaic covers the horizon in tilted views. The central Bay uses a sharper satellite layer, and central San Francisco adds aerial imagery at roughly 4 m per pixel for close-ups. Local detail varies, especially on very short legs outside those regions. Preview and export share the same renderer. Up to eight 30° tiles with 4° margins are loaded per itinerary, plus any applicable regional layers. Other locations use the coarser global grid. If elevation data is unavailable, the map still zooms using the satellite layer.

For trips around the Great Lakes, the eastern US and East Asia, the camera blends in regional Blue Marble imagery before it reaches the local terrain. Lake Erie, Taiwan and Kansai have another layer at roughly 170 m per pixel. Zoom, distance from the edge of a map and the camera position control the blend. The five additional files total 4.26 MB. Only nearby layers load, and a missing file falls back to the underlying map.

The four Bay Area files total about 8.8 MB, including 0.91 MB for the outer mosaic. They load only for nearby trips, with the aerial file reserved for short legs around San Francisco. Both the preview and export use the same bundled files. No external tile service or API key is needed at runtime.

## Privacy

The editor stores the current stops and preferences in this browser’s local storage. Clear the itinerary or remove site data on a shared device. Generated files are created in memory. All static resources, including the global place index, fonts and flags, are served by the same host. Requests for flags and terrain files can reveal country codes and broad geographic regions to the host. Wayfare sends no route, typed query or video to an application server. Any notes you independently share with a separate AI assistant are subject to that service’s practices.

## Credits

- [Natural Earth 1:10m Roads](https://www.naturalearthdata.com/downloads/10m-cultural-vectors/roads/), public domain, simplified and converted to a highway graph.
- [NASA Earth Observatory Blue Marble](https://science.nasa.gov/earth/earth-observatory/blue-marble-next-generation/base-topography-bathymetry/) imagery, resized for the browser. Cloud mask derived from the [Three.js planet texture](https://threejs.org/examples/textures/planets/earth_clouds_1024.png).
- [GeoNames cities15000](https://download.geonames.org/export/dump/) under [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/), filtered, reordered and rounded for local search. Airport data adapted from [OurAirports](https://ourairports.com/data/), public domain.
- Regional points include adapted station locations from [MLIT Japan railway data](https://nlftp.mlit.go.jp/ksj/gml/datalist/KsjTmplt-N02-2025.html) (CC BY 4.0). See [regional credits](public/notices.txt).
- [ESA WorldCover Sentinel-2 annual composites](https://esa-worldcover.org/en/data-access), resampled and color mapped for Lake Erie, Taiwan and Kansai. © ESA WorldCover project 2021 / Contains modified Copernicus Sentinel data (2021) processed by ESA WorldCover consortium. [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/).
- San Francisco imagery from [USDA and USGS The National Map](https://www.usgs.gov/faqs/what-are-base-map-services-or-urls-used-national-map). Regional satellite mosaics contain modified Copernicus Sentinel data (2026). See [map credits](public/notices.txt).
- [Flag Icons](https://github.com/lipis/flag-icons) under the MIT license. See [flag license](public/flags/LICENSE.txt).
- Inter and Manrope fonts, Lucide icons, React, Three.js and Mediabunny. See [third-party notices](public/notices.txt). The unmodified Mediabunny package is available as [source](https://github.com/Vanilagy/mediabunny).
