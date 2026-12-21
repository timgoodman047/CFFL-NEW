"use client";

import { useState } from "react";
import rosterData from "../data/cffl_all_time_roster_summary.json";

type RosterPlayer = {
  owner: string;
  playerKey: string;
  player: string;
  position: string;
  seasons: number[];
  rosteredWeeks: number;
  startedWeeks: number;
  rosterPoints: number;
  starterPoints: number;
};

type AllTimeRosterProps = {
  owner: string;
};

export default function AllTimeRoster({
  owner,
}: AllTimeRosterProps) {
  // ----------------------------------
  // POSITION FILTER
  // ----------------------------------

const [selectedPosition, setSelectedPosition] =
    useState("ALL");

  const [sortBy, setSortBy] = useState("points");

  const positions = [
    "ALL",
    "QB",
    "RB",
    "WR",
    "TE",
    "K",
    "DEF",
  ];

  // ----------------------------------
  // FIND PLAYERS FOR THIS OWNER
  // ----------------------------------

  const players = (
    rosterData.records as RosterPlayer[]
  )
    .filter(
      (player) =>
        player.owner.toLowerCase() ===
          owner.toLowerCase() &&
        (
          selectedPosition === "ALL" ||
          player.position.split(",").includes(selectedPosition)
        )
    )
    .sort((a, b) => {
      if (sortBy === "starts") {
        return b.startedWeeks - a.startedWeeks;
      }

      if (sortBy === "seasons") {
        return b.seasons.length - a.seasons.length;
      }

      if (sortBy === "name") {
        return a.player.localeCompare(b.player);
      }

      return b.starterPoints - a.starterPoints;
    });

  // ----------------------------------
  // DISPLAY ROSTER
  // ----------------------------------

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
          color: "#22c55e",
          marginTop: 0,
          marginBottom: "8px",
        }}
      >
        🏈 All-Time Roster
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "20px",
        }}
      >
        Historical NFL players rostered by {owner},
        ranked by fantasy points scored as starters.
      </p>

     {/* POSITION FILTER BUTTONS */}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "20px",
        }}
      >
        {positions.map((position) => (
          <button
            key={position}
            type="button"
            onClick={() => setSelectedPosition(position)}
            aria-pressed={selectedPosition === position}
            style={{
              background:
                selectedPosition === position
                  ? "#22c55e"
                  : "#1b2a40",
              color:
                selectedPosition === position
                  ? "#111827"
                  : "white",
              border: "none",
              borderRadius: "8px",
              padding: "10px 16px",
              fontWeight: "bold",
              cursor: "pointer",
            }}
          >
            {position}
                </button>
        ))}
      </div>

      {/* ROSTER SORTING */}

      <div
        style={{
          marginBottom: "20px",
          display: "flex",
          alignItems: "center",
          gap: "12px",
          flexWrap: "wrap",
        }}
      >
        <label
          htmlFor="roster-sort"
          style={{
            color: "#94a3b8",
            fontWeight: "bold",
          }}
        >
          Sort Players:
        </label>

        <select
          id="roster-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            background: "#1b2a40",
            color: "white",
            border: "1px solid #334155",
            borderRadius: "8px",
            padding: "10px 14px",
            cursor: "pointer",
          }}
        >
          <option value="points">Most Starter Points</option>
          <option value="starts">Most Games Started</option>
          <option value="seasons">Most Seasons Rostered</option>
          <option value="name">Player Name (A–Z)</option>
        </select>
      </div>

      {players.length === 0 ? (
        <p style={{ color: "#94a3b8" }}>
          No historical roster data available.
        </p>
      ) : (
        <div style={{ overflowX: "auto" }}>
          <table
            style={{
              width: "100%",
              borderCollapse: "collapse",
              color: "white",
              textAlign: "left",
              minWidth: "650px",
            }}
          >
            <thead>
              <tr
                style={{
                  borderBottom: "2px solid #22c55e",
                  color: "#22c55e",
                }}
              >
                <th style={{ padding: "12px" }}>
                  Player
                </th>

                <th style={{ padding: "12px" }}>
                  POS
                </th>

                <th style={{ padding: "12px" }}>
                  Seasons
                </th>

                <th style={{ padding: "12px" }}>
                  Starts
                </th>

                <th style={{ padding: "12px" }}>
                  Starter Points
                </th>
              </tr>
            </thead>

            <tbody>
              {players.map((player) => (
                <tr
                  key={`${player.owner}-${player.playerKey}`}
                  style={{
                    borderBottom: "1px solid #334155",
                  }}
                >
                  <td style={{ padding: "12px" }}>
                    {player.player}
                  </td>

                  <td style={{ padding: "12px" }}>
                    {player.position}
                  </td>

                  <td style={{ padding: "12px" }}>
                    {player.seasons.join(", ")}
                  </td>

                  <td style={{ padding: "12px" }}>
                    {player.startedWeeks}
                  </td>

                  <td
                    style={{
                      padding: "12px",
                      color: "#22c55e",
                      fontWeight: "bold",
                    }}
                  >
                    {player.starterPoints.toFixed(2)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
