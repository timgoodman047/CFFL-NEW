import {
getCurrentWeek,
getTransactions,
getUsers,
getRosters,
getPlayers,
} from "../../lib/sleeper";

import { trades2025 } from "../../data/trades2025";
 
export default async function TransactionsPage({
 searchParams,
}: {
 searchParams?: Promise<{
  season?: string;
 }>;
}) {
const params = await searchParams;

const season =
 params?.season ?? "2026";

const currentWeek =
 await getCurrentWeek();
 
const allTransactions = [];
 
for (let week = 1; week <= currentWeek; week++) {
const weeklyTransactions =
await getTransactions(week);
 
allTransactions.push(...weeklyTransactions);
}
allTransactions.sort(
(a: any, b: any) =>
b.created - a.created
);
 
const users =
await getUsers();
 
const rosters =
await getRosters();
 
const players =
await getPlayers();

const rosterMap = new Map();

rosters.forEach((roster: any) => {
const owner = users.find(
(u: any) =>
u.user_id === roster.owner_id
);
 
rosterMap.set(
roster.roster_id,
owner?.display_name || "Unknown"
);
});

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
marginBottom: "24px",
}}
>
📋 League Transactions
</h1>

<div
style={{
display: "flex",
gap: "12px",
marginBottom: "24px",
}}
>
<a
href="/transactions?season=2026"
style={{
padding: "10px 16px",
borderRadius: "8px",
textDecoration: "none",
background:
 season === "2026"
  ? "#22c55e"
  : "#111c2d",
color:
 season === "2026"
  ? "#000"
  : "#fff",
fontWeight: "bold",
}}
>
2026 Live
</a>

<a
href="/transactions?season=2025"
style={{
padding: "10px 16px",
borderRadius: "8px",
textDecoration: "none",
background:
 season === "2025"
  ? "#22c55e"
  : "#111c2d",
color:
 season === "2025"
  ? "#000"
  : "#fff",
fontWeight: "bold",
}}
>
2025 Trades
</a>
</div>

{season === "2025" && (
<div
style={{
background: "#111c2d",
padding: "20px",
borderRadius: "12px",
marginBottom: "24px",
}}
>
<h2 style={{ color: "#facc15", marginTop: 0 }}>
📚 2025 Trade Archive
</h2>

{trades2025.map((trade, idx) => (
<div
key={idx}
style={{
borderTop: idx === 0 ? "none" : "1px solid #334155",
paddingTop: idx === 0 ? 0 : "16px",
marginTop: idx === 0 ? 0 : "16px",
}}
>
<div
style={{
color: "#22c55e",
fontWeight: "bold",
marginBottom: "8px",
}}
>
Week {trade.week}
</div>

<div
style={{
color: "#facc15",
fontWeight: "bold",
marginBottom: "12px",
}}
>
{trade.sideA.owner} ↔ {trade.sideB.owner}
</div>

<div style={{ marginBottom: "10px" }}>
<div
style={{
color: "#22c55e",
fontWeight: "bold",
marginBottom: "4px",
}}
>
{trade.sideA.owner} received
</div>

{trade.sideA.received.map(
(asset: string, assetIdx: number) => (
<div
key={assetIdx}
style={{ color: "#cbd5e1" }}
>
• {asset}
</div>
)
)}
</div>

<div>
<div
style={{
color: "#22c55e",
fontWeight: "bold",
marginBottom: "4px",
}}
>
{trade.sideB.owner} received
</div>

{trade.sideB.received.map(
(asset: string, assetIdx: number) => (
<div
key={assetIdx}
style={{ color: "#cbd5e1" }}
>
• {asset}
</div>
)
)}
</div>
</div>
))}
</div>
)}

{season === "2026" &&
 (allTransactions.length === 0 ? (
<div
style={{
background: "#111c2d",
padding: "20px",
borderRadius: "12px",
}}
>
No transactions found.
</div>
) : (
allTransactions.map(
(transaction: any) => {
const creator =
users.find(
(user: any) =>
user.user_id ===
transaction.creator
);
 
if (transaction.type === "trade") {
console.log(
JSON.stringify(
transaction,
null,
2
)
);
}
 
return (
<div
key={
transaction.transaction_id
}
style={{
background:
"#111c2d",
padding: "20px",
borderRadius:
"12px",
marginBottom:
"16px",
}}
>
<h2
style={{
color: "#22c55e",
marginTop: 0,
}}
>
{transaction.type?.toUpperCase()}
</h2>
 
<div
style={{
color: "#94a3b8",
marginBottom: "12px",
}}
>
By{" "}
{creator?.display_name ??
"Unknown"}
</div>
 
{transaction.type === "trade" && (
<div
style={{
marginBottom: "12px",
color: "#facc15",
}}
>
Trade Between:{" "}

{transaction.roster_ids
?.map(
(rosterId: number) =>
rosterMap.get(rosterId)
)
.join(" ↔ ")}
</div>
)}

{transaction.type === "trade" &&
transaction.draft_picks?.length > 0 && (
<div
style={{
marginBottom: "12px",
color: "#94a3b8",
}}
>
<strong>Draft Picks:</strong>

{transaction.draft_picks.map(
(pick: any, idx: number) => (
<div key={idx}>
🏈 {pick.season} Round {pick.round}
{" → "}
{rosterMap.get(pick.owner_id)}
</div>
)
)}
</div>
)}

<div
style={{
fontSize: "12px",
color: "#64748b",
}}
>
{new Date(
transaction.created
).toLocaleString()}
</div>
 
<div>
{transaction.adds &&
Object.entries(
transaction.adds
).map(
([playerId, rosterId]) => {
const player =
players[playerId];
 
return (
<div
key={playerId}
style={{
marginBottom: "8px",
}}
>
🟢{" "}
<strong>
{player?.full_name ||
playerId}
</strong>
{" → "}
{rosterMap.get(
Number(rosterId)
)}
</div>
);
}
)}
 
{transaction.type !== "trade" &&
transaction.drops &&
Object.keys(
transaction.drops
).map((playerId) => {
const player =
players[playerId];
 
return (
<div
key={playerId}
style={{
marginBottom: "8px",
}}
>
🔴 Dropped{" "}
<strong>
{player?.full_name ||
playerId}
</strong>
</div>
);
})}
</div>
</div>
);
}
)
))
}
</main>
);
}
