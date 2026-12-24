import Link from "next/link";
import NFLPlayerProfile from "../../../components/NFLPlayerProfile";

export default function PatrickMahomesPage() {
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

      <NFLPlayerProfile playerName="Patrick Mahomes" />
    </main>
  );
}
