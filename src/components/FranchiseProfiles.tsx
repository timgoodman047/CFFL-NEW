import { franchises } from "../data/franchises";
import { allTimeStandings } from "../data/allTimeStandings";
import { sleeperOwnerMap } from "../data/sleeperOwnerMap";
import { getLeague, getLeagueTeams } from "../lib/sleeper";

export default async function FranchiseProfiles() {
  const liveRecords: Record<string, string> = {};

  const league = await getLeague();

  if (String(league.season) === "2026") {
    const teams = await getLeagueTeams();

    for (const [ownerKey, sleeperOwnerId] of Object.entries(
      sleeperOwnerMap
    )) {
      const matchingTeams = teams.filter(
        (team: any) =>
          String(team.ownerId) === sleeperOwnerId
      );

      if (matchingTeams.length !== 1) {
        continue;
      }

      const historical =
        allTimeStandings[
          ownerKey as keyof typeof allTimeStandings
        ];

      if (!historical) {
        continue;
      }

      const team = matchingTeams[0];

      const wins =
        historical.wins + Number(team.wins ?? 0);

      const losses =
        historical.losses + Number(team.losses ?? 0);

      const ties = historical.ties;

      liveRecords[ownerKey] =
        `${wins}-${losses}` +
        (ties > 0 ? `-${ties}` : "");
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
 
Record: {
  liveRecords[franchise.slug] ??
  franchise.overallRecord
}

 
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
