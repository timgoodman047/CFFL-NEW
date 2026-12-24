import Link from "next/link";
import { notFound } from "next/navigation";
import NFLPlayerProfile from "../../../components/NFLPlayerProfile";
import rosterData from "../../../data/CFFL All-Time Roster Database V4.json";

type PlayerRecord = {
  player: string;
  position: string;
  playerKeys: string[];
};

type PlayerPageProps = {
  params: Promise<{ slug: string }>;
};

function makeSlug(name: string) {
  return name
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export default async function NFLPlayerPage({
  params,
}: PlayerPageProps) {
  const { slug } = await params;

  const player = (
    rosterData.records as PlayerRecord[]
  ).find((record) => makeSlug(record.player) === slug);

  if (!player) {
    notFound();
  }

  return (
    <main
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "24px",
      }}
    >
      <Link
        href="/museum"
        style={{
          color: "#22c55e",
          textDecoration: "none",
          fontWeight: "bold",
          display: "inline-block",
          marginBottom: "24px",
        }}
      >
        ← Back to CFFL Museum
      </Link>

      <NFLPlayerProfile playerName={player.player} />
    </main>
  );
}
