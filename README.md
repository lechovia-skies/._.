# Lechovia Skies

A browser-based flight-combat prototype. Two teams, **USA** and **Russia**, fly real fighter types (the F-22A, F-35A,
F-16C, F-15C, Su-57, Su-35S, Su-30SM and MiG-29, the A-10C attack jet and the An-12 transport) with their real weapons, over a fictional landscape inspired by Poland. This repository is being built in milestones (see
`docs/superpowers/specs/2026-09-29-poland-dogfight-design.md`).

**Play it:** https://lechovia-skies.github.io/._./ (a computer with a keyboard and mouse, or an iPad or phone held
sideways). The site
is rebuilt after every push ([Publish as a website](#publish-as-a-website)). The game was called Contested Skies until
2026-10-03; settings, records and campaign progress saved under that name carry over.

**Current milestone: M5 "Modes & polish"** (after M1a "Fly", M1b "Fight", M1d "Strike", M1c "Website basics", M2
"Multiplayer", M3 "Roster & weapons" and M4 "World"). Online play (M2) was taken out again on 2026-10-02 and came back
on 2026-10-08 without any server: the game still runs entirely in the browser.
- **An-12 transport** (2026-12-15): the owner's An-12 model joins the Russian side as a flyable transport, open from
  the start: four turboprops with turning propellers, 250 hit points, 120 flares and chaff, eight bombs in Strike,
  and a **tail gunner** who fires two 23 mm cannon unbidden at any enemy behind (your trigger does nothing).
  Slow (about 680 km/h) and heavy, but hard to kill from the six. AI pilots fly the fighters.
- **A-10C Thunderbolt II** (2026-12-11): the owner's A-10 model joins the USA side as a flyable attack jet, open
  from the start: the 30 mm GAU-8/A with 1,174 rounds, two AIM-9M, armour, 240 flares and chaff, and no afterburner
  (the throttle's top notch reads MAX). Slow (about 380 kt low down) but tough; the model keeps its full detail up
  close, with lighter versions further away. AI pilots fly the fighters.
- **Realistic terrain** (2026-12-06): farmland drawn as real-looking field systems that never repeat (long narrow
  strips, larger fields, balks, tracks, hedgerows), natural colours, forests in natural greens with soft edges, and
  haze that thins as you climb.
- **Better-looking jets** (2026-11-14): engraved panel lines, hatches and fasteners, panels a shade apart, grime and
  soot, a glossy coat and a pilot with a visor on the six jets drawn in code; sharper textures on the F-35A and Su-57.
- **Clear from afar** (2026-11-13): towns, rivers, lakes and forests keep their shape at any distance, towns are
  lighter with red roofs, water mirrors the sky, hills are shaded to the horizon, woods cover the hills and show their
  tree crowns from far off, villages are drawn further out and the haze is lighter. The clouds are the soft ones
  again.
- **Hills** (2026-11-12): the land rolls everywhere and rises into hill country with valleys, rivers winding through
  them; cities and airfields stay on level ground.
- **Shadows and grass** (2026-11-11): the sun casts shadows from trees, jets and buildings; flying low, grass sways
  on the meadows and fields. Settings → Display → Graphics: Low has no shadows and less grass.
- **Sharper ground and 3-D trees** (2026-11-11): flying low, the ground shows grass, ploughed fields, forest floor,
  rock and sand in detail, and stylized 3-D trees fill the forests and dot the fields; the colours are brighter.
  Settings → Display → Graphics sets how far and how many (Low, Medium, High).
- **Radar** (2026-10-21): the radar shows N, E, S and W round its rim, turning as you turn, and every aircraft as a
  small jet pointing the way it flies: friends outlined, enemies solid (faint when only a teammate's radar sees them),
  your target boxed.
- **No cursor in flight** (2026-10-20): on a computer the mouse cursor never shows over the flight. If the game could
  not take the mouse (the HUD then says *Click the view to take the stick*), one click does it.
- **Touch screens** (2026-10-20): iPads and phones fly with controls on the screen, laid out after the owner's
  picture: see [Touch screen](#touch-screen).
- **Real aircraft names** (2026-10-20): the jets go by the real types' names: F-35A Lightning II (was Shade), F-22A
  Raptor (Tempest), F-16C Fighting Falcon (Kestrel), F-15C Eagle (Condor), Su-57 Felon (Prizrak), Su-35S Flanker-E
  (Yastreb), Su-30SM Flanker-H (Sapsan) and MiG-29 Fulcrum (Kobchik); the Sentinels are the E-3G Sentry and the A-50U
  Mainstay. Lists and the HUD show the designation, the title screen and the multiplayer screen the full name.
- **Money and the hangar** (2026-10-16): matches pay credits (CR): 1,000 per kill, 2,500 per Sentinel, 2,000 for a
  win, more against Aces and less against Rookies. Each time your jet is shot down it takes damage; after three times
  it is grounded until you repair it (the *Repair* button under the jets on the title screen). Levels now make jets
  available to *develop*, which costs credits (Su-30SM 8,000 up to F-22A 32,000). You start with the F-16C and the
  MiG-29 and the credits your earlier matches would have paid; the two starters can always be repaired, even with no
  money.
- **Play** (2026-10-19): the title screen is your jet and a big **PLAY**. PLAY asks *Solo* or *Multiplayer*, then
  sets the match up: the mission (Dogfight, Air Superiority, Team Objective, Strike or Free flight), the time of day,
  the AI pilots' skill and the number of pilots (2 to 10, half on each side), with the map and start below. Multiplayer creates a room with the same
  settings or joins one with its code.
- **Camera views** (2026-10-19): **V** steps through the cockpit (first person, inside a modelled cockpit: glare
  shield, HUD glass, displays and gauges, consoles, stick, seat; look round with C or the right mouse) and the chase
  camera close, normal and far. The view is remembered (Settings → Display → Camera).
- **Multiplayer screen** (2026-10-20): laid out after the owner's picture. PLAY → Multiplayer: HOST or JOIN, the
  room code, the game settings (players, mode, time of day, AI pilots, map, your start), the modes as picture cards
  and the aircraft seat by seat (your jet, and the AI seats' jets), then CREATE ROOM or JOIN ROOM. The room's lobby is
  the same screen: there the host changes the room and the AI jets, anyone can switch sides by picking a jet of the
  other side, and the host presses START GAME.
- **Joining a match under way** (2026-10-19): join a room whose match has started and you take an AI pilot's place
  at once, in the air where it is: preferably the AI pilot flying the jet you chose, else another of your side, whose
  jet becomes yours there. Everyone sees "… takes over from [BOT] …".
- **Online lobby** (2026-10-19): *Create the room* on the Online sheet opens the room's lobby with its code in big
  letters (and *Copy code*, *Copy invite link*). Friends join with the code and wait in the lobby, where everyone sees
  who is in and picks a jet, and may fly round meanwhile; the host presses *Start the match*. After each match the
  room goes back to its lobby.
- **Pilot names** (2026-10-19): flying alone needs no name, so the title screen has none. The first time you go online
  you choose one, up to five letters (Japanese works too); it is kept and can be changed at the top of the Online
  sheet.
- **Online name and room world** (2026-10-16): online asks for your pilot name first (in the middle of the screen)
  and remembers it; you can change it at the top of the Online sheet. Hosts set the room on two pages: *Room* (mode,
  pilots per side, AI pilots) and *World* (map, start, time of day).
- **Real looks** (2026-10-16): after reference pictures from the owner, the Tempest, Condor, Kestrel, Yastreb, Sapsan
  and Kobchik are drawn as the F-22A, F-15C, F-16C, Su-35S, Su-30SM and MiG-29 they are modelled on, at their real
  size and in their real paint: the Flankers' blue camouflage and white radomes, the MiG-29's two-tone grey, the US
  greys; red stars and bort numbers (07, 02, 29) on the Russian jets, the subdued star-and-bar and real unit tail codes
  (FF, LN, SW) on the US ones. Each jet's missiles and bombs hang on its rails and pylons where the real type carries
  them and disappear as you fire them (the F-16 also carries its two wing tanks; the F-22 keeps everything inside).
  Each type has its own landing gear, and missiles and bombs keep their shapes in flight. The F-35A and Su-57 keep
  the owner's F-35A and Su-57 models.
- **Real weapons** (2026-10-13): every jet carries the real weapons of the type it is modelled on, by their real names
  and in the real numbers, shown on the title screen and the HUD (`M61A1 511  AIM-9X 2  AIM-120D 4  FLR 30  CHF 60`):

  | Jet (type) | Gun, rounds | Missiles | Flares / chaff |
  |---|---|---|---|
  | F-35A Lightning II | GAU-22/A 25 mm, 182 | 4 AIM-120D (in the bays) | 32 / 32 |
  | F-22A Raptor | M61A2 20 mm, 480 | 2 AIM-9X, 6 AIM-120D (in the bays) | 24 / 24 |
  | F-16C Fighting Falcon | M61A1 20 mm, 511 | 2 AIM-9X, 4 AIM-120D | 30 / 60 |
  | F-15C Eagle | M61A1 20 mm, 940 | 4 AIM-9X, 4 AIM-120D | 60 / 120 |
  | Su-57 Felon | GSh-30-1 30 mm, 150 | 2 R-74M2, 4 R-77M (in the bays) | 21 / 21 |
  | Su-35S Flanker-E | GSh-30-1 30 mm, 150 | 2 R-73, 2 R-77-1, 2 R-37M | 48 / 48 |
  | Su-30SM Flanker-H | GSh-30-1 30 mm, 150 | 4 R-73, 4 R-27R | 48 / 48 |
  | MiG-29 Fulcrum | GSh-30-1 30 mm, 150 | 4 R-73, 2 R-27R | 30 / 30 |
  | A-10C Thunderbolt II (2026-12-11) | GAU-8/A 30 mm, 1,174 | 2 AIM-9M | 240 / 240 |
  | An-12 Cub (2026-12-15) | 2 × AM-23 23 mm in the tail turret, 700 | none | 120 / 120 |

  Each missile behaves like its namesake, at the game's scale: the AIM-9X locks 90° off the nose and shrugs off most
  flares; the R-27R is semi-active, so its launcher must hold you on radar until it hits and your RADAR LOCK warning
  stays on to the end; the R-77M and AIM-120D reach half as far again as the R-77-1; the R-37M reaches furthest of all
  and hits hard but turns only at 12 g. 1 and 2 step through a jet's heat-seeking and radar missiles (the Su-35S's
  2 goes R-77-1 → R-37M); the F-35A carries no heat-seeker. Flares and chaff are counted apart: X drops one of each
  while they last. In Strike the Russian jets carry their real strike load of FAB-500M-62 bombs (4 or 6) with fewer
  missiles; two bombs on a target destroy it. Team Objective no longer gives every jet the same 4 missiles. Guns,
  rounds and missile loads follow official fact sheets and published loads; flare and chaff loads are rarely
  published, so some are the commonly cited figures and the F-35A's and F-22A's are the game's earlier ones.
- **Online play** (2026-10-08): **Online** on the title screen. One of you hosts a room (Dogfight, Air Superiority,
  Team Objective, Free Flight or Strike; 1, 2 or 4 pilots a side, AI pilots in the empty seats) and gets a six-letter
  code; up to seven friends join with the code or the invite link (pause menu: *Copy invite link*). The match runs in
  the host's browser and the others connect straight to it (WebRTC, found through public Nostr relays), so the host
  keeps the game open; since 2026-10-19 the room waits in its lobby until the host starts each match. Online the game never pauses. 7, 8, 9 and 0
  send quick-chat lines. Some networks block direct links between browsers: then someone else has to host. The others
  in a room can see your IP address, as in most peer-to-peer games.
- **Polish towns** (2026-10-07): the cities have old towns of pastel tenements round a market square with the town
  hall and a red-brick Gothic church, estates of panel blocks, streets of houses, and factories with striped chimneys;
  the capital has its palace-of-culture tower and glass towers, the port its Hanseatic gables, Odrzyn a power station
  with cooling towers, and there is a brick castle by the river near the coast. Villages line their road with
  farmhouses, barns and a white church; in the mountains they are timber with a wooden church. Windows light up at
  night.
- **Levels** (2026-10-07): every match earns experience (more for a win, each kill and Sentinel), and levels open the
  jets one at a time: F-16C and MiG-29 from the start; on the USA side then the F-15C (level 3), F-35A (level 5)
  and F-22A (level 7); on the Russian side the Su-30SM (level 2), Su-35S (level 4) and Su-57 (level 6) (this order
  since 2026-12-15). Matches already on record count.
- **Take off together** (2026-10-07): with a runway start, the AI pilots start on their runways and take off with you.
- **Fullscreen** (2026-10-07; 2026-10-13: one click on the button in the bottom-right corner of every screen; also in
  the pause menu). The map (M) shows N, E,
  S and W.
- **Opening** (2026-10-06): the page opens on five seconds of gun-camera footage while the game loads: the HUD boots,
  a bandit overtakes overhead, the HUD locks it, FOX 2, and the title comes out of the fireball. Click or press any
  key to skip.
- **Rearm at an airfield** (2026-10-06, Lechovia): out of missiles or down to 40 gun rounds, the HUD points the way to the nearest
  airfield you can use (your team's or a neutral one). Fly low and slow along its runway (under about 250 kt and
  450 ft for 3 s) to reload missiles, gun rounds, flares and chaff and refuel; or land: the gear comes down by itself on
  approach, the HUD outlines the runway and shows your sink rate, and stopped on the runway (B brakes) you are also
  repaired. The map (M) shows how far each of those airfields is. In Free Flight the whole map is open: a click on
  the map flies you from exactly there.
- **G blackout** (2026-10-06): pulling harder than 7 G strains you. Hold it and the view turns red and darkens from
  the edges in (the G readout turns amber, then red); at its darkest you black out (G-LOC): the stick no longer
  answers, and the jet spirals into the ground. Full stick in a fast turn takes the view after about 4 s and blacks
  you out after about 12; ease off and it clears in a few seconds. The AI pilots feel the G too and ease off in time.
- **Easier to hit** (2026-10-03): your missiles lock sooner, are fooled by flares and chaff far less often, turn
  harder and burst wider, and your cannon rounds hit within three times the old distance. Guns have an aim assist: with the aim point
  (the circle in front of the target) within about 10° of your nose, the rounds go to it; a ring closes on the
  circle as the assist takes hold and turns red when it holds. The AI pilots keep their weapons
  as they were, so Aces are still hard to bring down.
- **Music** (2026-10-03): "Life in the Danger Zone" by DJARTMUSIC (Pixabay) plays on the title screen from your
  first click or key press, and more quietly in flight. **Settings** → **Sound** has a Music switch and a music
  volume. The synthesized engine sound is gone, and dusk and night are brighter: the land, the horizon, the clouds
  and other jets stay visible. The afterburner flame looks like burning gas: a white-hot core, shock diamonds and an
  orange flame that flickers and breaks up at the tail.
- **Team Objective evened out** (2026-10-03): Russia used to win about three matches in four. Now every jet carries 4
  Lances in this mode, the USA's Sentinels are sturdier the more Russian fighters there are, and the Sentinels fly
  like radar planes (they used to spiral into the ground when running from a fighter). In bot play the sides now win
  about equally from 1 v 1 to 4 v 4.
- **Campaign** (2026-10-03): nine missions over Lechovia, flown in order for either side. **Campaign** beside FLY
  opens the list: pick USA or Russia, read the briefing (mode, time, weather, who you fly with and against, how to
  win) and choose a jet (one is suggested). Clearing a mission opens the next, and the end screen goes straight on to
  it with its briefing; a loss or a draw offers a retry. It starts with a 1 v 1 against a Rookie and ends with four
  Aces a side in Team Objective at dusk, by way of a 2 v 3, a Strike, a night fight and a runway take-off in a storm.
  Progress is kept in your browser for each side, and campaign matches also count in the Records.
- **Fuel, wind and spins** (2026-10-02):
  - Every jet carries its real-world share of internal fuel and burns it with the throttle; the afterburner drinks
    about five times as much per unit of thrust. The jet gets lighter as it burns. The HUD shows `FUEL` above the
    throttle; at 20% it says `BINGO FUEL`, and an empty tank flames the engines out (`FLAMEOUT`): you glide. Respawning
    (or Free Flight's "fly from here") fills the tanks.
  - The wind comes with the weather (light in clear skies, strong and gusty in rain), from a different direction each
    match, stronger and veering higher up. You fly in the moving air: the HUD shows ground speed (`GS`) and the wind under the altitude,
    a headwind shortens the take-off run, bombs drift (the bomb sight allows for it), and smoke and contrails blow
    downwind. Training flies in still air.
  - Too slow and stalled, a jet can depart into a spin, especially if you roll there; it yaws round and falls at
    70–100 m/s. Mouse aim recovers by itself (`SPIN` · `AUTO RECOVERY`). With keyboard steering: nose down (W),
    rudder against the spin (Q or E, as the HUD says) and let go of the roll. Thrust-vectoring jets (Su-57,
    Su-35S) and hard-limited ones (F-16C, F-15C) are hard to depart; the Su-30SM is the easiest.
- **Four modes**:
  - **Dogfight** (Team Deathmatch): first to 15, or the most after 10 minutes.
  - **Air Superiority**: three zones (A, B, C) on the front, each a cylinder 4 km across from 1,000 to 7,000 m. The
    side with more jets inside takes a zone; each zone you own scores a point every 2 s. First to 300.
  - **Team Objective**: each side guards two slow **Sentinel** radar planes flown by the game. Shooting one down is
    worth 20 points and takes the other side's datalink down for 60 s; it comes back after 2 minutes. Every fighter
    shot down is worth a point. First to 60.
  - **Free Flight**: no enemies. From the pause menu set the time of day, the clock and the weather, and call up
    target drones; on the map (M) click anywhere to fly from there, or on an airfield to start on its runway.
  - Strike and the Training flight are still there.
- **Pilots** (2, 4, 6, 8 or 10, half on each side: 1 v 1 to 5 v 5): your AI wingmen against as many AI pilots.
  Online, a room holds as many pilots as its match has seats, 10 at most.
- **Team datalink**: you also see the enemies your teammates have on radar, drawn hollow on the radar display and the
  map (they cannot be locked).
- **While you wait to respawn**: a kill cam on whoever shot you down, then spectating (A / D to switch pilots), and
  Q / E to pick a different jet for the next life.
- **Contrails** above 8 km, **wingtip vapour** above 5 G, jets that burn when badly hit, and wrecks that fall in flames.
- **Fuller sound**: explosions heard from where they are, missiles going by (with a Doppler shift as they pass), a
  stall horn, a pull-up tone, runway rumble, rain, and chimes for kills, zones and Sentinels. There is no engine sound
  (taken out on 2026-10-03 at the owner's request).
- **Records** (2026-10-02): every finished match is saved in your browser, no account needed. **Records** on the
  title screen shows your totals (matches, wins, kills, deaths, missiles and hits, damage, time in the air), personal
  bests (most kills in a match, longest kill streak, most damage, longest life, top speed), matches by mission and by
  jet, and your last ten matches. The end screen tells you when you beat a best. Training and Free Flight are not
  counted, and clearing the site's data erases the records.
- **End-of-match summary**: damage per pilot, how the zones or Sentinels ended up, and your own flight (kills,
  missiles fired and hit, gun hits, damage, top speed, max G, time in the air).
- **Accessibility**: reduce motion (also softens the G effect before a blackout and holds the kill cam still), reduce flashing (steady
  warnings, no strobes) and a colour-blind safe team colour pair, besides the HUD colour and size.

Earlier milestones:
- **Lechovia**, a fictional 200 × 200 km country inspired by Poland: a Baltic-style coast with a lagoon and a sand
  spit, a lake district, two rivers falling from the southern mountains (peaks of about 2,400 m) to the sea, eastern
  forests and marshes, five cities and some sixty villages with invented names, roads, and four air bases. The map is
  generated in a background thread while the title screen is up and drawn in more detail near your jet.
- **Take off from a runway** (choose *Runway start*): open the throttle, pull up at about 170 kt, and the gear
  retracts by itself. There is no landing.
- **Time of day and weather**: Dawn, Day, Dusk or Night on the title screen; matches from there fly in scattered
  cloud with the clock standing still (since 2026-10-03). Free Flight's pause menu still offers Clear, Scattered,
  Broken, Overcast or Rain and a clock that runs one hour per minute, and campaign missions bring their own weather.
  Clouds hide jets from your eyes and from heat-seeking missiles, not from radar. At night towns, roads and runways light up and every jet shows navigation lights.
- A **map screen** on M.
- **Eight fighters**, four per team: USA F-35A, F-22A, F-16C and F-15C; Russia Su-57, Su-35S, Su-30SM and
  MiG-29, each with its own flight model, sensors, stores and strengths, and since 2026-12-11 the USA's A-10C attack
  jet and since 2026-12-15 Russia's An-12 transport. The F-35A, the Su-57, the A-10C and the An-12 wear the owner's
  3D models; the others are drawn in code with team paint schemes.
- The medium-range radar missile (key 2; the "Lance" until 2026-10-13) with radar locks, chaff, and a RADAR LOCK
  warning when an enemy radar locks on to you. AI pilots fly a mix of jets and use radar missiles beyond heat-seeker
  range.
- Balanced by a bot tournament: every USA jet against every Russian jet, Ace against Ace, within 35–65% wins.
- A **training flight** (about 3 minutes): fly through rings, gun a drone, lock and fire a missile, beat a missile.
- **Settings**: volume, mouse sensitivity and invert, rebindable keys, gamepad and flight-stick setup, HUD color and
  size, graphics (Auto, Low, Medium, High) and the accessibility options.
- **Gamepads and flight sticks** through the browser's Gamepad API.
- AI pilots at three skills (Rookie, Veteran, Ace).
- **Strike** mode: Russia bombs three fictional targets while the USA holds them for 9 minutes; 4 aircraft per pilot
  per team.
- Weapons: a cannon with a lead marker, heat-seeking and radar missiles that need a lock, and flares
  with chaff.
- Damage, kill credit and respawns; tracers, missile trails, flares, explosions and smoke; synthesized sound.
- A combat HUD with target box, missile lock, missile warning, radar display, kill feed and scoreboard.
- A third-person camera that follows your jet, and a title screen over a live 3D view of the jet you pick.
- Sim-lite flight physics over Lechovia, or the original 60 × 60 km test range (Strike and Training fly there);
  satellite-photo scenery.

## Requirements

- Node.js **23.6 or newer** (developed with Node 26).
- A current desktop browser with WebGL (Chrome, Edge, Firefox or Safari).

## Run it

```bash
npm install
npm run dev
```

Open http://localhost:5173. New pilots start with **Training**. Otherwise pick a mission (Dogfight, Air Superiority,
Team Objective or Strike), an aircraft, the opponents' skill and how many pilots fly on each side, the **World** (map,
air or runway start, time of day, whether the clock runs, weather), and press **FLY** (or **Free flight** to fly without
enemies). **Controls** lists the keys;
**Settings** changes them, the mouse, the gamepad, the HUD, the graphics and the sound (also from the pause menu).
Click the view to capture the mouse, then fly with the mouse. If the aim moves too fast or too slowly, change **Mouse
sensitivity** under **Settings → Controls** (100% turns the aim about 6° per 100 pixels of mouse travel).

Other devices on the same network can open the "Network" URL that Vite prints. Adding `?debug=1` to the address shows
frames per second, angle of attack, G, Mach, altitude, the landing gear and the time of day.

## Controls

| Action | Keys |
|---|---|
| Aim (mouse-aim mode) | Mouse (click the view to capture it) |
| Pitch / roll / rudder | W/S (W = nose down) · A/D · Q/E |
| Throttle (top 10% = afterburner) | Shift up · Z down · mouse wheel |
| Airbrake | B (hold) |
| Cannon | Space or left mouse (hold) |
| Missile (needs the lock tone) | F |
| Select a heat-seeking / radar missile (again: the next type) | 1 / 2 |
| Bomb (Strike, Russian jets) | G |
| Flares and chaff | X |
| Next target | R |
| Look around (swings the camera round your jet) | C or right mouse (hold) |
| Scoreboard | Tab (hold) |
| Map | M |
| Wheel brakes on the runway | B (hold) |
| Pause / settings | P or Esc |
| While waiting to respawn: watch another pilot · pick the next jet | A / D · Q / E |
| Free Flight: fly from a point of the map | M, then click the map |

Every key except Esc can be changed in **Settings → Keys**.

### Gamepad

A pad with the standard layout (Xbox, PlayStation and most others) works straight away:

| Control | Action |
|---|---|
| Left stick | Pitch and roll |
| Right stick | Look around |
| LB / RB | Rudder |
| LT / RT | Throttle down / up |
| X · A · B · Y | Cannon (hold) · missile · flares and chaff · next target |
| D-pad ↓ / ↑ | Bomb · airbrake (hold) |
| D-pad ← / → | Select a heat-seeking / radar missile |
| Start · Back | Pause · scores (hold) |
| While waiting to respawn | Left stick ← / → watch another pilot · LB / RB pick the next jet |

Flight sticks and other devices: open **Settings → Gamepad**, assign the roll, pitch, rudder and throttle axes and the
buttons (move or press each one), then **Calibrate**.

### Touch screen

On an iPad or a phone, held sideways, the controls are on the screen (and tapping twice quickly never zooms the
page):

| Control | Action |
|---|---|
| Stick (bottom left) | Pitch and roll: pull down to climb (Settings → Controls → Touch stick: *Push to climb* turns it round). Let go and the jet holds its heading |
| Throttle (left edge) | Slide up and down; above the dashed line is the afterburner. **BRAKE** under it: airbrake (hold) |
| **FIRE** (bottom right) | Fires what is picked: the gun while held, or one missile (with a lock) or bomb per tap |
| MISSILE · GUN | Pick a missile (tap again for the next type) or the gun |
| LOCK · FLARE | Next target · flares and chaff |
| Stores (bottom) | Each missile type with its count and range, the gun's rounds, the bombs: tap one to pick it |
| Drag anywhere else | Look around |
| Top left | Pause · scores · map · camera view · quick chat (online) |
| While waiting to respawn | Stick ← / → watch another pilot · ◀ ▶ pick the next jet |

The HUD makes room for them: the radar is in the top right corner. On a computer with a touch screen they show once
the screen is touched and go when the mouse, a key or a gamepad is used (Settings → Controls → Touch controls: Auto,
On or Off). Adding the page to the home screen gives it the whole screen on an iPhone.

In a fight:
- The nearest enemy ahead is targeted automatically; R picks the next one.
- The missile seeker growls while it tracks and gives a steady tone when locked. Then press F.
- For targets beyond about 6 km, press 2 for your radar missile (AIM-120D, R-77-1, R-77M or R-27R; the Su-35S's
  second press selects the long-range R-37M): a diamond closes on the target box while the radar locks (quick beeps),
  then turns red with a steady tone. Press F, and keep the target inside your radar cone (roughly ahead) until the
  missile is about 10 km from it; after that it guides itself. An R-27R never does: keep the target in the cone until
  it hits. Press 1 to go back to your heat-seeker.
- RADAR LOCK flashes when an enemy radar has locked on to you or its radar missile is on the way: expect a missile.
- Inside 2 km a gun aim circle appears. Put the nose on it and fire.
- A missile fired at you shows as MISSILE with its range from the moment it launches, and a red marker (or an arrow
  at the screen edge) shows where it is. You can beat it without flares: when the HUD flashes TURN HARD NOW, about
  two seconds before impact, turn hard to put the missile on your wing. Breaking too early or too late does not
  work. Flares and chaff (X) help too: flares against heat-seekers (better off afterburner; the AIM-9X ignores most),
  chaff against radar missiles (better for the stealthy jets; the AIM-120D and R-77M ignore more of it).
- Distant jets and missiles are drawn a little larger than life so they never shrink to a single pixel.
- Watch the fuel: afterburner all the time empties the tank in 6–12 minutes near the ground (longer up high).
- Keep your speed up: a stalled, slow jet that rolls can spin (see above), and spinning low is fatal.

In Strike (choose **Strike** under Mission on the title screen):
- The USA jets defend: keep at least two of the three targets standing for 9 minutes, or shoot Russia's jets down
  four times.
- The Russian jets attack with their strike load of FAB-500M-62 bombs (4 for the Su-57 and MiG-29, 6 for the
  Su-35S and Su-30SM): destroy two targets, or shoot the USA's jets down four times.
- Fly level about 1,500 m above a target. The circle on the ground shows where a bomb would land; press G as it
  crosses the target (RELEASE flashes). Two good hits destroy a target.
- Each side has 4 aircraft. Losing the fourth loses the match.

In Air Superiority:
- Zones A, B and C sit on the front between the two sides, each a cylinder 4 km across from 1,000 to 7,000 m; the HUD
  marks them with a hexagon and shows them under the score.
- Fly into a zone with more of your side than theirs to take it: 10 s from neutral with one jet more, faster with
  more. An enemy zone must first be neutralized. A tie, or nobody inside, holds it as it is.
- Each zone you own scores a point every 2 s. Kills score nothing, but they empty the zone.

In Team Objective:
- Your two Sentinels (ringed markers) orbit far behind your side; theirs orbit behind theirs. Sentinels carry a radar
  that sees the whole front, so while yours fly your datalink shows enemies far away (hollow marks).
- Shoot down an enemy Sentinel (400 hit points, it runs from fighters and drops flares): +20, and their datalink fails
  for 60 s. It comes back after 2 minutes. Every fighter shot down is worth 1.

In Free Flight:
- Pause (P) to change the time of day, the clock and the weather, or to call up four target drones that circle round
  you and never shoot back.
- Press M and click the map to fly from that point, 1.5 km above the ground; click an airfield to start on its runway.

On the runway (*Runway start*):
- The jet rolls at full military power. Hold Shift for afterburner if you like.
- At about 170 kt (310 km/h) pull up: move the mouse up, or hold S. The nose lifts and the jet flies off.
- The gear folds away once you are 30 m up. Rolling off the airfield, or touching the ground again with the gear up,
  is a crash.

The camera always follows from behind and above your jet (third person).

## Test and build

```bash
npm test
npm run build
```

`npm test` runs the Vitest suite. It checks the flight model against each aircraft's data-file performance targets:
top speed, turn rate, stall speed and G-limits.

`npm run build` type-checks with TypeScript and builds the production bundle into `dist/`.

`npm run tournament` plays the balance tournament on all CPU cores (about 15 s): every USA jet against every Russian
jet, Ace bots, 100 seeded duels each, and fails if a pairing wins outside 35–65% of its decided duels.
`TOURNAMENT=1 npm test` runs the same check inside the test suite (a minute or two).

## Publish as a website

The game is published with GitHub Pages at https://lechovia-skies.github.io/._./: the repository is
`lechovia-skies/._.`, in a free GitHub organization, and GitHub Pages serves a repository at
`<owner>.github.io/<repository>/` (a repository named `<owner>.github.io` would be served at the root). Until
2026-10-03 it was `hirotomatsui000/dogfight`, at https://hirotomatsui000.github.io/dogfight/. After every push to `main` or
to a `claude/…` branch, the **Publish site** workflow (`.github/workflows/publish.yml`) runs the tests, builds the site
and replaces the `gh-pages` branch with it, which GitHub Pages serves: the page changes a minute or two after the
push. The latest push wins, whichever of those branches it went to. When the tests fail nothing is published; the run
on the repository's **Actions** tab says why.

Every other address on `lechovia-skies.github.io` leads to the game too: the organization's own site, the repository
[`lechovia-skies/lechovia-skies.github.io`](https://github.com/lechovia-skies/lechovia-skies.github.io), sends the bare
address and anything with nothing behind it (its `404.html`) on to `/._./`. Chat apps drop the last `.` of a link sent
without its final `/` and open `/._`, which used to show GitHub's 404 page; the old `/lechovia-sky/` lands there too.
The first address, `hirotomatsui000.github.io/dogfight/`, is not redirected.

To switch it on (once): on GitHub open the repository's **Settings** → **Pages**, and under **Build and deployment**
choose Source **Deploy from a branch**, branch **gh-pages**, folder **/ (root)**, then **Save**. The `gh-pages` branch
appears after the workflow's first run.

Visitors need a computer with a keyboard and mouse, or a tablet or phone (touch controls, revision 39).

### One-file build

```bash
npm run build:single
```

This writes `dist-single/index.html`: the whole game, including the scenery photos and the jet models, in one
self-contained file (about 5.4 MB), plus the social-preview image `og-image.jpg` and the icon `icon-180.png` that
other sites and phones fetch. It runs when opened directly in a browser, or from any static host. For link previews
on social sites, build with the site's address: `SITE_URL=https://example.org/ npm run build:single`.

## Scenery

The ground uses real Sentinel-2 satellite imagery of Polish forest and the Tatra mountains (EOX, CC BY 4.0), tiled
across the fictional map by land type; farmland is drawn by the terrain shader as field systems that never repeat
(strip fields, larger fields, balks, tracks and hedgerows). Close up, the game's own ground materials take over (grass, ploughed
soil, forest floor, rock and sand, with relief; drawn by `node tools/make-ground-textures.ts`), 3-D trees stand in
the forests and fields around you, and grass grows on the meadows when you fly low. See `CREDITS.md`.
`node tools/fetch-assets.ts` re-creates the photos in `src/client/assets/` from the original sources. The sky, the
clouds and the light are computed from the time of day and the weather (until M4 the sky was a photo).

Lechovia itself is generated from a seed (`src/shared/data/maps/lechovia/`), the same way on every computer, so nothing has to be downloaded.

## Project layout

| Path | Contents |
|---|---|
| `src/shared/` | Pure TypeScript game core, independent of the browser (the tests and tools run it in Node). It holds data-driven aircraft (`data/aircraft/`), physics (`physics/`), steering AI (`ai/`), terrain and maps (`map/`, `data/maps/`), game modes (`modes/`) and the simulation `world/`. |
| `src/client/` | Browser client: session loop, input, rendering (Three.js), cameras, HUD and menus. |
| `tools/` | Node scripts: the balance tournament, the one-file build, and the asset and model pipelines. |
| `.github/workflows/` | The workflow that tests, builds and publishes the site. |
| `docs/superpowers/` | Design spec and implementation plans. |

### Adding an aircraft

1. Copy `src/shared/data/aircraft/kestrel.ts`, change the numbers, and register the new file in `registry.ts`.
2. Run `npm test`. The flight-model tests check the new aircraft against its own `performance` targets.
3. Run `npm run tournament` and tune the data file until every pairing is within 35–65%.

The 3-D model is generated from the `visual` block (fuselage, wing and tail sizes, engines and their spacing, intake
type, LERX, canards), painted in its team's scheme, so no rendering code changes are needed. To draw it as a real type
instead, add a blueprint in `src/client/render/airframes/` (see `kestrel.ts`: its shape in the coordinates of a
three-view drawing, its paint and markings, its gear and hardpoints) and register it in `airframes/index.ts`.

### Using your own 3D model for an aircraft

1. Put the original `.glb` file in `models-src/` (ignored by git) and add an entry for it to `MODELS` in
   `tools/prepare-models.ts`: the file name, the turns that bring its nose to −z with the wings level and, for a
   detailed model, its levels of detail (`lods`: the share of triangles each keeps) and texture size (`texturePx`).
2. Run `node tools/prepare-models.ts`. It writes `src/client/assets/models/<aircraft id>.glb` (1 long, simplified,
   WebP textures, meshopt-compressed; with `lods`, one group per level, `lod0` the nearest).
3. Import the file in `src/client/render/aircraft-meshes.ts` and add the nozzle positions to `IMPORTED_MODELS`
   (and `lodLengths`, the distances in jet lengths where the levels switch). The model is scaled to the aircraft's
   `visual.lengthM`.

## Content note

Places and organizations are fictional. Since 2026-10-20 the aircraft go by the real types' names (until then they had
invented names); their flight figures are the game's own, tuned for play, not the real aircraft's. Since 2026-10-13 they carry the real weapons of those types under their real names, with published
loads and public figures scaled to the game; how the weapons are built or used in service is not modelled. Since
2026-10-16 six of them are drawn as those types, with their national insignia, bort numbers and unit tail codes.
