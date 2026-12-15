import { condor } from './condor.ts';
import { cub } from './cub.ts';
import { kestrel } from './kestrel.ts';
import { kobchik } from './kobchik.ts';
import { prizrak } from './prizrak.ts';
import { sapsan } from './sapsan.ts';
import { sentinelRussia, sentinelUsa } from './sentinel.ts';
import { shade } from './shade.ts';
import { tempest } from './tempest.ts';
import type { AircraftConfig, TeamId } from './types.ts';
import { assertValidAircraftConfig } from './validate.ts';
import { warthog } from './warthog.ts';
import { yastreb } from './yastreb.ts';

/** Add new aircraft here — no other code changes are needed. The order is the title screen's (spec §9.2). */
const ALL: readonly AircraftConfig[] = [shade, tempest, kestrel, condor, warthog, prizrak, yastreb, sapsan, kobchik, cub];
/** Aircraft the modes fly themselves (M5): never in the roster pilots and bots choose from. */
const SUPPORT: readonly AircraftConfig[] = [sentinelUsa, sentinelRussia];

export const TEAM_NAMES: Record<TeamId, string> = { usa: 'USA', russia: 'Russia' };

export function opposingTeam(team: TeamId): TeamId {
  return team === 'usa' ? 'russia' : 'usa';
}

const byId = new Map<string, AircraftConfig>();
for (const config of [...ALL, ...SUPPORT]) {
  assertValidAircraftConfig(config);
  if (byId.has(config.id)) throw new Error(`Duplicate aircraft id: ${config.id}`);
  byId.set(config.id, config);
}

export function getAircraft(id: string): AircraftConfig {
  const config = byId.get(id);
  if (!config) throw new Error(`Unknown aircraft: ${id}`);
  return config;
}

/** The Sentinel radar aircraft of a team (Team Objective, M5). */
export function sentinelFor(team: TeamId): AircraftConfig {
  return team === 'usa' ? sentinelUsa : sentinelRussia;
}

/** A jet's long name where there is room (revision 38): designation and popular name, "F-16C Fighting Falcon". */
export const fullName = (c: Pick<AircraftConfig, 'name' | 'nickname'>): string => (c.nickname ? `${c.name} ${c.nickname}` : c.name);

/** The fighters pilots and bots can fly, optionally of one team. */
export function listAircraft(team?: TeamId): AircraftConfig[] {
  return ALL.filter((c) => team === undefined || c.team === team);
}

/**
 * The fighters of `team`: the roster less the attack aircraft (revision 51, A-10C) and transports (revision 54,
 * An-12), which pilots pick themselves.
 */
export function listFighters(team?: TeamId): AircraftConfig[] {
  return listAircraft(team).filter((c) => !c.attack && !c.transport);
}

/**
 * A random fighter of `team`, so bots fly a mix of the roster; the A-10C and the An-12 are left to pilots, so a bot
 * team is never weakened by a gun jet or a transport in a dogfight. Pass the simulation's seeded Rng to stay deterministic.
 */
export function randomAircraft(team: TeamId, rng: { int(n: number): number }): AircraftConfig {
  const jets = listFighters(team);
  if (jets.length === 0) throw new Error(`No aircraft is registered for team ${team}`);
  return jets[rng.int(jets.length)];
}
