import rosterData from "../data/CFFL All-Time Roster Database V4.json";
import singleGameData from "../data/CFFL Single-Game Records.json";
import identityData from "../data/CFFL Canonical Player Identity Mapping.json";

type SeasonDetail = {
  season: number;
  rosteredWeeks: number;
  startedWeeks: number;
  originalStarterPoints: number;
  adjustedStarterPoints: number;
};

type RosterPlayer = {
  owner: string;
  player: string;
  position: string;
  playerKeys: string[];
  seasons: number[];
  rosteredWeeks: number;
  startedWeeks: number;
  originalStarterPoints: number;
  adjustedStarterPoints: number;
  seasonDetails: SeasonDetail[];
};

type GameRecord = {
  owner: string;
  player: string;
  position: string;
  season: number;
  week: number;
  originalPoints: number;
  adjustedPoints: number | null;
};

type PlayerIdentity = {
  canonicalId: string;
  name: string;
  positions: string[];
  aliases: string[];
  recordIndexes: number[];
  identityStatus: string;
};

type NFLPlayerProfileProps = {
  playerName?: string;
  canonicalId?: string;
};

export default function NFLPlayerProfile({
  playerName,
  canonicalId,
}: NFLPlayerProfileProps) {
  const identities =
    identityData.entities as PlayerIdentity[];

  const matches = canonicalId
    ? identities.filter(
        (identity) =>
          identity.canonicalId === canonicalId
      )
    : identities.filter(
        (identity) =>
          identity.name.toLowerCase() ===
          (playerName ?? "").toLowerCase()
      );

  const identity =
    matches.length === 1 &&
    matches[0].identityStatus === "verified_key"
      ? matches[0]
      : null;

  const rosterRecords =
    rosterData.records as RosterPlayer[];

  const records = identity
    ? identity.recordIndexes
        .map((index) => rosterRecords[index])
        .filter(
          (record): record is RosterPlayer =>
            record !== undefined
        )
    : [];
  if (records.length === 0) {
    return (
      <p style={{ color: "#94a3b8" }}>
        No historical CFFL records found for this player.
      </p>
    );
  }

  const player = records[0];

  const owners = Array.from(
  new Set(records.map((r) => r.owner))
);

  const totalStarts = records.reduce(
    (sum, r) => sum + r.startedWeeks,
    0
  );

  const totalPoints = records.reduce(
    (sum, r) => sum + r.adjustedStarterPoints,
    0
  );

  // ----------------------------------
  // CAREER PERFORMANCE BY CFFL OWNER
  // ----------------------------------

  const ownerBreakdown = owners
    .map((owner) => {
      const ownerRecords = records.filter(
        (record) => record.owner === owner
      );

      const seasons = Array.from(
        new Set(
          ownerRecords.flatMap(
            (record) => record.seasons
          )
        )
      );

      const starts = ownerRecords.reduce(
        (sum, record) =>
          sum + record.startedWeeks,
        0
      );

      const points = ownerRecords.reduce(
        (sum, record) =>
          sum + record.adjustedStarterPoints,
        0
      );

      return {
        owner,
        seasons: seasons.length,
        starts,
        points,
        average:
          starts > 0 ? points / starts : 0,
      };
    })
    .sort(
      (a, b) =>
        b.points - a.points ||
        a.owner.localeCompare(b.owner)
    );

  const allSeasons = records.flatMap((record) =>
    record.seasonDetails.map((season) => ({
      ...season,
      owner: record.owner,
    }))
  );

  // ----------------------------------
  // CFFL PLAYER CAREER TIMELINE
  // ----------------------------------

  const careerTimeline = [...allSeasons].sort(
    (a, b) =>
      a.season - b.season ||
      a.owner.localeCompare(b.owner)
  );

  const timelineWithChanges = careerTimeline.map(
    (entry, index) => {
      const previous = careerTimeline[index - 1];

      const ownerChanged =
        previous !== undefined &&
        previous.owner !== entry.owner;

      return {
        ...entry,
        ownerChanged,
      };
    }
  );

  const bestSeason = [...allSeasons].sort(
    (a, b) =>
      b.adjustedStarterPoints - a.adjustedStarterPoints
  )[0];

  // ----------------------------------
  // ALL-TIME CFFL CAREER RANKINGS
  // ----------------------------------

  // Only rank verified players with unique names,
  // matching the NFL Player Directory.

  const nameCounts = new Map<string, number>();

  identities.forEach((entry) => {
    const name = entry.name.toLowerCase();

    nameCounts.set(
      name,
      (nameCounts.get(name) ?? 0) + 1
    );
  });

  const rankedPlayers = identities
    .filter(
      (entry) =>
        entry.identityStatus === "verified_key" &&
        nameCounts.get(entry.name.toLowerCase()) === 1
    )
    .map((entry) => {
      const playerRecords = entry.recordIndexes
        .map((index) => rosterRecords[index])
        .filter(
          (record): record is RosterPlayer =>
            record !== undefined
        );

      const careerPoints = playerRecords.reduce(
        (sum, record) =>
          sum + record.adjustedStarterPoints,
        0
      );

      const careerStarts = playerRecords.reduce(
        (sum, record) =>
          sum + record.startedWeeks,
        0
      );

      const highestSeason = playerRecords
        .flatMap((record) => record.seasonDetails)
        .reduce(
          (best, season) =>
            Math.max(
              best,
              season.adjustedStarterPoints
            ),
          0
        );

      return {
        canonicalId: entry.canonicalId,
        careerPoints,
        careerStarts,
        highestSeason,
      };
    });

  // Competition ranking: tied values share a rank.

  function getRank(
    value: number,
    category:
      | "careerPoints"
      | "careerStarts"
      | "highestSeason"
  ) {
    return (
      rankedPlayers.filter(
        (entry) => entry[category] > value
      ).length + 1
    );
  }

  const isRanked = rankedPlayers.some(
    (entry) =>
      entry.canonicalId === identity?.canonicalId
  );

  const pointsRank = isRanked
    ? getRank(totalPoints, "careerPoints")
    : null;

  const startsRank = isRanked
    ? getRank(totalStarts, "careerStarts")
    : null;

  const seasonRank =
    isRanked && bestSeason
      ? getRank(
          bestSeason.adjustedStarterPoints,
          "highestSeason"
        )
      : null;

  const nameIsAmbiguous = (
    identityData.conflicts as {
      name: string;
    }[]
  ).some(
    (conflict) =>
      conflict.name.toLowerCase() ===
      player.player.toLowerCase()
  );

  const games = nameIsAmbiguous
    ? []
    : (
        singleGameData.records as GameRecord[]
      )
        .filter(
          (game) =>
            game.player.toLowerCase() ===
              player.player.toLowerCase() &&
            game.adjustedPoints !== null
        )
        .sort(
          (a, b) =>
            (b.adjustedPoints ?? 0) -
            (a.adjustedPoints ?? 0)
        )
        .slice(0, 5);

  return (
    <section
      style={{
        background: "#111c2d",
        padding: "24px",
        borderRadius: "12px",
        color: "white",
      }}
    >
      <h1
        style={{
          color: "#22c55e",
          fontSize: "40px",
          marginTop: 0,
        }}
      >
        🏈 {player.player}
      </h1>

      <p style={{ color: "#94a3b8" }}>
        CFFL Historical Player Profile · {player.position}
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(160px, 1fr))",
          gap: "12px",
          marginTop: "24px",
          marginBottom: "32px",
        }}
      >
        {[
          { label: "CFFL Owners", value: owners.length },
          { label: "Career Starts", value: totalStarts },
          {
            label: "Adjusted Starter Points",
            value: totalPoints.toFixed(2),
          },
          {
            label: "Best Season",
            value: bestSeason?.season ?? "N/A",
          },
        ].map((stat) => (
          <div
            key={stat.label}
            style={{
              background: "#1b2a40",
              padding: "18px",
              borderRadius: "10px",
              textAlign: "center",
            }}
          >
            <div
              style={{
                color: "#94a3b8",
                fontSize: "13px",
                marginBottom: "8px",
              }}
            >
              {stat.label}
            </div>

            <div
              style={{
                color: "#facc15",
                fontSize: "24px",
                fontWeight: "bold",
              }}
            >
              {stat.value}
            </div>
          </div>
        ))}
      </div>

      {/* ALL-TIME CAREER RANKINGS */}

      <h2
        style={{
          color: "#facc15",
          marginTop: "12px",
        }}
      >
        🏆 All-Time CFFL Rankings
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "20px",
        }}
      >
        Historical rankings among verified NFL
        players in the CFFL database.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns:
            "repeat(auto-fit, minmax(180px, 1fr))",
          gap: "12px",
          marginBottom: "32px",
        }}
      >
        {[
          {
            label: "All-Time Points Rank",
            value:
              pointsRank !== null
                ? `#${pointsRank}`
                : "Unranked",
          },
          {
            label: "All-Time Starts Rank",
            value:
              startsRank !== null
                ? `#${startsRank}`
                : "Unranked",
          },
          {
            label: "Best Single-Season Rank",
            value:
              seasonRank !== null
                ? `#${seasonRank}`
                : "Unranked",
          },
        ].map((ranking) => (
          <div
            key={ranking.label}
            style={{
              background: "#1b2a40",
              padding: "20px",
              borderRadius: "10px",
              textAlign: "center",
              border: "1px solid #334155",
            }}
          >
            <div
              style={{
                color: "#94a3b8",
                fontSize: "13px",
                marginBottom: "10px",
              }}
            >
              {ranking.label}
            </div>

            <div
              style={{
                color: "#facc15",
                fontSize: "30px",
                fontWeight: "bold",
              }}
            >
              {ranking.value}
            </div>
          </div>
        ))}
      </div>

      <h2 style={{ color: "#facc15" }}>
        🏆 Ownership History
      </h2>

      {records.map((record) => (
        <div
          key={`${record.owner}-${record.position}`}
          style={{
            background: "#1b2a40",
            padding: "16px",
            borderRadius: "10px",
            marginBottom: "10px",
          }}
        >
          <strong style={{ color: "#22c55e" }}>
            {record.owner}
          </strong>

          <div style={{ marginTop: "8px" }}>
            {record.seasons.join(", ")}
          </div>

          <div style={{ color: "#94a3b8" }}>
            {record.startedWeeks} starts ·{" "}
            {record.adjustedStarterPoints.toFixed(2)} points
          </div>
        </div>
      ))}

      {/* CAREER PERFORMANCE BY OWNER */}

      <h2
        style={{
          color: "#facc15",
          marginTop: "32px",
        }}
      >
        📊 Career Performance by CFFL Owner
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "16px",
        }}
      >
        Compare this player's historical production
        across CFFL owners, ranked by adjusted
        starter points.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            minWidth: "650px",
            borderCollapse: "collapse",
            color: "white",
          }}
        >
          <thead>
            <tr
              style={{
                color: "#22c55e",
                borderBottom: "2px solid #22c55e",
              }}
            >
              {[
                "CFFL Owner",
                "Seasons",
                "Starts",
                "Adjusted Points",
                "Avg/Start",
              ].map((heading) => (
                <th
                  key={heading}
                  style={{
                    padding: "12px",
                    textAlign:
                      heading === "CFFL Owner"
                        ? "left"
                        : "center",
                  }}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {ownerBreakdown.map((entry) => (
              <tr
                key={entry.owner}
                style={{
                  borderBottom: "1px solid #334155",
                }}
              >
                <td
                  style={{
                    padding: "12px",
                    color: "#22c55e",
                    fontWeight: "bold",
                  }}
                >
                  {entry.owner}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  {entry.seasons}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  {entry.starts}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    color: "#facc15",
                    fontWeight: "bold",
                  }}
                >
                  {entry.points.toFixed(2)}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  {entry.starts > 0
                    ? entry.average.toFixed(2)
                    : "N/A"}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

{/* CFFL PLAYER CAREER TIMELINE */}

      <h2
        style={{
          color: "#facc15",
          marginTop: "32px",
        }}
      >
        🕰️ CFFL Career Timeline
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "20px",
        }}
      >
        Follow this player's journey through CFFL
        history, including ownership changes and
        season-by-season performances.
      </p>

      <div
        style={{
          borderLeft: "3px solid #22c55e",
          paddingLeft: "20px",
          marginLeft: "8px",
        }}
      >
        {timelineWithChanges.map((entry) => (
          <div
            key={`${entry.owner}-${entry.season}`}
            style={{
              position: "relative",
              background: "#1b2a40",
              padding: "16px",
              borderRadius: "10px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                position: "absolute",
                left: "-29px",
                top: "20px",
                width: "14px",
                height: "14px",
                borderRadius: "50%",
                background: entry.ownerChanged
                  ? "#facc15"
                  : "#22c55e",
                border: "3px solid #111c2d",
              }}
            />

            <div
              style={{
                color: "#facc15",
                fontSize: "20px",
                fontWeight: "bold",
                marginBottom: "6px",
              }}
            >
              {entry.season}
            </div>

            <div
              style={{
                color: "#22c55e",
                fontWeight: "bold",
                fontSize: "16px",
              }}
            >
              {entry.owner}
            </div>

            {entry.ownerChanged && (
              <div
                style={{
                  color: "#facc15",
                  fontSize: "12px",
                  marginTop: "6px",
                  fontWeight: "bold",
                }}
              >
                🔄 Ownership Change
              </div>
            )}

            <div
              style={{
                color: "#cbd5e1",
                marginTop: "10px",
              }}
            >
              {entry.startedWeeks} starts ·{" "}
              {entry.adjustedStarterPoints.toFixed(2)} adjusted points
            </div>
          </div>
        ))}
      </div>
      
      <h2 style={{ color: "#facc15", marginTop: "32px" }}>
        📅 Season-by-Season History
      </h2>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            minWidth: "600px",
            borderCollapse: "collapse",
          }}
        >
          <thead>
            <tr style={{ color: "#22c55e" }}>
              {[
                "Season",
                "CFFL Owner",
                "Starts",
                "Original Points",
                "Adjusted Points",
              ].map((heading) => (
                <th
                  key={heading}
                  style={{ padding: "10px", textAlign: "left" }}
                >
                  {heading}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {allSeasons
              .sort((a, b) => b.season - a.season)
              .map((season) => (
                <tr
                  key={`${season.owner}-${season.season}`}
                  style={{
                    borderBottom: "1px solid #334155",
                  }}
                >
                  <td style={{ padding: "10px" }}>
                    {season.season}
                  </td>

                  <td style={{ padding: "10px" }}>
                    {season.owner}
                  </td>

                  <td style={{ padding: "10px" }}>
                    {season.startedWeeks}
                  </td>

                  <td style={{ padding: "10px" }}>
                    {season.originalStarterPoints.toFixed(2)}
                  </td>

                  <td
                    style={{
                      padding: "10px",
                      color: "#facc15",
                      fontWeight: "bold",
                    }}
                  >
                    {season.adjustedStarterPoints.toFixed(2)}
                  </td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>

      <h2 style={{ color: "#facc15", marginTop: "32px" }}>
        🔥 Top 5 Single Games
      </h2>

      {games.map((game) => (
        <div
          key={`${game.owner}-${game.season}-${game.week}`}
          style={{
            background: "#1b2a40",
            padding: "12px",
            borderRadius: "8px",
            marginBottom: "8px",
          }}
        >
          <strong style={{ color: "#22c55e" }}>
            {game.season} Week {game.week}
          </strong>

          <span style={{ color: "#cbd5e1" }}>
            {" "}· {game.owner}
          </span>

          <strong
            style={{
              color: "#facc15",
              float: "right",
            }}
          >
            {game.adjustedPoints?.toFixed(2)}
          </strong>
        </div>
      ))}

      <p
        style={{
          color: "#94a3b8",
          fontSize: "12px",
          marginTop: "24px",
        }}
      >
        Statistics reflect CFFL starter production.
        Adjusted 2006 scores remain provisional.
      </p>
    </section>
  );
}
