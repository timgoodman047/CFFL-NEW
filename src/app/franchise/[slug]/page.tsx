import { franchises } from "../../../data/franchises";
import { ownerCareerData } from "../../../data/ownerCareerData";
import { headToHeadRecords } from "../../../data/headToHeadRecords";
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

const careerKeyMap = {
 "drew-e": "drewE",
 "uncle-lyle": "uncleLyle",
 "ryan-ederle": "ryanEderle",
 "uncle-jason": "uncleJason",
 "e-man": "eMan",
};

const careerKey =
 careerKeyMap[
  franchise.slug as keyof typeof careerKeyMap
 ] ?? franchise.slug;

const careerData =
 ownerCareerData[
  careerKey as keyof typeof ownerCareerData
 ];

const headToHead =
 headToHeadRecords[
  franchise.slug as keyof typeof headToHeadRecords
 ];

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
          Trophy Case
        </h2>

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

{careerData && (
<div
 style={{
 background: "#111c2d",
 padding: "20px",
 borderRadius: "12px",
 marginTop: "20px",
 }}
>
 <h2
  style={{
   color: "#22c55e",
  }}
 >
  📜 Team History
 </h2>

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
)}

<div
 style={{
  background: "#111c2d",
  padding: "20px",
  borderRadius: "12px",
  marginTop: "20px",
 }}
>
 <h2
  style={{
   color: "#22c55e",
  }}
 >
  ⚔️ Career Head-to-Head
 </h2>

 {Object.keys(headToHead || {}).length === 0 ? (
  <div
   style={{
    color: "#94a3b8",
   }}
  >
   Head-to-head records coming soon.
  </div>
) : (
  Object.entries(headToHead).map(
   ([opponent, record]: any) => (
    <div
     key={opponent}
     style={{
      background: "#1b2a40",
      padding: "12px",
      borderRadius: "8px",
      marginBottom: "8px",
     }}
    >
     <div
      style={{
       fontWeight: "bold",
       color: "#22c55e",
      }}
     >
      {opponent}
     </div>

     <div>
      Regular Season:
      {" "}
      {record.wins}-{record.losses}
      {record.ties > 0
       ? `-${record.ties}`
       : ""}
     </div>

     <div>
      Playoffs:
      {" "}
      {record.playoffWins}-{record.playoffLosses}
     </div>
    </div>
   )
  )
 )} 
</div>

 </main>
);
}
