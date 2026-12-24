import Link from "next/link";
import { notFound } from "next/navigation";
import NFLPlayerProfile from "../../../components/NFLPlayerProfile";
import identityData from "../../../data/CFFL Canonical Player Identity Mapping.json";

type PlayerIdentity = {
  canonicalId: string;
  name: string;
  positions: string[];
  aliases: string[];
  recordIndexes: number[];
  identityStatus: string;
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

  const identities =
    identityData.entities as PlayerIdentity[];

  const matches = identities.filter(
    (identity) => makeSlug(identity.name) === slug
  );

  // Only allow a unique, established identity.
  // Ambiguous names must not be merged.

  if (
    matches.length !== 1 ||
    matches[0].identityStatus !== "verified_key"
  ) {
    notFound();
  }

  const player = matches[0];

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

      <NFLPlayerProfile canonicalId={player.canonicalId} />
    </main>
  );
}
