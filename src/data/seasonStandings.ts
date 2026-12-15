export type SeasonStanding = {
  rank: number;
  owner: string;
  team: string;
  wins: number;
  losses: number;
  ties: number;
  pointsFor: number;
};

export const seasonStandings: Record<
  number,
  SeasonStanding[]
> = {};
