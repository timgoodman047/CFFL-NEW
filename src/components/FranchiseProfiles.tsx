import { franchises } from "../data/franchises";
import { allTimeStandings } from "../data/allTimeStandings";
import { getLeague, getLeagueTeams } from "../lib/sleeper";

export default async function FranchiseProfiles() {
  let timRecord = franchises.find(
    (franchise) => franchise.slug === "tim"
  )?.overallRecord ?? "145-106-2";

  const league = await getLeague();

  if (String(league.season) === "2026") {
    const teams = await getLeagueTeams();

    const matchingTeams = teams.filter(
      (team: any) => team.team === "Red Kingdom"
    );

    if (matchingTeams.length === 1) {
      const team = matchingTeams[0];
      const historical = allTimeStandings.tim;

      timRecord =
        `${historical.wins + team.wins}-` +
        `${historical.losses + team.losses}-` +
        `${historical.ties}`;
    }
  }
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
href={`/franchises/${franchise.slug}`}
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
 
Record: {franchise.slug === "tim"
  ? timRecord
  : franchise.overallRecord}
 
<br />
 
Championships: {franchise.championships.length}
 
<br />
 
Playoff Trips: {franchise.playoffTrips}
 
<br />
 
URL: /franchises/{franchise.slug}
</a>
))}
</div>
);
}
