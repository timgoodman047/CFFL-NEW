// ----------------------------------
// ACTIVE CFFL SLEEPER LEAGUE
// ----------------------------------

// Update this ID when a new CFFL season begins.
// The rest of the site will automatically use
// the newly configured league.

export const LEAGUE_ID =
  process.env.SLEEPER_LEAGUE_ID ||
  "1352723400459563008";
 
// -------------------------
// LEAGUE
// -------------------------

export async function getMatchups(week: number) {
const response = await fetch(
`https://api.sleeper.app/v1/league/${LEAGUE_ID}/matchups/${week}`,
{
cache: "no-store",
}
);
 
const data = await response.json();
 
console.log("MATCHUPS:", data.length);
console.log(data);
 
return data;
}

export async function getSeasonStats() {
  const season = new Date().getFullYear();

  const response = await fetch(
    `https://api.sleeper.com/stats/nfl/${season}?season_type=regular`,
    {
      cache: "no-store",
    }
  );

  return response.json();
}

export async function getPlayers() {
  const response = await fetch(
    "https://api.sleeper.app/v1/players/nfl",
    {
      cache: "force-cache",
    }
  );

  return response.json();
}

export async function getLeague() {
 
const response = await fetch(
`https://api.sleeper.app/v1/league/${LEAGUE_ID}`,
{
cache: "no-store"
}
);
 
return response.json();
}
 
// -------------------------
// USERS / OWNERS
// -------------------------
 
export async function getUsers() {
const response = await fetch(
`https://api.sleeper.app/v1/league/${LEAGUE_ID}/users`,
{
cache: "no-store",
}
);
 
const data = await response.json();
 
console.log("USERS:", data.length);
 
return data;
}
 
// -------------------------
// ROSTERS
// -------------------------
 
export async function getRosters() {
  const response = await fetch(
    `https://api.sleeper.app/v1/league/${LEAGUE_ID}/rosters`,
    {
      cache: "no-store",
    }
  );

  const data = await response.json();

  console.log("ROSTERS:", data.length);

  return data;
}

// ---------------------------------
// CURRENT SEASON OWNER RECORDS
// ---------------------------------

export async function getCurrentSeasonRecords() {
  const rosters = await getRosters();

  return rosters.map((roster: any) => ({
    rosterId: roster.roster_id,
    ownerId: roster.owner_id,

    wins: Number(roster.settings?.wins ?? 0),
    losses: Number(roster.settings?.losses ?? 0),
    ties: Number(roster.settings?.ties ?? 0),
  }));
}

// -------------------------
// MATCHUPS
// -------------------------

// -------------------------
// TRANSACTIONS
// -------------------------
 
export async function getTransactions(
week: number
) {
const response = await fetch(
`https://api.sleeper.app/v1/league/${LEAGUE_ID}/transactions/${week}`,
{
cache: "no-store",
}
);
 
return response.json();
}
 
// -------------------------
// NFL PLAYERS DATABASE
// -------------------------
 
// -------------------------
// CURRENT NFL STATE
// -------------------------
 
export async function getNFLState() {
 
const response = await fetch(
"https://api.sleeper.app/v1/state/nfl",
{
cache: "no-store"
}
);
 
return response.json();
}
 
// -------------------------
// CURRENT WEEK
// -------------------------
 
export async function getCurrentWeek() {
 
const state =
await getNFLState();
 
return state.week;
}
 
// -------------------------
// BUILD TEAM OBJECTS
// -------------------------
 
export async function getLeagueTeams() {
 
const users =
await getUsers();
 
const rosters =
await getRosters();
 
return rosters.map(
(roster: any) => {
 
const owner =
users.find(
(user: any) =>
user.user_id ===
roster.owner_id
);
 
const wins =
roster.settings?.wins || 0;
 
const losses =
roster.settings?.losses || 0;
 
const pf =
Number(
roster.settings?.fpts || 0
) +
(
Number(
roster.settings?.fpts_decimal || 0
) / 100
);
 
const gamesPlayed =
Math.max(
wins + losses,
1
);
 
const avgPPG =
pf / gamesPlayed;
 
return {
  rosterId: roster.roster_id,

  ownerId: roster.owner_id,

  owner:
    owner?.display_name ||
    "Unknown",

  team:
    owner?.metadata?.team_name ||
    owner?.display_name ||
    "Unknown",

  wins,
  losses,

  pf,

  avgPPG,

  players: roster.players || [],
};
 
}
);
 
}

export async function getTeamScoringHistory() {
  const teams = await getLeagueTeams();

  const scoresByTeam: Record<number, number[]> = {};

  teams.forEach((team) => {
    scoresByTeam[team.rosterId] = [];
  });

  for (let week = 1; week <= 14; week++) {
    try {
      const matchups = await getMatchups(week);

      matchups.forEach((matchup: any) => {
     if (
  matchup.roster_id &&
  typeof matchup.points === "number" &&
  matchup.points > 0
) {
  scoresByTeam[
    matchup.roster_id
  ]?.push(matchup.points);
}   
      });
    } catch {
      break;
    }
  }

  return scoresByTeam;
}

export async function getRemainingSchedule() {
  const currentWeek = await getCurrentWeek();

  const weeks = [];

  for (let week = currentWeek; week <= 14; week++) {
    const matchups = await getMatchups(week);

    weeks.push({
      week,
      matchups,
    });
  }

  return weeks;
}
