# Lechovia Skies — Design Spec (revision 54)

- **Date:** 2026-09-29
- **Status:** Approved.
  - Revision 2 incorporated the owner's project brief, which supersedes revision 1 where they differ.
  - Revision 3 adds the public-website roadmap approved on 2026-09-29 (§24), a new milestone M1c, the current key
    bindings (§15.3), and the photo scenery from `2026-09-29-realistic-graphics-design.md`.
  - Revision 4 applies the owner's feedback after playing M1b: the game is always third-person (§15.1), and the start
    menu becomes a minimal title screen over a live 3D background (§15.5).
  - Revision 5 (2026-09-30) applies the owner's second round of feedback: smoother handling (§9.2), enemies and missiles
    that stay visible (§15.2, §15.4), and missiles that a well-timed hard break can beat (§10.2).
  - Revision 6 (2026-09-30) adds the owner's Strike mode: Russia bombs three ground targets while the USA defends
    them, with limited aircraft per team (§13.1). It brings an abstract free-fall bomb (§10.4), ground targets (§11),
    strike AI (§14), strike HUD and title-screen mission choice (§15), and milestone M1d (§20).
  - Revision 7 (2026-10-01): the Kestrel and the Kobchik use the owner's own 3D models instead of the generated ones
    (§9.1, §15.4, §22).
  - Revision 8 (2026-10-01): milestone M1c "Website basics" is specified in detail as built: the Training mode
    (§13.2), the gamepad layout (§15.3), graphics presets with Auto (§15.4) and the settings screen (§15.5). Plan:
    `docs/superpowers/plans/2026-10-01-m1c-website-basics.md`.
  - Revision 9 (2026-10-01): milestone M2 "Multiplayer" as built (§7, §16, §17, §19, §20, §24). The dev server
    passes `/ws` and `/api` on to the game server instead of running inside it; the room travels in the hello message;
    a pilot's jet sets their team; Strike online gives each team 4 aircraft per pilot; the deploy smoke test drives two
    headless pilots over real WebSockets instead of a browser. Plan: `docs/superpowers/plans/2026-10-01-m2-multiplayer.md`.
  - Revision 10 (2026-10-01): milestone M3 "Roster & weapons" as built (§9, §10, §13.1, §15, §19, §20, §22). The
    owner's models move to the jets they depict (F-35A → Shade, Su-57 → Prizrak); the balance pass changes some
    numbers in §9.3; the tournament runs 100 seeds; Strike lasts 9 minutes now that defenders carry Lances. Plan:
    `docs/superpowers/plans/2026-10-01-m3-roster-weapons.md`.
  - Revision 11 (2026-10-01): milestone M4 "World" as built (§2, §8, §10.3, §12.3, §13, §15, §18, §19, §20). Dogfight
    and Free Flight fly over Lechovia; Strike and Training keep the Test Range. The photographed sky gives way to a
    computed sky that follows the time of day and the weather. Runway starts are the player's choice; bots start in
    the air; there is still no landing. Protocol 3 carries the room's map, weather and clock. Plan:
    `docs/superpowers/plans/2026-10-01-m4-world.md`.
  - Revision 12 (2026-10-01): milestone M5 "Modes & polish" as built (§2, §7, §10.3, §13, §14, §15, §19, §20, §24). Air
    Superiority, Team Objective (with AI-flown Sentinels and a team datalink) and Free Flight extras, offline and
    online (protocol 4); pilots per side offline; kill cam, spectating and a jet change while waiting to respawn;
    contrails, wingtip vapour, burning damage and falling wrecks; positional sound; an end-of-match summary; reduce
    flashing and colour-blind team colours. Plan: `docs/superpowers/plans/2026-10-01-m5-modes-polish.md`.
  - Revision 13 (2026-10-02): the public site deploys itself: Netlify builds the multi-file site (`dist/`) from the
    repository on every push (`netlify.toml`), replacing hand-dropped single-file builds (§24).
  - Revision 14 (2026-10-02): at the owner's request **online play is removed**: the game is single player against AI
    pilots and has no server. The server, the wire protocol, NetworkSession, the ONLINE sheet, quick chat, the version
    check, error reports and cannon lag compensation are deleted; §7, §16 and the online rows of §17 describe that code
    as it was (last in commit `a9139d5`). The site moves from Netlify to GitHub Pages: a GitHub Actions workflow tests,
    builds and publishes it after every push to `main` or a `claude/…` branch (§24).
  - Revision 15 (2026-10-02): the owner found mouse aim too quick: 100% sensitivity is now 0.0011 rad per pixel (was
    0.0022), and free look turns twice as fast per pixel as the aim, as quick as before (§15.3).
  - Revision 16 (2026-10-02): at the owner's request, fuel, wind and spins (§8, §9, §12.3, §15, §19, §23). Plan:
    `docs/superpowers/plans/2026-10-02-fuel-wind-spins.md`.
  - Revision 17 (2026-10-02): at the owner's request, career records kept in the browser (§15.5, §23): totals,
    personal bests, matches by mission and jet, the last ten matches; no account.
  - Revision 18 (2026-10-03): at the owner's request, a single-player campaign of nine missions flown in order
    (§13.6, §15.5). The wind now blows from any direction (§12.3): the front runs north–south, so the westerlies of
    revision 16 handed the western team a tailwind every match.
  - Revision 19 (2026-10-03): at the owner's request the game is renamed **Lechovia Skies** (first published as
    Contested Skies; browser storage keeps the old `contested-skies:` prefix so saved data survives), and the site
    moves to https://lechovia-skies.github.io/._./ (the owner moved the repository to a free organization
    `lechovia-skies` and named it `._.`, §24). A soundtrack chosen by the owner plays on the title screen and in
    flight (§15.5), the synthesized engine sound is gone, dusk and night are lit brighter (§12.3), the title screen
    no longer offers the weather or "Clock runs" (§15.5), and the afterburner is a glowing gas instead of an orange
    cone (§15.4). Team Objective is
    evened out between the sides (§13.4, §14): Sentinels run in a level, bank-limited turn (they used to spiral into the
    ground), start alike, lean inward at the edge; every third fighter of a team escorts, counted within the team; bots
    break off near a Sentinel; every fighter carries 4 Lances; the USA's Sentinels get 50 HP per Russian fighter.
  - Revision 20 (2026-10-03): the owner found hitting far too hard, missiles above all. The player's weapons now hit
    more easily than the AI pilots' (§10.5); the AI pilots, wingmen included, keep the plain weapons.
  - Revision 21 (2026-10-06): at the owner's request G has consequences: "G builds → the view goes red and darker →
    at its darkest the pilot blacks out → the stick stops answering and the jet crashes". Pulling harder than 7 G
    strains the pilot (§8); the view turns red and closes in (§15.2); at full strain the pilot blacks out (G-LOC) and
    the jet spirals into the ground, a death of its own (§11). AI pilots ease off before it (§14), and the balance
    tournament still passes (§9.4). The bare address lechovia-skies.github.io, and links cut short, now lead to the
    game (§24).
  - Revision 22 (2026-10-06): at the owner's request, landing and rearming (§10.6): a low, slow pass over a friendly
    runway, or the roll-out after a landing, reloads missiles, gun rounds and flares and refuels; stopped on the
    runway the jet is repaired too. The gear comes down by itself on approach (§8), the HUD points the way home and
    reads out the approach (§15.2), and the map gives the distance to every airfield you can use. The owner also
    reported the map screen "out of place"; nothing was off in a match, but Free Flight pulled a click near the edge
    of the map back into the combat area, so you flew from somewhere else: Free Flight now opens the whole map
    (§13.5).
  - Revision 23 (2026-10-06): the owner saw the scenery come out in front of the jet now and then. The chase camera
    never looked at the ground: 30 m behind a jet flying low over hills it could sit inside a slope, or behind a ridge
    the jet had just cleared, so the ground covered the jet. It now keeps clear of the ground (§15.1).
  - Revision 24 (2026-10-06): at the owner's request ("about five seconds of a really cool loading screen before the
    title screen"), the page opens on five seconds of gun-camera footage while the scenery and jets load (§15.5).
  - Revision 25 (2026-10-07): the owner saw clouds come out in front of the jet now and then, flying above them. Over
    cumulus the cloud billboards draw correctly in front of and behind the jet, so the fixes are to what moves the
    view: a frame step that could run backwards (its timestamp earlier than the clock read at the start or on resuming)
    grew the camera shake past its cap and swung the camera tens of degrees off the jet; the white-out went by where
    the camera was, so a camera trailing into a cloud top whitened the view of a jet above it; and an overcast deck,
    one quad 400 km across, failed to hide what lay beyond it from just under it, and a camera behind a jet skimming
    its top dipped through it (§12.3, §15.1). The opening now pauses only while the tab is hidden (§15.5).
  - Revision 26 (2026-10-07): six requests from the owner. Fullscreen from the title screen and the pause menu
    (§15.5). A runway start put the player in the left lane; a team's first jet now stands on the centre line (§13).
    Pilot levels from the career records open the jets one at a time (§15.5). The way home shows from 40 gun rounds
    left (§15.2). With a runway start the AI pilots start on their runways too and take off with the player, then come
    back in the air (§13, §14). The map screen has a compass rose and N, E, S and W on its edges (§15.5).
  - Revision 27 (2026-10-07): at the owner's request ("really realistic Polish buildings") the towns are Polish towns:
    old towns of tenements round a market square with the town hall and a brick Gothic church, panel-block estates,
    detached houses, street villages with barns, highlander houses in the mountains, industry, the capital's palace
    tower and glass towers, and a brick castle, built from textured, merged meshes with windows that light at night
    (§12.3, §18).
  - Revision 28 (2026-10-08): at the owner's request **online play is back**, without a server: one pilot hosts a room
    in their browser and up to seven others join it with a six-letter code or an invite link, over WebRTC (§7.1). The
    rules, protocol and prediction follow M2 (§7); the World's per-aircraft flight step is shared with the prediction,
    and cannon lag compensation returns.
  - Revision 29 (2026-10-13): the owner found fullscreen hard to reach. A button in the bottom-right corner of every
    screen does it at a click (§15.5).
  - Revision 30 (2026-10-13): at the owner's request ("the types of weapons and the rounds carried exactly as in
    reality") every jet carries the real weapons of the jet it is modelled on, under their real names and in the real
    numbers (§9.2, §9.3, §10): the M61A1/M61A2, GAU-22/A and GSh-30-1 guns with their real magazines; AIM-9X,
    AIM-120D, R-73, R-74M2, R-27R, R-77-1, R-77M and R-37M missiles, each with its own character (seeker, guidance,
    reach, warhead); flares and chaff counted apart; the FAB-500M-62 in Strike, in each jet's real strike load. The
    jets keep their fictional names. Keys 1 and 2 step through a jet's infrared and radar missiles (§15.3); the HUD and
    the title screen show the loads by name (§15.2, §15.5). Team Objective drops its one Lance load for all (§13.4),
    online play moves to protocol 6 (§7.1), AI pilots pull out of a dive with the power off (§14), and the balance
    tournament runs 300 seeds (§9.4).
  - Revision 31 (2026-10-16): the owner sent pictures of the real types (F-22, F-15C, F-16C, Su-35S, Su-30SM,
    MiG-29) and chose to have the six generated jets look like them (§15.4, §22). Each is drawn from its real three
    views, in its real paint: the Su-35S and Su-30SM in their blue camouflage with white radomes, the MiG-29 in
    hard-edged two-tone grey, the US jets in their greys; red stars and bort numbers ("07", "02", "29") on the Russian
    jets, the subdued star-and-bar and real unit tail codes ("FF", "LN", "SW") on the US ones. The missiles and bombs
    of each jet's load hang where the real type carries them and go as they are fired; each type has its own landing
    gear. Flying missiles and bombs take the same shapes. The F-35A and Su-57 keep the owner's models.
  - Revision 32 (2026-10-16): three requests from the owner (§7.1, §15.5). Online, a pilot without a name is asked
    for one in the middle of the screen, and the name is carried over from then on (it can still be changed). The
    host sets the room on two pages, Room and World (map, start, time of day). And money: matches pay credits for
    kills, Sentinels and wins; a jet shot down is damaged and, after three times, grounded until it is repaired;
    levels make jets available to develop, and developing one costs credits (the hangar).
  - Revision 33 (2026-10-19): two requests from the owner to improve online play (§7.1, §15.5). A lobby: the host
    creates a room and its code appears in big letters in the room's lobby; the others join with the code and wait
    there until the host starts the match, and everyone comes back there after each match. Pilot names: flying alone
    needs none, so the title screen no longer has a name field; the first time a pilot goes online they are asked
    for one, up to five letters (any script), and it is kept from then on.
  - Revision 34 (2026-10-19): two more requests from the owner (§15.1, §15.5). Camera views: besides the chase camera
    there is now a cockpit view (first person, inside a modelled cockpit) and two more chase distances, close and far;
    V steps through them. And the title screen is simpler: PLAY opens the match setup, which first asks Solo or
    Multiplayer and then sets the mission, the time of day, the AI pilots and the pilots per side.
  - Revision 35 (2026-10-19): the owner set the number of pilots in a match at 2 to 10 (§7.1, §15.5). The match setup
    offers 2, 4, 6, 8 or 10 pilots, the player included, half on each side (1 v 1 to 5 v 5; it offered 1 v 1, 2 v 2
    and 4 v 4 before). A room holds 10 pilots at most (8 before), and only as many as its match has seats.
  - Revision 36 (2026-10-19): the owner asked for joining a match already under way (§7.1). A pilot who joins a room
    whose match has started takes an AI pilot's place: preferably the one flying the jet the pilot chose, in that jet,
    where it is, from then on under the pilot's name (with another jet of the side, the chosen jet takes its place
    there). Protocol 8.
  - Revision 37 (2026-10-20): the owner sent a picture of the multiplayer waiting room they want (§7.1, §15.5). The
    Multiplayer screen and the room's lobby are now one layout after it: a header with the title over jets and the two
    flags; HOST / JOIN, ROOM CODE and GAME SETTINGS (steppers) on the left; GAME MODES as picture cards, AIRCRAFT seat
    by seat and one big button on the right; BACK at the foot. In the lobby the host changes the room (mode, seats, AI
    pilots, time of day) and picks the AI seats' jets; any pilot may pick a jet of the other side there and change
    sides. Protocol 9.
  - Revision 38 (2026-10-20): at the owner's request the jets take the real types' names (§9.2): the designation
    (`AircraftConfig.name`, "F-16C") wherever space is short, and with the popular or NATO name (`nickname`,
    `fullName`: "F-16C Fighting Falcon") on the title screen and the Multiplayer screen. The Sentinels are named the
    E-3G Sentry and the A-50U Mainstay. Ids, saves and the protocol are unchanged; flight models stay the game's own.
  - Revision 39 (2026-10-20): the owner sent a picture of a phone HUD and asked for touch controls for iPads and
    phones (§15.3). A touch screen gets a stick, a throttle slider with the airbrake, LOCK / MISSILE / GUN / FLARE
    round a big FIRE, the stores along the bottom (each missile type with its count and range, the gun, the bombs),
    pause, scores, map, camera view and quick chat in the top left; a drag anywhere else looks round. The HUD makes
    room: the radar moves to the top right, the kill feed and the hints under the heading. Settings: touch controls
    Auto / On / Off and the stick's climb direction.
  - Revision 40 (2026-10-20): at the owner's request no mouse cursor shows over the flight on a computer (§15.3),
    whether the game has captured the mouse or not; menus, the results and Free Flight's map bring it back. Pausing
    with P or Start frees the mouse so the menu can be clicked.
  - Revision 41 (2026-10-21): at the owner's request the title screen no longer shows the chosen jet's role and
    description under the jets; what it carries and its condition stay. (`description` stays in the data.)
  - Revision 42 (2026-10-21): the owner asked for compass directions on the radar and airplane marks (§15.2). The
    heading-up scope shows N / E / S / W just outside its rim, turning with the jet, and every aircraft on it (the
    pilot's own jet in the middle too) is a small jet seen from above, pointing the way it flies.
  - Revision 43 (2026-10-21): at the owner's request the title screen's weapons and condition lines under the jets go
    too. Only *Develop · CR …* or *Repair · CR …* shows there, when the chosen jet needs it (its tooltip holds what the
    line said); the jet buttons' badges still show each jet's price, condition or Grounded.
  - Revision 44 (2026-10-21): at the owner's request two quick taps never zoom the page on an iPad (§15.3):
    `touch-action: manipulation` on every element (menus still scroll), `none` on the touch controls and all inside.
  - Revision 45 (2026-11-11): the owner found the ground still blurred close up and asked for graphics like a modern
    game, "Fortnite level" (§15.4). Near the camera the ground now shows the game's own materials (grass, ploughed
    soil, forest floor, rock, sand) with relief, and stylized 3-D trees stand in the forests, copses and fields
    around the camera; the satellite colours are graded brighter and more vivid.
  - Revision 46 (2026-11-11): the owner asked for all three follow-ups offered after revision 45 (§15.4): sun shadows
    round the camera (trees, jets and buildings onto the ground), 3-D grass swaying on the meadows and fields when
    flying low, and fuller, stylized cumulus clouds.
  - Revision 47 (2026-11-12): the owner found the land too flat (§12.3). The land now rolls everywhere and rises into
    hill country over about half of it and all the foothills; the cities and airfields stay on calm ground.
  - Revision 48 (2026-11-13): at the owner's request the clouds are the soft puffs of before revision 46 again
    (§15.4); and towns, mountains, valleys and rivers read clearly from afar (§12.3).
  - Revision 49 (2026-11-14): the owner found the jets rough and cheap-looking and asked for them to look like the 3D
    models they sent (§15.4). The six jets drawn in code get engraved panel seams, access hatches and fasteners, a
    shade per panel, grime, soot at the nozzles, a thin clear coat and a pilot with a suit, headrest and visor; the
    owner's two models keep their textures sharp at a slant. Their full detail waits on the original files.
  - Revision 50 (2026-12-06): the owner found the terrain graphics poor and asked for realistic terrain (§15.4).
    Farmland is drawn as field systems that never repeat, the colours are natural (the stylized grade of revision 45
    is gone), forests are natural greens with wandering edges, and the haze thins with height.
  - Revision 51 (2026-12-11): the owner sent a 3D model of the A-10 and asked for it in the game (§9.5). The A-10C
    Thunderbolt II joins the USA side as a flyable attack jet, open from the start: the GAU-8/A gun, two AIM-9M, no
    afterburner, armour. Its model keeps the owner's full detail, with lighter copies for distance (§15.4).
  - Revision 52 (2026-12-15): at the owner's request the USA fighters open in the order F-16C, F-15C, F-35A, F-22A
    (§15.5): the F-35A (Shade) now opens at level 5 for 26,000 CR and the F-22A (Tempest) at level 7 for 32,000.
  - Revision 53 (2026-12-15): at the owner's request the Russian fighters open in the order MiG-29, Su-30SM, Su-35S,
    Su-57 (§15.5): the Su-30SM (Sapsan) now opens at level 2 for 8,000 CR and the Su-35S (Yastreb) at level 4 for
    16,000.
  - Revision 54 (2026-12-15): the owner sent a 3D model of the An-12 and asked for it as a Russian transport (§9.6).
    The An-12 joins the Russian side as a flyable **transport aircraft**, open from the start: four turboprops (a new
    propeller thrust model), 250 hit points, 120 flares and chaff, eight bombs in Strike, and a **tail gunner** who
    fires two 23 mm AM-23 at enemies behind, unbidden. Its model keeps the owner's detail with levels of detail;
    the propeller blades are cut out and drawn as turning discs (§15.4). The chase cameras ride further back behind
    a big aircraft.
- **Owner:** Hiroto Matsui
- **Title:** Lechovia Skies (`lechovia-skies`); the working title until revision 19 was Contested Skies.

## 1. Summary

