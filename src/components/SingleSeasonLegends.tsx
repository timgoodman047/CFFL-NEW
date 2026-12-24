"use client";

import { useState } from "react";
import Link from "next/link";
import rosterData from "../data/CFFL All-Time Roster Database V4.json";
import singleGameData from "../data/CFFL Single-Game Records.json";
import identityData from "../data/CFFL Canonical Player Identity Mapping.json";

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

type GameRecord = {
  owner: string;
  player: string;
  position: string;
  season: number;
  week: number;
  originalPoints: number;
  adjustedPoints: number | null;
  adjustmentStatus: string;
};

type Performance = {
  owner: string;
  player: string;
  position: string;
  season: number;
  week?: number;
  starts?: number;
  adjustedPoints: number;
  originalPoints: number;
};

export default function SingleSeasonLegends() {
  const [view, setView] = useState<"season" | "game">(
    "season"
  );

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

  // CANONICAL PLAYER PROFILE LINKS

  type PlayerIdentity = {
    canonicalId: string;
    name: string;
    identityStatus: string;
  };

  const identities =
    identityData.entities as PlayerIdentity[];

  function makeSlug(name: string) {
    return name
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "");
  }

  function getPlayerLink(name: string) {
    const matches = identities.filter(
      (identity) =>
        identity.name.toLowerCase() ===
        name.toLowerCase()
    );

    if (
      matches.length !== 1 ||
      matches[0].identityStatus !== "verified_key"
    ) {
      return null;
    }

    return `/players/${makeSlug(matches[0].name)}`;
  }

  // SINGLE-SEASON PERFORMANCES

  const seasonPerformances: Performance[] = (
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

  // SINGLE-GAME PERFORMANCES

  const gamePerformances: Performance[] = (
    singleGameData.records as GameRecord[]
  )
    .filter((game) => game.adjustedPoints !== null)
    .map((game) => ({
      owner: game.owner,
      player: game.player,
      position: game.position,
      season: game.season,
      week: game.week,
      originalPoints: game.originalPoints,
      adjustedPoints: game.adjustedPoints as number,
    }));

  // CHOOSE VIEW AND RANK

  const performances =
    view === "season"
      ? seasonPerformances
      : gamePerformances;

  const leaders = performances
    .filter(
      (player) =>
        position === "ALL" ||
        player.position
          .split(",")
          .includes(position)
    )
    .sort(
      (a, b) =>
        b.adjustedPoints - a.adjustedPoints ||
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
        🏆 CFFL Greatest Performances
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "20px",
        }}
      >
        Explore the greatest single-season and
        single-game fantasy performances in
        CFFL history.
      </p>

      {/* VIEW TABS */}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "24px",
        }}
      >
        <button
          type="button"
          onClick={() => setView("season")}
          aria-pressed={view === "season"}
          style={{
            background:
              view === "season"
                ? "#facc15"
                : "#1b2a40",
            color:
              view === "season"
                ? "#111827"
                : "white",
            border: "none",
            borderRadius: "8px",
            padding: "12px 18px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          🏆 Single-Season Top 25
        </button>

        <button
          type="button"
          onClick={() => setView("game")}
          aria-pressed={view === "game"}
          style={{
            background:
              view === "game"
                ? "#facc15"
                : "#1b2a40",
            color:
              view === "game"
                ? "#111827"
                : "white",
            border: "none",
            borderRadius: "8px",
            padding: "12px 18px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          🔥 Single-Game Top 25
        </button>
      </div>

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
                  ? "#22c55e"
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
            {pos === "ALL" ? "Overall" : pos}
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
                view === "game" ? "Week" : "Starts",
                "POS",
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
                key={`${player.owner}-${player.player}-${player.season}-${player.week ?? "season"}-${player.position}`}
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
                  {getPlayerLink(player.player) ? (
                    <Link
                      href={getPlayerLink(player.player)!}
                      style={{
                        color: "#22c55e",
                        textDecoration: "underline",
                        textUnderlineOffset: "3px",
                      }}
                    >
                      {player.player}
                    </Link>
                  ) : (
                    player.player
                  )}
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
                  {view === "game"
                    ? player.week
                    : player.starts}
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
        Rankings reflect fantasy points earned
        while starting for the listed CFFL owner.
        Adjusted 2006 scoring remains provisional.
        Other seasons retain historical scoring.
      </p>
    </section>
  );
}
