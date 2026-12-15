import { Color, PCFShadowMap, Quaternion, Vector2, Vector3 } from 'three';
import { DIFFICULTIES } from '../shared/ai/difficulty.ts';
import { fullName, getAircraft, listAircraft, opposingTeam } from '../shared/data/aircraft/registry.ts';
import type { TeamId } from '../shared/data/aircraft/types.ts';
import type { MapId } from '../shared/data/maps/registry.ts';
import { AFTERBURNER_THROTTLE, CANNONS, hasAfterburner, onAfterburner } from '../shared/data/weapons.ts';
import { timeToImpact } from '../shared/map/ground-proximity.ts';
import { clamp, DEG } from '../shared/math/units.ts';
import type { GameMode } from '../shared/modes/mode.ts';
import { QUICK_CHAT } from '../shared/net/protocol.ts';
import { createMode } from '../shared/modes/registry.ts';
import { STRIKE_AIRCRAFT_PER_PILOT } from '../shared/modes/strike.ts';
import { atmosphere } from '../shared/physics/atmosphere.ts';
import { predictImpact } from '../shared/weapons/bomb.ts';
import { gunAssistPull } from '../shared/weapons/gun-assist.ts';
import { leadDirection } from '../shared/weapons/lead.ts';
import { missilesLeft } from '../shared/world/entities.ts';
import type { GameEvent } from '../shared/world/events.ts';
import { WEATHER } from '../shared/world/weather.ts';
import { DT } from '../shared/world/world.ts';
import { AudioEngine } from './audio/audio-engine.ts';
import { explosionGain, missileTone, nearestSources } from './audio/sound-mix.ts';
import { CAMERA_VIEW_LABELS, CameraRig, type CameraTarget, chaseScale, cloudDeck, nextCameraView } from './camera/camera-rig.ts';
import { cockpitEye, showCockpit } from './render/cockpit.ts';
import { DeathCam, killcamFov, killcamPosition } from './camera/death-cam.ts';
import { Hud } from './hud/hud.ts';
import { describeDeath, KillFeed } from './hud/kill-feed.ts';
import { setHudColor, setTeamColors } from './hud/palette.ts';
import { setStrobes } from './render/environment/night-lights.ts';
import { bombCue, releaseCue, TargetAlerts, targetDestroyedText } from './hud/strike-hud.ts';
import { formatClock, formatTimeOfDay, speedLabel, speedValue } from './hud/format.ts';
import { sentinelDownText, zoneEventText, zoneFeedText } from './hud/objective-hud.ts';
import { BINGO_SHARE, spinHint } from './hud/flight-warnings.ts';
import { homeCue, landingHint, REARM_ROUNDS } from './hud/supply-hud.ts';
import { takeoffHint } from './hud/takeoff.ts';
import { trainingPrompt } from './hud/training-prompts.ts';
import { BASE_MOUSE_SENSITIVITY, ControlMapper, type ControlMode } from './input/control-mapper.ts';
import { type HintInput, keyLabel } from './input/bindings.ts';
import { capturedKeys, DomInput } from './input/dom-input.ts';
import { GamepadReader, mergePadFrames, pollGamepad } from './input/gamepad.ts';
import { type AircraftMeshes, aircraftModelFor } from './render/aircraft-meshes.ts';
import { type SceneryTextures, setSceneryAnisotropy } from './render/assets.ts';
import { Effects } from './render/effects/effects.ts';
import type { LoadProgress } from './render/load-progress.ts';
import { QUALITY_PRESETS, QualityGovernor, type QualityLevel, resolveQuality } from './render/quality.ts';
import { GroundTargetModels } from './render/ground-target-models.ts';
import type { ParticleFrame } from './render/effects/particles.ts';
import { Renderer } from './render/renderer.ts';
import { SceneSync } from './render/scene-sync.ts';
import { Sea } from './render/sea.ts';
import { landTexture } from './render/terrain/land-texture.ts';
import { type LoadedMap, loadMap } from './render/terrain/map-loader.ts';
import { TerrainLod } from './render/terrain/terrain-lod.ts';
import { WorldFeatures } from './render/world/world-features.ts';
import { Grass, mapGrassGround } from './render/world/grass.ts';
import { mapTreeGround, Trees } from './render/world/trees.ts';
import { Environment } from './render/environment/environment.ts';
import { densityAtHeight } from './render/environment/height-haze.ts';
import { createTerrainMaterial, setGroundDetail, setTreeRange } from './render/terrain-material.ts';
import { TrainingRings } from './render/training-rings.ts';
import type { GameSession } from './session/game-session.ts';
import { LocalSession } from './session/local-session.ts';
import type { HostSession } from './session/host-session.ts';
import type { NetworkSession } from './session/network-session.ts';
import { CHAT_KEYS, hostOnline, inviteLink, joinOnline } from './net/online.ts';
import { BackgroundTicker } from './net/background-ticker.ts';
import { DebugOverlay } from './ui/debug-overlay.ts';
import { matchResult, type ResultRow, showEndScreen } from './ui/end-screen.ts';
import { MatchStats } from './match-stats.ts';
import { loadCareer, recordMatch, saveCareer } from './career.ts';
import { progressionLines } from './progression.ts';
import { canFly, loadHangar, saveHangar, settleMatch } from './hangar.ts';
import { deathText, respawnText } from './death-text.ts';
import { campaignOutcome, campaignStart, missionHeading } from './campaign/flow.ts';
import { missionById } from './campaign/missions.ts';
import { loadCampaign, saveCampaign } from './campaign/progress.ts';
import { bestLine } from './ui/records-format.ts';
import { MapScreen } from './ui/map-screen.ts';
import { loadingText } from './ui/load-bar.ts';
import type { MissionId, StartOptions } from './ui/menu.ts';
import { PauseMenu } from './ui/pause.ts';
import { onlinePanel, type RoomInfo } from './ui/online-panel.ts';
import { ConnectionOverlay } from './ui/connection-overlay.ts';
import { type LobbyState, LobbyScreen } from './ui/lobby-screen.ts';
import { isTouchOnly } from './ui/device.ts';
import { TouchControls } from './ui/touch-controls.ts';
import { neutralInput } from '../shared/physics/controls.ts';
import { freeFlightPanel } from './ui/free-flight-panel.ts';
import { openSettings } from './ui/settings-screen.ts';
import type { Settings, SettingsStore } from './ui/settings.ts';

/** The gun lead marker shows for a designated target inside this range. */
const LEAD_MARKER_RANGE_M = 2000;
const HIT_MARKER_S = 0.25;
/** How long HIT shows after the local jet is hit (the caption of the hit sound). */
const HIT_TAKEN_S = 0.6;
const BANNER_S = 1.5;
/** A campaign mission's title shows this long at the start. */
const MISSION_BANNER_S = 4;
/** The mouse free this long while flying with mouse aim, the HUD says to click (revision 40): not while capture is on its way. */
const FREE_MOUSE_PROMPT_S = 1;
const EXPLOSION_SHAKE_RANGE_M = 1500;

const HINTS: Record<ControlMode, string> = {
  'mouse-aim': 'MOUSE aim · SPACE gun · F missile · 1/2 select · X flares+chaff · R target · SHIFT/Z throttle · C look · V view · TAB scores · P pause',
  direct: 'W/S pitch · A/D roll · Q/E rudder · SPACE gun · F missile · 1/2 select · X flares+chaff · R target · SHIFT/Z throttle · C look · V view · P pause',
};

export interface GameHandlers {
  /** back to the start menu */
  onQuit(): void;
  /** a new match with the same options */
  onRestart(options: StartOptions): void;
}

function showLoading(root: HTMLElement, text: string): HTMLElement {
  const overlay = document.createElement('div');
  overlay.className = 'overlay';
  const panel = document.createElement('div');
  panel.className = 'panel narrow';
  panel.setAttribute('role', 'status');
  panel.textContent = text;
  overlay.appendChild(panel);
  root.appendChild(overlay);
  return overlay;
}

