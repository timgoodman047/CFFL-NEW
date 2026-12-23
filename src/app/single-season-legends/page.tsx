import SingleSeasonLegends from "../../components/SingleSeasonLegends";
import Link from "next/link";

export default function SingleSeasonLegendsPage() {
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

      <SingleSeasonLegends />
    </main>
  );
}
