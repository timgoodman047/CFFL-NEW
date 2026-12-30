import Link from "next/link";
import NFLPlayerDirectory from "../../components/NFLPlayerDirectory";

export default function PlayersPage() {
  return (
    <main
      style={{
        maxWidth: "1400px",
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

      <NFLPlayerDirectory />
    </main>
  );
}