/**
 * The offline mode for the title screen's choices: Strike gives each side four aircraft per pilot of the larger side
 * (M5); a campaign mission may set its own score limit (revision 18); Team Objective learns the fighters per side,
 * which set how sturdy the USA's Sentinels are (revision 19).
 */
function modeFor(options: StartOptions): GameMode {
  const allies = Math.max(1, options.teamSize ?? 1);
  const enemies = Math.max(1, options.enemies ?? allies);
  const mine = getAircraft(options.aircraftId).team;
  const fighters = { [mine]: allies, [opposingTeam(mine)]: enemies } as Record<TeamId, number>;
  return createMode(options.mission, {
    scoreLimit: options.scoreLimit,
    strike: { aircraftPerTeam: STRIKE_AIRCRAFT_PER_PILOT * Math.max(allies, enemies) },
    teamObjective: { fighters },
  });
}

/**
 * Builds a local game in `root` once the scenery photos and jet models are loaded. Both are usually already loaded by
 * the title screen. Resolves to a cleanup function.
 */
export async function startGame(
  root: HTMLElement,
  options: StartOptions,
  handlers: GameHandlers,
  scenery: Promise<SceneryTextures>,
  aircraftMeshes: Promise<AircraftMeshes>,
  settings: SettingsStore,
  progress: LoadProgress,
): Promise<() => void> {
  // Created before the first await: browsers only let sound start from a click.
  const audio = AudioEngine.create();
  audio?.setVolume(settings.current.volume);
  audio?.setMuted(!settings.current.sound);
  const loading = showLoading(root, loadingText(progress));
  const stopLoadingText = progress.subscribe((p) => {
    loading.firstElementChild!.textContent = loadingText(p);
  });
  const s0 = settings.current;
  let quality: QualityLevel = resolveQuality(s0.graphics, s0.autoGraphics, window.innerWidth, window.innerHeight, window.devicePixelRatio);
  const renderer = new Renderer(root, QUALITY_PRESETS[quality]);
  let textures;
  try {
    textures = await scenery;
  } catch (err) {
    renderer.dispose();
    audio?.dispose();
    stopLoadingText();
    loading.remove();
    throw new Error(`Could not load the scenery photos: ${err instanceof Error ? err.message : String(err)}`);
  }
  // Never rejects: a jet whose model fails to load uses its generated model.
  const meshes = await aircraftMeshes;
  const fail = (err: unknown, prefix = '') => {
    renderer.dispose();
    audio?.dispose();
    stopLoadingText();
    loading.remove();
    return new Error(`${prefix}${err instanceof Error ? err.message : String(err)}`);
  };
  // Online (revision 28): a pilot joins a room and flies on whichever map its host chose; a host opens a room here.
  const online = options.online ?? null;
  const pilot = { callsign: options.callsign, aircraftId: options.aircraftId, start: options.start ?? 'air' };
  let net: NetworkSession | null = null;
  let hosted: HostSession | null = null;
  let loadedMap: LoadedMap;
  if (online?.role === 'join') {
    stopLoadingText();
    loading.firstElementChild!.textContent = `Joining room ${online.code}…`;
    let joinedMap: LoadedMap | null = null;
    try {
      net = await joinOnline(online.code, pilot, async (id) => {
        joinedMap = await loadMap(id, progress);
        return { map: joinedMap.def, terrain: joinedMap.terrain };
      });
    } catch (err) {
      throw fail(err);
    }
    loadedMap = joinedMap!;
  } else {
    // The map is the player's choice; Strike and Training keep the Test Range.
    const mapId: MapId = options.mission === 'strike' || options.mission === 'training' ? 'test-range' : (options.map ?? 'lechovia');
    try {
      loadedMap = await loadMap(mapId, progress);
    } catch (err) {
      throw fail(err, 'Could not build the map: ');
    }
  }
  const map = loadedMap.def;
  const terrain = loadedMap.terrain;
  const teamSize = Math.max(1, options.teamSize ?? 1);
  const enemies = Math.max(1, options.enemies ?? teamSize);
  if (online?.role === 'host') {
    stopLoadingText();
    loading.firstElementChild!.textContent = 'Opening the room…';
    try {
      hosted = await hostOnline(online.settings, pilot, map, terrain);
    } catch (err) {
      throw fail(err, 'Could not open the room: ');
    }
  }
  /** the match online: the host's room, or the room joined; null in single player */
  const onlineSession = hosted ?? net;
  /** what is flown: online, the room's mode */
  /**
   * What is flown: online, the room's mode for the match on (the lobby is Free Flight; the host may change the mode
   * there, revision 37).
   */
  const missionNow = (): MissionId => (net ? net.modeId : hosted ? (hosted.phase === 'match' ? hosted.room.world.mode.id : hosted.settings.mode) : options.mission);
  const session: GameSession =
    onlineSession ??
    new LocalSession({
      map,
      terrain,
      mode: modeFor(options),
      aircraftId: options.aircraftId,
      callsign: options.callsign,
      // A fresh seed per match varies gunfire spread, flare luck and the bot's aim; the World stays deterministic.
      seed: Math.floor(Math.random() * 0x7fffffff),
      // Training brings its own drones; Free Flight has no enemies.
      opponents: options.mission === 'free-flight' || options.mission === 'training' ? undefined : { count: enemies, profile: DIFFICULTIES[options.difficulty] },
      wingmen:
        options.mission === 'free-flight' || options.mission === 'training' || teamSize < 2
          ? undefined
          : { count: teamSize - 1, profile: DIFFICULTIES[options.wingmenDifficulty ?? options.difficulty] },
      start: options.start,
      // Training flies a calm noon.
      environment: options.mission === 'training' ? undefined : options.environment,
    });
  const terrainMaterial = createTerrainMaterial(textures, landTexture(loadedMap), QUALITY_PRESETS[quality].groundDetail);
  const ground = new TerrainLod(loadedMap, terrainMaterial, QUALITY_PRESETS[quality].terrainDetail);
  renderer.scene.add(ground.group);
  const worldFeatures = new WorldFeatures(map, terrain);
  renderer.scene.add(worldFeatures.group);
  // Trees (revision 45): in the forests, copses and fields around the camera.
  const trees = new Trees(mapTreeGround(map, terrain), QUALITY_PRESETS[quality].trees);
  renderer.scene.add(trees.group);
  // Grass (revision 46): tufts round the camera when it is low.
  const grass = new Grass(mapGrassGround(map, terrain), QUALITY_PRESETS[quality].grass, textures.ground.means[0]);
  renderer.scene.add(grass.mesh);
  const makeEnvironment = () =>
    new Environment(renderer.scene, renderer.webgl, session.environment, map.seed, {
      cloudRangeM: QUALITY_PRESETS[quality].cloudRangeM,
      pixelRatio: renderer.webgl.getPixelRatio(),
      lights: { city: worldFeatures.cityLights, runway: worldFeatures.runwayLights },
    });
  // Free Flight can change the weather mid-flight (M5): the sky and clouds are then built again.
  let environment = makeEnvironment();
  let environmentSettings = session.environment;
  const sea = new Sea(textures.waterNormals);
  renderer.scene.add(sea.mesh);
  // Build the ground around the start before the first frame.
  const startView = session.localView();
  if (startView) await ground.prepare(startView.position);
  if (startView) trees.prepare(startView.position);
  stopLoadingText();
  loading.remove();
  const sceneSync = new SceneSync(renderer.scene, (config) => aircraftModelFor(config, meshes));
  const targetModels = new GroundTargetModels(renderer.scene);
  const trainingRings = new TrainingRings(renderer.scene);
  const targetAlerts = new TargetAlerts();
  const strikeTeams = () => session.modeStatus().strike ?? null;
  const impactPoint = new Vector3();
  const effects = new Effects(renderer.scene, { terrain, wreckModel: (id) => sceneSync.modelFor(id)?.root ?? null });
  const cameraRig = new CameraRig(renderer.camera);
  // The ground never comes between the camera and the jet (revision 23), nor an overcast deck (revision 25).
  cameraRig.ground = (x, z) => terrain.surfaceAt(x, z);
  cameraRig.deck = cloudDeck(WEATHER[session.environment.weather]);
  const hud = new Hud(root);
  const input = new DomInput(renderer.webgl.domElement);
  input.attach();
  const mapper = new ControlMapper({ mode: options.controlMode });
  const pad = new GamepadReader();
  // Touch screens (revision 39): the stick, throttle and weapon buttons on the screen, read like a gamepad. Under the
  // map and every menu (they come later in the page).
  let mapTapped = false;
  const touch = new TouchControls(root, {
    onSelectMissile: (slot) => mapper.selectSlot(slot),
    onMap: () => {
      mapTapped = true;
    },
    onChat: (i) => onlineSession?.sendChat(i),
  });
  /** Auto: the touch controls come up when the screen is touched, and go when the mouse, a key or a gamepad is used. */
  let touchUsed = typeof window.matchMedia === 'function' && isTouchOnly((q) => window.matchMedia(q));
  const syncTouch = () => {
    const s = settings.current;
    touch.climb = s.touchClimb;
    const on = s.touchControls === 'on' || (s.touchControls === 'auto' && touchUsed);
    if (on === touch.isEnabled) return;
    touch.setEnabled(on);
    hud.setTouch(on);
    if (on && input.pointerLocked) document.exitPointerLock();
  };
  const onInputKind = (e: Event) => {
    if (e instanceof KeyboardEvent && e.repeat) return;
    if (e.type === 'pointermove' && (e as PointerEvent).pointerType !== 'mouse') return;
    const touched = e.type === 'pointerdown' && (e as PointerEvent).pointerType === 'touch';
    if (touched === touchUsed) return;
    touchUsed = touched;
    if (settings.current.touchControls !== 'auto') return;
    syncTouch();
    // The touch that brings the controls up does nothing else.
    if (touched && touch.isEnabled) {
      e.preventDefault();
      e.stopPropagation();
    }
  };
  for (const type of ['pointerdown', 'pointermove', 'keydown']) window.addEventListener(type, onInputKind, true);
  /** Captures the mouse to steer, except on a touch screen. */
  const lockMouse = () => {
    if (!touch.isEnabled) input.requestPointerLock();
  };
  const governor = s0.graphics === 'auto' ? new QualityGovernor(quality) : null;

  const applyQuality = (level: QualityLevel) => {
    quality = level;
    const preset = QUALITY_PRESETS[level];
    renderer.setQuality(preset);
    effects.setParticleDensity(preset.particles);
    setSceneryAnisotropy(textures, preset.anisotropy);
    ground.splitFactor = preset.terrainDetail;
    setGroundDetail(terrainMaterial, preset.groundDetail);
    setTreeRange(terrainMaterial, preset.trees?.rangeM ?? null);
    if (trees.settings !== preset.trees) trees.setSettings(preset.trees);
    if (grass.settings !== preset.grass) grass.setSettings(preset.grass);
    environment.cloudRangeM = preset.cloudRangeM;
    // Sun shadows (revision 46) on Medium and High.
    renderer.webgl.shadowMap.enabled = preset.shadows !== null;
    renderer.webgl.shadowMap.type = PCFShadowMap;
    environment.setShadows(preset.shadows);
  };
  /** Settings changed (or the match starts): apply everything that can change live. */
  const applySettings = (s: Readonly<Settings>) => {
    audio?.setVolume(s.volume);
    audio?.setMuted(!s.sound);
    if (mapper.settings.mode !== s.controlMode) {
      mapper.settings.mode = s.controlMode;
      const me = session.localView();
      if (me) mapper.resetAim(me.flight);
    }
    mapper.settings.mouseSensitivity = BASE_MOUSE_SENSITIVITY * s.mouseSensitivity;
    mapper.settings.invertY = s.invertY;
    mapper.settings.bindings = s.keys;
    input.captured = capturedKeys(s.keys);
    cameraRig.reduceMotion = s.reduceMotion;
    cameraRig.view = s.cameraView;
    hud.reduceMotion = s.reduceMotion;
    hud.reduceFlashing = s.reduceFlashing;
    setStrobes(!s.reduceFlashing);
    setHudColor(s.hudColor);
    setTeamColors(s.teamColors);
    hud.setScale(s.hudScale);
    syncTouch();
    if (s.graphics !== 'auto' && s.graphics !== quality) applyQuality(s.graphics);
  };
  applySettings(s0);
  applyQuality(quality);
  const stopSettings = settings.subscribe(applySettings);
  const killFeed = new KillFeed();
  // For the end-of-match summary (M5).
  const stats = new MatchStats();
  // Free Flight (M5): the map flies you from wherever you click; the mouse is set free while it is open.
  const freeFlight = () => missionNow() === 'free-flight';
  const mapScreen = new MapScreen(root, map, terrain, { combatArea: !freeFlight() });
  const flyFromMap = (x: number, z: number) => {
    session.flyFrom(x, z);
    mapScreen.toggle();
    lockMouse();
  };
  /** Free Flight's map flies you from where you click; online the mode may change between matches. */
  const syncMapPick = () => {
    mapScreen.onPick = freeFlight() ? flyFromMap : null;
  };
  syncMapPick();
  const particleFrame: ParticleFrame = { pixelScale: 1000, fogColor: new Color(), fogDensity: 0 };
  const windAtJet = new Vector3();
  /** which fuel warnings this life has had (revision 16) */
  let fuelAlert: 'full' | 'bingo' | 'dry' = 'full';
  /** the local jet has neither missiles nor rounds left (revision 22) */
  let weaponsEmpty = false;
  let gunLow = false;
  /** rolling out after a landing, until it stops or flies again (revision 22) */
  let rollingOut = false;
  let wasOnGround = false;
  const bufferSize = new Vector2();
  const lead = new Vector3();
  const gunLine = new Vector3();
  const burst = new Vector3();

  let paused = false;
  let matchOver = false;
  let running = true;
  let rafId = 0;
  let last = performance.now();
  let spawnGen = -1;
  let deathMessage: string | null = null;
  let hitMarkerUntil = 0;
  let hitTakenUntil = 0;
  let settingsOpen = false;
  let banner: string | null = null;
  /** since when the mouse has been free while flying with mouse aim (revision 40) */
  let freeMouseSince = 0;
  let bannerUntil = 0;
  // The debug readout goes in first so every dialog covers it.
  const debug = new URLSearchParams(location.search).get('debug') === '1' ? new DebugOverlay(root) : null;
  let closeEndScreen: (() => void) | null = null;
  const target: CameraTarget = {
    position: new Vector3(),
    quaternion: new Quaternion(),
    gLoad: 1,
    mach: 0,
    throttle: 0,
    lookYaw: 0,
    lookPitch: 0,
    eye: null,
  };
  const eyeAt = new Vector3();
  // While waiting to respawn (M5): the kill cam, then spectating; and the jet to fly next.
  const deathCam = new DeathCam();
  const watchTarget: CameraTarget = { ...target, position: new Vector3(), quaternion: new Quaternion() };
  const watchAim = new Vector3();
  const killcamAt = new Vector3();
  let nextJet: string | null = null;
  let lastGear = 0;
  const listenerVel = new Vector3();
  const lastListener = new Vector3();
  const forward = new Vector3();
  const upward = new Vector3();
  const canChangeJet = options.mission !== 'training';
  // The jets to change to: those developed and fit to fly (revision 32), and the one this match started with.
  const hangarAtStart = loadHangar(loadCareer());
  const changeableJets = (team: TeamId) => listAircraft(team).filter((j) => j.id === options.aircraftId || canFly(hangarAtStart, j.id));

  /** online: neutral stick and the throttle held while the menu or the results are up */
  const idle = neutralInput(0.8);
  const roomCode = hosted ? hosted.code : online?.role === 'join' ? online.code : '';
  const roomInfo = (): RoomInfo => ({
    code: roomCode,
    line: hosted ? `You are hosting · ${hosted.room.pilotCount + 1} pilots` : `Hosted by ${net?.hostCallsign ?? ''}`,
    invite: inviteLink(roomCode, location),
  });
  const openGameSettings = () => {
    settingsOpen = true;
    openSettings(root, settings, 'controls', () => {
      settingsOpen = false;
      // The Esc that closed the dialog must not also toggle the pause menu.
      input.snapshot();
    });
  };
  /** Free Flight's sky and drones in the pause menu, only while Free Flight is flown (online it may change). */
  const shownInFreeFlight = (panel: { element: HTMLElement; refresh(): void }) => ({
    element: panel.element,
    refresh: () => {
      panel.element.hidden = !freeFlight();
      panel.refresh();
    },
  });
  const pause = new PauseMenu(root, {
    onResume: () => {
      pause.hide();
      paused = false;
      last = performance.now();
      lockMouse();
    },
    onSettings: () => openGameSettings(),
    onQuit: () => {
      cleanup();
      handlers.onQuit();
    },
  }, {
    extra: freeFlight() || onlineSession ? shownInFreeFlight(freeFlightPanel(session)) : undefined,
    online: onlineSession ? onlinePanel(roomInfo) : undefined,
    note: onlineSession ? 'Online, the match goes on: your jet flies straight on.' : undefined,
    quitLabel: hosted ? 'Close the room' : net ? 'Leave the room' : undefined,
  });
  const openPause = () => {
    if (paused) return;
    paused = true;
    audio?.quiet();
    pause.show();
    // P or Start: the menu needs the cursor (Esc has freed the mouse already).
    if (input.pointerLocked) document.exitPointerLock();
  };
  // Online (revision 28): the room's code in a corner, why it closed, and a hidden tab that keeps the match going.
  const badge = onlineSession ? document.createElement('div') : null;
  if (badge) {
    badge.className = 'room-badge';
    root.appendChild(badge);
  }
  let badgeAt = -Infinity;
  const updateBadge = (nowS: number) => {
    if (!badge || nowS - badgeAt < 0.5) return;
    badgeAt = nowS;
    badge.textContent = hosted ? `ROOM ${roomCode} · ${hosted.room.pilotCount + 1} PILOTS` : `ROOM ${roomCode} · ${Math.round(net?.rttMs ?? 0)} MS`;
  };
  // The lobby (revision 33): the room waits here before each match, its code in big letters.
  const inLobby = () => onlineSession?.phase === 'lobby';
  /** the lobby's screen is up (else the pilot flies round while waiting) */
  let lobbyOpen = false;
  const lobbyState = (): LobbyState => {
    const me = session.localView();
    return {
      code: roomCode,
      invite: inviteLink(roomCode, location),
      isHost: hosted !== null,
      hostName: net?.hostCallsign ?? options.callsign,
      settings: hosted ? hosted.room.settings : net!.settings,
      pilots: [...session.views()]
        .filter((v) => !v.isBot && !v.config.support)
        .map((v) => ({ id: v.id, callsign: v.callsign, team: v.team, jet: v.config.id, host: v.id === onlineSession?.hostId, you: v.isLocal })),
      // Both sides: in the lobby a jet of the other side takes the pilot there (revision 37).
      jets: [...changeableJets('usa'), ...changeableJets('russia')].map((j) => ({ id: j.id, name: fullName(j), team: j.team })),
      jet: me?.config.id ?? options.aircraftId,
    };
  };
  const lobby = onlineSession
    ? new LobbyScreen(root, {
        onStart: () => {
          hosted?.startMatch();
          closeLobby();
        },
        onFly: () => {
          closeLobby();
          showBanner('LOBBY · ESC FOR THE ROOM', performance.now() / 1000, 4);
        },
        onJet: (id) => session.chooseNextJet(id),
        onRoom: (next) => {
          hosted?.updateSettings(next);
          if (lobbyOpen) lobby?.update(lobbyState());
        },
        onSettings: () => openGameSettings(),
        onLeave: () => {
          cleanup();
          handlers.onQuit();
        },
      })
    : null;
  const openLobby = () => {
    if (!lobby || lobbyOpen) return;
    lobbyOpen = true;
    pause.hide();
    paused = false;
    if (input.pointerLocked) document.exitPointerLock();
    lobby.show(lobbyState());
  };
  /** Back to the stick, from a click (pointer lock needs one). */
  const closeLobby = () => {
    if (!lobby) return;
    lobbyOpen = false;
    lobby.hide();
    last = performance.now();
    lockMouse();
  };
  let lobbyAt = -Infinity;
  const connection = net ? new ConnectionOverlay(root) : null;
  if (net) {
    net.onClosed = (reason) => {
      if (!running) return;
      if (input.pointerLocked) document.exitPointerLock();
      pause.hide();
      lobby?.hide();
      closeEndScreen?.();
      closeEndScreen = null;
      connection?.show('The room has closed', reason, [
        [
          'Back to the title screen',
          () => {
            cleanup();
            handlers.onQuit();
          },
        ],
      ]);
    };
  }
  /** steps an online match while the tab is hidden: no frames are drawn then */
  const backgroundStep = () => {
    if (!running || !document.hidden || !onlineSession) return;
    const now = performance.now();
    const me = session.localView();
    if (me) idle.throttle = me.flight.throttle;
    session.update(clamp((now - last) / 1000, 0, 0.25), idle);
    last = now;
    if (onlineSession.consumeMatchStart()) nextMatch();
    for (const e of session.drainEvents()) handleEvent(e, now / 1000);
    if (!matchOver && session.modeStatus().winner !== null) endMatch();
  };
  const ticker = onlineSession ? new BackgroundTicker(backgroundStep) : null;
  const onVisibility = () => {
    if (!ticker) return;
    if (document.hidden) ticker.start();
    else {
      ticker.stop();
      last = performance.now();
    }
  };
  document.addEventListener('visibilitychange', onVisibility);
  // Browsers swallow Esc while the pointer is locked and release the lock instead: treat that as "pause".
  const onPointerLockChange = () => {
    if (!running || matchOver || input.pointerLocked || paused || lobbyOpen || touch.isEnabled || (freeFlight() && mapScreen.open) || connection?.visible) return;
    // In the lobby, Esc brings back the lobby's screen instead of the pause menu.
    if (inLobby()) openLobby();
    else openPause();
  };
  document.addEventListener('pointerlockchange', onPointerLockChange);
  // Sound may start only on a click or a touch (iPhones and iPads take it on the finger lifting).
  const onPointerDown = () => audio?.resume();
  const soundStarts = ['pointerdown', 'pointerup', 'touchend'] as const;
  for (const type of soundStarts) root.addEventListener(type, onPointerDown);

  const showBanner = (text: string, nowS: number, seconds = BANNER_S) => {
    banner = text;
    bannerUntil = nowS + seconds;
  };
  const campaignMission = options.campaign ? missionById(options.campaign.missionId) : undefined;
  let missionAnnounced = false;

  const handleEvent = (e: GameEvent, nowS: number) => {
    effects.onEvent(e, session);
    stats.onEvent(e, (id) => session.view(id)?.config.support === true);
    const camPos = renderer.camera.position;
    if (e.type === 'destroyed') {
      const victim = session.view(e.aircraftId);
      const killer = e.killerId === null ? null : session.view(e.killerId);
      if (victim) {
        const local = victim.isLocal || (killer?.isLocal ?? false);
        killFeed.add(describeDeath(victim.callsign, killer?.callsign ?? null, e.cause), killer?.team ?? victim.team, local);
        const d = victim.position.distanceTo(camPos);
        audio?.explosionAt(victim.position, explosionGain(d));
        if (d < EXPLOSION_SHAKE_RANGE_M) cameraRig.addTrauma(0.6 * (1 - d / EXPLOSION_SHAKE_RANGE_M));
      }
      const me = session.localView();
      // Career records (revision 17): the local pilot's kills and deaths by jet, and the kill streak.
      if (victim && e.aircraftId === session.localId) stats.localDeath(victim.config.id);
      else if (victim && killer?.isLocal && killer.team !== victim.team) stats.localKill(killer.config.id);
      if (e.aircraftId === session.localId) {
        deathMessage = deathText(e.cause, killer?.callsign ?? null);
        if (victim) {
          deathCam.start(victim.position, killer && killer.id !== victim.id ? killer.id : null);
          nextJet = victim.config.id;
        }
      } else if (victim?.config.support && me) {
        showBanner(sentinelDownText(victim.team, me.team), nowS);
        audio?.sentinelDown(victim.team === me.team);
      } else if (killer?.isLocal) {
        showBanner('TARGET DESTROYED', nowS);
        audio?.killConfirmed();
      }
    } else if (e.type === 'hit') {
      if (e.attackerId === session.localId) {
        hitMarkerUntil = nowS + HIT_MARKER_S;
        audio?.hit();
      }
      if (e.aircraftId === session.localId) {
        cameraRig.addTrauma(0.3);
        audio?.hit();
        hitTakenUntil = nowS + HIT_TAKEN_S;
      }
    } else if (e.type === 'missileLaunched') {
      if (e.shooterId === session.localId) audio?.launch();
    } else if (e.type === 'missileDetonated') {
      const d = camPos.distanceTo(burst.set(e.x, e.y, e.z));
      audio?.explosionAt(burst, explosionGain(d) * 0.6);
      if (d < EXPLOSION_SHAKE_RANGE_M) cameraRig.addTrauma(0.4 * (1 - d / EXPLOSION_SHAKE_RANGE_M));
    } else if (e.type === 'resupplied') {
      // Supplies at a friendly airfield (revision 22).
      if (e.aircraftId === session.localId) {
        showBanner(e.repaired ? 'REARMED · REPAIRED' : 'REARMED · REFUELLED', nowS, 2.5);
        audio?.zoneChanged(true);
      }
    } else if (e.type === 'missileDecoyed') {
      if (e.targetId === session.localId) showBanner('MISSILE DECOYED', nowS);
    } else if (e.type === 'countermeasures') {
      if (e.aircraftId === session.localId) audio?.flare();
    } else if (e.type === 'bombReleased') {
      if (e.aircraftId === session.localId) audio?.bombRelease();
    } else if (e.type === 'bombImpact') {
      const d = camPos.distanceTo(burst.set(e.x, e.y, e.z));
      audio?.explosionAt(burst, explosionGain(d) * 0.8);
      if (d < EXPLOSION_SHAKE_RANGE_M) cameraRig.addTrauma(0.4 * (1 - d / EXPLOSION_SHAKE_RANGE_M));
    } else if (e.type === 'targetHit') {
      if (e.attackerId === session.localId) hitMarkerUntil = nowS + HIT_MARKER_S;
      const me = session.localView();
      const teams = strikeTeams();
      if (me && teams && me.team === teams.defender) {
        const alert = targetAlerts.underAttack(e.targetId, nowS);
        if (alert) showBanner(alert, nowS);
      }
    } else if (e.type === 'zone') {
      const me = session.localView();
      if (me) {
        showBanner(zoneEventText(e.zoneId, e.owner, e.previous, me.team), nowS);
        audio?.zoneChanged(e.owner === me.team || (e.owner === null && e.previous !== me.team));
        killFeed.add(zoneFeedText(e.zoneId, e.owner, e.previous), e.owner ?? e.previous ?? me.team, false);
      }
    } else if (e.type === 'takeover') {
      // A pilot joined the match and took over an AI pilot's jet (revision 36).
      const v = session.view(e.aircraftId);
      if (v?.isLocal) {
        showBanner(`YOU TAKE OVER FROM ${e.from.toUpperCase()}`, nowS, 4);
        if (!v.alive) deathMessage = `You take over from ${e.from}`;
      }
      if (v) killFeed.add(`${v.callsign} takes over from ${e.from}`, v.team, v.isLocal);
    } else if (e.type === 'targetDestroyed') {
      const text = targetDestroyedText(e.targetId);
      showBanner(text, nowS);
      const teams = strikeTeams();
      if (teams) killFeed.add(text, teams.attacker, e.attackerId === session.localId);
    }
  };

  const endMatch = () => {
    matchOver = true;
    const training = options.mission === 'training';
    audio?.quiet();
    if (input.pointerLocked) document.exitPointerLock();
    const me = session.localView();
    const destroyed = session
      .groundTargets()
      .filter((t) => t.destroyed)
      .map((t) => `${t.id} (${t.label})`);
    const rows: ResultRow[] = [...session.views()]
      .filter((v) => !v.config.support)
      .map((v) => ({ callsign: v.callsign, aircraft: v.config.name, team: v.team, kills: v.kills, deaths: v.deaths, damage: stats.of(v.id).damage, isLocal: v.isLocal }))
      .sort((a, b) => b.kills - a.kills || a.deaths - b.deaths || (b.damage ?? 0) - (a.damage ?? 0));
    const mine = me ? stats.of(me.id) : null;
    const fl = stats.flight;
    const units = me?.config.hudUnits ?? 'metric';
    const flight: [string, string][] =
      me && mine && !training
        ? [
            ['Kills', String(me.kills)],
            ['Deaths', String(me.deaths)],
            ['Missiles', `${mine.missilesFired} fired · ${mine.missileHits} hit`],
            ['Gun hits', String(mine.gunHits)],
            ['Damage', String(Math.round(mine.damage))],
            ['Top speed', `${Math.round(speedValue(fl.topSpeedMs, units))} ${speedLabel(units)}`],
            ['Max G', fl.maxG.toFixed(1)],
            ['In the air', formatClock(fl.airborneS)],
          ]
        : [];
    if (me && mine && mine.sentinels > 0) flight.push(['Sentinels', String(mine.sentinels)]);
    if (training) settings.update({ trainingDone: true });
    const final = session.modeStatus();
    const result = matchResult(final, me ? me.team : 'usa', destroyed);
    // Career records (revision 17): every finished match but Training goes into this browser's records.
    const bests: string[] = [];
    if (me && mine && !training) {
      const before = loadCareer();
      const { career, newBests } = recordMatch(before, {
        at: new Date().toISOString(),
        mode: missionNow(),
        aircraftId: me.config.id,
        result: final.winner === me.team ? 'win' : final.winner === 'draw' ? 'draw' : 'loss',
        kills: me.kills,
        deaths: me.deaths,
        sentinels: mine.sentinels,
        missilesFired: mine.missilesFired,
        missileHits: mine.missileHits,
        gunHits: mine.gunHits,
        damage: Math.round(mine.damage),
        airborneS: fl.airborneS,
        distanceM: fl.distanceM,
        bestStreak: stats.bestStreak,
        longestLifeS: fl.longestLifeS,
        topSpeedMs: fl.topSpeedMs,
        jets: Object.fromEntries(stats.jets),
        teamSize: hosted?.settings.teamSize ?? net?.settings.teamSize ?? teamSize,
        difficulty: hosted?.settings.botSkill ?? net?.settings.botSkill ?? options.difficulty,
      });
      saveCareer(career);
      // Experience and levels (revision 26).
      bests.push(...progressionLines(before, career));
      if (career.matches === 1) bests.push('First match on record · see Records on the title screen');
      for (const id of newBests) bests.push(`New best · ${bestLine(id, career.bests[id]?.value ?? 0, me.config.id)}`);
      // The hangar (revision 32): the match's pay, and the damage to each jet flown (a campaign's lent jet takes none).
      if (missionNow() !== 'free-flight') {
        const settled = settleMatch(loadHangar(before), {
          result: final.winner === me.team ? 'win' : final.winner === 'draw' ? 'draw' : 'loss',
          kills: me.kills,
          sentinels: mine.sentinels,
          skill: onlineSession ? 'veteran' : options.difficulty,
          jets: Object.fromEntries(stats.jets),
          final: me.alive ? { aircraftId: me.config.id, damage: 1 - me.hp / me.config.damage.hitPoints } : null,
          lent: campaignMission?.jet[me.team],
        });
        saveHangar(settled.hangar);
        bests.push(...settled.lines);
      }
    }
    // Campaign (revision 18): a win opens the next mission, anything else offers the same one again.
    let again: StartOptions = training ? { ...options, mission: 'team-deathmatch' } : options;
    let againLabel = training ? 'Fly a dogfight' : undefined;
    if (campaignMission && me) {
      const outcome = campaignOutcome(loadCampaign(), me.team, campaignMission, me.config.id, final.winner === me.team, me.kills, me.deaths);
      saveCampaign(outcome.progress);
      result.title = outcome.title;
      result.kicker = outcome.kicker;
      bests.unshift(...outcome.highlights);
      againLabel = outcome.againLabel;
      if (outcome.next) {
        result.next = { heading: outcome.next.heading, text: outcome.next.briefing };
        again = campaignStart(outcome.next.mission, me.team, { aircraftId: outcome.next.aircraftId, callsign: options.callsign, controlMode: options.controlMode });
      }
    }
    // The hangar (revision 32): a jet grounded by this match (or not developed) goes back to the title screen to be
    // repaired instead of flying again; a campaign mission's lent jet always flies.
    const againLent = again.campaign ? missionById(again.campaign.missionId)?.jet[me?.team ?? 'usa'] : undefined;
    const againGrounded = !onlineSession && again.aircraftId !== againLent && !canFly(loadHangar(loadCareer()), again.aircraftId);
    if (againGrounded) againLabel = 'Repair on the title screen';
    audio?.matchEnd(training || (me && final.winner === me.team) ? 'win' : final.winner === 'draw' ? 'draw' : 'loss');
    // Online (revision 33): the room goes back to its lobby, where the host starts the next match.
    if (onlineSession) result.note = [result.note, 'The room goes back to its lobby in a few seconds.'].filter(Boolean).join(' ');
    closeEndScreen = showEndScreen(root, result, rows, {
      againLabel: onlineSession ? 'Back to the lobby' : againLabel,
      onAgain: () => {
        if (onlineSession) {
          closeEndScreen?.();
          closeEndScreen = null;
          if (inLobby()) lobby?.show(lobbyState());
          return;
        }
        cleanup();
        if (againGrounded) handlers.onQuit();
        else handlers.onRestart(again);
      },
      onMenu: () => {
        cleanup();
        handlers.onQuit();
      },
    }, flight, bests);
  };

  /**
   * Online: the room has a new World: a match the host started (new jets, fresh scores), or its lobby again after one.
   * The last match's results stay up over the lobby until they are closed.
   */
  const nextMatch = () => {
    syncMapPick();
    stats.reset();
    matchOver = false;
    spawnGen = -1;
    deathMessage = null;
    deathCam.stop();
    killFeed.clear();
    if (inLobby()) {
      openLobby();
      if (closeEndScreen) lobby?.hide();
      return;
    }
    closeEndScreen?.();
    closeEndScreen = null;
    if (lobbyOpen) {
      lobbyOpen = false;
      lobby?.hide();
    }
    showBanner(input.pointerLocked || hosted || touch.isEnabled ? 'THE MATCH IS ON' : 'THE MATCH IS ON · CLICK TO TAKE THE STICK', performance.now() / 1000, 4);
    if (!paused) lockMouse();
  };

  const frame = (now: number) => {
    if (!running) return;
    const nowS = now / 1000;
    // Never negative: a frame's timestamp can come before a performance.now() read just before it (at the start, or
    // on resuming), and a negative step would throw the camera's easing and shake the wrong way.
    const dt = clamp((now - last) / 1000, 0, 0.1);
    // Online a slow frame still has to send every input the host's clock asks for (down to 4 fps).
    const stepS = onlineSession ? clamp((now - last) / 1000, 0, 0.25) : dt;
    last = now;
    const snap = input.snapshot();
    const gamepadFrame = pad.read(pollGamepad(), settings.current.gamepad);
    if (gamepadFrame.active) audio?.resume();
    // A gamepad in use puts the touch controls away (Auto).
    if (touchUsed && gamepadFrame.active && (gamepadFrame.pressed.size > 0 || Math.abs(gamepadFrame.pitch) + Math.abs(gamepadFrame.roll) > 0.5)) {
      touchUsed = false;
      syncTouch();
    }
    const padFrame = touch.isEnabled ? mergePadFrames(gamepadFrame, touch.frame()) : gamepadFrame;
    /** whose controls the hints name */
    const hintInput: HintInput = gamepadFrame.active ? true : touch.isEnabled ? 'touch' : false;
    if (governor && !paused && !matchOver) {
      const lower = governor.frame(dt);
      if (lower) {
        applyQuality(lower);
        settings.update({ autoGraphics: lower });
      }
    }
    const mapWanted = mapTapped;
    mapTapped = false;
    if (!paused && !matchOver && !settingsOpen && !lobbyOpen && (mapper.mapToggled(snap) || mapWanted)) {
      mapScreen.toggle();
      if (freeFlight() && mapScreen.open && input.pointerLocked) document.exitPointerLock();
    }
    // The camera view (revision 34): V steps through the cockpit and the three chase distances, and it is remembered.
    if (!paused && !matchOver && !settingsOpen && !lobbyOpen && mapper.cameraRequested(snap, padFrame)) {
      const view = nextCameraView(cameraRig.view);
      settings.update({ cameraView: view });
      showBanner(`VIEW · ${CAMERA_VIEW_LABELS[view].toUpperCase()}`, nowS, 1.5);
    }
    if (!matchOver && !settingsOpen && mapper.pauseRequested(snap, padFrame)) {
      // In the lobby Esc only brings its screen back: an Esc press may not capture the mouse again.
      if (inLobby()) {
        openLobby();
      } else if (paused) {
        pause.hide();
        paused = false;
        lockMouse();
      } else {
        openPause();
      }
    }

    const active = !paused && !matchOver && !lobbyOpen;
    if (onlineSession?.consumeMatchStart()) nextMatch();
    // Online the match never pauses: with the menu or the results up, the jet flies on with the stick centred.
    if (active || onlineSession) {
      const me = session.localView();
      if (me && me.spawnGen !== spawnGen) {
        spawnGen = me.spawnGen;
        mapper.resetAim(me.flight);
        cameraRig.reset();
        hud.resetMaxG();
        deathMessage = null;
        deathCam.stop();
        nextJet = null;
        audio?.respawn();
        if (campaignMission && !missionAnnounced) {
          missionAnnounced = true;
          showBanner(missionHeading(campaignMission).toUpperCase(), nowS, MISSION_BANNER_S);
        } else if (me.flight.onGround) showBanner('CLEARED FOR TAKE-OFF', nowS);
        fuelAlert = 'full';
        weaponsEmpty = false;
        gunLow = false;
        rollingOut = false;
        wasOnGround = me.flight.onGround;
      }
      // The gear motor runs as the wheels start to come up, or down on approach (revision 22).
      if (me && me.alive && ((me.flight.gear < 1 && lastGear >= 1) || (me.flight.gear > 0 && lastGear <= 0))) audio?.gearMotor();
      lastGear = me?.flight.gear ?? 0;
      if (!active && me) idle.throttle = me.flight.throttle;
      // The touch throttle sets the throttle outright while a finger is on it.
      const held = active ? touch.throttleTarget() : null;
      if (held !== null) mapper.setThrottle(held);
      const controls = active ? mapper.map(snap, me && me.alive ? me.flight : null, dt, padFrame, me?.loadout ?? null) : idle;
      session.update(stepS, controls);
      for (const e of session.drainEvents()) handleEvent(e, nowS);
      if (me && active) stats.sampleFlight(me.alive, me.flight.onGround, me.flight.airspeed, me.flight.gLoad, dt);
      if (onlineSession) {
        // Quick chat (revision 28): 7, 8, 9 and 0 send the preset lines.
        if (active) CHAT_KEYS.forEach((code, i) => snap.pressed.has(code) && onlineSession.sendChat(i));
        for (const c of onlineSession.drainChat()) {
          const from = session.view(c.from);
          killFeed.add(`${from?.callsign ?? 'Someone'}: ${QUICK_CHAT[c.index] ?? ''}`, from?.team ?? 'usa', c.from === session.localId);
        }
      }
      // A touchdown starts the roll-out; stopping or flying again ends it (revision 22).
      if (me && me.alive) {
        const onGround = me.flight.onGround;
        if (onGround && !wasOnGround) rollingOut = true;
        if (!onGround || Math.hypot(me.flight.vel.x, me.flight.vel.z) < 5) rollingOut = false;
        wasOnGround = onGround;
      }
      // Out of missiles and rounds (revision 22): once, where there is an airfield to rearm at.
      if (me && me.alive && map.features) {
        const empty = missilesLeft(me.stores) === 0 && me.stores.cannonRounds === 0;
        if (empty && !weaponsEmpty) showBanner('WEAPONS EMPTY · RTB TO REARM', nowS, 3);
        // Revision 26: the way home shows from 40 rounds left.
        const low = !empty && me.stores.cannonRounds <= REARM_ROUNDS && me.config.stores.cannonRounds > REARM_ROUNDS;
        if (low && !gunLow) showBanner(`GUN ${me.stores.cannonRounds} ROUNDS · RTB TO REARM`, nowS, 3);
        weaponsEmpty = empty;
        gunLow = low;
      }
      // Fuel warnings (revision 16): once at BINGO, once when the engines flame out.
      if (me && me.alive) {
        const fuel = me.stores.fuelKg;
        if (fuel <= 0 && fuelAlert !== 'dry') {
          fuelAlert = 'dry';
          audio?.fuelWarning(true);
        } else if (fuel > 0 && fuel < BINGO_SHARE * me.config.physics.fuelKg && fuelAlert === 'full') {
          fuelAlert = 'bingo';
          showBanner('BINGO FUEL', nowS);
          audio?.fuelWarning(false);
        }
      }
      killFeed.update(dt);
      const meNow = session.localView();
      if (meNow && !meNow.alive && deathCam.phase !== 'off') {
        deathCam.update(dt, session.views(), meNow.team);
        const c = active ? mapper.deathControls(snap, padFrame.active ? padFrame : null) : { watch: 0, jet: 0 };
        if (c.watch !== 0) {
          deathCam.cycle(session.views(), meNow.team, c.watch);
          cameraRig.reset();
        }
        if (c.jet !== 0 && canChangeJet) {
          const jets = changeableJets(meNow.team);
          const i = jets.findIndex((j) => j.id === (nextJet ?? meNow.config.id));
          nextJet = jets[(i + c.jet + jets.length) % jets.length].id;
          session.chooseNextJet(nextJet);
        }
      }
      if (!matchOver && session.modeStatus().winner !== null) endMatch();
    }
    if (debug) {
      const me = session.localView();
      const f = me?.flight;
      const lines = f
        ? [
            `a ${(f.alpha / DEG).toFixed(1)}  n ${f.gLoad.toFixed(1)}  strain ${(me?.gStrain ?? 0).toFixed(2)}  M ${f.mach.toFixed(2)}`,
            `alt ${f.pos.y.toFixed(0)} m  gear ${f.gear.toFixed(2)}${f.onGround ? '  wheels' : ''}  ${formatTimeOfDay(session.hour())}`,
          ]
        : [];
      debug.frame(now, lines);
    }

    // Revision 40: on a computer no cursor shows over the flight, captured by the game or not (a menu, the results or
    // Free Flight's map bring it back). Mouse aim steers only once the mouse is captured, so while it is free the HUD
    // says to click (the browser refuses to capture it without a fresh click, after a long load for one).
    const flying = !touch.isEnabled && !paused && !matchOver && !lobbyOpen && !settingsOpen && !(freeFlight() && mapScreen.open) && connection?.visible !== true;
    renderer.webgl.domElement.classList.toggle('no-cursor', flying);
    if (!flying || hintInput !== false || mapper.settings.mode !== 'mouse-aim' || input.pointerLocked) freeMouseSince = nowS;
    const clickPrompt = nowS - freeMouseSince > FREE_MOUSE_PROMPT_S;

    const local = session.localView();
    if (local) {
      if (local.alive) {
        target.position.copy(local.position);
        target.quaternion.copy(local.quaternion);
        target.scale = chaseScale(local.config.visual);
        target.gLoad = local.flight.gLoad;
        target.mach = local.flight.mach;
        // The afterburner's rumble shakes the view only in a jet that has one (revision 51).
        const t = local.flight.throttle;
        target.throttle = onAfterburner(local.config.physics, t) ? t : Math.min(t, AFTERBURNER_THROTTLE);
      } else {
        target.gLoad = 1;
        target.mach = 0;
        target.throttle = 0;
      }
      target.lookYaw = mapper.lookYaw;
      target.lookPitch = mapper.lookPitch;
    }
    // The pilot's eyes, for the cockpit view.
    const localModel = local ? sceneSync.modelFor(local.id) : undefined;
    target.eye = local?.alive && localModel && cameraRig.view === 'cockpit' ? cockpitEye(localModel.root, eyeAt) : null;
    const aim = mapper.settings.mode === 'mouse-aim' ? mapper.aimDirection : null;
    const watched = local && !local.alive && deathCam.phase === 'spectate' && deathCam.watchingId !== null ? session.view(deathCam.watchingId) : null;
    if (local && !local.alive && deathCam.phase === 'killcam') {
      const killer = deathCam.killerId === null ? null : session.view(deathCam.killerId);
      const k = killer && killer.alive ? killer : null;
      killcamPosition(deathCam.wreck, k ? k.position : null, killcamAt);
      // Reduce motion: the shot cuts in instead of easing over.
      cameraRig.frame(killcamAt, k ? k.position : deathCam.wreck, k ? killcamFov(killcamAt.distanceTo(k.position)) : 60, settings.current.reduceMotion ? 0 : dt);
    } else if (watched && watched.alive) {
      watchTarget.position.copy(watched.position);
      watchTarget.quaternion.copy(watched.quaternion);
      watchTarget.scale = chaseScale(watched.config.visual);
      watchTarget.mach = 0;
      watchTarget.gLoad = 1;
      watchTarget.throttle = 0;
      // Level with the horizon, along the watched jet's flight path.
      const v = watched.flight.vel;
      cameraRig.update(dt, watchTarget, v.lengthSq() > 1 ? watchAim.copy(v).normalize() : null);
    } else {
      cameraRig.update(active ? dt : 0, local ? target : null, aim);
    }
    if (local && localModel) showCockpit(localModel.root, cameraRig.inCockpit, local.team);
    ground.update(renderer.camera.position);
    worldFeatures.update(renderer.camera.position);
    trees.update(renderer.camera.position);
    grass.update(renderer.camera.position, nowS);
    if (session.environment !== environmentSettings) {
      const weatherChanged = session.environment.weather !== environmentSettings.weather;
      environmentSettings = session.environment;
      if (weatherChanged) {
        environment.dispose();
        environment = makeEnvironment();
        cameraRig.deck = cloudDeck(WEATHER[session.environment.weather]);
      }
    }
    // In cloud or not goes by the jet the camera follows (revision 25).
    const subject = local && local.alive ? local.position : watched && watched.alive ? watched.position : null;
    environment.update(session.hour(), renderer.camera, active ? dt : 0, subject);
    worldFeatures.setNight(environment.night);
    particleFrame.fogColor.copy(environment.fog.color);
    // Smoke and trails mostly hang near the camera's height, where the haze has thinned (revision 50).
    particleFrame.fogDensity = densityAtHeight(environment.fog.density, renderer.camera.position.y);
    // Free Flight can change the weather, and the wind with it.
    particleFrame.wind = session.wind;
    hud.setNight(environment.night);
    sceneSync.update(session.views(), nowS, renderer.camera.position);
    targetModels.update(session.groundTargets());
    trainingRings.update(session.modeStatus().training?.ring, renderer.camera.position);
    renderer.webgl.getDrawingBufferSize(bufferSize);
    particleFrame.pixelScale = bufferSize.y / (2 * Math.tan((renderer.camera.fov * DEG) / 2));
    effects.update(active ? dt : 0, session, particleFrame, renderer.camera.position, 1 - 0.85 * environment.night);
    for (const p of effects.drainImpacts()) audio?.explosionAt(p, explosionGain(p.distanceTo(renderer.camera.position)) * 0.7);
    sea.update(nowS);
    renderer.render();

    if (local) {
      const f = local.flight;
      const designated = local.targetId === null ? null : session.view(local.targetId);
      const targetView = designated && designated.alive ? designated : null;
      let leadDir: Vector3 | null = null;
      let gunAssist = 0;
      const targetRange = targetView ? f.pos.distanceTo(targetView.flight.pos) : Infinity;
      // A tail turret (revision 54) is the gunner's: the pilot has no gun to lead with.
      if (targetView && local.alive && targetRange < LEAD_MARKER_RANGE_M && !local.config.stores.turret) {
        const cannon = CANNONS[local.config.stores.cannon];
        leadDirection(f.pos, f.vel, targetView.flight.pos, targetView.flight.vel, cannon.muzzleSpeedMs, cannon.dragPerM * atmosphere(f.pos.y).sigma, lead);
        leadDir = lead;
        gunAssist = gunAssistPull(gunLine.set(0, 0, -1).applyQuaternion(f.quat), lead, targetRange);
      }
      const message = paused || !deathMessage ? null : `${deathMessage} — ${respawnText(local.respawnInS)}`;
      const deathInfo: string[] = [];
      if (message && !local.alive) {
        const keys = settings.current.keys;
        const pad = hintInput !== false;
        if (deathCam.phase === 'killcam' && deathCam.killerId !== null) {
          const k = session.view(deathCam.killerId);
          if (k) deathInfo.push(`${k.callsign} · ${k.config.name} · ${Math.round((100 * k.hp) / k.config.damage.hitPoints)}% HP left`);
        } else if (watched) {
          deathInfo.push(`WATCHING ${watched.callsign} · ${watched.config.name}   ${pad ? 'stick' : `${keyLabel(keys.rollLeft[0])} / ${keyLabel(keys.rollRight[0])}`} to switch`);
        }
        // A touch screen shows the next jet on its own buttons.
        if (canChangeJet && nextJet && hintInput !== 'touch') {
          const name = listAircraft(local.team).find((j) => j.id === nextJet)?.name ?? '';
          deathInfo.push(`NEXT JET  ◀ ${pad ? 'LB' : keyLabel(keys.yawLeft[0])}  ${name.toUpperCase()}  ${pad ? 'RB' : keyLabel(keys.yawRight[0])} ▶`);
        }
      }
      const targets = session.groundTargets();
      const status = inLobby() ? { ...session.modeStatus(), label: 'Lobby' } : session.modeStatus();
      const bomb = local.loadout.bomb;
      const bombImpact = bombCue(local.alive && bomb && local.stores.bombs > 0 ? predictImpact(f.pos, f.vel, bomb, terrain, DT, impactPoint, session.wind) : null, targets);
      // Not on the take-off run: the gear is down until the jet is well clear of the runway.
      const pullUp = local.alive && f.gear === 0 && timeToImpact(f, terrain) !== null;
      hud.draw({
        view: local,
        weapon: mapper.selectedWeapon,
        views: [...session.views()],
        missiles: [...session.missiles()],
        target: targetView,
        leadDirection: leadDir,
        gunAssist,
        camera: renderer.camera,
        aimDirection: aim,
        status,
        radarAltitudeM: f.pos.y - terrain.surfaceAt(f.pos.x, f.pos.z),
        pullUp,
        message,
        deathInfo,
        banner: nowS < bannerUntil ? banner : null,
        prompt: clickPrompt ? 'CLICK THE VIEW TO TAKE THE STICK' : null,
        hint:
          local.alive && f.onGround
            ? // Rolling out after a landing (revision 22), else on the take-off run.
              rollingOut
              ? landingHint(settings.current.keys, hintInput)
              : takeoffHint(mapper.settings.mode, local.config.hudUnits, settings.current.keys, hintInput, hasAfterburner(local.config.physics))
            : hintInput === 'touch'
              ? ''
              : `${HINTS[mapper.settings.mode]}${local.loadout.bombs > 0 ? ' · G bomb' : ''}`,
        killFeed: killFeed.lines,
        hitMarker: nowS < hitMarkerUntil,
        hitTaken: nowS < hitTakenUntil,
        showScoreboard: mapper.scoresHeld(snap, padFrame) && !paused,
        dt,
        groundTargets: targets,
        bombImpact,
        releaseCue: releaseCue(bombImpact, targets),
        training: status.training ? trainingPrompt(status.training, settings.current.keys, mapper.settings.mode, hintInput) : null,
        localTime: formatTimeOfDay(session.hour()),
        wind: session.wind.steadyAt(f.pos.y, windAtJet),
        spinHint: f.spin !== 0 ? spinHint(mapper.settings.mode, f.spin, settings.current.keys, hintInput) : undefined,
        home: homeCue(map.features, local),
      });
      if (audio && active) {
        const cam = renderer.camera;
        if (dt > 0) listenerVel.subVectors(cam.position, lastListener).divideScalar(dt);
        lastListener.copy(cam.position);
        const near = (pos: Vector3, vel: Vector3, id: number) => ({ id, pos, vel });
        audio.update({
          alive: local.alive,
          airspeedMs: f.airspeed,
          seeker: missileTone(local.seeker.mode, local.radarLock.mode),
          missileWarning: local.incoming !== null,
          rwrLock: local.lockedByRadar,
          firingCannon: local.firingCannon,
          cannonRateHz: CANNONS[local.config.stores.cannon].projectilesPerS,
          timeS: nowS,
          stall: local.alive && !f.onGround && f.alpha > local.config.physics.alphaMaxDeg * DEG,
          pullUp,
          rollingMs: local.alive && f.onGround ? f.airspeed : 0,
          rain: environment.raining,
          listener: { pos: cam.position, forward: forward.set(0, 0, -1).applyQuaternion(cam.quaternion), up: upward.set(0, 1, 0).applyQuaternion(cam.quaternion), vel: listenerVel },
          missiles: nearestSources(
            [...session.missiles()].map((m) => near(m.position, m.velocity, m.id)),
            cam.position,
            1,
            700,
          ),
        });
      }
    } else {
      hud.draw(null);
    }
    mapScreen.draw(session.localView(), session.views(), session.groundTargets(), session.modeStatus());
    if (touch.isEnabled) {
      // Put away under the menus and the results; with the jet to fly next while waiting to respawn.
      touch.setSuspended(paused || matchOver || lobbyOpen || settingsOpen || connection?.visible === true);
      const me = session.localView();
      const jetId = canChangeJet && me && !me.alive ? (nextJet ?? me.config.id) : null;
      touch.update({
        view: me,
        slot: mapper.selectedWeapon,
        chat: onlineSession !== null,
        mapOpen: mapScreen.open,
        nextJet: jetId && me ? (listAircraft(me.team).find((j) => j.id === jetId)?.name ?? null) : null,
      });
    }
    updateBadge(nowS);
    if (lobby?.visible && nowS - lobbyAt >= 0.5) {
      lobbyAt = nowS;
      lobby.update(lobbyState());
    }
    rafId = requestAnimationFrame(frame);
  };
  rafId = requestAnimationFrame(frame);
  if (inLobby()) openLobby();
  else lockMouse();

  function cleanup(): void {
    running = false;
    cancelAnimationFrame(rafId);
    ticker?.stop();
    document.removeEventListener('visibilitychange', onVisibility);
    badge?.remove();
    lobby?.dispose();
    connection?.dispose();
    stopSettings();
    debug?.dispose();
    document.removeEventListener('pointerlockchange', onPointerLockChange);
    for (const type of soundStarts) root.removeEventListener(type, onPointerDown);
    for (const type of ['pointerdown', 'pointermove', 'keydown']) window.removeEventListener(type, onInputKind, true);
    touch.dispose();
    input.detach();
    pause.dispose();
    closeEndScreen?.();
    hud.dispose();
    mapScreen.dispose();
    effects.dispose();
    sceneSync.dispose();
    targetModels.dispose();
    trainingRings.dispose();
    ground.dispose();
    worldFeatures.dispose();
    trees.dispose();
    grass.dispose();
    environment.dispose();
    session.dispose();
    renderer.dispose();
    audio?.dispose();
  }
  return cleanup;
}
