"use client";

import Link from "next/link";
import rosterData from "../data/CFFL All-Time Roster Database V4.json";
import identityData from "../data/CFFL Canonical Player Identity Mapping.json";

type RosterPlayer = {
  owner: string;
  player: string;
  position: string;
  seasons: number[];
  startedWeeks: number;
  adjustedStarterPoints: number;
  adjustmentStatus: string;
};

type FranchiseLegendsProps = {
  owner: string;
};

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

export default function FranchiseLegends({
  owner,
}: FranchiseLegendsProps) {
  const legends = (
    rosterData.records as RosterPlayer[]
  )
    .filter(
      (player) =>
        player.owner.toLowerCase() ===
        owner.toLowerCase()
    )
    .sort(
      (a, b) =>
        b.adjustedStarterPoints -
        a.adjustedStarterPoints
    )
    .slice(0, 10);

  if (legends.length === 0) {
    return null;
  }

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
        The greatest fantasy players rostered by{" "}
        {owner}, ranked by adjusted career
        starter points.
      </p>

      <div style={{ overflowX: "auto" }}>
        <table
          style={{
            width: "100%",
            borderCollapse: "collapse",
            color: "white",
            minWidth: "600px",
          }}
        >
          <thead>
            <tr
              style={{
                borderBottom: "2px solid #facc15",
                color: "#facc15",
              }}
            >
              <th style={{ padding: "12px", textAlign: "center" }}>
                Rank
              </th>

              <th style={{ padding: "12px", textAlign: "left" }}>
                Player
              </th>

              <th style={{ padding: "12px", textAlign: "center" }}>
                POS
              </th>

              <th style={{ padding: "12px", textAlign: "center" }}>
                Seasons
              </th>

              <th style={{ padding: "12px", textAlign: "center" }}>
                Starts
              </th>

              <th style={{ padding: "12px", textAlign: "right" }}>
                Adjusted Points
              </th>
            </tr>
          </thead>

          <tbody>
            {legends.map((player, index) => (
              <tr
                key={`${player.owner}-${player.player}-${player.position}`}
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

                <td style={{ padding: "12px", textAlign: "center" }}>
                  {player.position}
                </td>

                <td style={{ padding: "12px", textAlign: "center" }}>
                  {player.seasons.length}
                </td>

                <td style={{ padding: "12px", textAlign: "center" }}>
                  {player.startedWeeks}
                </td>

                <td
                  style={{
                    padding: "12px",
                    textAlign: "right",
                    color: "#facc15",
                    fontWeight: "bold",
                  }}
                >
                  {player.adjustedStarterPoints.toFixed(2)}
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
          marginTop: "16px",
          marginBottom: 0,
        }}
      >
        Rankings use adjusted 2006 offensive scoring.
        Original historical scores are preserved.
        2006 kicker and defense adjustments are pending.
      </p>
    </section>
  );
}