A browser-based flight-combat simulator prototype. (Revision 14: single player only; the multiplayer described below
was built in M2 and removed again. Revision 28: online play is back, hosted in a player's browser, §7.1.)
- **Teams:** USA and Russia, each flying four **fictional** fighters inspired by real aircraft.
- **Map:** a large **fictional Eastern European country, "Lechovia"**, whose geography is inspired by Poland:
  - a northern sea coast and a lake district;
  - central plains crossed by a great river;
  - southern mountains;
  - fictional cities, villages, roads and airfields.
- **Flight model:** an arcade/simulation hybrid. Real lift/drag/thrust physics with fly-by-wire style controls, so
  energy, stalls and G-limits matter while staying flyable with a mouse and keyboard.
- **Weapons:** abstracted gameplay versions of a cannon, a short-range infrared missile, a medium-range radar missile,
  and flares/chaff; in the Strike mode the attackers also carry an abstract free-fall bomb.
- **Multiplayer:** an authoritative Node.js server validates everything that matters. Browsers predict their own jet
  and interpolate the rest. AI bots fill empty seats. (Revision 28: the host's browser is the authority, §7.1.)
- **Development order:** a small single-player prototype first, then multiplayer, then expansion.

## 2. Decisions log

| Topic | Decision | Source |
|---|---|---|
| Platform | Browser: Three.js client + Node.js server, TypeScript everywhere | Q&A, 2026-09-29 |
| Realism | Arcade/sim hybrid: physics-based translation, fly-by-wire rotation | Q&A + brief |
| Hosting | LAN first; Dockerfile for public deployment later | Q&A |
| Netcode | Authoritative server + client prediction/reconciliation + snapshot interpolation + lag-compensated bullets | Q&A |
| Aircraft | 8 fictional aircraft with fictional names and specifications, 4 per team, data-driven (revision 38: the real types' names; the specifications stay the game's own) | Brief (supersedes real F-15C/F-16C/Su-27/MiG-29) |
| Real names | The jets go by the real types' names: designation everywhere, with the popular or NATO name where there is room | Owner, 2026-10-20 (revision 38) |
| Touch screens | iPads and phones fly with on-screen controls after the owner's picture: stick, throttle, weapon buttons round FIRE, the stores along the bottom | Owner, 2026-10-20 (revision 39) |
| Weapons | Cannon, short-range IR missile, medium-range radar missile, flares + chaff; behavior abstracted | Brief (supersedes guns + IR only) |
| Real weapons | Each jet carries the real weapons of the type it is modelled on: real names, guns, missiles, rounds, flares and chaff; ranges scaled to the game's sky | Owner, 2026-10-13 (revision 30) |
| Real looks | The six generated jets are drawn as the real types in their real paint and markings, with their stores on the pylons, after the owner's reference pictures | Owner, 2026-10-16 (revision 31) |
| Hangar | Credits from kills and wins; jets damaged when shot down and grounded until repaired; levels open jets for development, which costs credits | Owner, 2026-10-16 (revision 32) |
| Online name | Online asks for a pilot name first and remembers it; the host sets the room's world on its own page | Owner, 2026-10-16 (revision 32) |
| Lobby | A room waits in a lobby showing its code until the host starts the match, and returns to it after each match | Owner, 2026-10-19 (revision 33) |
| Names | No name to fly alone; online asks for one the first time, up to five letters | Owner, 2026-10-19 (revision 33) |
| Camera views | A cockpit view and three chase distances, stepped through with V (revision 4's "always third person" ends) | Owner, 2026-10-19 (revision 34) |
| Play flow | PLAY → Solo or Multiplayer → mission, time of day, AI pilots, pilots per side | Owner, 2026-10-19 (revision 34) |
| Pilots | 2 to 10 pilots a match, half a side (1 v 1 to 5 v 5); a room seats as many, 10 at most | Owner, 2026-10-19 (revision 35) |
| Late join | A pilot joining a running match takes over an AI pilot's jet in the air, preferably one flying the jet they chose | Owner, 2026-10-19 (revision 36) |
| Multiplayer screen | One layout after the owner's picture for setting a room up and for its lobby; the lobby changes the room, the AI seats' jets and sides | Owner, 2026-10-20 (revision 37) |
| Map | Fictional, procedurally generated Poland-inspired landscape with fictional locations; no real-world data download | Brief (supersedes real elevation data) |
| Modes | Team Deathmatch, Air Superiority, Team Objective, Free Flight | Brief |
| Environment | Clouds, weather presets, day/night cycle | Brief |
| Development order | Playable single-player prototype first (one aircraft, test map, one AI opponent, combat, HUD), then multiplayer, then roster/map expansion, then modes/polish | Brief |
| Scenery | Photographed sky with image-based lighting, and Sentinel-2 satellite photos blended by land class, replace the sky shader and vertex-colored terrain | Owner request; `2026-09-29-realistic-graphics-design.md` |
| Public website | Single-player builds publish as one self-contained HTML file on static hosting (Netlify). Online play (M2) needs a Node host with WebSockets; the owner chooses and pays for it | Owner request + roadmap review, 2026-09-29 |
| Roadmap additions | Public-website features (§24) and milestone M1c "Website basics"; gamepad and flight-stick support move from M5 to M1c | Roadmap review, 2026-09-29 |
| Camera | Third-person chase camera only; the first-person HUD view, the cockpit view and the free camera are dropped | Owner feedback on M1b, 2026-09-29 |
| Start screen | A minimal title screen over a live 3D showcase of the selected jet. The scenery photos preload there and the game reuses them | Owner feedback on M1b, 2026-09-29 |
| Handling | Slower, smoother rotation: max roll rates ×0.64, roll response lag 0.35 s, pitch response lag 0.15 s | Owner feedback, 2026-09-30 |
| Missile evasion | Short-range missiles guide with N = 3, a 20 g limit and a 0.5 s response lag, so a hard break timed shortly before impact beats them. Missile warnings start at launch | Owner feedback, 2026-09-30 |
| Visibility | Distant aircraft and missiles keep a minimum apparent size; missiles get HUD markers, a motor flame and a thicker smoke trail | Owner feedback, 2026-09-30 |
| Strike mode | A fifth mode: Russia must destroy two of three fictional ground targets; the USA must hold them for 9 minutes (8 until revision 10). Each team has 4 aircraft; losing the 4th loses the match. No draws | Owner request, 2026-09-30 |
| Air-to-ground | Allowed only as the Strike mode's abstract free-fall bomb, which damages ground targets and never aircraft. The out-of-scope rule (§23) is narrowed accordingly | Owner request, 2026-09-30 |
| Training | A sixth mode, Training: four lessons (rings, gun, missile, defend) against drones that never fire back except one scripted missile; the player cannot lose, a shot-down lesson restarts | M1c, 2026-10-01 |
| Graphics presets | Low/Medium/High set the pixel ratio, antialiasing, particle share and ground-photo anisotropy. Auto starts on High (Medium above 6 M device pixels), steps down one level after 3 s under 45 fps in a match, never steps up within a session, and remembers the level | M1c, 2026-10-01 |
| Key remapping | Every keyboard action except Esc is rebindable; taking another action's primary key swaps the two, so no action is left unbound | M1c, 2026-10-01 |
| Aircraft models | The owner's 3D models (generated with Tripo, inspired by the F-35A and the Su-57) replace the generated models of the Kestrel and the Kobchik. Names and specifications stay fictional; an aircraft without a model file keeps the generated model | Owner request, 2026-10-01 |
| Maps per mode | Dogfight and Free Flight fly over Lechovia by default (the Test Range stays selectable); Strike and Training keep the Test Range they were laid out and balanced on | M4, 2026-10-01 |
| Sky | A computed (Preetham) sky, sun, moon and stars replace the sky photo, which could show only one hour in one weather; the satellite-photo ground stays | M4, 2026-10-01 |
| Runway starts | A per-pilot choice (title screen: Air or Runway start); bots always start in the air; the gear retracts by itself and touching the ground with it up is a crash (no landing, §23; landing arrived in revision 22, §10.6) | M4, 2026-10-01 |
| Zone capture | A zone's progress runs −1 (Russia) … +1 (USA) and moves toward the side with more aircraft inside at advantage / 10 s; a side owns it at its end of the scale and loses it when pushed back past 0. Only zones score in Air Superiority | M5, 2026-10-01 |
| Team Objective scoring | Every death of a fighter gives the other team +1 (as in Team Deathmatch); a Sentinel +20 | M5, 2026-10-01 |
| Datalink | Built in M5: each pilot sees the enemies on teammates' radar, drawn hollow, never lockable. Sentinels carry a 150 km all-round radar, so they feed it | M5, 2026-10-01 |
| Offline team size | "Pilots per side" 1, 2 or 4 on the title screen: AI wingmen against as many AI pilots; Strike scales to 4 aircraft per pilot per team (revision 35: "Pilots" 2 to 10, so 1 to 5 a side) | M5, 2026-10-01 |
| Free Flight online | No bots, no weapons, no drones; anyone in the room changes its weather and clock; "fly from here" on the map. Target drones are offline only | M5, 2026-10-01 |
| Online play removed | The owner chose a static website with no server to run or pay for: online play and everything that served it are deleted; the site is published with GitHub Pages from every push | Owner request, 2026-10-02 |
| A-10C | The owner's A-10 model (Tripo) becomes a ninth flyable jet: a USA attack aircraft outside the 4-a-side fighter roster, open from level 1, never flown by bots and left out of the balance tournament (§9.5) | Owner request, 2026-12-11 |
| An-12 | The owner's An-12 model (Tripo) becomes a tenth flyable aircraft: a Russian transport outside the fighter roster, open from level 1, never flown by bots, with an automatic tail gunner (§9.6) | Owner request, 2026-12-15 |

## 3. Goals and non-goals

**Goals**
1. The project stays runnable after every milestone and every major stage within one.
2. A single-player prototype (one aircraft vs one AI, test map, combat, HUD) exists before networking.
3. 8–16 human players per room with server-authoritative gameplay decisions.
4. 8 data-driven aircraft. A new aircraft needs only a data file (no flight-system changes). No aircraft is
   automatically superior: automated bot tournaments must show every pairing's win rate between 35% and 65%.
5. The Lechovia map: cities, villages, roads, rivers, forests, fields, hills/mountains, fictional airfields,
   clouds/weather, day/night.
6. Five game modes (revision 6 adds Strike); a modern, readable fighter HUD; a smooth third-person camera.
7. 60 fps on a 2020+ laptop at 1080p in a current desktop browser.
8. A first-time visitor is flying within one minute, learns the basics from a guided training flight, and gets
   graphics settings that suit their hardware automatically (§24).

**Non-goals:** see §23.

## 4. Engine choice and rationale

**Chosen: Three.js (WebGL) client + Node.js server, all TypeScript, built with Vite, tested with Vitest.**

Why:
- **Zero install:** players join a room by opening a URL, which matters for getting 8–16 people into a test quickly.
- **One language on both sides:** the *same* TypeScript flight physics, weapons and targeting code runs on the
  authoritative server and in the browser for prediction. The two can't drift apart, and there's no duplicated logic.
- **Full rendering control:** Three.js gives direct access to terrain LOD, custom sky/cloud/haze shaders and
  effects, with no engine licensing and a large ecosystem.
- **Fast iteration and TDD:** Vite hot reload plus Vitest. Node 26 is installed here and runs TypeScript natively, so
  every stage can be built, tested and played in a browser on this machine.

Alternatives considered:
- **Unity or Unreal:** higher graphics ceiling, but a heavy download for players, separate netcode stacks, and neither
  is installed here to verify builds.
- **Godot 4:** lighter, but its web export and multiplayer are less proven at this scale, and it isn't installed here.
- **Babylon.js:** comparable to Three.js with more built-in engine features. Three.js was chosen for its simpler core
  and ecosystem.

Accepted trade-off: the visual ceiling is below Unreal/Unity. Mitigations are LOD, budgets and targeted shaders (§15).

## 5. Technical architecture

### 5.1 Layers

```
┌──────────────────────── client (browser) ────────────────────────┐   ┌──────── server (Node) ────────┐
│ ui · hud · camera · render · audio · input                       │   │ http static / vite middleware  │
│              │ reads snapshots of world state                    │   │ rooms · connections · tick loop│
│         GameSession interface ───────────────────────────────────┼──▶│ (M2+)                          │
│   LocalSession (M1: World runs in the browser)                   │   │   World runs here              │
│   NetworkSession (M2+: prediction + interpolation over WebSocket)│   │                                │
└──────────────────────────────────────────────────────────────────┘   └────────────────────────────────┘
                 both import  src/shared  (pure TypeScript, no DOM or Node APIs)
   data (aircraft, weapons, maps) · physics · weapons · targeting · damage · ai · map · modes · world · net
```

The renderer, HUD and input depend only on the `GameSession` interface. M1 uses `LocalSession`; M2 adds
`NetworkSession` without changing gameplay code.

### 5.2 Systems

| System (from the brief) | Location | Responsibility |
|---|---|---|
| Flight physics | `src/shared/physics/` | Atmosphere, aerodynamic coefficients, forces, fly-by-wire control laws, integration |
| Aircraft configuration | `src/shared/data/aircraft/` | One data file per aircraft, types, registry, validation |
| Weapons | `src/shared/weapons/` + `src/shared/data/weapons.ts` | Cannon projectiles, missiles and guidance, countermeasures, lead solution |
| Targeting | `src/shared/targeting/` | Visual detection, radar and stealth, IR seeker, target designation, locks, warnings |
| Damage | `src/shared/damage/` | Hit points, damage states and their effects, destruction |
| AI | `src/shared/ai/` | Steering primitive, bot pilot behaviors, difficulty profiles |
| Multiplayer/networking | `src/shared/net/`, `src/server/`, `src/client/session/` | Protocol and codecs, authoritative rooms, prediction and interpolation |
| UI | `src/client/ui/`, `src/client/hud/` | Menus, overlays, settings, fighter HUD, radar display |
| Audio | `src/client/audio/` | WebAudio-synthesized wind, weapons, tones and warnings; the soundtrack player (revision 19) |
| Maps | `src/shared/map/`, `src/shared/data/maps/`, `src/client/render/terrain/` | Terrain generation and sampling, features (settlements, roads, airfields), map definitions, terrain rendering |
| Game modes | `src/shared/modes/` | A `GameMode` interface plus TDM, Air Superiority, Team Objective, Free Flight |
| World | `src/shared/world/` | Entities, the fixed-step simulation, events, spawning |

### 5.3 Conventions

- **Units:** SI internally (m, s, kg, N, rad). The HUD converts for display (knots/feet for USA aircraft, km/h/meters
  for Russia aircraft; switchable in settings).
- **World frame:** right-handed, y-up. `+x` = east, `+y` = up, `-z` = north. Map origin at the map center, sea level.
- **Body frame:** forward = `-z_b`, up = `+y_b`, right = `+x_b`. Angular velocity is expressed in the body frame.
- **Control input:**
  - `pitch +1` = nose up, `roll +1` = roll right, `yaw +1` = nose right.
  - `throttle` ∈ [0, 1] (> 0.9 = afterburner).
  - Buttons: cannon, missile, countermeasures, airbrake, target cycle, weapon select, helmet sight.
- **TypeScript:** `strict`; **erasable syntax only** (no `enum`, `namespace`, parameter properties) so Node 26
  runs `.ts` directly; relative imports use explicit `.ts` extensions; `import type` for type-only imports.
- **Determinism:** shared simulation functions are pure given (state, input, dt, seeded RNG). All randomness comes from
  the World's seeded RNG.

## 6. Folder structure

```
contested-skies/
├── index.html · package.json · tsconfig.json · vite.config.ts · README.md · .gitignore · Dockerfile (M2)
├── docs/superpowers/{specs,plans}/
└── src/
    ├── shared/
    │   ├── math/            units, rng, noise, vector helpers
    │   ├── data/
    │   │   ├── aircraft/    types.ts, registry.ts, validate.ts, one file per aircraft (kestrel.ts, kobchik.ts, …)
    │   │   ├── weapons.ts   cannons, missiles, countermeasures (abstract parameters)
    │   │   └── maps/        test-range.ts (M1), lechovia.ts (M4)
    │   ├── physics/         atmosphere.ts, aero.ts, flight-model.ts, controls.ts
    │   ├── weapons/         cannon.ts, missile.ts, countermeasures.ts, lead.ts
    │   ├── targeting/       sensors.ts, radar.ts, ir-seeker.ts, designation.ts
    │   ├── damage/          damage.ts
    │   ├── ai/              steering.ts, bot-pilot.ts, difficulty.ts
    │   ├── map/             terrain.ts (GridTerrain), generators, features
    │   ├── modes/           mode.ts, team-deathmatch.ts, free-flight.ts, air-superiority.ts, team-objective.ts
    │   ├── world/           world.ts, entities.ts, events.ts, spawns.ts
    │   └── net/             protocol.ts, codecs (M2)
    ├── server/              main.ts, config.ts, rooms, connections, static http (M2)
    └── client/
        ├── main.ts
        ├── session/         game-session.ts, local-session.ts, network-session.ts (M2)
        ├── input/           keyboard, mouse-aim, gamepad (M5) → ControlInput
        ├── render/          renderer, sky, terrain/, models/, effects/, title-screen showcase, clouds (M4)
        ├── camera/          camera-rig.ts (chase views, cockpit, look-around, shake)
        ├── hud/             hud.ts, layers (flight, weapons, radar display, warnings), units
        ├── ui/              menus, overlays, settings
        └── audio/           synthesized sounds
```

Tests are colocated as `*.test.ts`.

## 7. Multiplayer architecture (M2)

Removed in revision 14; kept as a record of what was built (code last in commit `a9139d5`).

- **Topology:** one Node process serves the built site (`dist/`) and a WebSocket at `/ws` on one port (default 8080);
  the room name travels in the `hello` message. LAN players open `http://<host-ip>:8080`; the server prints its LAN
  URLs. (Revision 9: in development the Vite dev server passes `/ws`, `/api` and `/healthz` on to `npm run server`
  instead of the server hosting Vite.)
- **Authority:** the server runs the `World` at a fixed 60 Hz. It is the only authority for:
  - hits and damage;
  - locks and missile guidance;
  - ammunition and cooldowns;
  - scoring, objectives and respawns.
  Clients send only control inputs.
- **Client → server:** a compact binary input every client tick (60 Hz): `seq`, stick/throttle, buttons, selected weapon,
  head direction for the helmet sight, and `viewDelay` (ticks between the predicted tick and the tick others were
  rendered at).
- **Server → client:**
  - Binary snapshots at 30 Hz. Per jet: id, flags, hp, throttle, position (f32), orientation (quantized quaternion),
    velocity (quantized). Also missiles, and a per-client section with the full-precision own state for
    reconciliation, ammo/stores, lock and warning state, and `ackSeq` and input-queue depth.
  - JSON events for kills, hits, launches, detonations, countermeasures, mode status, roster and scores.
- **Prediction and reconciliation:**
  - The client simulates its own jet with the shared flight model.
  - Once per frame, with the newest snapshot, it resets to the authoritative state and replays unacknowledged inputs.
  - A slow frame still sends every input the server clock asks for (up to 15 per frame, so down to 4 fps).
  - Visual corrections decay smoothly (τ = 0.1 s); a respawn is a hard reset.
- **Interpolation:** other entities render 100 ms in the past, Hermite for position and slerp for orientation;
  extrapolation is capped at 200 ms.
- **Clocks and queues:** ping/pong every 2 s; minimum-RTT sample in a sliding window.
  - One input queue per player; one input consumed per tick (the last is repeated if empty).
  - The client nudges its tick rate ±2% to keep the queue about 2 deep.
- **Lag compensation:** a 1 s position history per jet. Cannon hit tests rewind targets by the shooter's `viewDelay`
  (capped at 250 ms, only within the same life). Missiles, collisions and objectives are not rewound.
- **Rooms and capacity:**
  - The first join creates a room and fixes its mode, map and bot settings.
  - 16 humans per room and 20 rooms per process (configurable).
  - Bots fill each team to a configurable size (default 4). Callsigns are sanitized and bots are prefixed `[BOT]`.
  - A pilot's jet sets their team (Kestrel: USA, Kobchik: Russia). A new room plays the mode its first pilot picks on
    the ONLINE sheet (M5: Dogfight, Air Superiority, Team Objective, Free Flight, or Strike with 4 aircraft per pilot
    per team); a finished match restarts by itself after a short results screen.
  - Protocol 4 (M5): the client may send `jet` (the next aircraft), and in Free Flight `world` (weather, the hour now,
    clock) and `flyFrom` (a map point), together at most 8 a second; the server answers a sky change with
    `environment` to the whole room. The own snapshot section lists the datalink contacts. Sentinels are not
    seat-filling bots; Free Flight rooms have no bots.
- **Validation:** clamp all input values; cap message sizes (binary 64 B, JSON 2 KB) and rates (120 inputs/s).
  Three protocol violations within 10 s → disconnect. A disconnect affects only that player.
- **Bandwidth:** ≤ 50 KB/s down and ≤ 1 KB/s up per client with 32 jets.
- **Exact byte layouts** are defined in the M2 plan and include the M3 fields (radar missile, chaff, weapon select)
  from the start.
- **Debugging:** `?lag=<ms>&jitter=<ms>` simulates latency; `?debug=1` shows FPS, RTT, queue depth, prediction error,
  α, n, Mach.

### 7.1 Online play between browsers (revision 28)

The owner asked for online multiplayer again. GitHub Pages serves only files, so there is no game server: one pilot's
browser hosts the room and runs the match, and the others connect to it directly.

- **Meeting and links (`src/client/net/`):**
  - Rooms are named by a six-character code (`ROOM_CODE_ALPHABET`: no 0/O or 1/I/L); the invite link is the page with
    `?join=CODE`, which opens the title screen's Online sheet with the code filled in.
  - Browsers find each other through Trystero (`@trystero-p2p/nostr`, MIT): the code names a meeting point on public
    Nostr relays (eight of Trystero's default list, chosen by the app id) where they swap WebRTC offers; Google's and
    Cloudflare's STUN servers find their public addresses. After that every message goes browser to browser, encrypted,
    on one ordered, reliable data channel per pair. There is no TURN relay: pairs behind networks that block direct
    links cannot play together (the join then says so).
  - `?relay=wss://…` swaps the public relays for self-hosted Trystero WebSocket relays (`@trystero-p2p/ws-relay`), which
    the browser tests use; the invite link carries it along.
  - Every browser in a room is linked to every other, but only the host's links carry the game: a pilot says `hello`
    to everyone it meets, the host alone answers, and from the welcome on the pilot talks to the host only
    (`MeshHostLink`, `MeshClientLink`).
- **The host (`HostSession`, `shared/net/room.ts`):**
  - The host's browser runs the `World` at 60 Hz in a `Room`: the host's own jet, one per pilot (up to `MAX_PILOTS` = 8
    with the host), AI pilots filling each team to the chosen size (1, 2 or 4 a side; none in Free Flight), input
    queues, 30 Hz snapshots, events, roster and status. Revision 35: 1 to 5 a side (`MAX_TEAM_SIZE`), and the room
    holds as many pilots as its match has seats (`roomCapacity`: 2 for 1 v 1 up to `MAX_PILOTS` = 10, and 10 in Free
    Flight); the next one is told the room is full. The lobby shows the pilots in and the seats ("Pilots · 3 / 6"). The host flies with no delay through the same views as single
    player (`WorldViews`, shared with `LocalSession`).
  - Revision 33: the room opens in its **lobby** (`RoomPhase` `lobby` | `match`). The lobby is a Free Flight World with
    the pilots alone (no AI pilots, no weapons, nothing scored, no ground targets); a jet chosen there goes up at once
    (`World.changeJetNow`). The host starts the match (`Room.startMatch`): a new World in the room's mode, the AI
    pilots filling the seats, each pilot in the jet last chosen. A pilot may join in the lobby or during a match.
  - Revision 36 (at the owner's request): a pilot who joins **during a match** takes an AI pilot's seat
    (`Room.seatFor`, `World.takeOver`) instead of a new jet appearing at the spawn while an AI pilot vanishes. The
    seat is an AI pilot of the pilot's side flying the jet they chose, else any AI pilot of that side; one in the air
    before one waiting to respawn. The pilot gets that very jet where it is, with its speed, fuel, damage and weapons
    left, and their name; their kills and deaths start at nought (the team's score is the mode's and does not change).
    With another jet chosen, it takes the AI jet's place there, fully armed and fuelled (a seat waiting to respawn
    comes back in it). The AI flies the jet on until the pilot's first input arrives (their page may still be loading
    the match), and the pilot takes it over in that tick; one who leaves before leaves it to the AI, and two joining
    pilots never get the same seat. Everyone gets a `takeover` event (kill feed "Hiro takes over from [BOT] Sokol"; the pilot's banner
    "YOU TAKE OVER FROM …"), and the roster renames the jet. In the lobby, in Free Flight, or with no AI pilot left on
    that side, the pilot still gets a jet of their own at the spawn.
  - A finished match shows the results to everyone and, 15 s later, the room goes back to its lobby with a new seed
    (before revision 33 the next match started by itself; a `Room` without the `lobby` option still does, for tests).
  - A pilot who leaves (or sends nothing for 30 s; pilots ping every 3 s even while their page is still loading) hands
    their seat back to an AI pilot. When the host leaves, the room closes and the pilots are told why.
  - A hidden host tab gets no frames: a tiny worker's timer keeps stepping the match (`BackgroundTicker`), so a host who
    switches tabs does not freeze the room; pilots' pages do the same, so they are not timed out.
- **Protocol 9 (`shared/net/protocol.ts`, `codec.ts`):** M2's layout, brought up to date (5 in revision 28; 6 since
  revision 30: the input's weapon is the selected missile slot, 3 bits; a missile in flight names its type from
  `MISSILE_IDS`; the pilot's own section counts missiles per type of its load, flares and chaff; 7 since revision 33:
  the lobby; 8 since revision 36: a joining pilot can take over an AI pilot's jet, so a jet's callsign and AI flag can
  change, and the `takeover` event; 9 since revision 37: the `settings` message, the AI seats' jets in the room's
  settings, and a pilot's side changing in the lobby).
  - `hello` carries the callsign, jet and start; the `welcome` carries the room's settings (mode, map, weather and
    clock, seats, AI skill), the match seed (the wind comes from it), the tick, the host's callsign, the phase (lobby
    or match) and the host's aircraft id. `matchStart` (a new World: the match, or the lobby again) carries the phase
    and the host's id too.
  - Callsigns online (revision 33, `onlineName`): up to five letters or digits of any script (NFC, counted in code
    points), spaces and `. _ -`; the host cuts a longer one down.
  - Inputs: 17 bytes, as in M2. Snapshots: per jet also the gear and load factor (for the vapour); the pilot's own
    section carries every number of its flight state at 64 bits (`FLIGHT_SCALARS`, `FLIGHT_VECTORS`, a test keeps the
    list complete), the fuel, the G strain and the tick of a blackout, the respawn countdown and the supply progress.
- **Prediction (`NetworkSession`):** as in M2, but the own jet is flown by `flyTick` (`shared/world/fly.ts`), the very
  per-aircraft step the World runs: damage, an empty tank, the runway under the wheels, the wind and its gusts at the
  host's tick, the fuel burnt, the gear on approach, then the fuel burn and the G strain; a blacked-out pilot's slumped
  stick is predicted too. In tests the prediction stays within 5 cm of the host at 150 ms each way in gusty rain.
  - The own tracers bend with the gun's aim assist toward the enemies as drawn on the pilot's screen; the host bends
    them toward the same enemies where that pilot saw them (lag compensation).
- **Lag compensation (`combat.ts`):** each pilot's `viewDelay` (half the round trip, the queue and the 100 ms
  interpolation) sets `viewDelayTicks`; the gun's aim assist and the hit tests take the targets where the pilot saw
  them, up to 250 ms back and within the target's current life. Missiles and collisions are not rewound.
