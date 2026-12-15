// ----------------------------------
// CFFL HISTORICAL SEASON RECORD ARCHIVE
// ----------------------------------

// allTimeStandings.ts contains career records
// through the end of the 2025 season.
//
// Completed seasons beginning with 2026
// will be stored here.
//
// Do not add an unfinished season.
// This prevents double-counting live Sleeper results.

export type SeasonRecord = {
  wins: number;
  losses: number;
  ties: number;
};

export type ArchivedSeason = {
  season: number;
  records: Record<string, SeasonRecord>;
};

// ----------------------------------
// COMPLETED SEASONS
// ----------------------------------

export const seasonRecordArchive: ArchivedSeason[] = [];

// ----------------------------------
// HISTORICAL BASELINE
// ----------------------------------

export const historicalBaselineSeason = 2025;
