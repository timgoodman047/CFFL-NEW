import { franchises } from "../data/franchises";
import { getCareerStats, getCareerKey } from "../lib/careerStats";

export default async function FranchiseProfiles() {
const careerStats = await getCareerStats();

return (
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
👤 Franchise Profiles
</h2>
 
{franchises.map((franchise) => (
<a
key={franchise.slug}
href={`/franchise/${franchise.slug}`}
style={{
background: "#1b2a40",
padding: "12px",
borderRadius: "8px",
marginBottom: "10px",
cursor: "pointer",
display: "block",
textDecoration: "none",
color: "inherit",
}}
>
<strong>{franchise.owner}</strong>
 
<br />
 
Record: {(() => {
  const careerKey = getCareerKey(franchise.slug);
  const stats = careerStats[careerKey];

  if (!stats) {
    return franchise.overallRecord;
  }

  return (
    `${stats.wins}-${stats.losses}` +
    (stats.ties > 0 ? `-${stats.ties}` : "")
  );
})()}
 
<br />
 
Championships: {franchise.championships.length}
 
<br />
 
Playoff Trips: {franchise.playoffTrips}
 
<br />
 
URL: /franchise/{franchise.slug}
</a>
))}
</div>
);
}
