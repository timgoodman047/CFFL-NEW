import { franchises } from "../../../data/franchises";
import { ownerCareerData } from "../../../data/ownerCareerData";
import { headToHeadRecords } from "../../../data/headToHeadRecords";
import { getCareerStats, getCareerKey } from "../../../lib/careerStats";
import OwnerPlayoffHistory from "../../../components/OwnerPlayoffHistory";
import AllTimeRoster from "../../../components/AllTimeRoster";
import FranchiseLegends from "../../../components/FranchiseLegends";
import { notFound } from "next/navigation";
import Link from "next/link";

export default async function FranchisePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  const franchise = franchises.find(
    (f) => f.slug === slug
  );

  if (!franchise) {
 notFound();
}

// ----------------------------------
// SHARED CAREER STATISTICS
// ----------------------------------

const careerKey = getCareerKey(franchise.slug);

const careerData =
 ownerCareerData[
  careerKey as keyof typeof ownerCareerData
 ];

const headToHead =
 headToHeadRecords[
  careerKey as keyof typeof headToHeadRecords
 ];

const allCareerStats = await getCareerStats();

const careerStats = allCareerStats[careerKey];

const careerWins = careerStats?.wins ?? 0;
const careerLosses = careerStats?.losses ?? 0;
const careerTies = careerStats?.ties ?? 0;
const careerWinPct = careerStats?.winPct ?? 0;
return (
    <main
      style={{
        maxWidth: "1200px",
        margin: "0 auto",
        padding: "24px",
      }}
    >
      <h1
        style={{
          color: "#22c55e",
          fontSize: "48px",
          marginBottom: "8px",
        }}
      >
        {franchise.name}
      </h1>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "24px",
        }}
      >
        {franchise.bio}
      </p>

