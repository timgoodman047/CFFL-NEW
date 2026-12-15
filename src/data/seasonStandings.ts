export type SeasonStanding = {
  rank: number;
  owner: string;
  team: string;
  wins: number;
  losses: number;
  ties: number;
  pointsFor: number;
  playoffSeed?: number | null;
};

export const seasonStandings: Record<
  number,
  SeasonStanding[]
> = {
  2025: [
   {
  rank: 1,
  owner: "Chris",
  team: "Short Board Champ",
  wins: 8,
  losses: 6,
  ties: 0,
  pointsFor: 1830.44,
  playoffSeed: 4,
},
    {
  rank: 2,
  owner: "Nick",
  team: "Orangeman",
  wins: 8,
  losses: 6,
  ties: 0,
  pointsFor: 1926.92,
  playoffSeed: 3,
},
    {
      rank: 3,
      owner: "Danny",
      team: "Mr. Handsome",
      wins: 11,
      losses: 3,
      ties: 0,
      pointsFor: 1890.56,
      playoffSeed: 1,
    },
    {
      rank: 4,
      owner: "Spencer",
      team: "Butt Hurts",
      wins: 10,
      losses: 4,
      ties: 0,
      pointsFor: 1895.26,
      playoffSeed: 2,
    },
    {
      rank: 5,
      owner: "Tim",
      team: "Red Kingdom",
      wins: 7,
      losses: 7,
      ties: 0,
      pointsFor: 1878.90,
      playoffSeed: 6,
    },
    {
      rank: 6,
      owner: "Brian",
      team: "WHO DEY",
      wins: 8,
      losses: 6,
      ties: 0,
      pointsFor: 1776.72,
      playoffSeed: 5,
    },
    {
      rank: 7,
      owner: "Jason",
      team: "Bills Mafia",
      wins: 8,
      losses: 6,
      ties: 0,
      pointsFor: 1677.56,
      playoffSeed: null,
    },
    {
      rank: 8,
      owner: "Tom",
      team: "Dress to impress",
      wins: 4,
      losses: 10,
      ties: 0,
      pointsFor: 1573.76,
      playoffSeed: null,
    },
    {
      rank: 9,
      owner: "Jeff",
      team: "Dirty Mike",
      wins: 3,
      losses: 11,
      ties: 0,
      pointsFor: 1777.50,
      playoffSeed: null,
    },
    {
      rank: 10,
      owner: "Matt",
      team: "Fuck You FantasyFootball",
      wins: 3,
      losses: 11,
      ties: 0,
      pointsFor: 1689.62,
      playoffSeed: null,
    },
  ],
};
