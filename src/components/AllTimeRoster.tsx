"use client";

import { Fragment, useState } from "react";
import Link from "next/link";
import rosterData from "../data/CFFL All-Time Roster Database V4.json";
import identityData from "../data/CFFL Canonical Player Identity Mapping.json";

type SeasonDetail = {
  season: number;
  rosteredWeeks: number;
  startedWeeks: number;
  rosterPoints: number;
  starterPoints: number;
  originalStarterPoints: number;
  adjustedStarterPoints: number;
  adjustmentStatus: string;
};

type RosterPlayer = {
  owner: string;
  player: string;
  position: string;
  playerKeys: string[];
  seasons: number[];
  rosteredWeeks: number;
  startedWeeks: number;
  rosterPoints: number;
  starterPoints: number;
  originalStarterPoints: number;
  adjustedStarterPoints: number;
  adjustmentDifference: number;
  adjustmentStatus: string;
  seasonDetails: SeasonDetail[];
};


type AllTimeRosterProps = {
  owner: string;
};

export default function AllTimeRoster({
  owner,
}: AllTimeRosterProps) {
  // ----------------------------------
  // FILTER AND SORT STATE
  // ----------------------------------

  const [selectedPosition, setSelectedPosition] =
    useState("ALL");

 const [sortBy, setSortBy] =
    useState("points");

  const [searchTerm, setSearchTerm] =
    useState("");

  const [expandedPlayer, setExpandedPlayer] =
    useState<string | null>(null);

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
  // CANONICAL PLAYER PROFILE LINKS
  // ----------------------------------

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

  // ----------------------------------
  // FIND AND SORT PLAYERS
  // ----------------------------------

  const players = (
    rosterData.records as RosterPlayer[]
  )
    .filter(
      (player) =>
        player.owner.toLowerCase() ===
          owner.toLowerCase() &&
        player.player
          .toLowerCase()
          .includes(searchTerm.toLowerCase().trim()) &&
        (
          selectedPosition === "ALL" ||
          player.position
            .split(",")
            .includes(selectedPosition)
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

      return b.adjustedStarterPoints - a.adjustedStarterPoints;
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
      <p
        style={{
          color: "#94a3b8",
          marginBottom: "20px",
        }}
      >
        Historical NFL players rostered by {owner}.
        Click a player to view season-by-season statistics.
      </p>

<p
  style={{
    color: "#facc15",
    fontSize: "13px",
    marginBottom: "20px",
  }}
>
  🏆 2006 fantasy points have been recalculated
  using modern CFFL scoring rules for historical
  comparisons. Original scores are preserved.
  Adjusted offensive scores remain provisional,
  and 2006 kicker/defense scores are not yet recalculated.
</p>      

{/* PLAYER SEARCH */}

      <div style={{ marginBottom: "20px" }}>
        <label
          htmlFor={`roster-search-${owner.replace(/\s+/g, "-")}`}
          style={{
            display: "block",
            color: "#94a3b8",
            fontWeight: "bold",
            marginBottom: "8px",
          }}
        >
          Search Players
        </label>

        <input
          id={`roster-search-${owner.replace(/\s+/g, "-")}`}
          type="search"
          value={searchTerm}
          onChange={(e) => {
            setSearchTerm(e.target.value);
            setExpandedPlayer(null);
          }}
          placeholder="Search NFL players..."
          style={{
            width: "100%",
            padding: "12px",
            background: "#1b2a40",
            color: "white",
            border: "1px solid #334155",
            borderRadius: "8px",
            fontSize: "16px",
            boxSizing: "border-box",
          }}
        />
      </div>
      
      {/* POSITION FILTERS */}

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
            onClick={() => {
              setSelectedPosition(position);
              setExpandedPlayer(null);
            }}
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

      {/* SORTING */}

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
          htmlFor={`roster-sort-${owner.replace(/\s+/g, "-")}`}
          style={{
            color: "#94a3b8",
            fontWeight: "bold",
          }}
        >
          Sort Players:
        </label>

        <select
          id={`roster-sort-${owner.replace(/\s+/g, "-")}`}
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
          <option value="points">
            Most Starter Points
          </option>

          <option value="starts">
            Most Games Started
          </option>

          <option value="seasons">
            Most Seasons Rostered
          </option>

          <option value="name">
            Player Name (A-Z)
          </option>
        </select>
      </div>

      {/* PLAYER TABLE */}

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
                <th
                  style={{
                    padding: "12px",
                    textAlign: "left",
                  }}
                >
                  Player
                </th>

                <th
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  POS
                </th>

                <th
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  Seasons
                </th>

                <th
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  Starts
                </th>

                <th
                  style={{
                    padding: "12px",
                    textAlign: "right",
                  }}
                >
                  Adjusted Points
                </th>
              </tr>
            </thead>

            <tbody>
              {players.map((player) => {
                const playerId =
                  `${player.owner}-${player.player}-${player.position}`;

                const isExpanded =
                  expandedPlayer === playerId;

                return (
                  <Fragment key={playerId}>

                    {/* MAIN PLAYER ROW */}

                    <tr
                      style={{
                        borderBottom: "1px solid #334155",
                      }}
                    >
                      <td style={{ padding: "12px" }}>
                        <div
                          style={{
                            display: "flex",
                            alignItems: "center",
                            gap: "10px",
                          }}
                        >
                          <button
                            type="button"
                            onClick={() =>
                              setExpandedPlayer(
                                isExpanded ? null : playerId
                              )
                            }
                            aria-expanded={isExpanded}
                            aria-label={`Toggle ${player.player} season history`}
                            style={{
                              background: "transparent",
                              border: "none",
                              color: "#22c55e",
                              cursor: "pointer",
                              padding: "4px",
                              fontWeight: "bold",
                            }}
                          >
                            {isExpanded ? "▼" : "▶"}
                          </button>

                          {getPlayerLink(player.player) ? (
                            <Link
                              href={getPlayerLink(player.player)!}
                              style={{
                                color: "#22c55e",
                                fontWeight: "bold",
                                textDecoration: "underline",
                                textUnderlineOffset: "3px",
                              }}
                            >
                              {player.player}
                            </Link>
                          ) : (
                            <span
                              style={{
                                color: "#22c55e",
                                fontWeight: "bold",
                              }}
                            >
                              {player.player}
                            </span>
                          )}
                        </div>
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
                        {player.seasons.length}
                      </td>

                      <td
                        style={{
                          padding: "12px",
                          textAlign: "center",
                        }}
                      >
                        {player.startedWeeks}
                      </td>

                      <td
                        style={{
                          padding: "12px",
                          textAlign: "right",
                          color: "#22c55e",
                          fontWeight: "bold",
                        }}
                      >
                        {player.adjustedStarterPoints.toFixed(2)}
                      </td>
                    </tr>

                    {/* EXPANDED SEASON DETAILS */}

                    {isExpanded && (
                      <tr>
                        <td
                          colSpan={5}
                          style={{
                            padding: "12px",
                            borderBottom: "1px solid #334155",
                          }}
                        >
                          <div
                            style={{
                              background: "#1b2a40",
                              padding: "16px",
                              borderRadius: "8px",
                            }}
                          >
                            <h3
                              style={{
                                color: "#22c55e",
                                marginTop: 0,
                              }}
                            >
                              {player.player} - Season History
                            </h3>

                            <div style={{ overflowX: "auto" }}>
                              <table
                                style={{
                                  width: "100%",
                                  borderCollapse: "collapse",
                                  fontSize: "14px",
                                  color: "white",
                                }}
                              >
                                <thead>
                                  <tr>
                                    <th style={{ padding: "8px" }}>
                                      Season
                                    </th>

                                    <th style={{ padding: "8px" }}>
                                      Rostered Weeks
                                    </th>

                                    <th style={{ padding: "8px" }}>
                                      Starts
                                    </th>

                                    <th style={{ padding: "8px" }}>
                                      Original Points
                                    </th>

                                    <th style={{ padding: "8px" }}>
                                      Adjusted Points
                                    </th>
                                  </tr>
                                </thead>

                                <tbody>
                                  {player.seasonDetails.map(
                                    (season) => (
                                      <tr key={season.season}>
                                        <td
                                          style={{
                                            padding: "8px",
                                            textAlign: "center",
                                          }}
                                        >
                                          {season.season}
                                        </td>

                                        <td
                                          style={{
                                            padding: "8px",
                                            textAlign: "center",
                                          }}
                                        >
                                          {season.rosteredWeeks}
                                        </td>

                                        <td
                                          style={{
                                            padding: "8px",
                                            textAlign: "center",
                                          }}
                                        >
                                          {season.startedWeeks}
                                        </td>

                                        <td
                                          style={{
                                            padding: "8px",
                                            textAlign: "center",
                                          }}
                                        >
                                          {season.originalStarterPoints.toFixed(2)}
                                        </td>

                                        <td
                                          style={{
                                            padding: "8px",
                                            textAlign: "center",
                                            color:
                                              season.season === 2006
                                                ? "#22c55e"
                                                : "white",
                                            fontWeight:
                                              season.season === 2006
                                                ? "bold"
                                                : "normal",
                                          }}
                                        >
                                          {season.adjustedStarterPoints.toFixed(2)}
                                        </td>
                                      </tr>
                                    )
                                  )}
                                </tbody>
                              </table>
                            </div>
                          </div>
                        </td>
                      </tr>
                    )}

                  </Fragment>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
