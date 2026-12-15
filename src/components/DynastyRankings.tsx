import { franchises } from "../data/franchises";
import { allTimeStandings } from "../data/allTimeStandings";
import { sleeperOwnerMap } from "../data/sleeperOwnerMap";
import { getLeague, getLeagueTeams } from "../lib/sleeper";

export default async function DynastyRankings() {

  // ----------------------------------
  // LIVE 2026 SLEEPER RECORDS
  // ----------------------------------

  const liveRecords: Record<
    string,
    {
      wins: number;
      losses: number;
      ties: number;
    }
  > = {};

  const league = await getLeague();

  if (String(league.season) === "2026") {
    const teams = await getLeagueTeams();

    for (const [ownerKey, sleeperOwnerId] of Object.entries(
      sleeperOwnerMap
    )) {
      const matchingTeams = teams.filter(
        (team: any) =>
          String(team.ownerId) === sleeperOwnerId
      );

      if (matchingTeams.length !== 1) {
        continue;
      }

      const team = matchingTeams[0];

      liveRecords[ownerKey] = {
        wins: Number(team.wins ?? 0),
        losses: Number(team.losses ?? 0),
        ties: 0,
      };
    }
  }

  // ----------------------------------
  // BUILD DYNASTY RANKINGS
  // ----------------------------------

  const rankings = franchises
    .map((franchise) => {

      const careerKeyMap: Record<string, string> = {
        "drew-e": "drewE",
        "uncle-lyle": "uncleLyle",
        "ryan-ederle": "ryanEderle",
        "uncle-jason": "uncleJason",
        "e-man": "eMan",
        "team-2": "team2",
      };

      const careerKey =
        careerKeyMap[franchise.slug] ??
        franchise.slug;

      const historical =
        allTimeStandings[
          careerKey as keyof typeof allTimeStandings
        ];

      const live = liveRecords[careerKey] ?? {
        wins: 0,
        losses: 0,
        ties: 0,
      };

      let winningPct = franchise.winningPct;

      if (historical) {
        const wins = historical.wins + live.wins;
        const losses = historical.losses + live.losses;
        const ties = historical.ties + live.ties;

        const totalGames = wins + losses + ties;

        winningPct =
          totalGames > 0
            ? (wins + ties * 0.5) / totalGames
            : 0;
      }

      const dynastyScore =
        (franchise.championships.length * 300) +
        (franchise.playoffTrips * 20) +
        (winningPct * 100);

      return {
        ...franchise,
        winningPct,
        dynastyScore,
      };
    })
    .sort(
      (a, b) =>
        b.dynastyScore - a.dynastyScore
    );

  // ----------------------------------
  // DISPLAY RANKINGS
  // ----------------------------------

  return (
    <div
      style={{
        background: "#111c2d",
        padding: "20px",
        borderRadius: "12px",
      }}
    >
      <h2
        style={{
          color: "#22c55e",
        }}
      >
        👑 Dynasty Rankings
      </h2>

      {rankings.map((franchise, index) => (
        <div
          key={franchise.slug}
          style={{
            background: "#1b2a40",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "10px",
          }}
        >
          <strong>
            #{index + 1} {franchise.owner}
          </strong>

          <br />

          Championships:{" "}
          {franchise.championships.length}

          <br />

          Playoff Trips:{" "}
          {franchise.playoffTrips}

          <br />

          Win %:{" "}
          {(franchise.winningPct * 100).toFixed(1)}%

          <br />

          Dynasty Score:{" "}
          {franchise.dynastyScore.toFixed(1)}
        </div>
      ))}
    </div>
  );
}
