"use client";

import { useState } from "react";
import rosterData from "../data/CFFL All-Time Roster Database V4.json";

type SeasonDetail = {
  season: number;
  startedWeeks: number;
  originalStarterPoints: number;
  adjustedStarterPoints: number;
  adjustmentStatus: string;
};

type RosterPlayer = {
  owner: string;
  player: string;
  position: string;
  seasonDetails: SeasonDetail[];
};

type SeasonPerformance = {
  owner: string;
  player: string;
  position: string;
  season: number;
  starts: number;
  originalPoints: number;
  adjustedPoints: number;
};

export default function SingleSeasonLegends() {
  const [position, setPosition] = useState("ALL");

  const positions = [
    "ALL",
    "QB",
    "RB",
    "WR",
    "TE",
    "K",
    "DEF",
  ];

  // Convert player histories into individual seasons.

  const performances: SeasonPerformance[] = (
    rosterData.records as RosterPlayer[]
  ).flatMap((player) =>
    player.seasonDetails
      .filter((season) => season.startedWeeks > 0)
      .map((season) => ({
        owner: player.owner,
        player: player.player,
        position: player.position,
        season: season.season,
        starts: season.startedWeeks,
        originalPoints: season.originalStarterPoints,
        adjustedPoints: season.adjustedStarterPoints,
      }))
  );

  // Filter by position and rank by adjusted points.

  const leaders = performances
    .filter(
      (player) =>
        position === "ALL" ||
        player.position.split(",").includes(position)
    )
    .sort(
      (a, b) =>
        b.adjustedPoints - a.adjustedPoints ||
        b.starts - a.starts ||
        a.player.localeCompare(b.player)
    )
    .slice(0, 25);

  return (
    <section
      style={{
        background: "#111c2d",
        padding: "24px",
        borderRadius: "12px",
        marginBottom: "20px",
      }}
    >
      <h2
        style={{
          color: "#facc15",
          marginTop: 0,
        }}
      >
        🏆 Greatest Single-Season Performances
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "20px",
        }}
      >
        The greatest individual fantasy seasons in
        CFFL history, ranked by adjusted starter points.
      </p>

      {/* POSITION FILTERS */}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "24px",
        }}
      >
        {positions.map((pos) => (
          <button
            key={pos}
            type="button"
            onClick={() => setPosition(pos)}
            aria-pressed={position === pos}
            style={{
              background:
                position === pos
                  ? "#facc15"
                  : "#1b2a40",
              color:
                position === pos
                  ? "#111827"
                  : "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {pos === "ALL" ? "Overall Top 25" : pos}
          </button>
        ))}
      </div>

      {/* LEADERBOARD */}

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            minWidth: "750px",
            borderCollapse: "collapse",
            color: "white",
          }}
        >
          <thead>
            <tr
              style={{
                color: "#facc15",
                borderBottom: "2px solid #facc15",
              }}
            >
              {[
                "Rank",
                "NFL Player",
                "CFFL Owner",
                "Season",
                "POS",
                "Starts",
                "Adjusted Points",
              ].map((heading) => (
                <th
                  key={heading}
                  style={{
                    padding: "12px",
                    textAlign:
                      heading === "NFL Player" ||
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
            {leaders.map((player, index) => (
              <tr
                key={`${player.owner}-${player.player}-${player.season}-${player.position}`}
                style={{
                  borderBottom: "1px solid #334155",
                }}
              >
                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    color:
                      index === 0
                        ? "#facc15"
                        : index === 1
                          ? "#cbd5e1"
                          : index === 2
                            ? "#cd7f32"
                            : "white",
                    fontWeight: "bold",
                  }}
                >
                  {index + 1}
                </td>

                <td
                  style={{
                    padding: "12px",
                    color: "#22c55e",
                    fontWeight: "bold",
                  }}
                >
                  {player.player}
                </td>

                <td style={{ padding: "12px" }}>
                  {player.owner}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  {player.season}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  {player.position}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  {player.starts}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                    color: "#facc15",
                    fontWeight: "bold",
                  }}
                >
                  {player.adjustedPoints.toFixed(2)}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p
        style={{
          color: "#94a3b8",
          fontSize: "12px",
          marginTop: "20px",
        }}
      >
        Rankings reflect points earned while starting
        for the listed CFFL owner. Adjusted 2006
        scoring remains provisional. Other seasons
        retain their historical scoring.
      </p>
    </section>
  );
}
