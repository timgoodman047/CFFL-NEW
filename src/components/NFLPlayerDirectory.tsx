"use client";

import { useState } from "react";
import Link from "next/link";
import rosterData from "../data/CFFL All-Time Roster Database V4.json";
import identityData from "../data/CFFL Canonical Player Identity Mapping.json";

type RosterPlayer = {
  owner: string;
  player: string;
  position: string;
  startedWeeks: number;
  adjustedStarterPoints: number;
};

type PlayerIdentity = {
  canonicalId: string;
  name: string;
  positions: string[];
  recordIndexes: number[];
  identityStatus: string;
};

type DirectoryPlayer = {
  canonicalId: string;
  name: string;
  positions: string[];
  owners: number;
  starts: number;
  points: number;
  slug: string;
};

function makeSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

const rosterRecords =
  rosterData.records as RosterPlayer[];

const identities =
  identityData.entities as PlayerIdentity[];

// Only include verified, uniquely named players.

const nameCounts = new Map<string, number>();

identities.forEach((identity) => {
  const name = identity.name.toLowerCase();

  nameCounts.set(
    name,
    (nameCounts.get(name) ?? 0) + 1
  );
});

const directoryPlayers: DirectoryPlayer[] = identities
  .filter(
    (identity) =>
      identity.identityStatus === "verified_key" &&
      nameCounts.get(identity.name.toLowerCase()) === 1
  )
  .map((identity) => {
    const records = identity.recordIndexes
      .map((index) => rosterRecords[index])
      .filter(
        (record): record is RosterPlayer =>
          record !== undefined
      );

    const owners = new Set(
      records.map((record) => record.owner)
    );

    const starts = records.reduce(
      (sum, record) => sum + record.startedWeeks,
      0
    );

    const points = records.reduce(
      (sum, record) =>
        sum + record.adjustedStarterPoints,
      0
    );

    return {
      canonicalId: identity.canonicalId,
      name: identity.name,
      positions: identity.positions,
      owners: owners.size,
      starts,
      points,
      slug: makeSlug(identity.name),
    };
  });

export default function NFLPlayerDirectory() {
  const [searchTerm, setSearchTerm] = useState("");
  const [position, setPosition] = useState("ALL");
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

  const players = directoryPlayers
    .filter(
      (player) =>
        player.name
          .toLowerCase()
          .includes(searchTerm.toLowerCase().trim()) &&
        (
          position === "ALL" ||
          player.positions.some((pos) =>
            pos.split(",").includes(position)
          )
        )
    )
    .sort((a, b) => {
      if (sortBy === "starts") {
        return b.starts - a.starts;
      }

      if (sortBy === "name") {
        return a.name.localeCompare(b.name);
      }

      return b.points - a.points;
    });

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
          fontSize: "36px",
          marginTop: 0,
        }}
      >
        🏈 CFFL NFL Player Directory
      </h1>

      <p style={{ color: "#94a3b8" }}>
        Explore historical NFL players who have
        appeared on CFFL rosters.
      </p>

      {/* SEARCH */}

      <div style={{ marginTop: "24px" }}>
        <label
          htmlFor="player-directory-search"
          style={{
            display: "block",
            marginBottom: "8px",
            color: "#94a3b8",
          }}
        >
          Search NFL Players
        </label>

        <input
          id="player-directory-search"
          type="search"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Search players..."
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
          marginTop: "20px",
          marginBottom: "20px",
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
            {pos}
          </button>
        ))}
      </div>

      {/* SORT */}

      <div style={{ marginBottom: "20px" }}>
        <label
          htmlFor="player-directory-sort"
          style={{
            color: "#94a3b8",
            marginRight: "12px",
          }}
        >
          Sort Players:
        </label>

        <select
          id="player-directory-sort"
          value={sortBy}
          onChange={(e) => setSortBy(e.target.value)}
          style={{
            background: "#1b2a40",
            color: "white",
            padding: "10px",
            borderRadius: "8px",
          }}
        >
          <option value="points">
            Most Adjusted Starter Points
          </option>

          <option value="starts">
            Most Career Starts
          </option>

          <option value="name">
            Player Name (A-Z)
          </option>
        </select>
      </div>

      <p style={{ color: "#94a3b8" }}>
        Showing {players.length} verified players
      </p>

      {/* DIRECTORY TABLE */}

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            minWidth: "650px",
            borderCollapse: "collapse",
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
                "NFL Player",
                "POS",
                "CFFL Owners",
                "Career Starts",
                "Adjusted Points",
              ].map((heading) => (
                <th
                  key={heading}
                  style={{
                    padding: "12px",
                    textAlign:
                      heading === "NFL Player"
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
            {players.map((player) => (
              <tr
                key={player.canonicalId}
                style={{
                  borderBottom: "1px solid #334155",
                }}
              >
                <td style={{ padding: "12px" }}>
                  <Link
                    href={`/players/${player.slug}`}
                    style={{
                      color: "#22c55e",
                      fontWeight: "bold",
                      textDecoration: "underline",
                    }}
                  >
                    {player.name}
                  </Link>
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  {player.positions.join(", ")}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "center",
                  }}
                >
                  {player.owners}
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
                  {player.points.toFixed(2)}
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
        Rankings reflect CFFL starter production.
        Adjusted 2006 scoring remains provisional.
        Players with unresolved identities are
        excluded until verified.
      </p>
    </section>
  );
}