- **The game (`game.ts`):**
  - The lobby (revision 33, `ui/lobby-screen.ts`): while the room is in its lobby a screen shows *Lobby*, the room
    code in big letters with *Copy code* and *Copy invite link*, a line (the host: pass the code on, or how many are
    in; the others: "Waiting for … to start the match"), the room's settings (mode, seats and AI skill, map, time and
    weather), the pilots (side, name, jet, *Host*, *You*), *Your jet* (the jets fit to fly of the pilot's side), the
    host's *Start the match*, *Fly while you wait*, *Settings* and *Close the room* / *Leave the room*. Flying while waiting, the
    HUD's mode reads LOBBY and Esc brings the screen back (instead of the pause menu). When the match starts the
    screen goes; a pilot whose mouse is not captured is told to click. After a match the results stay up until
    *Back to the lobby* is pressed, then the lobby shows again.
  - Revision 37 (at the owner's request, after their picture): the lobby is the Multiplayer screen's layout
    (`ui/multiplayer.ts` `MultiplayerLayout`, `roomView`): the header (MULTIPLAYER over jets at dusk, the USA and
    Russian flags); HOST / JOIN with the pilot's role lit; ROOM CODE with a copy button, *Copy invite link* and the
    line; GAME SETTINGS as ‹ value › steppers: *Players* (1v1 … 5v5, never fewer a side than half the pilots in),
    *Play mode*, *Time of day*, *AI pilots*, *Map* (the room's, fixed); GAME MODES, five cards with a picture taken in
    the game (Strike only in a room on the Test Range); AIRCRAFT, seat by seat in two columns, USA then Russia: the
    pilots (host first) and the AI seats up to the seats a side, numbered. Your own seat has a list of your jets of
    both sides: one of the other side takes you there at once (`World.changeSideNow`). The host's AI seats have a
    list, *Random jet* or a jet of the side (`RoomSettings.aiJets`, the k-th AI pilot of a side flies `aiJets[side][k]`).
    The host's settings and modes go to `Room.updateSettings` (lobby only; the map stays; a `settings` message tells
    everyone, and the lobby's sky shows a new hour at once); the next match flies them, and pilots' sessions set the
    new mode up at its start. *START GAME* (host) or *Waiting for …*; at the foot *Close the room* / *Leave the room*,
    *Fly while you wait* and *Settings*.
  - Online, the match never pauses: with the pause menu or the results up, the jet flies on with the stick centred and
    the throttle held. The pause menu shows the room's code, who hosts it and *Copy invite link*; its last button is
    *Close the room* (host) or *Leave the room*.
  - A badge under the mode status shows `ROOM CODE · n PILOTS` (host) or `ROOM CODE · ms` (pilot).
  - Quick chat: 7, 8, 9 and 0 send four preset lines to the kill feed of everyone in the room.
  - Matches online count in the career records and towards pilot levels like any other.
- **Title screen:** (revision 34: *Online* is now Play → *Multiplayer*, §15.5; its room settings are the match
  setup form, with no separate World page.) *Online* beside *Campaign* opens the Online sheet: host a room (mode: Dogfight, Air Superiority,
  Team Objective, Free Flight or Strike; pilots per side; the AI pilots' skill; the map, start and time of day from the
  title screen) or join one with its code. Revision 32: a pilot still called "Pilot" (no name set) first sees a
  warning box in the middle of the sheet asking for a name, and cannot host or join without one; the name then shows,
  and can be changed, at the top of the sheet, and is kept for the next time. Revision 33: the name is asked for the
  first time the pilot goes online (setting `onlineName`; the callsign once typed on the title screen, cut to five
  letters, is offered), up to five letters of any script; *Host a room* became *Create the room*, which opens the
  room's lobby with its code. The host's
  settings have two pages: *Room* (mode, pilots per side, AI pilots) and *World* (map, the host's own start, time of
  day; first as on the title screen, then remembered; Strike keeps the Test Range and runway starts need Lechovia).
  Hosting and joining also need a jet fit to fly (revision 32's hangar). A failed join or host brings the title screen back with the reason in the
  sheet. The sheet says that browsers in a room see each other's IP addresses, as in most peer-to-peer games.

## 8. Flight-model approach

`stepFlight(state, input, config, dt)`, semi-implicit Euler at `dt = 1/60 s`.
State: `{pos, vel, quat, angVel, throttle, airbrake}`, plus derived `alpha, beta, gLoad, mach`.

**Atmosphere (ISA)** — altitude effects:
- 0–11 km: `T = 288.15 − 0.0065h`, `ρ = 1.225(T/288.15)^4.2559`.
- 11–20 km: `T = 216.65`, `ρ = 0.36392·e^{−(h−11000)/6341.6}`.
- `a = 20.0468√T`.

**Air data:**
- `q̄ = ½ρV²`, `M = V/a`.
- Velocity in the body frame `v_b = quat⁻¹·vel`.
- `α = atan2(−v_b.y, −v_b.z)`, `β = atan2(v_b.x, −v_b.z)`.

**Coefficients** (all per-aircraft data):
- `CL(α)`: linear `CLα·α` to `α_max`. Past `α_max` it drops 40% over 15°, then follows a flat-plate `1.05·sin 2α`;
  symmetric for negative α.
- `CD = CD0·W(M) + K·(1 + 0.8·max(0, M − 1))·CL² + 1.5·sin²(max(0, |α| − α_max)) + 0.5·β² + 0.08·airbrake`.
  `W(M)` is a transonic wave-drag factor: 1.0 below M 0.85, peak 2.2 at M 1.05, 1.6 from M 2.0.
- Side force `CY = −1.0·β`.

**Forces:**
- Lift along `normalize(right × v̂)`; side force along `normalize(v̂ × liftDir)`; drag along `−v̂`.
- Thrust along body forward: `T(throttle)·σ^0.75·(1 + 0.2·M·(1 − σ))` with `σ = ρ/1.225`.
  - Throttle 0–0.9 maps idle (5% of military) → military; 0.9–1.0 maps military → full afterburner.
  - Spool time constant 0.6 s. The damage state scales thrust (§11).
- Gravity.

**Rotation (fly-by-wire):**
- **Pitch:** the stick commands a load factor.
  - Neutral = `n_trim = liftDir.y` (holds the flight path; −1 G when inverted); full aft = `n_max`; full forward = `n_min`.
  - `α_cmd = clamp(n_cmd·m·g/(q̄·S·CLα), −10°, α_limiter)`.
  - Pitch rate `= (acc·liftDir)/V + k_α·(α_cmd − α)`, clamped to the max pitch rate.
  - Result: G-limited at high speed and lift-limited at low speed, so turning is speed-dependent and a corner speed
    emerges. `α_limiter` sits just past `α_max`, so a low-speed pull stalls and mushes.
- **Roll:** about the velocity vector (stability axis). Rate `= roll·p_max·authority`, reduced by up to 50% between α 15°
  and 30°.
- **Yaw:** a feed-forward keeps the nose on the velocity vector (coordinated flight), plus a sideslip controller toward
  `β_cmd = −yaw·6°`.
- **Authority:** `authority = clamp(q̄/5 kPa, 0.05, 1)`. Thrust-vectoring aircraft add `tvc·thrustFraction` to pitch/yaw
  authority and have higher AoA limiters (supermaneuverability).
- **Lags:** body rates follow commands with first-order lags (pitch 0.15 s, yaw 0.08 s, roll 0.35 s). Since revision 5
  these are slow enough that the jet rolls and pitches smoothly instead of snapping. The quaternion is integrated from
  body rates and renormalized every step.
- **Airbrake** deploys and stows over 1 s.
- **Crash rule:** ground/sea contact when `pos.y < surfaceAt(x, z) + 2 m`, where `surfaceAt = max(heightAt, 0)` (sea at 0 m).
- **Derived outputs** for HUD and effects: `gLoad = ((F_aero + F_thrust)/m · up_b)/g`, Mach, α, β.
- **Visual effects tied to the model:** camera shake and effects use G-load, the transonic buffet band (M 0.95–1.05),
  afterburner and speed.
- **Ground handling (M4, runway spawns), as built:**
  - `FlightState` has `gear` (1 down … 0 up) and `onGround`. On the wheels a separate step runs: gear springs
    (natural frequency 9 rad/s, damping 0.8; the reference point rests about 2.4 m above the runway), rolling friction
    0.025 and wheel brakes 0.35 (the airbrake key; since revision 22 they also idle the engines), no side slip, nose-wheel steering from the roll and rudder inputs
    (25 °/s slow, 4 °/s fast), and rotation up to 14° nose up once the dynamic pressure gives the elevator authority
    (full at 4 kPa, about 155 kt). The jet leaves the ground when lift exceeds weight.
  - Wheels touch only inside an airfield's flattened ground (the runway plus 400 m beyond each end, ±450 m across);
    rolling off it is a crash. A gentle touchdown with the gear fully down rolls on: sinking slower than 5 m/s, less
    than 15° of bank, pitch −3° to 16° (revision 22, for landing; it was 3 m/s, 10°, −2° to 15°, only for a bounce on
    the take-off run).
  - The gear retracts over 4 s once the jet is 30 m above the airfield or has left it, and adds drag (CD +0.02) while
    out. Every jet lifts off within the runway at military power (190–230 kt, 15–24 s) and at full afterburner.
  - Revision 22: the gear comes down by itself, over 4 s, on approach to a friendly airfield (§10.6): within 6 km of
    the runway's ends and 1.5 km of its centre line, under 450 m above it, slower than 140 m/s and not climbing faster
    than 2 m/s. With the gear moving or down there is no PULL UP warning. Every jet lands from a 3° approach at about
    80 m/s with a plain autopilot (touchdown sink about 1 m/s) and stops on the brakes within the runway.
- **Fuel (revision 16):** `physics.fuelKg` is internal fuel, included in `massKg` (the full-tank mass); the mass in the
  equations is `massKg − fuel burnt`. Fuel flow follows thrust: 2.1·10⁻⁵ kg/(N·s) up to military power and
  1.05·10⁻⁴ kg/(N·s) for the afterburner's extra thrust, never under 8% of the military-power flow (Kestrel at sea
  level: 1.6 kg/s military, 7.3 kg/s full afterburner; full afterburner empties a tank in 6.5–12 minutes at sea level).
  An empty tank flames the engines out: no thrust, no flow. A respawn, Training's restock and Free Flight's "fly from
  here" refuel; there is no refuelling in flight.
- **Wind (revision 16):** `FlightEnv.wind` is the air's velocity; airspeed, Mach, α, β, lift and drag use
  `vel − wind`, so the jet drifts with the air mass and its ground speed differs from its airspeed. On the wheels the
  headwind along the runway counts as airspeed. Gusts come from the wind field (§12.3).
- **Departures and spins (revision 16):** with `stalled = clamp((α − α_max)/5°, 0, 1)` and
  `instability = stalled·(1 − departureResistance)·(1 − authority)`, the yaw command gains
  `−8·instability·(β − 0.5 rad·roll)`: stalled at low dynamic pressure the jet loses its weathercock stability and a
  roll input drops a wing. When `instability > 0.05` and `|β| > 12°`, or the jet is slower than 30 m/s with
  `(1 − resistance)·(1 − authority) > 0.3`, it departs into a spin (direction from the sideslip). In the spin the
  fly-by-wire is out: the body yaws round the vertical at `100°·(1 − 0.4·resistance)`/s, the attitude is pulled to 45°
  nose down with wings level, and the broadside airframe adds CD 0.9, so it falls at 70–100 m/s. After 1.5 s,
  recovery progresses at `(0.2 + 0.35·opposite rudder + 0.15·forward stick)·(1 + resistance)` per second; aft stick or
  pro-spin rudder undo it at 0.5/s. On recovery the body rates drop to 30% and for 3 s the AoA limit is `α_max − 2°`
  with no instability, so the jet dives out instead of spinning again. Hard-limited jets (limiter ≤ α_max + 1°) and
  thrust-vectoring jets with thrust barely depart; with the throttle closed thrust vectoring cannot help.
- **Pilot G tolerance (revision 21, `physics/g-tolerance.ts`):** each pilot has a strain from 0 (clear) to 1. Above
  7 G (what a pilot in a G-suit, straining against it, holds for as long as they like) it builds at
  `((n − 7)/2)^1.5 / 10` per second, so 9 G held without a break blacks a clear-headed pilot out in 10 s and 8 G in
  28 s; at or below 7 G it drains at `0.25·clamp((7 − n)/6, 0.2, 1.5)` per second (1 s at 1 G sheds a quarter). From
  0.3 the view goes (§15.2). At 1 the pilot blacks out (G-LOC) for good: the World replaces their input with a slumped
  stick (pull 0.3, rolled toward the low wing to 150° of bank, no buttons, the throttle kept), which takes the jet down
  in a steepening spiral, about 15 s from 3 km and at most 28 s from 8 km. A full-stick turn from 300 m/s starts to
  take the view after about 4 s and blacks the pilot out after 11–13 s. A new jet comes with a clear-headed pilot.
- **Not modeled:** landing gear damage; missiles ignore the wind; cannon shells keep the shooter's velocity, so the
  wind does not move them relative to the target.

## 9. Aircraft roster (fictional, data-driven)

### 9.1 Data-driven configuration

Each aircraft is one `AircraftConfig` data object in `src/shared/data/aircraft/<id>.ts`, registered in `registry.ts`.

| Section | Contents |
|---|---|
| identity | id, name, team, role, description, "inspired by" note (docs only) |
| physics | mass, wing area, military/afterburner thrust, CD0, K, CLα, `α_max`, AoA limiter, G limits, max pitch/roll/yaw rates, thrust vectoring (0–1) |
| sensors | radar range and cone, stealth (0–1), IR signature multiplier, special traits (helmet sight, two-seat crew) |
| stores | the real jet's gun and rounds, its missiles by type and number, flares, chaff, and (Russian jets) a strike load of bombs and the missiles kept for it (revision 30) |
| damage | hit points, hit radius |
| visual | parametric model spec (fuselage, wing planform, tail type, intakes, nozzles, canards), livery colors |
| hud | default units |
| performance | target ranges (top speed at 11 km and sea level, instantaneous turn rate, 1 G stall speed), verified by tests |

- `validateAircraftConfig` checks ranges and consistency, and runs in the test suite for every registered aircraft.
- The parametric model builder turns `visual` into a mesh, so a new aircraft needs no new code.
- Revision 7: an aircraft can instead use an imported glTF model. `tools/prepare-models.ts` turns it into the body
  frame (nose toward −z, 1 long), simplifies it and compresses it; the client scales it to `visual.lengthM` and adds
  the afterburners at the nozzle points listed in `src/client/render/aircraft-meshes.ts`.

### 9.2 Roster

The jets' names and flight numbers are fictional. The "inspired by" column was for design reference only; since
revision 30 each jet carries the real weapons of that type (§9.3, §10), and the game names those weapons.

Revision 38 (at the owner's request): the jets go by the real types' names; the flight numbers stay the game's own.
Shade → **F-35A Lightning II**, Tempest → **F-22A Raptor**, Kestrel → **F-16C Fighting Falcon**, Condor → **F-15C
Eagle**, Prizrak → **Su-57 Felon**, Yastreb → **Su-35S Flanker-E**, Sapsan → **Su-30SM Flanker-H**, Kobchik →
**MiG-29 Fulcrum**; the Sentinels (§13.4) → **E-3G Sentry** and **A-50U Mainstay**. `name` is the designation (HUD,
scoreboard, kill cam, lists, records, hangar lines); `nickname` the popular or NATO name, shown with it by `fullName`
on the title screen (above the designation on each jet) and on the Multiplayer screen. The ids (`kestrel` …) do not
change, so saves, campaigns and online rooms are unaffected; the names below are the ones the spec was written with.

| Team | Name | Inspired by | Role | Strengths | Weaknesses |
|---|---|---|---|---|---|
| USA | **Shade** | F-35 | Stealth multirole | Highest stealth, longest-range sensors, faster radar locks | Lowest thrust-to-weight, low top speed, internal stores only (4 AIM-120D, no heat-seeker), 182 cannon rounds |
| USA | **Tempest** | F-22 | Stealth air superiority | High stealth, supercruise, best acceleration, pitch thrust vectoring | Lowest hit points, internal stores only (2 AIM-9X + 6 AIM-120D), fewest countermeasures |
| USA | **Kestrel** | F-16 | Light multirole | Best roll rate, strong acceleration, agile at high speed | Low hit points, small radar, 2 AIM-9X + 4 AIM-120D, 30 flares |
| USA | **Condor** | F-15 | Heavy air superiority | Fastest, big radar, 4 AIM-9X + 4 AIM-120D, 940 rounds, high hit points | No stealth, larger turning circle |
| Russia | **Prizrak** | Su-57 | Stealth fighter | Moderate stealth, 3-D thrust vectoring, widest radar cone, the R-77M and R-74M2 | Internal stores only (2 R-74M2 + 4 R-77M), 150 cannon rounds |
| Russia | **Yastreb** | Su-35 | Supermaneuverable heavy | Best low-speed agility (3-D thrust vectoring), the long-range R-37M (2 R-73 + 2 R-77-1 + 2 R-37M) | No stealth, bleeds energy in sustained turns |
| Russia | **Sapsan** | Su-30 | Two-seat multirole | Two-seat crew: fastest locks, 4 R-73 + 4 R-27R | Lowest acceleration, no stealth, semi-active R-27R |
| USA | **A-10C Thunderbolt II** (revision 51, `warthog`) | A-10C | Attack aircraft (§9.5) | GAU-8/A 30 mm with 1,174 rounds, armour (most hit points), 240 flares and chaff, engines that hide their heat, slow and steady | Subsonic, no afterburner, only 2 AIM-9M, small ranging radar |
| Russia | **Kobchik** | MiG-29 | Light fighter | Helmet sight: widest R-73 off-boresight and fastest R-73 lock; strong low-speed turn | Smallest radar, 4 R-73 + 2 semi-active R-27R, low hit points |
| Russia | **An-12 Cub** (revision 54, `cub`) | An-12 | Transport aircraft (§9.6) | 250 hit points, 120 flares and chaff, a tail gunner with two 23 mm guns firing unbidden at enemies behind, 8 bombs in Strike, hours of fuel | Slow (about 680 km/h), heavy (3 G), rolls in 4.5 s, no missiles, no gun forward |

### 9.3 Initial physical parameters (tuned against performance targets in tests)

| | Shade | Tempest | Kestrel | Condor | Prizrak | Yastreb | Sapsan | Kobchik |
|---|---|---|---|---|---|---|---|---|
| Mass (kg) | 21,000 | 27,000 | 12,000 | 20,500 | 26,000 | 25,000 | 26,500 | 15,000 |
| Wing area (m²) | 43 | 78 | 28 | 56 | 78 | 62 | 62 | 38 |
| Thrust mil / AB (kN) | 120 / 195 | 225 / 315 | 76 / 130 | 128 / 212 | 185 / 300 | 170 / 285 | 150 / 250 | 100 / 165 |
| CD0 / K | .024 / .14 | .019 / .11 | .020 / .13 | .021 / .12 | .020 / .11 | .022 / .12 | .023 / .13 | .022 / .13 |
| CLα (/rad) / α_max / AoA limiter (°) | 4.0 / 26 / 28 | 4.1 / 28 / 30 | 4.2 / 25 / 26 | 3.9 / 25 / 26 | 4.1 / 28 / 38 | 4.1 / 28 / 38 | 4.0 / 26 / 28 | 4.2 / 26 / 28 |
| Thrust vectoring | 0 | 0.5 (pitch) | 0 | 0 | 1 | 1 | 0 | 0 |
| Max roll (°/s) | 130 | 155 | 180 | 135 | 160 | 140 | 120 | 160 |
| Hit points | 100 | 85 | 80 | 120 | 95 | 115 | 130 | 85 |
| Radar range (km) / cone (±°) | 60 / 60 | 50 / 60 | 35 / 60 | 55 / 60 | 50 / 75 | 55 / 60 | 60 / 60 | 30 / 60 |
| Stealth | 0.85 | 0.80 | 0.15 | 0 | 0.60 | 0.05 | 0 | 0.15 |
| SRM / MRM (before revision 30) | 2 / 4 | 2 / 4 | 4 / 2 | 4 / 4 | 2 / 4 | 4 / 6 | 4 / 6 | 4 / 2 |
| Cannon / rounds (before revision 30) | RC-25 / 180 | RC-20 / 480 | RC-20 / 510 | RC-20 / 940 | HC-30 / 150 | HC-30 / 150 | HC-30 / 150 | HC-30 / 150 |
| Countermeasure salvos (before revision 30) | 24 | 24 | 40 | 60 | 30 | 60 | 60 | 40 |

**Stores since revision 30: the real jet's.** At the owner's request each jet carries the real weapons of the jet it is
modelled on, in its standard air-to-air load. Guns, rounds and missile loads come from official fact sheets and
published configurations; flare and chaff loads are rarely published, so they come from the dispensers' published
capacities where known, and stay at the game's earlier figure where not.

| Jet (modelled on) | Gun and rounds | Missiles | Flares / chaff | Strike load (Russia, §13.1) | Source of the load |
|---|---|---|---|---|---|
| Shade (F-35A) | GAU-22/A 25 mm, 182 | 4 AIM-120D (internal) | 32 / 32 | — | Stealth air-to-air load: two missiles in each bay; its AIM-9X would ride outside. Flares and chaff not published: the game's earlier 32 salvos |
| Tempest (F-22A) | M61A2 20 mm, 480 | 2 AIM-9X + 6 AIM-120D (internal) | 24 / 24 | — | USAF fact sheet (six AMRAAM in the main bay, a Sidewinder in each side bay). Flares and chaff not published: the game's earlier 24 |
| Kestrel (F-16C Block 50) | M61A1 20 mm, 511 | 2 AIM-9X + 4 AIM-120D | 30 / 60 | — | Air-to-air stations 1–3 and 7–9; four ALE-47 magazines, two of 15 flares and two of 30 chaff |
| Condor (F-15C) | M61A1 20 mm, 940 | 4 AIM-9X + 4 AIM-120D | 60 / 120 | — | USAF fact sheet (four AIM-120, four AIM-9X); ALE-45 as commonly cited |
| Prizrak (Su-57) | GSh-30-1 30 mm, 150 | 2 R-74M2 + 4 R-77M (internal) | 21 / 21 | 4 FAB-500M-62 + 2 R-74M2 | Two missiles in each main bay, one in each side bay; three dispensers of 14 cartridges |
| Yastreb (Su-35S) | GSh-30-1, 150 | 2 R-73 + 2 R-77-1 + 2 R-37M | 48 / 48 | 6 FAB-500M-62 + 2 R-73 + 2 R-77-1 | The air-combat load shown by Russian television (R-73 on the wing pylons, R-77 under the intakes, R-37M between the engines; Khibiny pods on the wingtips); 96 cartridges |
| Sapsan (Su-30SM) | GSh-30-1, 150 | 4 R-73 + 4 R-27R | 48 / 48 | 6 FAB-500M-62 + 2 R-73 + 2 R-27R | As photographed over Syria; 96 cartridges |
| Kobchik (MiG-29 9.12) | GSh-30-1, 150 | 4 R-73 + 2 R-27R | 30 / 30 | 4 FAB-500M-62 + 2 R-73 | Two R-27R inboard and four R-73 outboard; two BVP-30-26M dispensers of 30 |
| A-10C (revision 51) | GAU-8/A 30 mm, 1,174 | 2 AIM-9M | 240 / 240 | — | USAF fact sheet (GAU-8/A, 1,174 rounds); a pair of AIM-9M on the self-defence rail, as A-10s usually fly; ALE-40/47 dispensers, about 480 cartridges, half each |
| An-12 (revision 54) | 2 × AM-23 23 mm in the tail turret, 700 | — | 120 / 120 | 8 FAB-500M-62 | The DB-65U turret's two AM-23 with 350 rounds each; no missiles; the decoy dispensers of later Soviet transports; the bombs roll out of the cargo ramp |

The USAF carries the AIM-120D on its F-15C, F-16C, F-22A and F-35A, so every US jet does (the AIM-120C, the earlier
standard, stays in the game as the reference missile). Where a published total of cartridges has no split, it is half
flares and half chaff. The Sentinels (§13.4) are fictional and keep 60 of each.

Revision 10 (M3 balance pass, §9.4) changed these from the table above, in the data files only: hit points Condor 105,
Prizrak 110, Yastreb 100, Sapsan 100, Kobchik 90 (a proximity hit does about 85 damage, so hit points decided most
fights); the Shade has 32 countermeasure salvos, a 5.5 m hit radius and α_max 28° / limiter 32°; drag was tuned so the
Condor is fastest, the Tempest accelerates best and the Sapsan slowest (Condor CD0 .015 and α_max 22°, Tempest CD0 .018
and K .125, Shade CD0 .025, Yastreb K .14). The Sapsan's two-seat crew still locks fastest, but it no longer has the
most hit points.

G limits are +9 / −3 for all. Performance targets per aircraft live in the data files. Example for Kestrel: top speed
M 1.9–2.3 at 11 km and M 1.1–1.4 at sea level; instantaneous turn 20–27 °/s at 170 m/s and 1 km; 1 G stall 50–75 m/s.

### 9.4 Balance process

- A seeded bot-vs-bot tournament runs in tests (M3): every aircraft pairing, ace bots, a neutral head-on merge,
  300 seeds per pairing (revision 30; 100 since revision 10: about 60% of Ace duels end undecided after 3 minutes, so
  50 seeds left too few decided duels). `npm run tournament` runs it on all cores in about 70 s; `TOURNAMENT=1 npm
  test` runs it as a test.
- Each pairing's win rate (of the decided duels; a mid-air collision is a draw) must be 35–65%. If one isn't, adjust
  that aircraft's data file (never the flight code) and re-run.
- Result (revision 10): every pairing within 35–65% over seeds 1–100, and between 38% and 62% over seeds 1–200.
- Revision 16 (fuel, departures; duels fly in still air): the Sapsan's afterburner went from 250 to 243 kN, the
  Shade's departure resistance is 0.7 and its hit radius 5 m. Every pairing is within 35–65% again; Shade–Sapsan
  (36%) and Kestrel–Prizrak (35%) sit at the edge. Fuel barely changes a 3-minute duel; departures were the Shade's
  problem (5–6 spins per 100 duels at resistance 0.5, 2 at 0.7). Departure resistance per jet: Shade 0.7, Tempest 0.7,
  Kestrel 0.6, Condor 0.5, Prizrak 0.85, Yastreb 0.85, Sapsan 0.4, Kobchik 0.55 (Sentinel 0.3). Internal fuel (kg):
  Shade 7,500, Tempest 7,800, Kestrel 3,200, Condor 6,000, Prizrak 8,500, Yastreb 8,000, Sapsan 8,500, Kobchik 3,500
  (Sentinel 20,000).
- Revision 21 (G tolerance, §8): the AI pilots' G management (§14) shifts the fights, as nobody holds 9 G any more.
  Easing at strain 0.6 with a 6 G tolerance put 4 pairings outside, smoother easing 12–13; the tolerance went to 7 G
  and easing to 0.55, and every pairing is within 35–65% over seeds 1–100 again (1,021 draws). Over seeds 1001–1300
  five pairings fall outside (Kestrel and Condor against the Prizrak and Yastreb, Tempest–Yastreb), against four
  before revision 21 on the same seeds: those pairings were already weak, and stay for a later balance pass.
- Revision 30 (the real weapons, §10): with each jet's real load, 8 pairings fell outside 35–65% over seeds 1–100,
  the USA losing: the Tempest won 12% against the Prizrak. Three causes, three fixes:
  - The Prizrak's R-77M against the AIM-120C. The USAF carries the AIM-120D on all four US types, and that is the
    R-77M's counterpart (§10.2): with it 6 pairings were outside.
  - US jets chasing a Russian jet low flew into the ground at nearly 400 m/s on full afterburner (5–6 of every 60
    duels for the Tempest and the Condor): an AI pilot sinking faster than 40 m/s now pulls out with the power off and
    the airbrake out (§14). 2 pairings outside over seeds 1–300.
  - Hit points (data): the Prizrak back to the 95 of the first table (it got 110 in revision 10, before it carried a
    better missile than its opponents), and the Kestrel, which carries 30 flares where it had 40 salvos, 90 (was 80).
  - Over seeds 1–100 three pairings still read 24–35% (Kestrel–Prizrak, Kestrel–Yastreb, Condor–Yastreb) where seeds
    1–300 give 38–45% and seeds 1001–1300 36–51%: about 35 decided duels per pairing are known to only ±9%. The
    tournament now runs 300 seeds (about 100 decided duels, ±5%; 70 s on four cores, `TOURNAMENT=1 npm test` about
    five minutes on one). Result: every pairing within 35–65% over seeds 1–300 (lowest Kestrel–Yastreb and
    Tempest–Yastreb 38%, highest Shade–Kobchik 61%) and over seeds 1001–1300 (36% to 61%).

### 9.5 Attack aircraft: the A-10C (revision 51)

The owner sent a 3D model of the A-10 (Tripo) and asked for it in the game. The A-10C Thunderbolt II (id `warthog`)
flies for the USA as an **attack aircraft** (`attack: true`), outside the eight-fighter roster of §9.2:

- **Open from the start** (pilot level 1, a starter jet in the hangar), so the owner can fly it at once.
- **Pilots only:** bots fly fighters (`listFighters`: the roster less attack aircraft), so a bot team is never
  weakened by a gun jet in a dogfight; the balance tournament (§9.4) pairs fighters only. Free Flight's target drones
  take every jet in turn, the A-10C included.
- **Data** (`src/shared/data/aircraft/warthog.ts`): 18,000 kg, 47 m² wing, two TF34 turbofans of 40.3 kN each and
  no afterburner (military and full thrust are the same 80.6 kN), CD0 .07 and K .061 (straight wing, pylons,
  pods and gear fairings), CLα 5.0, α_max 17° / limiter 22°, +7.3 / −3 G, roll 125 °/s, pitch 24 °/s, 4,990 kg of
  fuel, departure resistance 0.9. Radar 20 km / ±30° (a ranging radar for the gun, no stealth), IR signature 0.6
  (the engines sit high, shielded by the tail and the wings), helmet sight, 150 hit points (the titanium tub), hit
  radius 8 m. HUD in knots and feet.
- **Performance** (tests): top speed M 0.80 at 11 km and M 0.59 at sea level (real: 381 kt, about M 0.58),
  instantaneous turn 20 °/s at 170 m/s, 1 G stall 64 m/s. Validation lets attack aircraft have a thrust-to-weight of
  0.3–0.8 and CD0 up to .08; one jet is support or attack, never both; flares and chaff up to 300.
- **No afterburner** (`hasAfterburner`: AB thrust above military): the throttle's top notch is full power; the HUD
  and touch throttle read MAX in green, not AB in amber; the take-off hint asks for full power; no flame at the nozzles
  (title screen, hangar and in flight); the camera's afterburner shake never comes; and every heat rule that keys off the
  afterburner (a seeker's lock range, the decoy chance of flares, visual detection range) reads it as off
  (`onAfterburner`). The jet starts in the air at 180 m/s, its cruise, not the fighters' 250 m/s
  (`SUBSONIC_SPAWN_SPEED`).
- **The GAU-8/A Avenger** (§10.1): 3,900 rounds a minute (16.25 projectiles a second of 4 rounds), 1,010 m/s, the same
  damage per round as the GSh-30-1 (8.7) and 3 mrad dispersion, 1,174 rounds: some 18 seconds of fire.
- **The AIM-9M** (§10.2): the R-73's airframe and motor with a ±40° seeker (off-boresight and gimbal, no helmet
  cueing), lock range 8.5 km tail / 3.5 km head-on, flares fool it 30%, 6.5 km launch range for bots. It goes last in
  the network's missile list, so the codes of the others do not change.
- **Model** (§15.4): the owner's model at full detail with three levels of detail; the nozzles of the engine pods are
  where the afterburner points would be, and the cockpit view sits at the canopy.

### 9.6 Transport aircraft: the An-12 (revision 54)

The owner sent a 3D model of the An-12 (Tripo) and asked for it on the Russian side as a transport. The An-12 Cub (id
`cub`) flies for Russia as a **transport aircraft** (`transport: true`), outside the fighter roster of §9.2:

- **Open from the start** (pilot level 1, a starter in the hangar), like the A-10C. **Pilots only:** bots and the
  balance tournament take fighters (`listFighters` leaves out attack and transport aircraft).
- **Validation:** transports use the support aircraft's ranges (mass, wing, power, agility, hit points, hit radius;
  a long straight wing may have K from .03); an aircraft is one of support, transport or attack at most.
- **Data** (`src/shared/data/aircraft/cub.ts`): 46,000 kg (empty about 28 t), 121.7 m² wing, four AI-20 turboprops
  of 52.5 kN static thrust each and no afterburner (210 kN military and full), CD0 .025, K .034, CLα 5.2, α_max 14° /
  limiter 16°, +3 / −1 G, roll 40 °/s, pitch 9 °/s, yaw 6 °/s, 10,000 kg of fuel, departure resistance 0.95. Radar
  25 km / ±60° (the RBP-3 navigation radar), no stealth, IR signature 1.4, two crew on the flight deck, 250 hit
  points, hit radius 14 m. HUD metric.
- **Turboprops** (`propellerMach`, `aero.ts`): a propeller's power is about constant with speed, so its thrust falls
  as speed grows. The thrust is the static thrust up to Mach 0.16 and then falls as 0.16 / Mach (with the jets'
  altitude lapse on top); the fuel flow is 30% of a jet's for the same static thrust and does not fall with speed
  (`PROPELLER_FUEL_SHARE`, about 0.25 kg per horsepower-hour). It lifts off in about 1.4 km at full power (stick
  60% back) and climbs at about 13 m/s; the military-power endurance at sea level is about two hours.
- **Performance** (tests): top speed M 0.70 at 11 km (it sinks to about 10.2 km, its ceiling) and M 0.55 near sea
  level (about 680 km/h; real 777 km/h at 7.6 km), instantaneous turn 9.3 °/s at 170 m/s, 1 G stall 69 m/s. The
  fighter-handling tests take a transport's measure instead: lift-limited at 90 m/s, a hard turn at 150 m/s costs
  more energy than flying straight, 3.5–6 s to roll inverted, two to four hours of fuel.
- **The tail gunner** (`tail-gunner.ts`, `stores.turret: 'tail'`): the gunner, not the pilot, fires the turret.
  Each tick the gunner takes the nearest live enemy within 1,200 m and inside a 60° cone about the tail, leads it as the bots'
  guns do and fires; with nothing there the gunner holds fire, and the pilot's trigger does nothing. Rounds leave the turret
  (0.49 of the length behind the centre and 0.1 above it) with the aircraft's velocity; they count as the An-12's
  kills. The guns are two AM-23 (§10.1): 2,500 rounds a minute together, 690 m/s, 20.8 per projectile of 4 rounds,
  9 mrad dispersion (a gunner swinging a turret), 700 rounds. Online, the host aims the gunner where the enemies are
  (no lag rewind) and the clients draw the tracers from the turret toward the enemy as they see it. The HUD and the
  touch panel call the gun `AM-23 TAIL`, and there is no gun lead marker. Free Flight's target drones take the An-12
  in turn too, and there its gunner holds fire: drones are unarmed (the entity's `drone` flag).
- **Look** (§15.4): four turning propeller discs, contrails from the four nacelles, gear of its own (a twin nose
  wheel and two tandem pairs each side), the muzzle flash at the turret. The chase views and the title screen's
  camera ride further back behind an aircraft longer or wider than a fighter, by its size over 19 m
  (`chaseScale`: 2.2 times for the An-12's 42 m span).

## 10. Weapons, targeting and countermeasures

Until revision 30 the weapons were gameplay abstractions with fictional names (the RC-20, RC-25 and HC-30 guns, the
"Dart" and "Lance" missiles, the "Anvil" bomb). Since revision 30 they are the real weapons of the jets the roster is
modelled on (§9.3), under their real names (`src/shared/data/weapons.ts`): calibres, rates of fire, muzzle velocities
and the differences between the missiles (seeker, guidance, motor, warhead) follow public figures, but ranges are
scaled to the game's sky, where radars see 30–60 km: a missile reaches about a fifth as far as the real one, and each
keeps its place against the others. Hit points and damage stay game numbers. Nothing about how the real weapons are
built or employed is modelled beyond that.

### 10.1 Cannons

Projectiles inherit the shooter's velocity and feel gravity and drag. Each simulated projectile represents several
rounds to keep entity counts low. Hit test: the projectile's swept segment against each enemy's hit sphere (lag-
compensated in multiplayer). There is no friendly fire.

| | M61A1 / M61A2 (F-15C, F-16C / F-22A) | GAU-22/A (F-35A) | GSh-30-1 (Russian jets) | GAU-8/A (A-10C, revision 51) | AM-23 × 2 (An-12 tail turret, revision 54) |
|---|---|---|---|---|---|
| Calibre, barrels | 20 × 102 mm, six | 25 × 137 mm, four | 30 × 165 mm, one | 30 × 173 mm, seven | 23 × 115 mm, one each |
| Rate of fire (projectiles/s × rounds each) | 6,000 rpm (25 × 4) | 3,300 rpm (18.3 × 3) | 1,800 rpm (15 × 2) | 3,900 rpm (16.25 × 4) | 2,500 rpm together (10.4 × 4) |
| Muzzle velocity (m/s) | 1,030 | 1,040 | 860 | 1,010 | 690 |
| Damage per projectile | 10.4 | 14.0 | 17.4 | 34.8 | 20.8 |
| Dispersion σ (mrad) | 2.5 | 3.0 | 3.5 | 3.0 | 9.0 (a gunner's aim) |
| Lifetime (s) | 3 | 3 | 3 | 3 | 3 |

The last projectile of a magazine stands for the rounds left (511 is not a multiple of 4), with its damage in
proportion. (Before revision 30: the RC-20, RC-25 and HC-30, with the same numbers except 1,000 and 880 m/s and the
RC-25's 54 rounds a second.)

**Lead marker** (a shared function used by the HUD, bots and the player's aim assist, §10.5): iterate the time of flight `t` three times,
then aim direction `= normalize(Δp + Δv·t + ½g·t²·ŷ)`.

### 10.2 Missiles

The reference missiles: the R-73 has the numbers of the old "Dart" and the AIM-120C those of the old "Lance".

| | R-73 (infrared; the "Dart" until revision 30) | AIM-120C (radar, M3; the "Lance" until revision 30) |
|---|---|---|
| Needs | IR seeker lock | Radar lock on a radar contact |
| Seeker acquisition cone | 10° half-angle around the designated target, nose, or helmet-sight direction | n/a (the launcher's radar) |
| Off-boresight limit | ±60° (±75° with helmet sight) | inside the launcher's radar cone |
| Lock time | 0.8 s (×0.7 with helmet sight) | 1.5 s (×0.7 two-seat, ×0.8 sensor fusion) |
| Lock range | 9 km tail aspect, 4 km head-on, ×1.3 vs afterburner | the launcher's radar detection range for that target |
| Guidance | proportional navigation (N = 3), 20 g limit, 0.5 s response lag | launcher-supported mid-course (target must stay in radar cone), independent when within 10 km × (1 − 0.5·stealth); N = 3, 20 g limit, 0.5 s response lag |
| Motor | 150 m/s² for 5 s | 110 m/s² for 8 s |
| Max flight time | 25 s | 60 s |
| Countermeasure | flares: 35% decoy chance per flare (×0.5 if the target is on afterburner) | chaff: 30% break chance per chaff cartridge (×1.3 vs stealthy targets) |
| Blast | 130 damage ≤ 4 m, linear to 0 at 18 m; proximity fuze 9 m | same |

**The real missiles (revision 30)** differ from the reference ones as the real weapons differ (reach is the
straight-line distance flown from 250 m/s at 6 km; real ranges for comparison):

| Missile | Carried by | Guidance | Differs from its reference | Reach |
|---|---|---|---|---|
| AIM-9X Block II | Tempest, Kestrel, Condor | imaging infrared | looks and turns its seeker 90° off the nose (±90° off-boresight and gimbal), flares fool it 15% (R-73: 35%), lock range 10 km tail / 4.5 km head-on | 13.7 km (real about 35 km) |
| R-73 | Yastreb, Sapsan, Kobchik | infrared | the reference | 13.7 km (real about 30 km) |
| AIM-9M (revision 51) | A-10C | infrared | an older seeker: ±40° off-boresight and gimbal, no helmet cueing, flares fool it 30%, lock range 8.5 km tail / 3.5 km head-on | 13.7 km (real about 18 km) |
| R-74M2 | Prizrak | infrared | better seeker against flares (20%) and a longer burn (6 s), lock range 10 / 4.5 km | 14.9 km (real about 40 km) |
| AIM-120C | (reference) | active radar | the reference | 32 km (real about 105 km) |
| AIM-120D | Shade, Tempest, Kestrel, Condor | active radar | GPS-aided, two-way datalink: 12 s burn, 90 s flight, chaff fools it 20% | 47 km (real about 160 km) |
| R-77-1 | Yastreb | active radar | matches the AIM-120C (lattice tail fins) | 32 km (real about 110 km) |
| R-77M | Prizrak | active radar (AESA) | two-pulse motor (13 s burn, 95 s flight), goes active from 12 km, chaff fools it 20% | 49 km (real about 190 km) |
| R-27R | Sapsan, Kobchik | **semi-active radar** | never goes active: the launcher's radar must hold the target to impact, and the target hears the lock all the way; shorter burn (6 s) and flight (45 s), more drag, chaff fools it 40%; 39 kg warhead: 140 damage, out to 20 m | 22.6 km (real about 73 km) |
| R-37M | Yastreb | active radar | made for big aircraft: 12 g, 0.7 s response lag, 14 s burn, 130 s flight, active from 20 km, 2 s lock, 3 s between launches; 60 kg warhead: 200 damage ≤ 6 m, out to 25 m, 12 m fuze | 74 km (real about 300 km) |

Each has its real length and diameter for the model in flight (from the 3 m AIM-9X to the 4.2 m, 38 cm R-37M), and the
range AI pilots fire it in (§14). `MISSILE_IDS` lists them for the wire (§7.1).

- **Common rules:**
  - Minimum interval between launches: 1 s for infrared missiles and 2 s for radar missiles (3 s after an R-37M).
  - The fuze uses closest approach within each tick, so fast closure never tunnels.
  - Missiles lose their target on leaving the seeker limit, terrain occlusion, or a successful countermeasure roll;
    they then fly ballistic.
  - Self-destruct below 250 m/s after burnout or at max flight time.
  - Missile drag: `C·ρ·V²` plus maneuver drag `0.1·|a_lat|`.
  - **Response lag:** the turning acceleration follows the guidance command with a first-order lag. A hard break
    started shortly before impact (roughly 1–2 s, depending on aspect) makes the missile miss; flying straight,
    turning gently, or breaking at launch does not. This gives skilled pilots a way to beat a missile without flares.
- **Countermeasures:** one key press releases a flare and a chaff cartridge (until revision 30 a "salvo" from one
  count; now each from its own, in the jet's real numbers, §9.3), whichever are left, at most once per 0.4 s. Each
  missile guiding on that aircraft rolls once per press against its own countermeasure: an infrared missile against a
  flare, a radar missile against chaff; with no flares left, chaff alone does nothing to an infrared missile. Flares
  burn 3 s; chaff lasts 4 s.
- **Launch input:** one key press launches one missile, and only with a lock.

### 10.3 Targeting and sensors

- **Visual:** aircraft within 6 km (8 km on afterburner) with terrain line of sight are spotted and shown on the HUD.
- **Radar** (scans at 5 Hz):
  - Detects aircraft inside the radar cone within `radarRange × (1 − 0.7·targetStealth)`.
  - Contacts appear on the radar display. Teammates' radar contacts are shared via team datalink (shown distinctly,
    and not lockable). As built (M5): every scan, each team's radar contacts are pooled; a pilot's datalink list holds
    those it does not detect itself. They show as faint solid jets on the radar display (revision 42; hollow diamonds
    before), hollow diamonds on the HUD and hollow markers on the map. Team Objective can take a team's datalink down.
- **Designation:** the target-cycle key cycles through spotted and radar contacts ahead, sorted by angle and range.
  The designated target gets the target box and the target-info readout (type, range, closure, aspect).
  - When nothing is designated, the contact closest to the nose (within 60°) is designated automatically at each
    radar scan. This helps new players, and bots use the same rule.
  - A designation is dropped when the target dies or is no longer a contact.
- **IR seeker** (of the selected infrared missile, with its own off-boresight limit and lock ranges) has states `SEARCH → TRACK (growl) → LOCKED (tone)`, evaluated every tick.
  - It looks toward the designated target when that is inside the off-boresight limit; otherwise along the nose, or
    along the helmet-sight direction when active.
  - Its lock is kept while the target stays inside the limit, within 1.2× range, and visible.
- **Radar lock:** builds only while a radar missile is selected (keys 1 / 2, §15.3) and one of its type is left, over
  that missile's lock time. The designated target must be an own-radar contact inside the cone. The lock is kept while
  detected; it also counts toward kill credit like an IR lock.
- **Radar missile flight (M3):** until the missile is within its active range, the launcher must stay alive with the
  target on its radar (inside the cone), or the missile loses the target and flies ballistic. Inside the active range
  its own seeker takes over (gimbal limit and terrain masking as for an infrared missile). A semi-active R-27R never
  goes active. The IR seeker runs only while an infrared missile is selected.
- **Clouds (M4):** a cloud between two points hides each from the other's eyes and from infrared seekers (search,
  track and lock) and breaks an infrared missile's guidance; radar and radar missiles see through. The cloud field is
  shared by the server, the simulation and the renderer.
- **Warnings:**
  - `LOCK` when an enemy radar lock is on you, or a radar missile its launcher still guides (HUD "RADAR LOCK", a
    warble): until it goes active, or to the end for an R-27R.
  - `MISSILE` (with bearing, range and time to impact) from the moment a missile guides on you. When the time to
    impact drops below 2 s the HUD tells you to turn hard.

### 10.4 Bombs (Strike mode only, M1d)

The FAB-500M-62, the Russian 500 kg general-purpose bomb in its low-drag shape for fighters (2.4 m, 40 cm), unguided,
for the Strike mode (§13.1). (Until revision 30: the abstract "Anvil", 8 to a jet, 40 damage within 30 m, 0 at 90 m.)

- **Carriage:** only Russian aircraft in a Strike match carry it, in their jet's strike load (§9.3): four for the
  Prizrak (in its main bays) and the Kobchik, six for the Yastreb and the Sapsan, with the missiles kept for
  self-defence in place of the rest. Every new aircraft (respawn) starts with a full strike load. No other mode or team
  carries bombs.
- **Release:** one press of G releases one bomb, at most one per 0.25 s. The bomb starts at the aircraft's position
  with the aircraft's velocity.
- **Flight:** gravity plus a simple speed-squared drag, like cannon projectiles (§10.1); no guidance. It detonates on
  reaching the surface (land or water). A bomb that leaves the combat area or falls for 60 s disappears.
- **Effect:** bombs damage ground targets only, never aircraft. Damage is 62 within 35 m of a target's center,
  falling linearly to 0 at 100 m, so two good hits (one two-bomb stick on target) destroy a target (100 HP, §11). The
  blast is generous on purpose: at 250 m/s the impact point sweeps about 4 m per frame, so a release a fraction of a
  second late should still count. The numbers were chosen with the Strike bot tests (§19): at 50 / 30 m / 90 m a
  Veteran with four bombs never destroyed two targets unopposed, at 60 / 35 / 100 it did 5 times in 10 (8 needed), at
  75 the Veteran Kobchik beat the Veteran Kestrel 16 times in 20 (7–13 wanted); 62 gives 8 in 10 and 20 of 40.
- **Impact prediction:** a shared function integrates the same bomb physics from the current aircraft state until the
  path meets the terrain. The HUD and the bots use it; it must agree with the real impact within 5 m.
- **After the launcher dies:** bombs already falling keep going and still count. Impacts after the match has ended
  have no effect.

### 10.5 The player's weapons (revision 20)

The owner found hitting far too hard. In bot duels (a bot brain flying a jet that counts as the player, 30–60 seeds each,
Kestrel against Kobchik) a Veteran's Darts hit Veteran bots 0% of the time and Rookies 18%: every flare salvo of the
last three seconds rolls again, so a disciplined bot that releases six salvos decoys about nine missiles in ten. The
player's weapons (`PLAYER_MISSILES`, `PLAYER_GUN_REACH` in `src/shared/data/weapons.ts`) therefore differ from the
table above; AI pilots fire the plain ones.

| | Player's missiles (the R-73 and AIM-120C figures; since revision 30 the same changes apply to every missile) |
|---|---|
| Countermeasures | decoy or break chance ×0.3 (R-73 10.5% per flare, AIM-120C 9% per chaff) |
| Lock time | ×0.7 (R-73 0.56 s, AIM-120C 1.05 s) |
| Infrared acquisition cone | ×1.3 (13°) |
| Guidance | N + 0.5 (3.5), g limit ×1.25 (25 g), response lag ×0.7 (0.35 s), gimbal limit + 10° (70°) |
| Blast | full-damage and outer radius + 2 m (130 damage ≤ 6 m, linear to 0 at 20 m); proximity fuze + 2 m (11 m) |
| Cannon | rounds hit within three times the target's hit radius (twice at first; the owner asked for more) |
| Gun aim assist | with the nose within 10° of an enemy's lead point (the HUD pipper) and within 1.5 km, the rounds leave toward the lead point; the help fades out by 15° (`src/shared/weapons/gun-assist.ts`; 3°/6° at first). The HUD draws a ring that closes on the pipper as the assist takes hold and turns red when it holds fully |

Measured with the same duels (missile hit rates; wins out of the duels flown, 60 after; "Dart" and "Lance" are the
R-73 and AIM-120C of today):

| | Before | After |
|---|---|---|
| Rookie player vs Veteran bot | Dart 18%, Lance 7%, 5 wins of 40 | Dart 29%, Lance 38%, 38 wins |
| Rookie player vs Ace bot | Dart 0%, Lance 4%, 3 wins of 40 | Dart 11%, Lance 10%, 11 wins |
| Veteran player vs Veteran bot | Dart 0%, Lance 16%, 10 wins of 30 | Dart 31%, Lance 38%, 51 wins |
| Veteran player, guns only, vs Veteran bot | 18% of projectiles hit | 46% at twice the radius, 57% at three times |
| The same, firing whenever the enemy is within 8° and 1 km (a loose, human-like trigger) | — | 13% at three times the radius, 18% with the 3°/6° aim assist (vs Rookies 3% → 6%) |

The owner then asked for about 50 wins in 60 against Rookies. In the gun-only duels with the loose trigger (Veteran
skill, Kestrel vs Kobchik) the Rookie bot's opening missiles, 16–22 s in and before any gun range, kill the player in
about a third of the duels (61 of 180), so no aim can win more than about 40 in 60 there. The assist was widened
until the player won nearly every duel that came to guns: 19 wins in 60 at 3°/6°, 25 at 6°/10°, 33–41 at 8°/12°, and
37 in 60 (112 of 180, 7 draws, the rest lost to opening missiles) at 10°/15°. With all weapons the Rookie-skilled
player already won 46 of 60 against a Rookie (the fights end with missiles before the guns, so the aim does not
change it).

Aces stay hard: they release the most flares and break best. A first try with stronger assists (×0.2 decoy, 30 g,
0.25 s lag) made the Dart hit 57–73% and the player win nine duels in ten; the owner asked for "a little" easier.

### 10.6 Rearming at an airfield (revision 22)

The owner asked for a way to fly home and take on missiles and gun rounds again (`src/shared/world/supply.ts`).

- **Where:** the team's own airfield or a neutral one; never the enemy's. Lechovia has one of each team's and two
  neutral (Wilkowo and Sokolica, 58 km either side of the middle; Morzysko and Skalnik). Strike and Training fly on
  the Test Range, which has none.
- **Supply pass:** over the runway (its length, within 250 m of the centre line), at most 150 m above it and 130 m/s
  (about 250 kt), for 3 s: missiles (of every type the jet's load has), gun rounds, flares and chaff back to a fresh
  jet's, and the tanks full. The roll-out after a landing counts the same, below 130 m/s on the runway.
- **Stopped:** on the wheels anywhere on a friendly airfield's ground (the runway, its overruns and ±450 m either
  side, so a jet that has steered off the runway still counts) at under 5 m/s for 5 s, the jet is repaired to full hit
  points as well. On the wheels the brakes also take the engines to idle: above about half throttle they outpull the
  brakes, and in the browser a jet landed at 80% throttle rolled on at 40 m/s with the brakes on.
- Each happens once per stay in that state, and only when it would give something (a weapon or flare used, fuel
  under 90%, or for a stop damage), so a runway start or a climb-out over the home field gives nothing. Bombs belong
  to a Strike sortie and are not reloaded. The World emits `resupplied` (with `repaired` after a stop) and exposes
  the progress (`World.supplyProgress`).
- AI pilots do not fly home to rearm; the rule applies to them all the same.

## 11. Damage model

- **Hit points** per aircraft (§9.3). Cannon damage is per projectile; missile blast uses distance falloff (§10.2).
- **Damage states:**

| State | HP | Effects |
|---|---|---|
| Healthy | ≥ 60% | none |
| Damaged | 30–60% | smoke, thrust ×0.9 |
| Critical | < 30% | fire trail, thrust ×0.75, roll rate ×0.7 |
| Destroyed | ≤ 0 | explosion |

- **Credit:** the kill goes to the last enemy who damaged the aircraft. A crash within 15 s of enemy damage or an
  enemy lock credits that enemy ("maneuver kill"); otherwise the death is uncredited.
- **Other deaths:**
  - Mid-air collision (centers closer than `0.5·(r₁ + r₂)`) destroys both aircraft.
  - Leaving the combat area, or climbing above 18 km, for 15 s continuous → destroyed.
  - Blacking out under G (§8, revision 21): the jet flies on with the slumped stick until it hits the ground. The
    death is a `blackout` (`BLACKED OUT (G-LOC)`; kill feed "blacked out and crashed"), credited like a crash: within
    15 s of an enemy's damage or lock that enemy gets the kill ("forced a G-LOC").
- **Respawn:** after 5 s, per the mode's spawn rules, with full stores.
- **Ground targets (Strike, M1d):** each has 100 hit points and takes damage only from bombs (§10.4). It shows smoke
  below 50% and becomes a burning wreck at 0, when it counts as destroyed. Targets are not repaired.

## 12. Maps

### 12.1 Terrain core (all maps)

- **`GridTerrain`:** a height grid (Float32) with bilinear `heightAt(x, z)`, `surfaceAt = max(heightAt, 0)`,
  `normalAt`, and a line-of-sight test that samples every 250 m.
- **Deterministic generation** from a seed. The server, the client physics and the terrain renderer all use the same
  grid, so collisions match the visuals.
- **Features** layers generated from the same seed: water, land cover, settlements, roads, airfields.

### 12.2 Test range (M1)

- 60 × 60 km, grid 512² (~117 m cells).
- **Terrain:** rolling farmland in the center, a lake, a river valley, a hill ridge in the south rising to about
  1,200 m, and sea along the north edge.
- **Shading:** satellite photos blended by land class (farmland, forest, mountain, sand, water, snow), per
  `2026-09-29-realistic-graphics-design.md`.
- **Combat area:** a 25 km radius circle.
- **Spawns:** the two teams spawn airborne 15 km apart, facing each other.
- **Strike layout (M1d):** three target sites on open farmland west of the river, about 8 km apart along a north–south
  line, each on flat, dry ground away from the lake. The USA spawns 8 km west of that line at 4,000 m; Russia spawns
  24 km east of it at 5,000 m. Both face the targets.

### 12.3 Lechovia (M4)

200 × 200 km, grid 2049² (~98 m cells), rendered with quadtree LOD chunks built in a Web Worker.

**As built (revision 11):**
- Generated in about 3 s from a seed (`src/shared/data/maps/lechovia/`): base noise heights, then rivers, lakes, the
  lagoon and airfields are carved or flattened into the grid, and a land-cover grid is painted (sea, lake, river,
  beach, field, meadow, forest, rock, snow, marsh, urban, airfield). The page generates it in an inline Web Worker
  while the title screen is up; the server generates every map once at start.
- Rivers: the Lechna (source in the southern range, through the capital Lechów, out to sea west of the lagoon) and the
  Odrawa in the west. Their water level only falls toward the sea and stays below the banks; valleys slope down to
  them over 1.5 km. About 40 glacial lakes in the north-east lake district and a few elsewhere.
- Cities: Lechów (capital), Morzysko (port), Odrzyn, Skalnik (foothills), Pojezierz (lake district). Sixty villages
  named from Polish-like syllables, never a real major city.
- Roads: A* over a 500 m grid (climbing and bridges cost extra, lakes and the sea are impassable), smoothed; highways
  join the cities, a local road joins every village and airfield to the network.
- Airfields: Wilkowo Air Base (USA, west, runway 09), Sokolica Air Base (Russia, east, runway 27), Morzysko and Skalnik
  (neutral). 3,000 m (2,500–2,600 m neutral) by 45 m runways, flattened ground ±450 m, a parallel taxiway, an apron,
  four arched hangars and a tower.
- Combat area: 85 km radius around the centre. Airborne spawn lines 15 km either side of the capital at 5,000 m.
- **Reading the land from afar (revision 48).** At the owner's request ("from far away you should clearly see there is
  a city, mountains, valleys, rivers"). Far terrain chunks space their vertices up to 32 height samples apart (3 km),
  and the land classes were per vertex, so rivers (200–450 m wide), villages and the outlines of towns and forests
  dropped out or smeared at range. Now:
  - A land map (`render/terrain/land-map.ts`, built in the terrain worker, one RGBA texel per height sample, 2049²,
    mipmapped, 8× anisotropic): water, town and forest shares, and a ridge-or-valley value (height against the mean
    within 1.5 km, ±256 m). The terrain shader takes forest, water and towns from it at every pixel; the other
    classes still come from the vertices, scaled so the shares add up to one.
  - Towns are lighter, concrete grey and red-brown tiled roofs in blocks (88% over the photo, parks aside).
  - Water is a deep blue (0.02, 0.055, 0.08) with roughness 0.12, so rivers and lakes mirror the sky at a slant.
  - Ridges are up to 20% lighter and valleys up to 20% darker; the terrain takes 80% of the sky's light (other things
    100%), so the sun shapes the hills more.
  - Woods on the hills, farmland in the valleys: the generator's forest score rises with the height the hills add
    there (+0.55 from 80 to 300 m). Forest covers 43% of the land (was 34%).
  - Then the owner asked for buildings, trees and relief clearly visible from further still:
    - Slopes on every pixel: the land map also holds the ground's normal per height sample (RG8), and the terrain
      shades every pixel from it (plus the ground materials' relief near the camera), so far hills keep their light
      and shade on chunks whose vertices are kilometres apart.
    - Far forests: a sixth ground layer, tree crowns seen from above (`canopy`, drawn by the texture tool: round,
      overlapping crowns 2.5–5 m across, each its own green, with a relief map), one tile per 48 m. Beyond the 3-D
      trees (in over 70–95% of the trees' range, everywhere when the preset draws none or the jet is above their
      range) forests show these crowns, lit by their own relief and tinted a darker green than the fields; from 2.5 to
      7 km a 2.7× coarser sampling, turned 37° (its relief turned back to match), takes over, so woods keep a texture
      of tree clumps further out.
    - Haze in clear air about 5% at 10 km and 35% at 30 km (density 2.2e-5; was 7% and 50%).
    - Village buildings drawn to 30 km (was 18), castles to 35 km (was 25); cities stay at 45 km.
- **Hills (revision 47).** At the owner's request ("not that flat"): until then the land north of the foothills varied
  by about ±45 m over 45 km (27 m of relief within 1.5 km on average, nothing above 244 m). `relief` in `generate.ts`
  now adds, before rivers, lakes and airfields are carved: rolling ground everywhere (swells of about ±40 m some 3 km
  apart, with an 800 m ripple); and hill country over broad uplands (a 55 km noise, about half the land, and all the
  foothills), hills of 150–600 m with ridges and winding valleys some 8 km apart (a lightly warped five-octave
  noise, squared). A first cut with gentler, wider hills (12 km apart, slopes of about 5°) hardly showed from the
  air, so the hills are steeper. Less in
  the lake district, the eastern lowland (where inland ground never dips below 6 m) and the high mountains. Round
  every city the hills fade out from 8 km beyond its edge, and round every airfield from 11 km to the sides and about
  25 km along the runway, so approaches and climb-outs clear a 3° slope; the rolling keeps a third of its height
  there. Villages pick level ground (under 50 m from lowest to highest within the village below 280 m, 120 m above)
  and lakes a hollow (under 70 m within 1.5 times their length). The hills are computed on every other grid sample
  and read back bilinearly, so generation takes about 3 s (was 2.5). Relief within 1.5 km now averages about 170 m,
  hills north of the foothills reach about 700 m, and rivers cut valleys through the uplands.
- Rendering: 64-cell chunks at six levels, chosen by distance (graphics preset: split at 1.1, 1.4 or 1.8 chunk
  widths), skirts against cracks, parents shown until all children are built, an outer ring that stretches the map's
  edges to the horizon. Roads are ribbons that bridge rivers, and the terrain shader tints towns and marshes. Towns:
  see Polish towns below (revision 27; until then, about 12,000 instanced boxes with gable-roof caps).
- Sky: the Preetham model scaled to the scene's brightness (brighter while the sun is low), lighting the scene through
  an environment map rebuilt whenever the sun has moved 1.5°; haze takes the sky's horizon colour; stars, a full moon
  opposite the sun, moonlight and a dim night ambient; exposure rises at night. Revision 19 (the owner found dusk and
  night too dark to see): a fill light and +0.4 exposure while the sun is low (under ~20°), and at night a stronger fill
  (2.0), moon (1.1) and exposure (2.3), a lighter night sky, haze and image-based light, and moonlit blue-grey clouds;
  full daylight is unchanged.
- Weather (cloud base and top): Clear; Scattered 25% (1,600–2,700 m); Broken 60% (1,300–3,200 m); Overcast, a deck
  1,100–2,300 m; Rain, a deck 800–2,600 m with rain streaks below it. Cumulus are soft billboards placed in 1.6 km cells
  where the shared cloud field has cloud, sorted back to front, drawn within 20, 30 or 40 km (graphics preset);
  inside a cloud the haze closes to a whiteout. Revision 25: the white-out goes by where the jet the camera follows is,
  not the camera, and the overcast deck is drawn in 64 × 64 tiles (about 6 km) rather than one quad 400 km across.
- Time: 52° N at the equinox (sunrise 06:00, noon sun 38° up in the south, sunset 18:00). Start times Dawn 06:30, Day
  12:00, Dusk 17:30, Night 23:00; the clock runs one game hour per real minute unless held. The HUD shows the local
  time and dims at night.
- Night: town and street lights, runway edge (white), threshold (green) and end (red) lights, and red, green and
  white navigation lights with strobes on every jet.
- Wind (revision 16): surface / 11 km speed and gust share per preset: Clear 3 / 15 m/s, 10%; Scattered 5 / 20, 15%;
  Broken 7 / 25, 20%; Overcast 9 / 28, 20%; Rain 12 / 32, 35%. The speed holds to 1 km, then rises to the upper-air
  value at 11 km while the direction veers 30°. The direction it blows from is drawn from the match seed, anywhere
  round the compass (revision 18; revision 16 drew westerlies between 200° and 340°, which favoured one team). Gusts are three smooth waves in space and time per axis (vertical at 40%), bounded by the gust
  share. Training, tests and the balance tournament fly in still air (`EnvironmentSettings.calm`). Smoke, fire and
  contrails drift with the wind; the clouds stay put.

- **Polish towns (revision 27, `src/client/render/world/buildings/`):** at the owner's request ("really realistic
  Polish buildings"). About 13,000 buildings, the same every time, all on town ground (barns also on fields), clear of
  the roads by their kerbs (an exact footprint test against every road segment) and of each other.
  - **Plan (`town-plan.ts`, pure, tested):**
    - Every city has an old town (Stare Miasto): a grid of 92 × 72 m perimeter blocks with 16 m streets. Tenements
      (kamienice, 9–15 m wide, three to six storeys) stand wall to wall round each block. The market square (rynek),
      paved in granite setts over the lie of the ground, has the town hall (ratusz) in it, with a 52 m tower (64 m
      in the capital). A brick Gothic church stands on the block at its corner, its nave east–west, two unequal
      towers (82 and 69 m) in the bigger cities. Morzysko, the port, has narrow Hanseatic houses with stepped gables
      to the street.
    - In a ring round the old town are estates (osiedla) of panel blocks: four- and five-storey slabs 60–110 m long,
      ten- and eleven-storey slabs, and point towers of 14–17 storeys, in parallel rows.
    - Toward the edge, suburbs of detached houses: the grey "Polish cube" (kostka) with a low hip roof, and newer
      plastered houses with steep tiled roofs.
    - On the edge, an industrial zone: halls with roof lights and red-and-white chimneys. Odrzyn has a power station
      with a 260 m chimney and two 125 m cooling towers.
    - Lechów, the capital, also has a palace-of-culture tower (231 m, stepped, with pinnacles and a spire) about a
      kilometre from its old town, with ten glass towers of 96–230 m round it.
    - Villages are street villages (ulicówka): farmhouses facing the road with barns behind, and a white church with
      a baroque helmet. Above 280 m they are highlander villages: timber houses under steep shingle roofs and a
      wooden church; Skalnik's outskirts are highlander too.
    - A red-brick castle (curtain walls, corner and gate towers, the high castle and its keep) stands by the river a
      few kilometres from Morzysko.
  - **Look (`facade-textures.ts`, `archetypes.ts`):**
    - Canvas textures painted at real scale (metres per repeat):
      - tenement fronts with window surrounds and pilasters, and shop fronts;
      - panel-block storeys of PVC windows and loggias;
      - house walls; Gothic brick with lancet windows; plain brick; sandstone ashlar; curtain-wall glass;
      - metal cladding; boards; logs; white plaster with arched windows;
      - roof tiles, shingle, roofing sheet, flat roofs, concrete and the squares' setts.
    - Colours come per vertex: pastel tenements under red tiles; white, cream or pastel blocks with a coloured stripe
      at the staircases; grey cubes; copper-green spires and helmets.
    - Each facade with windows has a second canvas of lit windows (warm and cool, some dark) as its emissive map. It
      fades in as night falls (`setWindowLight`).
  - **Meshes (`mesh-builder.ts`, `world-features.ts`):**
    - Each town is built into one flat-shaded, non-indexed mesh per material, 18 materials at most. Positions are
      relative to the town's centre. Walls reach 3 m into the ground.
    - A town is built when the camera comes within 45 km of a city, 18 km of a village or 25 km of the castle. It is
      built a little each frame (4 ms at most; the first frame builds everything in range at once). It is freed 25%
      beyond that distance.
    - Lechów is about 2,350 buildings and 270,000 vertices, and takes about 235 ms to build (spread over frames). All
      towns together are 1.15 M vertices, but only those in range are ever built.
  - **Night lights:** town lights come from the plan, one in most lit buildings (two in the big ones), on the front
    at a random storey. Chimneys, cooling towers, the palace and the glass towers carry a red light on top.

- **Geography inspired by Poland:**
  - **North:** a sea coast with beaches, a sand spit and a lagoon.
  - **Northeast:** a lake district of forested moraine hills and dozens of lakes.
  - **Center:** broad plains of strip fields, woods and villages. A great river runs from the southern mountains north
    to the sea, with the capital on its banks; a second river runs along the west.
  - **South:** foothills, then a mountain range along the southern edge, with peaks to about 2,400 m and valleys.
  - **East:** large forests and marshes.
- **Places:** all fictional.
  - About 5 cities with curated fictional names, and about 60 villages with names generated from Polish-like
    syllables (checked against a list of real major cities).
  - Roads: highways between cities and local roads to villages, routed over terrain cost.
  - **Military airfields** (fictional, with runways, taxiways, hangars and a tower): one per team at the west and east
    edges, and two neutral ones.
- **Rendering:**
  - Terrain shading: strip fields, forests, urban tint, rock and snow on high slopes.
  - Water: the sea plane; rivers and lakes via water-flagged terrain vertices.
  - Settlements: instanced buildings per settlement (revision 27: Polish towns, see above).
  - Roads: ribbons.
- **Weather presets:** clear, scattered, broken, overcast (+ light rain). They drive cloud-layer coverage and altitude,
  fog density and light. Clouds block visual detection and IR locks.
- **Day/night:**
  - Time of day is a room setting and advances at a configurable rate (default 1 game hour per real minute; can be
    frozen).
  - The sky, sun and moon, stars and ambient light follow it.
  - At night: city lights, runway lights, aircraft navigation lights and a dimmer HUD.

## 13. Game modes

All modes implement `GameMode`: setup, per-tick update, scoring on events, spawn rules, win conditions, and HUD status.

| Mode | Rules | Milestone |
|---|---|---|
| **Free Flight** | No scoring or enemies (optional passive AI targets); spawn anywhere; time-of-day and weather controls | M1 |
| **Team Deathmatch** | +1 per enemy kill; each death of a team's aircraft gives the other team +1; first to 15 or most after 10 min | M1 (vs AI), M2 (online) |
| **Air Superiority** | Three capture zones (cylinders, 4 km radius, 1–7 km altitude) along the front. A zone's capture progress moves toward the team with more aircraft inside (rate ∝ numeric advantage, 10 s to capture with +1). Each owned zone gives +1 point every 2 s. First to 300 or most after 12 min. Details in §13.3 | M5 |
| **Team Objective** | Each team protects two AI-flown high-value "Sentinel" radar aircraft (slow, 400 HP; the USA's sturdier, §13.4) orbiting behind its lines. Destroying one gives +20 and cuts the enemy team's datalink for 60 s; kills give +1; destroyed Sentinels return after 120 s. First to 60 or most after 15 min. Details in §13.4 | M5 |
| **Strike** | Russia must destroy two of three ground targets; the USA must hold them for 9 min. 4 aircraft per team. Details in §13.1 | M1d (vs AI) |
| **Training** | A guided first flight in four lessons; no score, cannot be lost. Details in §13.2 | M1c |

**Spawning:** airborne at the team's spawn line (5,000 m, 250 m/s, facing the front) or, from M4, at the team's airfield
on the runway, as the player chooses. Strike uses its own spawn points (§12.2).
- Runway starts (M4) are offered in Team Deathmatch and Free Flight on maps with a team airfield, at full military
  power from 150 m past the threshold. Revision 26: a team's first jet (the player's, or the first AI pilot of the other
  team) on the centre line, the rest in rows 300 m apart behind it, two to a row 12 m either side of the centre line
  (`runwaySlot`); the first jet used to stand in the left lane. Strike always starts in the air.
- Revision 26: when the player starts on the runway, the AI pilots of both teams start their first life on their own
  team's runway too (`firstStart`) and take off at the same moment; they come back in the air after a death so the
  fight goes on, while the player keeps the start they chose.

### 13.1 Strike (M1d)

An asymmetric mode: Russia attacks, the USA defends. In M1d it is a 1v1 against one AI pilot, like Team Deathmatch,
and the player's jet decides the side: the Kestrel defends for the USA, the Kobchik attacks for Russia.

- **Targets:** three fictional facilities, "A" (supply depot), "B" (radar site) and "C" (fuel depot), placed per §12.2.
  Each has 100 HP and is damaged only by bombs (§10.4).
- **Aircraft:** each team has 4 aircraft. Any loss uses one: shot down, crashed, mid-air collision, or leaving the
  combat area. After a loss the next aircraft spawns 5 s later with full stores; a team with none left does not
  respawn. (Online, from M2, each team gets 4 aircraft per player.)
- **Time limit:** 9 minutes (8 before revision 10: with Lances on both sides the Veteran attacker's win rate fell to
  29%; 9 minutes brings it back to 49% over 80 seeds).
- **Loads (revision 30):** the attackers carry their jet's strike load (§9.3, §10.4): four or six FAB-500M-62 and two
  to four missiles; the defenders their usual air-to-air load. The Strike bot tests still hold: a Veteran or an Ace
  Prizrak destroys two targets unopposed within 9 minutes in 8 or more of 10 seeds, and a Veteran Kobchik attacking
  beats a Veteran Kestrel defending in 7–13 of 20 (20 of 40 over seeds 1–40).
- **Russia wins** when two targets are destroyed, or when the USA loses its 4th aircraft.
- **The USA wins** when the time runs out, or when Russia loses its 4th aircraft.
- **No draws.** The checks run each tick in this order, and the first that applies decides the match:
  1. Two targets destroyed → Russia wins. A target destroyed in the final tick still counts.
  2. A team has lost its 4th aircraft → the other team wins. If both lose their last aircraft in the same tick, the
     USA wins: the attack failed.
  3. Time is up → the USA wins.
- **Ordnance:** bombs released before the attacker died still count; impacts after the match ends do not.
- **Mode status** (for the HUD and the end screen): time left, each target's HP, aircraft left per team, the winner,
  and the reason (targets destroyed, targets held, or a team out of aircraft).

### 13.2 Training (M1c)

- **Lessons:**
  1. **Fly:** three rings (250 m pass radius) 3.5, 7 and 10.5 km ahead of the jet in a gentle climbing S-turn.
  2. **Gun:** a drone 1.5 km ahead flying a 6 km orbit at 170 m/s; destroy it.
  3. **Missile:** a drone 4 km ahead (7 km orbit, 180 m/s); destroy it.
  4. **Defend:** a drone 3 km behind fires one short-range missile 1.5 s into the lesson; the lesson passes once the
     missile is gone and the player has stayed alive for 1 s more.
- **Drones** are enemy-team aircraft flown by a drone pilot: a level right-hand orbit, constant speed (idle and
  airbrake when fast), no weapons, no evasion.
- **Restarts:** being shot down restarts the current lesson after the 3 s respawn; a drone more than 15 km from the
  player also restarts it. Each lesson refills the player's hit points and stores.
- **End:** after the fourth lesson the player's team is the winner; the end screen offers a dogfight next.
- **HUD:** a lesson panel under the heading tape names the player's own keys (or pad buttons); the next ring is a
  glowing hoop with a HUD marker or edge arrow.

### 13.3 Air Superiority (M5, as built)

- **Zones:** A, B and C on the front, the perpendicular bisector of the two spawn points: B midway between the spawns,
  A and C 0.4 × the combat radius (at most 20 km) either side. On Lechovia: 20 km north and south of the capital.
- **Capture:** progress −1 (Russia) … +1 (USA) moves at (aircraft of the USA inside − Russia's inside) / 10 s. A side
  owns a zone when progress reaches its end, and loses it when the other side pushes progress back past 0 (taking an
  enemy zone with +1 takes 20 s). A tie or an empty zone holds. Sentinels and dead aircraft do not count.
- **Scoring:** every 2 s from the first tick, +1 per owned zone. Kills score nothing. First to 300, or the higher score
  after 12 minutes (equal: a draw).
- **Events:** `zone` (captured or neutralized) for banners, the kill feed and sound.
- **HUD:** a zone strip under the score (boxes filled by owner, a bar of progress toward your side); hexagonal markers
  with the zone letter, range and a progress arc, edge arrows for zones you do not own; inside a zone, CAPTURING /
  NEUTRALIZING n%, HOLDING, CONTESTED or OUTNUMBERED.

### 13.4 Team Objective (M5, as built)

- **Sentinels:** two per team, 0.6 × the combat radius behind the front on the team's side and a quarter radius either
  side of its axis, orbiting (radius 0.15 × the combat radius, at most 8 km) at 7,000 m and 150 m/s. A fictional
  four-engine radar aircraft: 60 t, 400 HP, a 16 m hit radius, a 150 km all-round radar, 60 flares and 60 chaff, no
  weapons; never offered to pilots or bots and outside the balance tournament. Each starts (and returns) on the point
  of its orbit farthest from the middle of the combat area (revision 19; before, both teams' started west of the orbit
  centre, one team's 16 km nearer the front).
- **Sentinel pilot:** flies its orbit; turns away from the nearest enemy fighter within 18 km at full power and its
  orbit height, in a turn of at most 40° of bank that holds its height (revision 19: the fighter-style roll-and-pull
  spiralled it into the ground, half of all Sentinel losses); keeps inside 0.7 × the combat radius, leaning inward
  beyond it; releases countermeasures when a missile is under 3 s away.
- **Balance (revision 19):** Russia won about 75% of 3 v 3 bot matches. Identical jets on both sides gave an even
  mode, so the rosters made the difference: the Russian jets' Lance loads (4.5 a jet against 3.5), and their toughness,
  flares and 30 mm guns, which shoot Sentinels down faster the more fighters hunt. So every fighter in Team Objective
  carries 4 Lances (a mode rule, like Strike's bombs), and the USA's Sentinels have 400 + 50 HP per Russian fighter
  (450 in 1 v 1, 550 in 3 v 3, 600 in 4 v 4; the game passes the fighters per side to the mode). Bot play, Veterans
  with random jets: the USA won 11–14 (1 v 1, 15 draws), 16–24 (2 v 2), 35–42 (3 v 3, 80 matches) and 19–21 (4 v 4).
- **Balance (revision 30):** with every jet's real load the mode rule of 4 Lances for all is gone (each jet carries its
  own missiles, as in the other modes). The USA now carries the more radar missiles (AIM-120D on every jet, 4.5 a jet
  against Russia's 3.5), and the Sentinel bonus tipped the mode its way: Veteran bot play on the Test Range, random
  jets, 40 matches per size, gave the USA 19–10 (1 v 1, 11 draws), 14–26, 28–12 and 31–9 (4 v 4). The bonus is 0 now
  (`USA_SENTINEL_HP_PER_ENEMY`, kept as a lever), both sides' Sentinels have 400 HP, and the USA won 18–13 (9 draws),
  15–25, 23–17 and 26–14: 58%, 38%, 58% and 65%. In 2 v 2 nobody escorts (one fighter in three does), so the race to
  shoot Sentinels down decides, and Russia's R-37M (200 damage, from 45 km) and R-27R (140) hurt a Sentinel more than
  the AIM-120D (130).
- **Scoring:** a Sentinel shot down gives the other team +20 and takes its own team's datalink down for 60 s; it
  returns at its orbit after 120 s. Every death of a fighter gives the other team +1. First to 60, or the higher
  score after 15 minutes.
- **HUD:** SENTINELS n : n and the datalink state under the score; ringed Sentinel markers with an HP bar (yours
  always, the enemy's while known), banners and sounds when one goes down.

### 13.5 Free Flight extras (M5, as built)

- **Sky:** the pause menu sets the time of day (Dawn, Day, Dusk, Night), the clock and the weather; the World winds its
  start hour back so the chosen hour holds now, rebuilds its clouds, and the client rebuilds its sky. Online, the
  change applies to the whole room.
- **Fly from here:** on the map screen a click flies the jet from that point (at least 2,000 m and 1,500 m above the
  ground, heading for the middle), or from the runway when the click is within 2.5 km of an airfield.
- **The whole map (revision 22):** Free Flight has no combat area: only leaving the map's square (or climbing above
  18 km) starts the boundary countdown, a click flies you from where you clicked (kept 2 km inside the edge), and the
  map screen draws no dashed circle. It used to pull a click into 0.9 × the combat area, so a click near the map's
  edge flew you from tens of kilometres away.
- **Target drones (offline):** four unarmed enemy jets on orbits 6 km round the player; a drone shot down is cleared
  after 2 s and replaced after 10 s; they follow the player to a new spawn. Weapons work only while they fly.

### 13.6 Campaign (revision 18)

Nine missions over Lechovia (`src/client/campaign/missions.ts`), flown in order for either side; each is an ordinary
match of one of the four scoring modes with the world, sides, skills and score limit fixed by the mission. The clock
stands still. Mission 1 is always open; clearing (winning) a mission opens the next. A draw does not clear.

| # | Mission | Mode | World | Sides (player's side first) | Skills (opponents / wingmen) | Win |
|---|---|---|---|---|---|---|
| 1 | First Sortie | Dogfight | Day, clear | 1 v 1 | Rookie | first to 3 |
| 2 | Two-Ship | Dogfight | Day, scattered | 2 v 2 | Rookie / Veteran | first to 5 |
| 3 | The Lake District | Air Superiority | Dawn, broken | 2 v 2 | Veteran / Veteran | first to 120 |
| 4 | Outnumbered | Dogfight | Dusk, scattered | 2 v 3 | Rookie / Veteran | first to 6 |
| 5 | Strike Package | Strike (Test Range) | Day, clear | USA 2 v 1, Russia 1 v 1 | USA: Ace bomber; Russia: Veteran / Veteran | Strike rules |
| 6 | Night Hunters | Dogfight | Night, clear | 3 v 3 | Veteran / Ace | first to 5 |
| 7 | Eyes in the Sky | Team Objective | Day, overcast | 3 v 3 | USA: Veteran, Russia: Ace / Ace | first to 40 |
| 8 | Storm Front | Air Superiority, runway start | Day, rain | 4 v 4 | Ace / Ace | first to 200 |
| 9 | Last Light | Team Objective | Dusk, scattered | 4 v 4 | Ace / Ace | first to 60 |

- **Sides:** a mission may give one side other numbers where the mode favours the other. Strike favours the bomber
  as soon as it has a wingman (in bot play two Veteran defenders held 0 of 10 matches against two bombers), so the
  Russian player bombs alone against one fighter and the American player with a wingman meets one Ace bomber; in
  Strike each team has 4 aircraft per pilot of the larger side. In mission 7 the suggested jets lead (Tempest for
  the USA, Prizrak for Russia): the Russian player meets Aces for the same fight (revision 19; before Team Objective
  was evened out, the American player met Rookies).
- **Tuning:** each mission was flown by bots with a Veteran in the player's seat, 10–12 seeds per side; every mission
  is won by that stand-in 40–100% of the time on both sides, harder towards the end.
- **Jets:** the briefing suggests a jet per side; the player may pick any of their side's four. After a win the next
  mission flies with its own suggested jet, unless the player chose another one for the mission just won, which they
  then keep.
- **Progress** (`localStorage`, key `contested-skies:campaign`, read through a sanitizer): per side, per mission:
  cleared, attempts, most kills in a cleared run, fewest deaths in a cleared run; and the side last flown for.

## 14. AI

- **`BotPilot`** (shared, pure) maps a perception to a `ControlInput`, the same interface humans use, so bots obey the
  same physics.
  - Perception is world truth, delayed by the difficulty's reaction time and filtered by the bot's own sensors. A bot
    sees where a target was one reaction time ago, extrapolated along the velocity it had then, so it reacts late to
    new maneuvers but not to straight flight.
- **Steering primitive:** `steerToward(state, desiredDirection)`. It banks until the target direction lies in the lift
  plane, pulls, and uses rudder and wing-leveling for fine alignment. The same function drives the human mouse-aim mode.
- **Take-off (revision 26):** from a runway start a bot holds the centre line at full afterburner, raises the nose
  from 72 m/s, and climbs out straight ahead at 12° with the wings level until 300 m above the ground; nothing else
  runs until then. Every jet lifts off in 9–12 s and reaches 300 m in 22–28 s.
- **Behavior priority** (highest first):
  1. **Ground avoidance:** if the flight path predicted 5 s ahead gets closer than 150 m to the surface, pull up;
     sinking faster than 40 m/s, with the power at idle and the airbrake out (revision 30: chasing low at nearly
     400 m/s on full afterburner, the US jets flew into the ground in about one duel in ten).
  2. **Boundary:** turn back inside the area.
  3. **Defend:** a missile is guiding on the bot → release countermeasures once it is within 3 s of impact; beam it
     and pull as hard as the profile allows once it is within (2 s − reaction delay) of impact. The bot judges each
     missile's time to impact with a per-missile error (spread in the table below), so weaker pilots mistime the
     break and get hit more.
  4. **Engage:**
     - Choose a target. Fire an infrared missile within its range (0.5–7 km for the R-73, 8 km for the AIM-9X and
       R-74M2), at most one per target per 5 s. Beyond infrared range, a radar missile (revision 30: the one of the
       jet's types that reaches; of those, the shortest-reaching, keeping an R-37M for far targets, but the
       longest-reaching against a Sentinel; none reaching yet, the longest-reaching, so its lock builds while the range
       closes), from 6 km (15 km for the R-37M; 2 km for a jet with no infrared missile left, such as the Shade), one
       at a time per target, when it should arrive within two-thirds of its flight time. Bots go for a Sentinel from
       25 km, or from as far as their longest radar missile reaches (45 km with an R-37M).
     - Lead pursuit with the cannon inside gun range, firing when the aim error is under the threshold.
  5. **Patrol:** fly toward the nearest enemy or the area center.
  6. **Energy:** afterburner in combat; ease the pull below corner speed.
  7. **G management (revision 21):** whatever the behavior, past a G strain of 0.55 the bot pulls at most half stick
     (about 5 G), and when it is breaking from a missile or pulling away from the ground, only past 0.9. AI pilots
     never black out in testing (three 2-minute Ace duels in `blackout.test.ts`; 60 3-minute 1 v 1 matches across the
     skills). Rookies barely feel the G (their 70% pull is about 6.6 G, under the tolerance); Veterans fly with some
     of the view gone 6% of the time, Aces 40%.
- **Difficulty profiles:**

| | Rookie | Veteran | Ace |
|---|---|---|---|
| Reaction delay | 0.8 s | 0.4 s | 0.15 s |
| Aim noise | 3° | 1.5° | 0.5° |
| Max pull used | 70% | 85% | 100% |
| Countermeasure discipline | 0.4 | 0.8 | 1.0 |
| Time-to-impact judgement spread | 45% | 20% | 7% |
| Gun range | 500 m | 700 m | 900 m |
| Fire threshold | 2.5° | 1.5° | 0.8° |
| Bomb impact error, RMS miss distance (Strike) | 35 m | 18 m | 6 m |

- **Mode-specific AI:** Sentinel aircraft (Team Objective) fly orbits and flee threats; bots contest zones in Air
  Superiority. As built (M5): a mode gives each bot a goal. In Air Superiority it is a zone its side does not own (or
  one the enemy is in), spread over the candidates by bot id, circled at 4,000 m inside the zone; in Team Objective
  two bots in three hunt the nearest enemy Sentinel and every third fighter of a team escorts its own (counted among
  the team's fighters since revision 19: counting aircraft ids gave the sides different numbers of escorts, and a lone
  1 v 1 fighter escorted). A bot closing on a Sentinel breaks off inside 200 m (revision 19; slow, 30 m wide, it was
  rammed about 1.5 times a match). With a goal, a bot fights enemy fighters
  only within 12 km of itself and near the goal (within its radius + 4 km) or on its tail within 2.5 km; an enemy
  Sentinel within 25 km comes first, and the bot steps its designation onto it. Otherwise it flies to the goal and
  circles there. Over 4v4 bot matches on Lechovia both modes run to a close finish.
- **Strike attacker (Russia, M1d):** priorities 1–3 above stay first. Then:
  4. **Self-defense:** fight the defender (as in Engage) when it is within 600 m and within 60° of the bot's tail.
     Farther out the bot presses the run: bot-vs-bot turning fights rarely end in a kill, so fighting from 3 km (the
     first design) let the defender run out the clock in all 20 balance matches.
  5. **Bombing run:**
     - Pick the standing target that needs the fewest further hits, nearest first.
     - Approach about 1,500 m above the ground at full military power, steering so the predicted impact point
       (§10.4) runs across the target.
     - Release a two-bomb stick that straddles the target: the first bomb when the predicted impact point, offset by
       an error drawn from the profile's bomb impact error, enters the target's 30 m full-damage radius, and the
       second 0.25 s later.
     - On the final 1.5 km of the run it re-predicts the impact every tick, flies level and holds its track.
     - Then fly on until about 5 km beyond the release distance and turn back for another pass, unless the next
       target is already ahead.
  6. **Out of bombs:** fight the defender as in Team Deathmatch.
- **Strike defender (USA, M1d):** priorities 1–3 above stay first. Then:
  4. Engage the attacker nearest to any standing target, if it is within 15 km of one; break off once the fight
     drifts farther than that from every target.
  5. Otherwise patrol: orbit the center of the standing targets at 4,000 m with a 5 km radius.

## 15. Client

### 15.1 Camera

The game was always third-person from revision 4 until revision 34, when the owner asked for a cockpit view and for
chase views at other distances. There is no free camera.

- **Views (revision 34, `CameraView`):** *Cockpit*, *Chase · close* (17 m back, 4 m up), *Chase* (30 m, 7 m, the
  default) and *Chase · far* (56 m, 13 m). V (bindable; the pad's right stick click) steps through them in that order
  and a banner names the view; the choice is kept in the settings (Display: *Camera*). The kill cam and spectating
  always fly a chase camera, and so does the cockpit view for a jet without a cockpit.
- **Cockpit (revision 34, `cockpit.ts`):** the camera sits at the pilot's eyes (76° field of view, a 3 cm near plane),
  fixed to the jet and rolling with it. It looks along the nose, or where the mouse aims (the head turns that way),
  plus any look-around; looking round, the head turns on the neck 10 cm behind the eyes and leans up to 14 cm toward
  the side, so a look over the shoulder clears the headrest; it sags under positive G (0.8 cm per G, at most 6 cm;
  not with reduce motion), and the buffet shakes it. The eyes come from each airframe's front helmet and cockpit tub
  (the imported F-35A and Su-57 models carry measured values). The inside is built round the eyes: a glare shield
  sloping to the windscreen, the HUD with its glass, the instrument panel drawn on a canvas (two displays, the
  up-front control and a gauge on US jets; displays among round gauges on a blue-grey panel on Russian jets; caution
  lights; a faint floodlight so it reads in shade and at night), side consoles, throttle, a side stick (US) or centre
  stick (Russian), the tub's walls and floor up to the sill with the canopy rails, and the seat. In the cockpit the
  pilot's own helmet and the dark tub the outside view sees through the glass are hidden; canopy frames are drawn
  from both sides so they show from inside.
- **Chase camera:** behind and above the jet (30 m back, 7 m up, 70° field of view) with a smoothed follow. In
  mouse-aim mode it follows the aim direction and keeps the horizon level; in keyboard mode it rolls with the jet.
  After a respawn it starts behind the new position instead of sweeping across the map.
- **Clear of the ground (revision 23, `clearanceLift`):** the chase and kill cameras stay 3 m above the ground, and
  the line to the jet (or the kill cam's subject) 2 m above it at eight samples; when the ground is in the way the
  camera rises at once (at most 300 m) and settles back over 0.4 s once clear. Before, flying low over hills the
  camera could sit in a slope behind the jet or behind a ridge it had just cleared, and the scenery covered the jet.
- **On the jet's side of the deck (revision 25, `deckShift`):** in overcast and rain the camera stays 4 m above the
  deck's top while the jet flies above it, and 4 m under its base while the jet flies under it (as far as the ground
  allows); it moves at once and settles back like the ground clearance. Inside the deck it is left alone.
- **Never backwards (revision 25):** a frame step below zero counts as zero, and the shake never passes its cap.
- **Look around:** holding C or the right mouse button swings the camera around the jet; releasing it swings back.
  The look direction also aims the helmet sight.
- **Shake:** trauma-based noise from G > 6, the transonic buffet band, afterburner, cannon fire, hits and nearby
  explosions. It decays over time, and a "reduce motion" setting scales it.
- **While waiting to respawn (M5):** a kill cam for 2.5 s: from behind the wreck, looking at the killer with a field of
  view that frames it (or at the wreck after a crash); it eases onto its shot, or cuts with reduce motion. Then
  spectating: the chase camera follows a pilot still flying (the killer first, then your team, the enemy, the
  Sentinels), level with the horizon along its flight path; A / D (or the stick) switch.

### 15.2 HUD (Canvas 2D, clean green; amber/white option)

- **Flight:** airspeed, altitude, heading tape, throttle and afterburner, G (current and max), Mach, AoA,
  flight-path marker.
- **Aircraft status:** HP and damage state, airbrake, stall warning, pull-up warning.
- **Weapons:** by their real names (revision 30), the gun and its rounds, each missile type with how many are left,
  flares and chaff (and bombs): `M61A1 511  AIM-9X 2  AIM-120D 4  FLR 30  CHF 60`; the selected missile boxed and its
  state under the row (`AIM-9X TRK`, `R-27R LOCK`, `AIM-120D EMPTY`). Gun boresight cross and lead marker on the
  designated target within 2 km.
- **Targeting:**
  - Target box and target info (type, range, closure, aspect); lock status (SRCH / TRK / LOCK).
  - Contact markers (friendly blue, enemy red) and an off-screen arrow for every enemy contact.
- **Warnings:** `LOCK` and `MISSILE` with a bearing arrow. Each missile guiding on you gets a red marker with its range
  (an edge arrow when off-screen); your own missiles get a small white marker. `TURN HARD NOW` flashes under 2 s to
  impact.
- **Radar display:** a top-down scope, heading-up, with range scales 10 / 20 / 40 / 80 km. It shows own-radar contacts,
  datalink contacts and missiles in flight.
  - Revision 42: N, E, S and W just outside the rim (north in the HUD colour), with a tick every 30°, turning as the
    jet turns. Every aircraft is a small jet from above (`drawJet`, 7.5 px from the middle to the nose) turned to its
    heading, the pilot's own one in the middle pointing up. Friend and foe still differ in more than colour: friends
    outlined, enemies solid; datalink-only enemies solid at half strength; the designated target boxed; Sentinels
    larger with a dark-centred dome. Missiles stay dots. On a touch screen the scope sits 30 / 26 px in from the
    corner so the letters fit.
- **Game:** mode status (scores, zones, time), kill feed, hit markers, scoreboard (Tab), map (M), respawn countdown.
- **Strike (M1d):**
  - **Status:** time left, targets standing, and aircraft left per team.
  - **Targets (both sides):** each target has a ground marker with its letter and an HP bar, and an edge arrow when
    off-screen. Destroyed targets are crossed out.
  - **Attacker:** bombs left (`BMB 8`) in the weapons status. On a bombing run (the predicted impact within 2.5 km
    of a standing target) the impact point is drawn on the ground, joined to the flight-path marker by a fall line.
    `RELEASE` flashes while it lies within a target's 30 m radius. (Before revision 20 the cue showed whenever bombs
    were aboard: from altitude its fall line hung from the gun sight to the bottom of the screen all the way in, and
    the owner took it for a broken aiming line.)
  - **Defender:** banners `TARGET B UNDER ATTACK` (when a target is hit, at most once per 3 s per target) and
    `TARGET B DESTROYED`; the kill feed also records destroyed targets.
- **The way home and the landing (revision 22, `hud/supply-hud.ts`):** with no missiles or 40 gun rounds or fewer left
  (revision 26, at the owner's request; it was none, and a `GUN n ROUNDS · RTB TO REARM` banner shows once), fuel
  under BINGO or hit points under 30%, a diamond marks the nearest friendly airfield with the reason and the range
  (`RTB · REARM · WILKOWO AIR BASE 43 KM`), or an amber edge arrow when it is off screen; with both missiles and rounds
  gone a `WEAPONS EMPTY · RTB TO REARM` banner shows once. Within 12 km of a friendly runway and 1,500 m above it the
  HUD outlines the runway and reads out the supply pass, `SUPPLY PASS  SPD 280/250 KT  ALT 820/450 FT` (green once
  met), and then `GEAR DOWN  SINK 640 FT/MIN` (sink amber past 70% of the touchdown limit, red past it). Taking on
  supplies shows `REARMING 60%` or `REPAIRING 60%` with a bar, then a `REARMED · REFUELLED` or `REARMED · REPAIRED`
  banner and a chime. The gear motor sounds as the gear comes down too. From a touchdown until the jet stops or flies
  again, the hint line reads `LANDED · B brakes · stop to repair, then full power to take off`. The map screen gives the distance
  to every airfield you can use (`✈ Wilkowo Air Base · 43 km`).
- **G effects:** red tint below −2.5 G (a third as strong with reduce motion, M5). Revision 21 (`hud/g-vision.ts`), from
  the pilot's G strain (§8): past 0.3 the view turns red (full by halfway to G-LOC), darkness closes in from the
  edges until the middle goes too, and the last quarter goes black; the G readout turns amber, then red past halfway.
  The effect covers the scene and the HUD, but not the messages, banners or the hint line. Blacked out (G-LOC), the
  HUD is gone, the screen holds black for 2 s with `G-LOC` and `BLACKED OUT · NO CONTROL`, then over 1.5 s the
  falling jet shows through, 60% dark and red. Reduce motion keeps the effect to 60% before the blackout (the
  blackout itself stays black). Cockpit warnings (PULL UP, stall) keep sounding. Replaces M1's blackout vignette
  (more than 7 G held for 2 s), which did nothing to the jet.
- **M5:** the zone strip and markers (§13.3), Sentinel markers and the datalink state (§13.4), hollow datalink
  contacts; the respawn screen names the killer (jet and hit points left), who you watch, and the next jet.
- **Revision 16:** `GS` (ground speed) under the AoA; `WIND 262° 37 KT` (bearing it blows from, speed in the jet's
  units) under the vertical speed; `FUEL 72%` above the throttle, amber under 20% (BINGO) and red at 0. Crossing
  BINGO shows a `BINGO FUEL` banner with two low chimes; a flameout sounds three falling chimes and keeps `FLAMEOUT`
  on screen. A spin replaces STALL with a red `SPIN` and a steady recovery line: `AUTO RECOVERY` in mouse aim
  (the mapper pushes the stick forward, holds opposite rudder and parks the aim on the horizon ahead), otherwise the
  pilot's own keys (`W NOSE DOWN · Q RUDDER · LET GO OF THE ROLL`, or stick forward and a bumper on a gamepad). AI
  pilots recover the same way and stay off the afterburner below 25% fuel. The bomb sight allows for the wind.

### 15.3 Controls

- **Mouse-aim (default):** the mouse sets an aim direction and `steerToward` flies the jet there; the keyboard adds on top.
  At 100% sensitivity the aim turns 0.0011 rad (0.063°) per pixel (revision 15); free look (C or right mouse) turns
  the head twice as far per pixel.
- **Keyboard direct:** W/S pitch (W = nose down), A/D roll, Q/E yaw, with input ramping over 0.15 s. Arrow keys also
  pitch and roll.
- **Gamepad and flight stick (M1c):** the browser Gamepad API.
  - Standard layout: left stick pitch/roll (push = nose down), right stick look, LB/RB rudder, LT/RT throttle
    down/up, X cannon (hold), A missile, B flares and chaff, Y next target, D-pad down bomb, D-pad up airbrake (hold),
    D-pad left / right select an infrared / a radar missile (M3), Start pause, Back scores (hold), right stick click
    camera view (revision 34).
  - Other devices (flight sticks): assignable roll, pitch, rudder and throttle axes with invert flags and assignable
    buttons; calibration records each axis's travel and rest position (levers use mid-travel); 0.08 dead zone.
  - Stick input overrides the mouse aim like the keyboard; in mouse-aim mode the aim follows the nose while the pad
    stick is deflected, so letting go holds the heading.
- **Touch screens (revision 39):** `ui/touch-controls.ts`, after the owner's picture of a phone HUD. The controls
  make a `PadFrame` each frame (merged with a real gamepad's by `mergePadFrames`), so they fly like a pad: the stick
  overrides the mouse aim, which holds the heading when it is let go and recovers from spins by itself.
  - Layout, landscape: pause, scores (toggle), map, camera view and quick chat (online) top left, after the page's
    fullscreen button; the throttle up the left edge (drag; the dashed line is the afterburner detent at 90%; fuel
    under it; BRAKE held under that); the stick beside it (dead zone 6%, a curve gentle near the centre, full at the
    rim; pulled down climbs by default, "Push to climb" in the settings); MISSILE, GUN, LOCK and FLARE in an arc round
    a big FIRE bottom right; between them the jet with its health bar, the stores (each missile type with its count
    and range, the gun, the bombs on a Strike sortie; tap one to pick it) and the lock state.
  - FIRE fires what is picked: the gun while held, or one missile or bomb per tap. MISSILE picks a missile; tapped
    again it steps to the next type. LOCK cycles the target, FLARE drops flares and chaff.
  - A one-finger drag anywhere else turns the head (30% of the shorter screen side is the full turn); letting go
    brings it back. Several fingers work at once (each control follows its own pointer).
  - The throttle slider sets the throttle outright while held (`ControlMapper.setThrottle`) and leaves it there; the
    stores and MISSILE pick with `ControlMapper.selectSlot`.
  - Waiting to respawn: the stick switches the pilot watched, ◀ ▶ under it the jet to fly next. With the map open only
    the top buttons stay. Under the pause menu, the lobby and the results the controls are put away. A phone held
    upright shows only the top buttons and "Turn your device sideways to fly"; a tablet flies either way.
  - No zoom on a double tap anywhere (revision 44): every element has `touch-action: manipulation` (each scrolling
    panel counts taps afresh, so the rule is on all of them, not only the page); the controls and everything in them
    have `none`, so no browser gesture (pinch, scroll, double tap) starts while flying.
  - Settings, Controls: Touch controls Auto (default: shown once the screen is touched, put away when the mouse, a key
    or a gamepad is used; a phone or tablet without a mouse starts with them), On, Off; Touch stick: Pull / Push to
    climb. The mouse is never captured while they show.
  - The HUD on a touch screen: the throttle gauge, the jet's name and health and the weapons line are left out (the
    controls show them); the left column starts under the top buttons; the radar is in the top right corner (radius
    64); the hint, broken at its dots, and the kill feed go under the heading; the heading tape spans ±20°; speed and
    altitude sit at 38% of the height; a screen shorter than 640 px draws the HUD smaller (down to 75%). Hints name the
    touch controls (take-off, landing, spin, training).
- **The cursor (revision 40):** on a computer no cursor shows over the flight. The game captures the mouse (pointer
  lock) at the start and on resuming, and the browser hides it then; where the browser refuses (it needs a fresh click,
  so after a long load it may), the view still hides it (`cursor: none` while flying: not paused, no results, lobby,
  settings, connection notice or Free Flight map). With mouse aim and the mouse free for over a second the HUD says
  CLICK THE VIEW TO TAKE THE STICK over the key line. Pausing with P or Start frees the mouse for the menu; P again
  captures it.
- No `Ctrl` bindings: browsers reserve shortcuts such as `Ctrl+W`, which would close the tab mid-flight.

| Key | Action |
|---|---|
| Mouse | Aim (mouse-aim mode; click the view to capture the mouse) |
| W/S · A/D · Q/E | Pitch · roll · rudder (overrides the mouse aim while held) |
| Shift / Z, mouse wheel | Throttle up / down (top 10% = afterburner) |
| Space or left mouse | Cannon |
| F | Fire missile (one per press, needs a lock) |
| G | Drop a bomb (one per press; Strike, Russian side, M1d) |
| 1 / 2 | Select an infrared / a radar missile (M3). Pressed again, each steps to the jet's next type of that kind (revision 30: the Yastreb's R-77-1 and R-37M); a jet without one (the Shade has no infrared missile) stays on what it has. A new jet starts on its first infrared missile |
| R | Cycle target |
| X | Countermeasures |
| B | Airbrake (hold) |
| C or right mouse | Look around (hold); also aims the helmet sight |
| V | Camera view: cockpit, chase close, chase, chase far (revision 34) |
| Tab | Scoreboard (hold) |
| M | Map (M4): the whole map with towns, roads and airfields, the combat area, you, teammates and known enemies |
| P / Esc | Pause |

### 15.4 Graphics

- **M1 prototype:**
  - Procedural parametric aircraft models; from revision 7 two jets use the owner's imported models (about
    25,000–32,000 triangles, 1024 px textures, about 0.4 MB each): since revision 10 the F-35A model flies as the
    Shade and the Su-57 model as the Prizrak.
  - The upgraded generator (M3): a body lofted through superellipse sections (round, or chined on the stealthy jets)
    with an ogive nose, cockpit, spine and engine bulges; chin, side or caret intakes; separate nacelles for widely
    spaced twins; thin-airfoil wings, tails, canards and LERX; a tinted glass canopy (longer on the two-seater) with
    frames; a painted texture per jet (USA soft two-tone greys, Russia blue-grey splinter camouflage, panel lines,
    radome, anti-glare panel, wing roundels and a fin flash in the team colour) that reflects the sky. Models are
    built once per type and cloned.
  - A photographed sky that also lights the scene, satellite-photo terrain, an animated sea and distance haze
    (`2026-09-29-realistic-graphics-design.md`).
  - Simple effects: afterburner, tracers, missile trails, flares, explosions, smoke.
  - Afterburner (revision 19; the owner found the single orange cone far too plain): each nozzle's flame is traced
    through a volume in a shader (`src/client/render/effects/afterburner.ts`). A white-hot core comes out of the nozzle
    and turns yellow down the middle, with shock diamonds about a nozzle diameter apart; an orange mantle cools to red,
    streams with turbulence and breaks into ragged tongues at the tail. The plume runs from 2.5 nozzle diameters when
    the afterburner lights (throttle above 90%) to 7.5 at full and flickers; barely lit it burns thin and pale blue. The
    flame lets its own light through but dims the sky behind it a little, so it keeps its colour by day; it fades into
    the haze with distance. The title-screen jet cruises at half afterburner.
  - Visibility (revision 5): an aircraft farther away than where it would shrink below about 0.7° is drawn larger in
    proportion to distance (up to 8×), and a missile likewise below about 0.4°, so neither fades to a single pixel. A
    missile shows a bright motor flame while its motor burns and leaves a thick smoke trail. Hit detection is unaffected.
  - Strike (M1d): each target is a small group of simple fictional structures (sheds, a dish, tanks) built from boxes
    and cylinders on a concrete pad. Damaged targets smoke; destroyed ones burn. Bomb impacts reuse the explosion
    effect with a dust burst.
- **Revision 45, sharp ground and 3-D trees** (the owner: the ground was still blurred close up; graphics like a
  modern game, Fortnite level):
  - Why it blurred: the satellite photos cover about 9 m of ground per pixel, the height grid has a point every 98 m,
    and forests were only a colour on the ground.
  - Ground materials: `tools/make-ground-textures.ts` draws five seamless 1024 px materials from seeded noise (grass
    with tufts, blades and flowers; ploughed soil; forest floor with moss, leaves and twigs; faceted rock; rippled
    sand), each with a normal map (`src/client/assets/ground/`, 1.7 MB; the game's own, no licence). They are packed
    into two texture arrays (`assets.ts` `GroundSet`). The terrain shader paints them within the fade range, by land
    class: farmland is grass, or soil where the photo is brown; forest floor; rock on rock cover and on slopes steeper
    than about 35°; sand on beaches. A tile covers 20 m (about 2 cm a pixel); a second, rotated 97 m sampling breaks
    up the repeat. Borders between materials are ragged (noise per layer, then the strongest wins). The material
    follows the photo's brightness fully and its hue by 30%, so fields keep their patchwork and nothing pops where
    the materials fade out. Their normal maps light the relief. Only layers that show are sampled (gradients taken
    outside the branch). Ground detail per preset: Low one sampling (to 700–3,200 m), Medium and High two (to
    1,400–6,500 m). The old Poly Haven detail photo is gone.
  - Colour: the satellite photos are graded 35% more saturated and a little brighter; forests seen from afar take a
    lumpy canopy green so they match the trees.
  - Trees (`render/world/trees.ts`): stylized conifers (trunk and three stacked cones) and broadleaf trees (trunk and a
    crown of three lumps shaded as one ball, about 130 triangles), each also as a simpler far shape. The land is cut
    into 800 m blocks; each block's trees come from a jittered grid with its own seed, so a forest is the same on
    every flight. Chance per point, blended between land-cover grid points like the terrain's colours: forest 95%,
    marsh 7%, meadow 2%, field 1.2%, rock 1%, with copses in open country. Conifer and broadleaf stands and older and
    younger stands follow slow noise. Roads, runways (with their approaches) and towns stay clear. Trees within the
    detail distance (3-D) are drawn in full, the rest in the simple shape, re-sorted as the camera moves; they shrink
    away over the last fifth of the range instead of popping, and none are drawn when flying higher than the range.
    Presets: Low 1,400 m range, 24 m spacing, full within 450 m; Medium 2,000 m, 19 m, 650 m; High 2,600 m, 16 m,
    900 m. A forest-heavy view on High holds about 25,000 trees, 4,700 of them in full (about 1.2 M triangles
    including the terrain). The title screen's background has them too.
  - Anisotropic filtering: Medium 8×, High 16× (was 4× and 8×), which keeps the ground sharp at shallow angles.
- **Revision 46, shadows, grass and clouds** (the owner: "全部入れて反映させて", all three follow-ups offered after
  revision 45):
  - Shadows (`environment.ts` `setShadows`): the sun casts a shadow map (PCF, soft edges) over a square round the
    camera, pushed ahead along the view by 45% of its half-width. The square moves only by whole shadow texels across
    the sun's beam (`snapShadowFocus`), so shadows hold still instead of shimmering as the camera moves. Trees within
    the full-detail distance, the jets (opaque parts), town buildings, hangars and the tower cast shadows; the terrain,
    roads, aprons, buildings, trees and grass receive them. Presets: Low none; Medium 1,536 px over 560 m; High
    2,048 px over 800 m (about 0.4 m a texel). The clouds' shaded side is a cooler blue-grey.
  - Grass (`render/world/grass.ts`): tufts of nine blades, dark at the root and light at the tip, about 0.5–1.3 m
    tall, in 16 m patches round the camera. Each patch's tufts come from its own seed (a jittered grid), so the grass
    is the same on every flight; each patch fills a slot of one instanced mesh, so moving only fills the patches that
    come into range, nearest first, about 2 ms a frame. Chance by land cover, blended between grid points as the
    trees are: meadow, field and airfield 100%, marsh 70%, forest 30%, town 20%, rock 15%, beach 8%. Roads, runways,
    taxiways, aprons, hangars and the tower stay bare, and on farmland the shader reads the satellite colour as the
    terrain does and leaves the tufts out where the terrain paints ploughed soil. Tufts stand on the ground as drawn
    (`GridTerrain.meshHeightAt`, the mesh triangle rather than the bilinear height), are as bright as the ground
    under them, sway in the wind, and thin out over the last third of the range and as the camera climbs from 60 m
    to 140 m above the ground; above that none are drawn. Presets: Low 32 m round the camera, 1.6 m apart; Medium
    48 m, 1.2 m; High 64 m, 1 m.
  - Clouds (`cloud-layer.ts`), undone in revision 48 at the owner's request (the soft puffs are back): each puff was
    a cumulus drawn at start from twelve overlapping bumps (soft blends,
    faint creases between them, a flat base that fades out softly so a puff in front of another leaves no hard line)
    instead of a soft blob, shaded in a stylized way (lit tops, cool
    undersides, a smooth step between; the whole cloud's light from top to bottom counts for more than each puff's
    own, so stacked puffs read as one cloud), and mirrored at random so neighbouring puffs differ.
- **Revision 54, the owner's An-12 model** (the owner sent `An12.glb` and asked for it as a Russian transport, §9.6):
  - The source (Tripo, 12 MB): about 193,000 triangles in one mesh with 4096 px textures, the nose toward −x. Its
    propellers are modelled as still blades.
  - `tools/prepare-models.ts` turns the nose to −z (yaw −90°) and fits it to one unit long, then **cuts out the
    blades** (`cutBlades`): at full detail, before welding and simplifying (simplified, a blade's triangles would
    join hub to tip), every triangle with all its corners in the blades' band of z (0.249–0.262 behind the nose) and
    0.019–0.075 from a hub's axis goes (10,595 triangles); the spinners and cowlings stay. It then builds three levels
    of detail (77,260, 15,452 and 3,863 triangles), moves the model up 0.119 of its length (`raiseY`: the fin puts
    the bounding box's centre 2.6 m above the fuselage; raised, the fuselage sits round the centre and the belly
    clears the runway on the gear) and leaves out the normal map (`dropNormalMap`: it is all but flat, and with it
    the model drew black in the game). Textures 2048 px; the file is 975 kB.
  - The client draws four **propeller discs** (`propellers.ts`) at the hubs, 4.5 m across: four motion-blurred blades
    over a faint disc, turning at 15 rad/s (slow enough not to strobe at 60 frames a second). SceneSync and the title
    screen turn every object named `propeller`, as they turn the Sentinel's rotodome.
  - Exhausts at the back of the four nacelles (no flames), contrails from behind them, the cockpit view on the flight
    deck (eye 0.065 above the centre and 0.395 ahead), its own gear (`importedGear`), levels at 2.5 and 10 lengths
    (83 m and 330 m). The generated fallback model draws four nacelles with discs for any four-engine aircraft.
- **Revision 51, the owner's A-10 model** (the owner sent `A10.glb` and asked for the plane in the game, §9.5):
  - The source (Tripo, 12 MB): 226,606 triangles in one mesh with 4096 px base colour, roughness-metalness and normal
    maps, the nose toward +z. It comes with its pylons, stores, gun and the A-10's half-exposed wheels.
  - `tools/prepare-models.ts` keeps it detailed (after revision 49's lesson, where heavy cuts made the owner's jets
    look rough): it turns the nose to −z (yaw 180°) and fits it to one unit long, then builds **levels of detail** in
    the file, groups `lod0` (50%, 113,302 triangles, so close up it looks like the original), `lod1` (10%, 22,660) and
    `lod2` (2.5%, 5,662), each simplified from the source with meshoptimizer; the textures stay 2048 px (WebP: base
    136 kB, roughness-metalness 95 kB, normal 46 kB). The file is 1.5 MB. A model may list its levels and texture
    size (`lods`, `texturePx`); the F-35A and Su-57 models keep one level and 1024 px until the originals come back.
  - The client (`aircraft-meshes.ts`) builds a three.js `LOD` from the groups and switches at 2.5 and 10 jet lengths
    (40 m and 163 m for the A-10C), with 10% hysteresis so a jet at the threshold never flickers. The model scales to
    the A-10C's 16.26 m; its span reads 16.0 m (the model's wings are a little short of the real 17.53 m).
  - Engine nozzles at the back of the two pods (±0.072, 0.04, 0.135 of the length, radius 0.03): where a fighter's
    afterburner would be; the A-10C has none, so no flame is built (`addEngines(…, flames = false)`).
  - Cockpit view: the eye 0.068 above the model's centre and 0.335 ahead, under the canopy, with the generic cockpit
    (§15.1) fitted to the sill and canopy width measured from the mesh.
- **Revision 50, realistic terrain** (the owner: the terrain graphics are poor; make it realistic):
  - Why it looked poor: one 18 km farmland photo was tiled across the 200 km map (mirrored and mixed with a turned
    copy), so its fields repeated and its own forests, valleys and villages matched nothing in the game; revision 45
    had graded every photo 35% more saturated and brighter for a stylized look, and forests took a uniform cartoon
    green; land classes changed on the 98 m grid of the map, so forest and town edges were blocky; and the haze was as
    thick at 8 km up as on a valley floor.
  - Field systems (`render/fields-glsl.ts`, shared by the terrain and the grass): the land is cut into blocks about
    1.4 km across (Voronoi cells over warped coordinates, so their edges wander), each turned its own way about a
    regional grain, 62% farmed in narrow strips 14–42 m wide and 140–460 m long (the Polish pattern), the rest in
    fields 80–240 m wide. Each strip or field grows one of nine crops whose colours follow the old farmland photo
    (k-means over its fields: muted greens, olives, browns, a few golden stubble fields; two are ploughed soil), a
    shade apart from its neighbours, with soil and growth patches, drill rows 3 m apart close up, tramlines in large
    fields and grassy balks between strips. Block edges are farm tracks or hedgerows. As strips shrink below a pixel
    they go in fours (each group its own crop, a little nearer the mean), and further out each block shows its own
    mean colour, so far farmland is a mottle rather than shimmer. Close up, the grass and soil ground materials take
    the field's colour (on farmland 90% of its brightness and 75% of its hue, so their own vivid greens no longer
    show), soil on ploughed strips; the 3-D grass leaves ploughed strips bare and takes the crop's
    colour. The farmland photo is no longer loaded (and was removed).
  - Meadows: the land map's second texture (now RGBA) carries a meadow share (meadow and airfield cover), drawn as
    grass with mown patches rather than crops.
  - Colours: no grade; forests in two natural dark greens by stand (conifer, broadleaf), textured by the forest
    photo's canopy; the far tree crowns take the forest's colour; the 3-D trees' foliage darker and less saturated; towns a little less bright; the ridge and valley
    shade ±12% (was ±20%).
  - Edges: forest and town shares are read from the land map through a gentle warp (about ±25 m), so their edges
    wander instead of following the grid; water and relief are read true, and the water's edge is drawn where the
    interpolated share crosses a half, the share first blurred [1, 2, 1] along each axis when the land map is built,
    so banks curve rather than step from cell to cell. The forest share is clamped to 0…1 before the land shares are
    rescaled to add up to one: filtering can bring a full-forest texel a hair above 1, and with no mountain or sand
    on the vertices the rescale then divided 0 by 0, drawing black specks in forests.
  - Haze (`environment/height-haze.ts`): three.js's fog chunks are replaced so the haze along a line of sight is
    weighted by the mean density of the air it crosses, thinning by e every 2 km of height; near the ground nothing
    changes. Inside a cloud the environment passes a negative density and the white-out stays whole. Smoke and
    trails take the density at the camera's height.
- **Revision 49, better-looking jets** (the owner: the jets look rough and cheap; they should look like the 3D
  models the owner sent):
  - Why: the owner's two models (Tripo, F-35A- and Su-57-inspired, about 11 MB and 200,000+ triangles each) were cut
    to 25,000–32,000 triangles and 1024 px textures when imported (revision 31's `tools/prepare-models.ts`), which made
    them lumpy and blurry; and the six jets drawn in code had flat paint with faint panel lines, like plastic. The
    original files were never committed and are not in this container, so the two models stay as they are until the
    owner sends them again; they now get 16× anisotropic filtering, which glTF textures lacked.
  - The airframes' skin (`airframes/paint.ts`): a 1024 px panel texture drawn in code (R seams about 1 cm wide, G a
    shade per panel, B fasteners; rows of panels 0.35–0.9 m by 0.4–1.2 m, access hatches with fastener rings), laid
    on from three directions over 3 m. The seams and fasteners are engraved (a bump from screen-space slopes of their
    depth, 4 mm and 1.2 mm), fading out once a pixel is wider than a seam; each panel is up to 7% lighter or darker;
    roughness rises along seams, in grimy places and with soot. Soot streaks the tail round the nozzles. The skin is a
    MeshPhysicalMaterial with a thin clear coat (0.35, roughness 0.32).
  - The pilot: the helmet (clear-coated) gets a dark, glossy visor, an olive flight suit's shoulders and the seat's
    headrest, all hidden from the cockpit view.
- **Revision 31, the real types' airframes** (`src/client/render/airframes/`): at the owner's request the six jets
  without imported models are drawn as the F-22A (Tempest), F-15C (Condor), F-16C Block 50 (Kestrel), Su-35S
  (Yastreb), Su-30SM (Sapsan) and MiG-29 9.12 (Kobchik), after the owner's reference pictures.
  - Each type is a blueprint in the coordinates of its three-view drawing (fs aft from the nose, bl right, wl up from
    the ground), at its real length, span and height: bodies lofted through key sections (superellipses with their
    own upper and lower halves, joined by a monotone spline), wings and tails through span stations (any planform:
    LERX curves, the F-22's diamond, the F-15's dogtooth, raked tips) with a rounded leading edge, open intakes with
    raked lips and dark ducts, nozzles with petals (the F-22's are flat), the canopy with its frames, the cockpit and
    the pilot's helmet, IRST balls, probes and tip rails. Each type is built once and copied; parts are merged by
    material (about 15,000–32,000 triangles and at most ten draw calls a jet in flight, about as many triangles as
    the imported models).
  - Paint is worked out per pixel from the body-space position, so it runs on across the fuselage, wings and fins
    with no seams: seeded camouflage patches (soft on the Flankers and the F-22, hard on the MiG-29), a lighter
    underside, coloured areas (radomes, fin caps, the F-15's bare metal, the F-16's darker spine, the F-15's squadron
    band), triplanar panel lines, light weathering, and the markings projected onto the skin like decals from one
    canvas per jet: red stars and outlined bort numbers on the Russian jets, the subdued star-and-bar and the tail
    codes and serials of real units (FF, LN, SW) on the US jets.
  - Stores: each missile and bomb of the jet's load hangs on a hardpoint where the real type carries it (wingtip rails,
    wing pylons, fuselage and nacelle stations), drawn at its real length and diameter with its own fins (the AIM-120's
    mid wings, the R-73's canards, the R-27R's broad wings, the R-77's lattice tails). The rounds go as the jet fires
    them; a Strike attacker shows its strike load. The F-16 flies with its two wing tanks. The F-22 carries everything
    inside. Missiles and bombs in flight use the same shapes.
  - Landing gear per type: struts with oleos and torque links, doors, real wheel sizes (twin nose wheels on the
    Su-30SM and MiG-29), placed where the real gear is. The body origin sits at the wing's height, so the wheels meet
    the runway with the gear a little longer or shorter than the real one.
  - The generated model of M3 remains as the fallback for a jet with neither an imported model nor a blueprint.
- **M4/M5 target (a modern military-sim look):**
  - Lighting: PBR aircraft materials; shadows near the camera; bloom for afterburners and explosions.
  - Atmosphere: haze and height fog with aerial perspective; cloud layers.
  - Effects: contrails above 8 km, wingtip vapor above 5 G, refined explosions and missile smoke.
  - Night lighting.
- **M5, as built:** one ribbon-trail system (camera-facing quads, one draw call per kind) for contrails from every
  engine above 8 km (fading in from 7.6 km, 40 s life, spreading to 28 m) and wingtip vapour above 5 G (from 4.5 G,
  0.8 s); online jets' load factor is estimated from how their velocity turns. Critically damaged jets burn at the
  engines and a wing root with thick black smoke. A jet shot down, collided or lost in the air falls as a tumbling,
  burning copy of its model and bursts where it meets the ground. The Sentinel has its own model with a turning radar
  dish.
- **Budget:** < 400 draw calls and < 2 M triangles per frame.

### 15.5 UI and audio

- **Opening (revision 24, `intro-screen.ts`, script in `intro-script.ts`):** the page opens on about five seconds of
  gun-camera footage, drawn on a 2D canvas, so it needs nothing that is still loading.
  - Letterbox bars carry the camera's caption and timecode on top, and below them the loading count, a segmented
    progress bar and "click or press any key to skip". A boot check list types out, and the HUD comes up: pitch
    ladder, heading tape, speed and altitude.
  - The sequence, over a dawn horizon: a bandit (a flat-shaded twin-tailed fighter, burners lit, vapour off its wing
    tips) overtakes from over the camera's shoulder and settles ahead. The seeker hunts and locks (1.6–2.25 s), FOX 2
    (2.5 s), and the missile hits (3.0 s): a flash, a fireball, a shock ring, sparks and burning pieces, SPLASH ONE.
    At 3.4 s the title (LECHOVIA over SKIES, as on the title screen) slams in with colour fringes that close up;
    then the red streamer, a light sweep and the tag line. Grain, scan lines and a vignette throughout.
  - At 5 s it cuts to the title screen with a white flash and a fade, as soon as everything has loaded; it waits
    for loading no longer than 9 s, after which the title screen's own load bar carries on. It counts real time
    (a frame counts for 2 s at most), so a slow machine still sees five seconds; only the time the tab is hidden is
    left out (revision 25: a frame slower than 1 s used to count as a hidden tab, and on a very slow machine the
    footage crawled).
  - The title screen is built underneath from the start, so the cut lands on it ready. A click, a tap or any key
    skips (0.4 s fade). Keys it takes never reach the title screen: a held Enter or Space does not press FLY.
  - With reduced motion: no jets, blast, shake or flashes; the sky, the HUD and the title fade in.
- **Fullscreen (revision 26, `ui/fullscreen.ts`):** a button in the pause menu puts the page in fullscreen and back
  (with the webkit names on older Safari; hidden where the browser cannot, such as iPhone Safari). Esc leaves it as
  browsers do. Revision 29 (the owner found it hard to reach): a 44 px button with corner brackets in the bottom-right
  corner of every screen (the opening, the title screen, the match, every overlay) does it at one click, and its
  brackets turn inward while in fullscreen. It hides while the mouse steers the jet (pointer lock) and is back as soon
  as the mouse is free (Esc, death, the map in Free Flight). It replaces the title screen's Fullscreen link.
- **Pilot levels (revision 26, `progression.ts`):** experience comes from the career records, so earlier matches count:
  100 per finished match, +150 for a win, +50 for a draw, +50 per kill and +100 per Sentinel. Level n needs
  100 · (n² − 1) XP (300, 800, 1,500, 2,400, 3,500, 4,800 …). The jets open from level 1: Kestrel and Kobchik; then
  Sapsan (2), Condor (3), Yastreb (4), Shade (5), Prizrak (6) and Tempest (7): the owner's order, for the USA F-16C,
  F-15C, F-35A, F-22A (revision 52; until then the Tempest opened at 5 and the Shade at 7) and for Russia MiG-29,
  Su-30SM, Su-35S, Su-57 (revision 53; until then the Yastreb opened at 2 and the Sapsan at 4). The A-10C (revision 51)
  and the An-12 (revision 54) are open from level 1. The title screen shows the level, a bar
  to the next one and the next jet; locked jets are dimmed with a `🔒 LV n` tag and cannot be chosen, and a saved jet
  still locked falls back to an open one. The end screen lists the XP a match earned, a level up and any jet it
  opened. A campaign mission still lends its own jet, and the in-match jet change offers the open jets and the one
  the match started with.
- **The hangar (revision 32, `hangar.ts`):** money, development and wear, kept in this browser like the records.
  - Credits (CR) per finished match: 400, +2,000 for a win, +800 for a draw, +1,000 per kill, +2,500 per Sentinel;
    ×0.75 against Rookies, ×1 against Veterans and online, ×1.4 against Aces. A new hangar starts with what the
    career on record would have paid (matches before the hangar count) and the two light fighters, with the A-10C
    (revision 51) and the An-12 (revision 54).
  - Levels (above) now make a jet available to develop: Sapsan 8,000, Condor 12,000, Yastreb 16,000, Shade
    26,000, Prizrak 28,000, Tempest 32,000 (revisions 52 and 53: the prices swapped with the levels). A developed jet is the pilot's for good.
  - Each time the pilot's jet is shot down (or lost any other way) it takes 34% damage, and the damage a jet still
    carries at the end of a match adds up to 20% more; at 100% the jet is grounded and cannot fly until repaired. A
    repair costs 25% of the jet's value for 100% (the starters count as 6,000), as far as the funds go; a starting jet
    is always repaired in full for whatever the pilot can pay, even nothing. A campaign mission's lent jet takes no
    damage; Training and Free Flight neither pay nor damage.
  - Title screen: the funds beside the level; each jet's tag shows its level lock, its price, its condition or
    *Grounded*; under the chosen jet a line says its state with *Develop* or *Repair*; FLY, Free Flight and Training
    wait for a jet fit to fly. The end screen lists the pay, each jet's damage and a jet grounded; a level up names the
    jets it makes available and their price. The in-match jet change and the campaign offer only jets fit to fly
    (and the mission's lent one). After a match that grounds the jet, *Fly again* becomes *Repair on the title
    screen*; in an online room the jet flies on to the room's next matches, and the rule applies once back on the
    title screen.
- **Map compass (revision 26):** the map screen draws a compass rose in its corner (a red north needle, N, E, S and
  W) and the four letters in the middle of its edges, north at the top.
- **Start screen (revision 4):** a minimal title screen over a live 3D scene. The selected jet circles over the
  landscape while the camera orbits it slowly; the scene holds still when the system asks for reduced motion.
  - On screen: the title, the aircraft choice, the opponent's skill, a large FLY button, links to Free Flight and to
    Controls (control scheme and key list), the callsign in a corner, and one line of image credits. Revision 33: no
    callsign any more (flying alone needs no name; single player calls the pilot by the online name if there is one,
    else "Pilot"); the level and the funds are in the corner.
  - Revision 34 (at the owner's request): the title screen is the jets with the hangar line (revision 43: only its
    Develop / Repair button, when needed), a large PLAY and
    *Campaign*, and the links Training, Controls, Settings and Records. PLAY opens the **Play sheet**
    (`play-sheet.ts`): first two cards, *Solo* and *Multiplayer*; then the match settings (`match-setup.ts`, the same
    form for both): *Mission* (Dogfight, Air Superiority, Team Objective, Strike, Free flight, with a line on what it
    asks), *Time of day* (Dawn, Day, Dusk, Night), *AI pilots* (Rookie, Veteran, Ace) and *Pilots per side* (1 v 1,
    2 v 2, 4 v 4), and *World* (map and start). Free Flight greys out the AI pilots and pilots per side; Strike fixes
    the Test Range and an air start. Revision 35: *Pilots per side* became *Pilots*, 2, 4, 6, 8 or 10 in the match,
    the player included, each with its sides under it (1 v 1 … 5 v 5); still stored as pilots per side, so an old
    4 v 4 is 8 pilots. Solo shows the jet (or why it cannot fly) and FLY. Multiplayer asks for the name
    the first time, then has two pages: *Create a room* (the same settings, then the room's lobby) and *Join a room*
    (the code). *Back* returns to the two cards. Solo keeps the keys the title screen used (`mission`, `timeOfDay`,
    `difficulty`, `teamSize`, `map`, `start`; Free Flight is now one of the missions), online its own (`onlineMode`,
    `onlineSeats`, `onlineSkill`, `onlineWorld`, starting from the solo world). The sky behind the title screen follows
    the solo time of day. An invite link opens Play on Multiplayer with the code filled in. Revision 37: Multiplayer
    is its own full screen after the owner's picture (`multiplayerScreen` in `online-sheet.ts`, the lobby's layout):
    HOST or JOIN; the pilot name at the top (needed online, up to five letters); ROOM CODE shows dashes and "The code
    is generated when you host a room" (HOST) or takes the code or invite link (JOIN); GAME SETTINGS (players, mode,
    time, AI pilots, map, your start; JOIN only your start); GAME MODES; AIRCRAFT with your seat (your jet, either
    side, chosen on the title screen too) and the AI seats with their jets (kept as `onlineAiJets`); CREATE ROOM or
    JOIN ROOM; BACK to the Play cards. An invite link opens it on JOIN with the code filled in. The mission choice, the
    opponent, pilots and world rows (below) and the Online and Free flight buttons left the title screen for it.
  - The scenery photos load while the start screen is up and the game reuses them, so a match starts without a
    loading wait. Until they are ready the title shows over a dark background.
  - Typography: the display font Rajdhani (SIL Open Font License 1.1) is bundled with the page, Latin subset only;
    small text uses the system font.
- **Mission choice (M1d):** the title screen offers DOGFIGHT (Team Deathmatch) or STRIKE. With STRIKE selected, one
  line states the selected jet's role: "Kestrel · USA: hold all three targets for 9 minutes" or "Kobchik · Russia:
  destroy two of the three targets". Free Flight stays a link.
- **World row (M4):** map (Lechovia or the Test Range), Air or Runway start, time of day (Dawn, Day, Dusk, Night), a
  "Clock runs" switch and the weather. The scene behind the menu shows the chosen time and weather. Revision 19: at the
  owner's request the weather and "Clock runs" are gone from the title screen; its matches fly in scattered cloud with
  the clock still (Free Flight's pause menu and campaign missions still set both). Strike and Training
  fix the Test Range and an air start. Online, the pilot who opens a room fixes its map, time, clock and weather.
- **Later menus (M5, as built):** Mission offers Dogfight, Air Superiority, Team Objective and Strike, with a line on
  the chosen mission's rules; "Pilots per side" (1, 2, 4) sits beside the opponent skill. The ONLINE sheet chooses the
  mode of a new room (Free Flight included).
- **Other screens:** loading, pause/settings, death/respawn (killer, weapon, countdown, aircraft change), match end.
  - M5: the match end adds a damage column, a line on the zones or Sentinels, and "Your flight" (kills, deaths,
    missiles fired and hit, gun hits, damage, top speed, max G, time in the air), all from the events every client
    receives. In Free Flight the pause menu holds the sky and drone controls.
  - In Strike the match-end screen leads with the reason (`TARGETS HELD`, `TARGETS DESTROYED`, `RUSSIA OUT OF
    AIRCRAFT` or `USA OUT OF AIRCRAFT`) and lists the targets destroyed above the per-pilot table.
- **Career records (revision 17):** every finished match except Training (Free Flight never finishes) is added to
  this browser's records (`localStorage`, key `contested-skies:career`, read through a sanitizer so damaged or older
  data loads as zeros): matches won, lost and drawn; kills, deaths, Sentinels, missiles fired and hit, gun hits,
  damage, time in the air and distance; matches and wins per mission; matches, kills and deaths per jet (by the jet
  flown at the time); the last 10 matches (day, mission, pilots per side, skill, jet, result, kills, deaths); and
  personal bests: most kills in a match, longest kill streak, most damage in a match, longest life and top speed
  (values under 1 never count). The end screen says "First match on record" the first time and lists every best a
  match beats ("New best · Most kills in a match: 7"). The title screen's **Records** link opens a sheet with all of
  it, and **Erase records** (two clicks) starts over. Quitting a match from the pause menu records nothing.
- **Campaign (revision 18):** **Campaign** beside FLY opens a sheet with the side (each with "n of 9 cleared"), the
  nine missions (Cleared, Next, Open or Locked; locked ones cannot be chosen) and the chosen mission's briefing: its
  facts (mode; map, time, weather and a runway start; sides, wingmen's and opponents' skill; how it is won), the text,
  the pilot's progress on it, and the side's four jets with the suggested one marked. A first campaign starts on the
  side of the jet chosen on the title screen, later ones on the side last flown. The mission's title shows as a
  banner for 4 s at the start. The end screen names the mission above the title and says **Mission complete**,
  **Mission failed** or, after the last, **Campaign complete**; a first clear adds "Cleared on the first attempt · 3
  of 9" (or "after n attempts"). After a win it shows the next mission's briefing, and the main button is **Next
  mission** (straight into it); otherwise **Retry mission**, and **Fly it again** after the last. Campaign matches
  count in the career records like any other.
- **Settings** persist in `localStorage` (try/catch, defaults if unavailable). The settings screen (M1c), from the
  title screen and the pause menu, has five tabs: Controls (steering, mouse sensitivity 25–300%, invert), Keys
  (rebinding), Gamepad (status, assignments, calibration), Display (graphics, HUD color green/amber/white, HUD size
  80–140%, reduce camera shake) and Sound (on/off, master volume).
- **Music (revision 19):** the owner's choice, "Life in the Danger Zone" by DJARTMUSIC (Pixabay, Pixabay Content
  License; `public/audio/life-in-the-danger-zone.mp3`, 67 s at 128 kbps, credited on the title screen and in
  CREDITS.md), looped from the first click or key press (browsers block sound before one). It plays at master ×
  music volume on the title screen and at 40% of that in flight, fades over 0.8 s between them, and pauses while the
  tab is hidden. Settings → Sound: Music on/off and Music volume (default 60%); Sound off silences it too.
- **Audio:** WebAudio-synthesized, no asset files.
  - Wind, cannons. (The engine and afterburner were removed at the owner's request in revision 19: "the engine sound
    is awful, I don't want it".)
  - Infrared growl and lock tone, radar lock beeps and tone, radar lock warning, missile warning, explosions and hits
    (captions IR TRK, IR LOCK, RDR TRK, RDR LOCK, RADAR LOCK, MISSILE, HIT).
  - Bomb release (a short thump); bomb impacts use the explosion sound, scaled by distance.
  - Master volume.
  - M5: explosions panned to where they happen; the nearest missile within 700 m as a positional voice with a
    Doppler shift (the two nearest jets' engines were heard the same way until revision 19); a stall horn, a pull-up tone, runway rumble, rain, the gear
    motor, a respawn whoosh, a kill chime, zone and Sentinel cues, and a chord at the end of a match.
  - Settings (M5): Reduce motion (shake, G effects, kill cam), Reduce flashing (steady warnings, no strobes) and Team
    colours (blue/red or a colour-blind safe blue/orange).

## 16. Server (M2)

Removed in revision 14, with §7.

- **`main.ts`:** config from env/CLI (`PORT` 8080, `HOST` 0.0.0.0, `MAX_ROOMS` 20, `MAX_HUMANS_PER_ROOM` 16,
  `BOTS_PER_TEAM` 4, `BOT_SKILL` veteran, `DIST_DIR` dist); static files from `dist/` (hashed assets cached for good,
  the page revalidated); `ws` at `/ws`; `GET /healthz`, `GET /api/rooms`, `POST /api/error` (rate limited); LAN URL
  printout. Runs straight from TypeScript (Node ≥ 23.6 strips the types).
- **Docker:** a two-stage image builds the site and runs the server as the `node` user with a health check.
- **`RoomManager`:** creates and closes rooms (a room closes 30 s after the last human leaves).
- **`Room`:** owns a `World`, player↔aircraft mapping, input queues, snapshot encoding, event fan-out and history.
- **Tick loop:** a process-wide fixed-step accumulator.
  - Each room's step is isolated in try/catch; 3 consecutive failures close the room.
- **Shutdown:** SIGINT/SIGTERM broadcast `serverShutdown`, then close.

## 17. Error handling

| Situation | Behavior |
|---|---|
| WebGL unavailable | Friendly message with browser guidance |
| Exception inside a simulation step | Logged; the offending entity is removed if identifiable; the room/session continues; 3 consecutive failures stop it with a visible error |
| Invalid aircraft data file | `validateAircraftConfig` fails the test suite and throws at registration with the aircraft id and field |

## 18. Performance budgets

| Area | Budget |
|---|---|
| Client frame | 60 fps at 1080p on a 2020+ laptop; < 400 draw calls; < 2 M triangles |
| Terrain chunk build (worker, M4) | < 4 ms per chunk (measured 1.9 ms) |
| Town mesh build (revision 27) | ≤ 4 ms of a frame, spread over frames; Lechów (270 k vertices) about 235 ms in all; one draw call per material per town |
| World step | < 2 ms with 32 aircraft (server and local); M5 measured 0.34–0.50 ms on average with 32 bots (36 aircraft with the Sentinels) on Lechovia |
| Network per client | ≤ 50 KB/s down, ≤ 1 KB/s up |
| Initial download | < 5 MB (maps are generated from seeds, not downloaded); the single-file build is 5.4 MB in M5, the multi-file build splits it and the browser caches the pieces |

## 19. Testing strategy

Test-driven development with Vitest: write the failing test first for all logic in `src/shared/`, `src/server/`
and the pure parts of `src/client/`. Rendering, feel and visuals are verified by running the game in the browser
pane at each stage.

- **Atmosphere:** ρ, T and a at 0 / 5 / 11 / 15 km within 1% of ISA tables.
- **Flight model** (every registered aircraft):
  - Level trim holds altitude within 30 m over 10 s.
  - Full aft stick at 300 m/s: peak n in [8.0, 9.5]. Low speed is lift-limited; very low speed sinks.
  - Roll builds up smoothly: under 40% of the max rate after 0.1 s, over 80% after 0.8 s; a full-stick half roll takes
    1.2–2.0 s.
  - 60 s of random inputs never produces NaN; identical inputs give identical states.
  - Each aircraft's performance targets (§9.3) are met.
- **Weapons:**
  - Ballistics and damage; the lead-marker solution hits a constant-velocity target.
  - Proportional navigation hits a non-maneuvering target and runs out of energy at long range. A hard break timed
    shortly before impact makes it miss; flying straight, a gentle turn or a break at launch does not.
  - Fuze closest-approach math.
  - Countermeasure rates over 1,000 seeded trials within ±5% of expected.
- **Targeting:**
  - Radar detection range vs stealth; seeker range vs aspect and afterburner.
  - Terrain occlusion; lock build-up and loss; designation order.
- **Damage:** state thresholds and effects; kill credit, including maneuver kills and collisions.
- **Map:**
  - Terrain determinism and bilinear sampling; `surfaceAt` over the sea; line of sight.
  - (M4) Feature placement: airfields flat, villages not in water, roads connected; sea in the north, peaks of about
    2,400 m in the south, rivers that never climb, dozens of lakes in the north-east, fictional unique names.
- **Ground handling (M4):** every jet lifts off within the runway at military power and afterburner and climbs away
  with the gear up; rolls straight with the stick centred; steers and brakes to a stop; holds still on the brakes;
  rolling off the airfield crashes; runway starts only where the mode offers them.
- **Weather and time (M4):** cloud cover per preset within ±8%; clouds block sight lines only inside the layer and hide
  a jet from the eye and the infrared seeker but not radar; the sun's path at 52° N; the clock.
- **Modes:** scoring, win conditions, zone capture math, Sentinel rules, spawn placement. As built (M5): zone layout,
  capture and neutralizing times, scoring; Sentinels hold their orbit, run from a fighter, score 20, cut the datalink
  for 60 s and return after 120 s; the datalink and its loss; jet changes at respawn; Free Flight sky changes,
  fly-from-here and drones; a lone bot takes all three zones; bots on both sides contest zones; bots hunt down a
  Sentinel; rooms, messages and sessions for every online mode; `npm run smoke -- --mode=…` for each.
- **Strike (M1d):**
  - Rules: time-out → USA; two targets destroyed → Russia; a team's 4th loss → the other team; the same-tick order of
    §13.1; no respawn without aircraft left; impacts after the match ends are ignored.
  - Bombs: carried only by Russian jets in Strike, 8 per aircraft, refilled on respawn, at most one per 0.25 s; the
    impact prediction agrees with the real impact within 5 m for level and diving releases from 500 to 3,000 m above
    the ground at 200–350 m/s; damage falloff; a target is destroyed at 0 HP.
  - Layout: every target sits on dry land with a gentle slope, inside the combat area.
  - AI: unopposed, Veteran and Ace attackers destroy two targets within 9 minutes in at least 80% of seeded runs; a
    defender bot intercepts an attacker; over 20 seeded Veteran-vs-Veteran matches the attacker wins 35–65% (so neither
    side is automatically superior).
- **AI:**
  - Steering converges on a direction (< 3° within 5 s); ground avoidance recovers from a low dive.
  - Fires only when aligned; defends against inbound missiles.
  - Ace beats rookie in > 80% of the seeded 1v1s that end in a kill, and ≥ 70% end in a kill within 3 minutes.
    (Revision 5: with dodgeable missiles, some duels outlast the limit once both sides have spent their missiles.)
- **Balance (M3):** the tournament per §9.4.
- **Networking (M2):**
  - Codec round-trips and quantization bounds; garbage input raises a typed error.
  - Prediction converges under simulated latency; interpolation limits.
  - Server integration tests with real `ws` clients: join, snapshots, inputs, hit/kill/respawn, room full,
    protocol-violation disconnect.
  - Deploy smoke test (`npm run smoke [url] [--lag=ms]`): health check, the page, and two headless pilots over real
    WebSockets who fly, see each other and swap a quick-chat line; it checks round trip, prediction error and queue
    depth.
- **Client logic:** input mapping, camera blend math, HUD math and unit formatting, fixed-step accumulator.
- **Gate:** `npm test` and `npm run build` (type-check + client build) pass before every commit.
  `src/shared/` line coverage ≥ 80%.

## 20. Development milestones

Each milestone has its own implementation plan in `docs/superpowers/plans/` and ends runnable. The order follows the
brief (§11 of the brief: steps 1–11).

| # | Milestone | Brief steps | Scope | Accepted when |
|---|---|---|---|---|
| M1a | **Fly** | 1–6 (+ basic HUD) | Scaffold; math; atmosphere; data-driven aircraft config (Kestrel); flight model; steering; test-range terrain; local World and session; renderer, sky, terrain mesh, parametric model; keyboard + mouse-aim; HUD and chase cameras with transitions/shake; free camera; basic flight HUD; start menu with Free Flight | One aircraft is flyable at 60 fps; stall, G-limit, energy bleed and altitude effects observable; tests green |
| M1b | **Fight** | 7–9 | Second aircraft (Kobchik) as the AI opponent; cannon + lead; SRM + IR seeker; flares; basic radar detection and designation; damage model; destruction and respawn; Team Deathmatch vs 1 AI; bot pilot; effects (tracers, missile trails, flares, explosions, smoke); full combat HUD (target info, lock, missile warning, radar display, ammo, kill feed, hit markers, scoreboard); minimal audio; third-person camera and a minimal title screen over a live 3D background (checkpoint feedback) | A 1v1 dogfight against the AI is playable end to end with both weapons and countermeasures |
| M1c | **Website basics** | — (§24) | Guided training flight; settings screen (volume, mouse sensitivity, invert, HUD color and size, key remapping); gamepad and flight-stick support; Low/Medium/High graphics presets chosen from the frame rate; loading progress; page metadata, social-preview image and icon; color-blind-safe team markers; every sound warning also shown as text | A first-time visitor completes the training flight and a fight on a mid-range laptop without reading the README |
| M1d | **Strike** (built before M1c, owner's priority) | — (owner request, 2026-09-30) | Strike mode vs 1 AI (§13.1): three ground targets, the Anvil bomb with impact prediction, 4 aircraft per team, attacker and defender AI, strike HUD, mission choice on the title screen, match-end reasons, sounds | A 1v1 Strike match is playable end to end from both sides; the Veteran-vs-Veteran attacker win rate is 35–65% |
| M2 | **Multiplayer** | 10 | Node server, rooms, protocol and codecs, authoritative World, NetworkSession (prediction, reconciliation, interpolation, clock sync, lag compensation), lobby (team + aircraft), bots fill, LAN URLs, lag simulator; invite links and Quick play; preset quick-chat; callsign filter; page/server version check; error reporting and a health check; one browser smoke test; multi-file site build; Dockerfile for the owner's host | Two tabs plus a second LAN machine fight each other smoothly at `?lag=150`; integration tests green; `docker build`/`run` serves the game |
| M3 | **Roster & weapons** | 11 | The remaining 6 aircraft (data + parametric models); upgraded model generator (smooth fuselage, canopy glass, panel lines, sky-reflecting paint, team paint schemes); radar/stealth model; MRM "Lance" + chaff; RWR `LOCK` warning; balance tournament | All 8 aircraft selectable; tournament win rates within 35–65% |
| M4 | **World** | 11 | Lechovia map (terrain LOD in worker, geography, settlements, roads, airfields), runway spawns with ground handling, clouds and weather, day/night cycle; map screen (revision 11) | Take off from a fictional airfield and fight over recognizable Poland-inspired terrain at 60 fps, day and night |
| M5 | **Modes & polish** | 11 | Air Superiority, Team Objective, Free Flight extras; end-of-match summary; graphics upgrades (contrails, wingtip vapor, damage fire); kill cam, spectating while respawning, changing jets on respawn; full audio; remaining accessibility options; README; as built also the team datalink, pilots per side offline and protocol 4 (revision 12) | All four modes playable online |

## 21. Risks and mitigations

| Risk | Mitigation |
|---|---|
| Flight-model tuning takes many iterations | Numeric performance targets in data + tests; `?debug=1` overlay |
| Balance across 8 aircraft | Automated seeded tournament; tuning only in data files |
| Prediction jitter | Queue-depth feedback, smoothing, lag simulator |
| Terrain and cloud rendering cost | Quadtree LOD, fog, worker builds, quality settings |
| Browser floating-point differences | Server authoritative; reconciliation corrects drift |
| Scope creep | Milestones each runnable; out-of-scope list (§23) |
| Node native TypeScript limits | Erasable syntax only, enforced by `tsconfig` |

## 22. Content, attribution and licensing

- **Fictional content:** aircraft, the country, cities, villages and airfields are fictional.
  - Aircraft are only "inspired by" real types and keep invented names and flight numbers.
  - Revision 30: at the owner's request the jets carry the real weapons of those types, under their real
    designations (§10), with their published loads and public performance figures scaled to the game; how the
    weapons are built or used in service is not modelled.
  - Revision 7: at the owner's request two jets look like the F-35A and the Su-57, using the owner's own models (some
    textures carry markings); since revision 10 these are the Shade and the Prizrak, the jets inspired by those types.
    Their names and specifications stay fictional.
  - Revision 31: at the owner's request, and after reference pictures the owner sent, the six generated jets look like
    the real types in their real paint, with the national insignia (Russian red stars, the US star-and-bar), bort
    numbers and the tail codes of real units. Names and specifications stay fictional.
  - No real-world military installations are reproduced.
  - Strike targets are fictional facilities in open country (a supply depot, a radar site, a fuel depot). Towns,
    villages and people are never targets, and no casualties are shown.
- **Abstraction:** sensors and the weapons' behaviour are gameplay models (§10): ranges scaled to the game, damage in
  game hit points. No real-world construction or operational guidance.
- **Tone:** a neutral game scenario, with no real events, casualties or political messaging.
- **Licensing:** `three` and `ws` are MIT licensed. No project license file is added; the owner decides.

## 23. Out of scope (v1)

- Accounts, rankings and leaderboards; records shared between browsers or devices. (Records kept in one browser
  arrived in revision 17.)
- Free-text and voice chat (preset quick-chat is in scope, M2).
- (Landing and rearming arrived in revision 22, §10.6; fuel, spins/departures and wind in revision 16.) AI pilots
  flying home to rearm.
- Air-to-ground weapons other than the Strike mode's abstract bomb (§10.4), which never damages aircraft.
- Real-world map data.
- Functional cockpit instruments/MFDs.
- VR, mobile/touch.
- Anti-cheat beyond server authority and input validation.
- An automated browser test suite beyond one deploy smoke test (M2).
- Choosing and paying for a server host: the owner's decision. The project provides the single-file static build and
  a Dockerfile (M2).

## 24. Public website (revision 3)

The game is published as a public website. These features come from the roadmap review of 2026-09-29; each lists
its milestone.

| Area | Features | Milestone |
|---|---|---|
| First minute | A 2–3 minute guided training flight: fly with the mouse, shoot a target drone, lock and fire a missile, beat an incoming missile with flares. (The start screen's Controls panel arrived in M1b.) | M1c |
| Controllers | Gamepad and flight-stick support (Gamepad API, standard mapping, axis calibration); key remapping; mouse sensitivity and invert | M1c |
| Hardware range | Low/Medium/High graphics presets (pixel ratio, texture size, draw distance, effects), chosen automatically from the measured frame rate and changeable in settings | M1c |
| Loading | A loading progress bar. Once assets pass about 5 MB, publish the multi-file build (`dist/`) instead of one HTML file so browsers cache and load pieces in parallel | M1c (progress), M2 (multi-file) |
| Sharing | A title screen with a Play button over a live 3D background (M1b); page title, description, social-preview image and icon (M1c) | M1b, M1c |
| Hosting | Netlify (or any static host) serves single-player builds. Online play needs a Node host with WebSockets; the simplest setup serves the page and the game from one server (§7). Free tiers usually sleep when idle. (Revision 13: Netlify is linked to the repository and builds the multi-file site on every push that changes the page, per `netlify.toml`; the one-file build remains for hand deploys.) (Revision 14: no server; GitHub Pages serves the multi-file site from the `gh-pages` branch, which `.github/workflows/publish.yml` rebuilds after the tests pass on every push to `main` or a `claude/…` branch, at https://hirotomatsui000.github.io/dogfight/; revision 19: https://lechovia-skies.github.io/._./, the repository `lechovia-skies/._.`; the workflow builds for the root of the address when a repository is named `<owner>.github.io`) (Revision 21: the organization's own site, the repository `lechovia-skies/lechovia-skies.github.io`, sends the bare address and every address with nothing behind it to `/._./`: chat apps drop the last `.` of a link sent without its final `/` and open `/._`, which showed GitHub's 404 page to other players.) | M2 |
| Joining | An invite link per room, and "Quick play" that joins the busiest room. Bots fill empty seats so one human plus bots is a full match. (Removed in revision 14) | M2 |
| Safety | Server authority for all hits (§7); callsign filter; preset quick-chat messages only; rate limits; a short privacy note (no accounts, no tracking) | M2 |
| Updates | A page/server version check that asks players to reload; browser error reporting; a server health check; one automated browser smoke test (load the site, fly 10 s) before each deploy. (Revision 14: all removed with the server; the publish workflow runs the unit tests before each deploy) | M2 |
| Feedback | Hit markers, kill confirmation and kill feed (M1b); kill cam, spectating while respawning, changing jets on respawn (M5, built) | M1b, M5 |
| Accessibility | Team markers that differ in shape (on the radar since revision 42: outlined or solid) as well as color; HUD color and size options; every sound warning also shown as text; reduce-motion also covers G-force effects; reduce flashing and colour-blind team colours (M5, built) | M1c, M5 |
