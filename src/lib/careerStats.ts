import { allTimeStandings } from "../data/allTimeStandings";
import { sleeperOwnerMap } from "../data/sleeperOwnerMap";
import {
  seasonRecordArchive,
  historicalBaselineSeason,
} from "../data/seasonRecordArchive";
import {
  getLeague,
  getRosters,
} from "./sleeper";

// ----------------------------------
// OWNER KEY NORMALIZATION
// ----------------------------------

const careerKeyMap: Record<string, string> = {
  "drew-e": "drewE",
  "uncle-lyle": "uncleLyle",
  "ryan-ederle": "ryanEderle",
  "uncle-jason": "uncleJason",
  "e-man": "eMan",
  "team-2": "team2",
};

export function getCareerKey(slug: string) {
  return careerKeyMap[slug] ?? slug;
}

// ----------------------------------
// SHARED CAREER RECORD CALCULATION
// ----------------------------------

export async function getCareerStats() {
  const liveRecords: Record<
    string,
    {
      wins: number;
      losses: number;
      ties: number;
    }
  > = {};

  const league = await getLeague();

const activeSeason = Number(league.season);

const isValidActiveSeason =
  Number.isInteger(activeSeason) &&
  activeSeason > historicalBaselineSeason;

const isSeasonArchived = seasonRecordArchive.some(
  (season) => season.season === activeSeason
);

if (isValidActiveSeason && !isSeasonArchived) {
  const rosters = await getRosters();

    for (const [ownerKey, sleeperOwnerId] of Object.entries(
      sleeperOwnerMap
    )) {
      const matchingRosters = rosters.filter(
        (roster: any) =>
          String(roster.owner_id) === sleeperOwnerId
      );

      if (matchingRosters.length !== 1) {
        continue;
      }

      const roster = matchingRosters[0];

      liveRecords[ownerKey] = {
        wins: Number(roster.settings?.wins ?? 0),
        losses: Number(roster.settings?.losses ?? 0),
        ties: Number(roster.settings?.ties ?? 0),
      };
    }
  }

  const careerStats: Record<
    string,
    {
      wins: number;
      losses: number;
      ties: number;
      winPct: number;
      seasons: number;
      championships: number;
      runnerUps: number;
      playoffTrips: number;
    }
  > = {};

  for (const [ownerKey, historical] of Object.entries(
    allTimeStandings
  )) {
    const live = liveRecords[ownerKey] ?? {
      wins: 0,
      losses: 0,
      ties: 0,
    };

    // ----------------------------------
// COMPLETED SEASONS AFTER BASELINE
// ----------------------------------

const archived = seasonRecordArchive
  .filter(
    (season) =>
      season.season > historicalBaselineSeason
  )
  .reduce(
    (total, season) => {
      const record = season.records[ownerKey];

      if (record) {
        total.wins += record.wins;
        total.losses += record.losses;
        total.ties += record.ties;
      }

      return total;
    },
    {
      wins: 0,
      losses: 0,
      ties: 0,
    }
  );

// ----------------------------------
// COMBINED CAREER TOTALS
// ----------------------------------

const wins =
  historical.wins +
  archived.wins +
  live.wins;

const losses =
  historical.losses +
  archived.losses +
  live.losses;

const ties =
  historical.ties +
  archived.ties +
  live.ties;

    const totalGames = wins + losses + ties;

    const winPct =
      totalGames > 0
        ? (wins + ties * 0.5) / totalGames
        : 0;

    careerStats[ownerKey] = {
      wins,
      losses,
      ties,
      winPct,
      seasons: historical.seasons,
      championships: historical.championships,
      runnerUps: historical.runnerUps,
      playoffTrips: historical.playoffTrips,
    };
  }

  return careerStats;
}
