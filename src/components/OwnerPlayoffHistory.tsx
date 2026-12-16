import Link from "next/link";
import { seasonStandings } from "../data/seasonStandings";

type OwnerPlayoffHistoryProps = {
  owner: string;
};

export default function OwnerPlayoffHistory({
  owner,
}: OwnerPlayoffHistoryProps) {

  const playoffHistory = Object.entries(seasonStandings)
    .flatMap(([year, standings]) =>
      standings
        .filter(
          (team) =>
            team.owner.toLowerCase() ===
              owner.toLowerCase() &&
            team.playoffSeed != null
        )
        .map((team) => ({
          year: Number(year),
          seed: team.playoffSeed,
          finish: team.rank,
          teamName: team.team,
        }))
    )
    .sort((a, b) => b.year - a.year);

  if (playoffHistory.length === 0) {
    return null;
  }

  const getFinishLabel = (finish: number) => {
    if (finish === 1) return "🏆 Champion";
    if (finish === 2) return "🥈 Runner-Up";
    if (finish === 3) return "🥉 3rd Place";
    return `${finish}th Place`;
  };

  return (
    <div
      style={{
        background: "#111c2d",
        padding: "20px",
        borderRadius: "12px",
        marginTop: "20px",
      }}
    >
      <h2
        style={{
          color: "#22c55e",
          marginTop: 0,
        }}
      >
        🏆 Playoff History
      </h2>

      <div
        style={{
          color: "#94a3b8",
          marginBottom: "16px",
        }}
      >
        {playoffHistory.length} Career Playoff Appearances
      </div>

      <div
        style={{
          display: "grid",
          gap: "10px",
        }}
      >
        {playoffHistory.map((season) => (
          <div
            key={season.year}
            style={{
              background: "#1b2a40",
              padding: "14px",
              borderRadius: "10px",
              display: "grid",
              gridTemplateColumns: "80px 1fr",
              gap: "12px",
              alignItems: "center",
            }}
          >
            <Link
              href={`/season/${season.year}`}
              style={{
                color: "#22c55e",
                fontWeight: "bold",
                textDecoration: "none",
              }}
            >
              {season.year} ↗
            </Link>

            <div>
              <div
                style={{
                  color: "#facc15",
                  fontWeight: "bold",
                }}
              >
                #{season.seed} Seed
              </div>

              <div
                style={{
                  color: "#e2e8f0",
                  marginTop: "4px",
                }}
              >
                {getFinishLabel(season.finish)}
              </div>

              <div
                style={{
                  color: "#94a3b8",
                  fontSize: "13px",
                  marginTop: "4px",
                }}
              >
                {season.teamName}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
