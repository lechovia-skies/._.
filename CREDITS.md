# Credits

Lechovia Skies uses these free-license assets and the owner's own aircraft models. The files live in
`src/client/assets/`; `tools/fetch-assets.ts` records exactly how each photo was obtained, and
`tools/prepare-models.ts` how each model was processed.

| Asset | Source | Author | License |
|---|---|---|---|
| Satellite images `sat-forest.jpg`, `sat-mountain.jpg` (Sentinel-2 cloudless 2017; `sat-farmland.jpg` until revision 50) | https://s2maps.eu | EOX IT Services GmbH | [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/) |
| Close-up ground materials `ground/*.jpg` (grass, soil, forest floor, rock, sand, with normal maps), since revision 45; tree crowns seen from above (`canopy`), since revision 48 | Drawn from seeded noise by `tools/make-ground-textures.ts` | Lechovia Skies | The game's own |
| Water normal map `waternormals.jpg` | https://github.com/mrdoob/three.js (`examples/textures`, r186) | three.js authors | [MIT](https://github.com/mrdoob/three.js/blob/dev/LICENSE) |
| Aircraft models `models/shade.glb` (F-35A-inspired, flown as the Shade) and `models/prizrak.glb` (Su-57-inspired, flown as the Prizrak), simplified, re-oriented and with resized textures by `tools/prepare-models.ts` | Generated with Tripo (https://www.tripo3d.ai) | Hiroto Matsui (project owner) | The owner's generated models; Tripo's terms of service apply |
| Aircraft model `models/warthog.glb` (A-10-inspired, flown as the A-10C), re-oriented, given three levels of detail and with resized textures by `tools/prepare-models.ts` | Generated with Tripo (https://www.tripo3d.ai) | Hiroto Matsui (project owner) | The owner's generated model; Tripo's terms of service apply |
| Aircraft model `models/cub.glb` (An-12-inspired, flown as the An-12), re-oriented, with its propeller blades cut out (drawn as turning discs in the game), given three levels of detail and with resized textures by `tools/prepare-models.ts` | Generated with Tripo (https://www.tripo3d.ai) | Hiroto Matsui (project owner) | The owner's generated model; Tripo's terms of service apply |
| Soundtrack `public/audio/life-in-the-danger-zone.mp3` ("Life in the Danger Zone", hybrid trailer music; re-encoded at 128 kbps), chosen by the owner | Pixabay (file 304406) | DJARTMUSIC | Pixabay Content License (no attribution required; credited anyway) |
| three.js library | https://threejs.org | three.js authors | MIT |
| Trystero (`@trystero-p2p/core`, `nostr`, `ws-relay`): browsers finding each other for online play, over WebRTC | https://github.com/dmotz/trystero | Dan Motzenbecker | MIT |
| noble-secp256k1 (bundled by Trystero's Nostr strategy) | https://github.com/paulmillr/noble-secp256k1 | Paul Miller | MIT |
| Display font Rajdhani (Latin subset, weights 600 and 700), bundled from the `@fontsource/rajdhani` package | https://fonts.google.com/specimen/Rajdhani | Indian Type Foundry | [SIL Open Font License 1.1](https://openfontlicense.org) (full text: `node_modules/@fontsource/rajdhani/LICENSE`) |

Satellite imagery attribution, as required by CC BY 4.0:

> Sentinel-2 cloudless – https://s2maps.eu by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2017)

The satellite images are unmodified exports of two areas: Puszcza Notecka forest and the High Tatras (until revision 50
also farmland near Hrubieszów, Lublin Upland, whose colours the field systems' crops still follow). They are used only
as tiled surface textures on the game's fictional map.
