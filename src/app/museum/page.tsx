import HallOfChampions from "../../components/HallOfChampions";
import DynastyRankings from "../../components/DynastyRankings";
import FranchiseProfiles from "../../components/FranchiseProfiles";
import RecordBook from "../../components/RecordBook";
import SeasonBrowser from "../../components/SeasonBrowser";
import RivalryTracker from "../../components/RivalryTracker";
import CFFLHistorian from "../../components/CFFLHistorian";
import { franchiseLineages } from "../../data/franchiseLineages";

export default function MuseumPage() {
  return (
    <main
      style={{
        maxWidth: "1600px",
        margin: "0 auto",
        padding: "24px",
      }}
    >
<div
  style={{
    background: "#111c2d",
    padding: "28px",
    borderRadius: "16px",
    marginBottom: "32px",
  }}
>
  <h1
    style={{
      color: "#22c55e",
      fontSize: "48px",
      marginBottom: "10px",
    }}
  >
    🏛️ CFFL Museum
  </h1>

  <p
    style={{
      color: "#94a3b8",
      marginBottom: "24px",
    }}
  >
    Preserving the complete history of the Cosines Fantasy Football League
  </p>

  <div
    style={{
      display: "grid",
      gridTemplateColumns:
        "repeat(auto-fit,minmax(180px,1fr))",
      gap: "16px",
    }}
  >
    <HeroStat label="Founded" value="2006" />
    <HeroStat label="Seasons" value="19" />
    <HeroStat label="Champions" value="8" />
    <HeroStat label="Record Score" value="209.2" />
  </div>

  <div
    style={{
      background: "#1b2a40",
      padding: "20px",
      borderRadius: "12px",
      marginTop: "24px",
    }}
  >
    <div
      style={{
        color: "#94a3b8",
        marginBottom: "8px",
      }}
    >
      Defending Champion
    </div>

    <div
      style={{
        color: "#22c55e",
        fontSize: "28px",
        fontWeight: "bold",
      }}
    >
      Chris
    </div>

    <div>
      Short Board Champ
    </div>
  </div>
</div>

<CFFLHistorian />

<div
 style={{
 display: "grid",
 gridTemplateColumns:
 "repeat(auto-fit,minmax(450px,1fr))",
 gap: "20px",
 }}
>
        <HallOfChampions />
<DynastyRankings />
<FranchiseProfiles />
<RecordBook />
<SeasonBrowser />

<div
  style={{
    background: "#111c2d",
    padding: "20px",
    borderRadius: "12px",
  }}
>
  <h2
    style={{
      color: "#22c55e",
    }}
  >
    📅 Season Archive
  </h2>

  <a
    href="/seasons"
    style={{
      color: "#22c55e",
    }}
  >
    Browse Every Season →
  </a>
</div>

<div
  style={{
    background: "#111c2d",
    padding: "20px",
    borderRadius: "12px",
  }}
>
  <h2
    style={{
      color: "#22c55e",
    }}
  >
    🏆 Hall of Fame
  </h2>

  <a
    href="/hall-of-fame"
    style={{
      color: "#22c55e",
    }}
  >
    View All-Time Rankings →
  </a>
</div>

<div
  style={{
    background: "#111c2d",
    padding: "20px",
    borderRadius: "12px",
  }}
>
  <h2
    style={{
      color: "#22c55e",
      marginTop: 0,
    }}
  >
    🏈 NFL Player Directory
  </h2>

  <p
    style={{
      color: "#94a3b8",
      marginBottom: "16px",
    }}
  >
    Explore every verified NFL player's CFFL history.
    Search by name, filter by position, and discover
    their greatest performances across the league.
  </p>

  <a
    href="/players"
    style={{
      color: "#22c55e",
      fontWeight: "bold",
      textDecoration: "none",
    }}
  >
    Browse NFL Players →
  </a>
</div>  

<div
  style={{
    background: "#111c2d",
    padding: "20px",
    borderRadius: "12px",
  }}
>
  <h2
    style={{
      color: "#facc15",
      marginTop: 0,
    }}
  >
    🏆 Greatest Single-Season Performances
  </h2>

  <p
    style={{
      color: "#94a3b8",
      marginBottom: "16px",
    }}
  >
    Discover the greatest individual fantasy seasons
    in CFFL history, ranked using adjusted 2006 scoring.
  </p>

  <a
    href="/single-season-legends"
    style={{
      color: "#22c55e",
      fontWeight: "bold",
      textDecoration: "none",
    }}
  >
    Explore Single-Season Legends →
  </a>
</div>
  
<div
 style={{
 background: "#111c2d",
 padding: "20px",
 borderRadius: "12px",
 }}
>
 <h2
 style={{
 color: "#22c55e",
 }}
>
 🏆 Franchise Directory
 </h2>
 <a
 href="/franchises"
 style={{
 color: "#22c55e",
 }}
>
 Browse All Franchises →
 </a>
</div>

<div
 style={{
 background: "#111c2d",
 padding: "20px",
 borderRadius: "12px",
 }}
>
 <h2
 style={{
 color: "#22c55e",
 marginTop: 0,
 }}
>
 🔄 Franchise Lineages
 </h2>

 <div
 style={{
 color: "#94a3b8",
 marginBottom: "16px",
 }}
 >
 Ownership succession throughout CFFL history
 </div>

 {franchiseLineages.map((lineage) => (
 <div
 key={lineage.id}
 style={{
 marginBottom: "16px",
 }}
 >
 <div
 style={{
 color: "#facc15",
 fontWeight: "bold",
 marginBottom: "8px",
 }}
 >
 {lineage.name}
 </div>

 {lineage.owners.map((owner, idx) => (
 <div key={idx}>
 <span style={{ color: "#e2e8f0" }}>
 {owner.owner}
 </span>
 <span style={{ color: "#94a3b8" }}>
 {" "}({owner.years})
 </span>
 </div>
 ))}
 </div>
 ))}
</div>

<RivalryTracker />
      </div>
    </main>
  );
}
function HeroStat({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div
      style={{
        background: "#1b2a40",
        padding: "18px",
        borderRadius: "12px",
        textAlign: "center",
      }}
    >
      <div
        style={{
          color: "#94a3b8",
          fontSize: "14px",
          marginBottom: "8px",
        }}
      >
        {label}
      </div>

      <div
        style={{
          color: "#22c55e",
          fontWeight: "bold",
          fontSize: "24px",
        }}
      >
        {value}
      </div>
    </div>
  );
}