{careerStats && (
  <div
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
        marginBottom: "20px",
      }}
    >
      🏈 Career Summary
    </h2>

    <div
      style={{
        display: "grid",
        gridTemplateColumns:
          "repeat(auto-fit, minmax(150px, 1fr))",
        gap: "12px",
      }}
    >
      {[
{
 label: "Career Record",
 value:
 `${careerWins}-${careerLosses}` +
 (careerTies
  ? `-${careerTies}`
  : ""),
},
{
 label: "Win Percentage",
 value: `${(careerWinPct * 100).toFixed(1)}%`,
},        
        {
          label: "Seasons Played",
          value: careerStats.seasons,
        },
        {
          label: "Championships",
          value: careerStats.championships,
        },
        {
          label: "Runner-Up Finishes",
          value: careerStats.runnerUps,
        },
        {
          label: "Playoff Appearances",
          value: careerStats.playoffTrips,
        },
        {
          label: "Playoff Rate",
          value:
            careerStats.seasons > 0
              ? `${(
                  (careerStats.playoffTrips /
                    careerStats.seasons) *
                  100
                ).toFixed(1)}%`
              : "0.0%",
        },
      ].map((stat) => (
        <div
          key={stat.label}
          style={{
            background: "#1b2a40",
            padding: "18px",
            borderRadius: "10px",
            textAlign: "center",
          }}
        >
          <div
            style={{
              color: "#94a3b8",
              fontSize: "13px",
              marginBottom: "8px",
            }}
          >
            {stat.label}
          </div>

          <div
            style={{
              color: "#22c55e",
              fontSize: "24px",
              fontWeight: "bold",
            }}
          >
            {stat.value}
          </div>
        </div>
      ))}
    </div>
  </div>
)}

      <details
        open
        style={{
          background: "#111c2d",
          borderRadius: "12px",
          marginBottom: "12px",
          border: "1px solid #334155",
          overflow: "hidden",
        }}
      >
        <summary
          style={{
            padding: "20px",
            color: "#facc15",
            fontSize: "22px",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          🏆 Trophy Case
        </summary>

        <div
          style={{
            padding: "0 20px 20px",
          }}
        >

<div
  style={{
    marginBottom: "16px",
    color: "#94a3b8",
  }}
>
  Championship Seasons
</div>

        <p>
          Championships:{" "}
          {franchise.championships.length}
        </p>

<p>
  Seasons Active: {franchise.yearsActive}
</p>

<p>
  Championship Rate:{" "}
  {(
    (franchise.championships.length /
      franchise.yearsActive) *
    100
  ).toFixed(1)}
  %
</p>        

        <div
  style={{
    display: "grid",
    gridTemplateColumns:
      "repeat(auto-fill, minmax(140px, 1fr))",
    gap: "12px",
    marginTop: "16px",
  }}
>
  {franchise.championships
    .sort((a, b) => b - a)
    .map((year) => (
      <Link
  key={year}
  href={`/season/${year}`}
  style={{
    background:
      "linear-gradient(135deg,#d4af37,#f7e27c)",
    color: "#111",
    padding: "16px",
    borderRadius: "12px",
    fontWeight: "bold",
    textAlign: "center",
    boxShadow:
      "0 4px 12px rgba(0,0,0,.25)",
    textDecoration: "none",
    display: "block",
  }}
>
        <div style={{ fontSize: "32px" }}>
          🏆
        </div>

        <div>{year}</div>

        <div
    style={{
      fontSize: "12px",
      opacity: 0.75,
    }}
  >
 Champion
  </div>
</Link>
 ))}
</div>
        </div>
      </details>

<details
  style={{
    background: "#111c2d",
    borderRadius: "12px",
    marginBottom: "12px",
    border: "1px solid #334155",
    overflow: "hidden",
  }}
>
  <summary
    style={{
      padding: "20px",
      color: "#22c55e",
      fontSize: "22px",
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    🏈 Playoff History
  </summary>

  <div style={{ padding: "0 20px 20px" }}>
    <OwnerPlayoffHistory owner={franchise.owner} />
  </div>
</details>

{careerData && (
  <details
    style={{
      background: "#111c2d",
      borderRadius: "12px",
      marginBottom: "12px",
      border: "1px solid #334155",
      overflow: "hidden",
    }}
  >
    <summary
      style={{
        padding: "20px",
        color: "#22c55e",
        fontSize: "22px",
        fontWeight: "bold",
        cursor: "pointer",
      }}
    >
      📜 Team History
    </summary>

    <div style={{ padding: "0 20px 20px" }}>

 <div
  style={{
   display: "grid",
   gap: "8px",
   marginBottom: "20px",
  }}
 >
  {careerData.teamNames.map(
   (teamName, index) => (
    <div
     key={index}
     style={{
      background: "#1b2a40",
      padding: "10px",
      borderRadius: "8px",
     }}
    >
     {teamName}
    </div>
   )
  )}
 </div>

 {careerData.lineage.length > 0 && (
  <>
   <h2
    style={{
     color: "#22c55e",
    }}
   >
    🔄 Franchise Lineage
   </h2>

   {careerData.lineage.map(
    (entry, index) => (
     <div
      key={index}
      style={{
       marginBottom: "8px",
       color: "#cbd5e1",
      }}
     >
      {entry}
     </div>
    )
   )}
  </>
 )}
</div>
  </details>
)}

<details
  style={{
    background: "#111c2d",
    borderRadius: "12px",
    marginBottom: "12px",
    border: "1px solid #334155",
    overflow: "hidden",
  }}
>
  <summary
    style={{
      padding: "20px",
      color: "#22c55e",
      fontSize: "22px",
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    ⚔️ Career Head-to-Head
  </summary>

  <div style={{ padding: "0 20px 20px" }}>

 {Object.keys(headToHead || {}).length === 0 ? (
  <div
   style={{
    color: "#94a3b8",
   }}
  >
   Head-to-head records coming soon.
  </div>
) : (
  Object.entries(headToHead)
   .sort(([, a]: any, [, b]: any) => {
    const gamesA = a.wins + a.losses + a.ties;
    const gamesB = b.wins + b.losses + b.ties;

    return gamesB - gamesA;
   })
   .map(([opponent, record]: any) => {
    const opponentNames: Record<string, string> = {
     tim: "Tim",
     danny: "Danny",
     brian: "Brian",
     chris: "Chris",
     matt: "Matt",
     tom: "Tom",
     spencer: "Spencer",
     jason: "Jason",
     nick: "Nick",
     jeff: "Jeff",
     drew: "Drew",
     drewE: "Drew E",
     uncleLyle: "Uncle Lyle",
     ryanEderle: "Ryan Ederle",
     getsy: "Getsy",
     uncleJason: "Uncle Jason",
     eMan: "E-Man",
     michael: "Michael",
    };

    const opponentSlugs: Record<string, string> = {
     drewE: "drew-e",
     uncleLyle: "uncle-lyle",
     ryanEderle: "ryan-ederle",
     uncleJason: "uncle-jason",
     eMan: "e-man",
    };

    const opponentName =
     opponentNames[opponent] ?? opponent;

    const opponentSlug =
     opponentSlugs[opponent] ?? opponent;

    const totalGames =
     record.wins + record.losses + record.ties;

    return (
     <div
      key={opponent}
      style={{
       background: "#1b2a40",
       padding: "14px",
       borderRadius: "8px",
       marginBottom: "10px",
      }}
     >
      <Link
       href={`/franchises/${opponentSlug}`}
       style={{
        color: "#22c55e",
        fontWeight: "bold",
        fontSize: "18px",
        textDecoration: "none",
       }}
      >
       {opponentName} ↗
      </Link>

      <div
       style={{
        color: "#cbd5e1",
        marginTop: "8px",
       }}
      >
       <strong>Regular Season:</strong>{" "}
       {record.wins}-{record.losses}
       {record.ties > 0
        ? `-${record.ties}`
        : ""}
      </div>

      <div
       style={{
        color: "#94a3b8",
        fontSize: "13px",
        marginTop: "4px",
       }}
      >
       {totalGames} regular-season meetings
      </div>

      <div
       style={{
        color: "#facc15",
        marginTop: "8px",
       }}
      >
       <strong>Playoffs:</strong>{" "}
       {record.playoffWins}-{record.playoffLosses}
      </div>
   </div>
    );
   })
 )}
  </div>
</details>

{/* ----------------------------------
    TIM'S ALL-TIME ROSTER
---------------------------------- */}
<details
  style={{
    background: "#111c2d",
    borderRadius: "12px",
    marginBottom: "12px",
    border: "1px solid #334155",
    overflow: "hidden",
  }}
>
  <summary
    style={{
      padding: "20px",
      color: "#facc15",
      fontSize: "22px",
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    ⭐ Top 10 Franchise Legends
  </summary>

  <div style={{ padding: "0 20px 20px" }}>
    <FranchiseLegends
      owner={
        careerKey === "drewE"
          ? "Drew E"
          : careerKey === "uncleLyle"
            ? "Uncle Lyle"
            : careerKey === "ryanEderle"
              ? "Ryan Ederle"
              : careerKey === "uncleJason"
                ? "Uncle Jason"
                : careerKey === "eMan"
                  ? "E-Man"
                  : franchise.owner
      }
    />
  </div>
</details>
      
<details
  style={{
    background: "#111c2d",
    borderRadius: "12px",
    marginBottom: "12px",
    border: "1px solid #334155",
    overflow: "hidden",
  }}
>
  <summary
    style={{
      padding: "20px",
      color: "#22c55e",
      fontSize: "22px",
      fontWeight: "bold",
      cursor: "pointer",
    }}
  >
    📊 All-Time Rosters
  </summary>

  <div style={{ padding: "0 20px 20px" }}>
    <AllTimeRoster
      owner={
        careerKey === "drewE"
          ? "Drew E"
          : careerKey === "uncleLyle"
            ? "Uncle Lyle"
            : careerKey === "ryanEderle"
              ? "Ryan Ederle"
              : careerKey === "uncleJason"
                ? "Uncle Jason"
                : careerKey === "eMan"
                  ? "E-Man"
                  : franchise.owner
      }
    />
  </div>
</details>

</main>
);
}
