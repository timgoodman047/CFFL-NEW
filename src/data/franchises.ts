import { history } from "./history";
import { allTimeStandings } from "./allTimeStandings";

function buildRecord(ownerKey: keyof typeof allTimeStandings) {
  const stats = allTimeStandings[ownerKey];

  if (!stats) {
    return {
      overallRecord: "0-0",
      winningPct: 0,
      yearsActive: 0,
      runnerUps: [],
    };
  }

  return {
 overallRecord:
 `${stats.wins}-${stats.losses}` +
 (stats.ties ? `-${stats.ties}` : ""),
 winningPct: stats.winPct,
 yearsActive: stats.seasons,
 playoffTrips: stats.playoffTrips,
 runnerUps: Array(stats.runnerUps).fill(0),
};
}

const franchiseData = [
  {
 slug: "tim",
 owner: "Tim",
 name: "Tim",
 championships: [2012, 2017, 2019],
 ...buildRecord("tim"),
 highestScore: 209.2,
 highestPlayoffScore: 194.68,
 moneyWon: "$3300",
 sleeperTeam: "Tim",
 bestFinish: 1,
 notes: "",
 bio: "One of the most successful owners in league history.",
},

  {
 slug: "danny",
 owner: "Danny",
 name: "Danny",
 championships: [2006, 2008, 2013, 2020],
 ...buildRecord("danny"),
 highestScore: 206.96,
 highestPlayoffScore: 180,
 moneyWon: "$4400",
 sleeperTeam: "Danny",
 bestFinish: 1,
 notes: "",
 bio: "Founding-era powerhouse and multi-time champion.",
},

  {
    slug: "nick",
    owner: "Nick",
    name: "Nick",
    championships: [2022, 2023],
    ...buildRecord("nick"),
highestScore: 206.96,
highestPlayoffScore: 175,
moneyWon: "$2200",
sleeperTeam: "Orangeman",
bestFinish: 1,
notes: "",
    bio: "Back-to-back champion and modern dynasty threat.",
  },

  {
    slug: "chris",
    owner: "Chris",
    name: "Chris",
    championships: [2009, 2025],
    ...buildRecord("chris"),
highestScore: 195.94,
highestPlayoffScore: 192.88,
moneyWon: "$2200",
sleeperTeam: "Short Board Champ",
bestFinish: 1,
notes: "",
    bio: "Latest champion and perennial contender.",
  },

{
 slug: "drew",
 owner: "Drew",
 name: "Drew",
 championships: [],
 ...buildRecord("drew"),
 highestScore: 0,
 highestPlayoffScore: 0,
 moneyWon: "$0",
 sleeperTeam: "#4",
 bestFinish: 1,
 notes: "",
 bio: "Won the 2011 championship and later passed the Orangeman lineage to Uncle Lyle.",
},

{
 slug: "brian",
 owner: "Brian",
 name: "Brian",
 championships: [],
 ...buildRecord("brian"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Brian",
 bestFinish: 1,
 notes: "",
 bio: "Two-time champion with over 137 career wins.",
},

{
  slug: "jeff",
  owner: "Jeff",
  name: "Jeff",
  championships: [],
  ...buildRecord("jeff"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Jeff",
  bestFinish: 1,
  notes: "",
  bio: "League champion and longtime member.",
},

{
 slug: "drew-e",
 owner: "Drew E",
 name: "Drew E",
 championships: [2018, 2021],
 ...buildRecord("drewE"),
 highestScore: 0,
 highestPlayoffScore: 0,
 moneyWon: "$0",
 sleeperTeam: "The Mahomies",
 bestFinish: 1,
 notes: "",
 bio: "Won championships in 2018 and 2021 while managing Moose Knuckles and The Mahomies.",
},  
  
{
 slug: "uncle-lyle",
 owner: "Uncle Lyle",
 name: "Uncle Lyle",
 championships: [],
 ...buildRecord("uncleLyle"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Uncle Lyle",
 bestFinish: 1,
 notes: "",
 bio: "Short-tenure owner with one of the best winning percentages in franchise history.",
},

{
  slug: "jason",
  owner: "Jason",
  name: "Jason",
  championships: [],
  ...buildRecord("jason"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Jason",
  bestFinish: 1,
  notes: "",
  bio: "Former league champion and perennial contender.",
},

{
 slug: "getsy",
 owner: "Getsy",
 name: "Getsy",
 championships: [],
 ...buildRecord("getsy"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Getsy",
 bestFinish: 2,
 notes: "",
 bio: "One of the most efficient short-tenure owners in league history.",
},

{
 slug: "ryan-ederle",
 owner: "Ryan Ederle",
 name: "Ryan Ederle",
 championships: [],
 ...buildRecord("ryanEderle"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Ryan Ederle",
 bestFinish: 2,
 notes: "",
 bio: "Short-tenure contender with one of the best winning percentages in league history.",
},

{
 slug: "matt",
 owner: "Matt",
 name: "Matt",
 championships: [],
 ...buildRecord("matt"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Matt",
 bestFinish: 2,
 notes: "",
 bio: "Longtime league member with a championship game appearance.",
},

{
 slug: "tom",
 owner: "Tom",
 name: "Tom",
 championships: [],
 ...buildRecord("tom"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Tom",
 bestFinish: 2,
 notes: "",
 bio: "Longtime league member with multiple championship game appearances.",
},

{
 slug: "team-2",
 owner: "Team 2",
 name: "Team 2",
 championships: [],
 ...buildRecord("team2"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Team 2",
 bestFinish: 0,
 notes: "",
 bio: "Historical CFFL franchise.",
},

{
 slug: "e-man",
 owner: "E-Man",
 name: "E-Man",
 championships: [],
 ...buildRecord("eMan"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "E-Man",
 bestFinish: 0,
 notes: "",
 bio: "Historical CFFL franchise owner.",
},

{
 slug: "spencer",
 owner: "Spencer",
 name: "Spencer",
 championships: [],
 ...buildRecord("spencer"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Spencer",
 bestFinish: 2,
 notes: "",
 bio: "Longtime contender with multiple championship game appearances.",
},

{
 slug: "michael",
 owner: "Michael",
 name: "Michael",
 championships: [],
 ...buildRecord("michael"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Michael",
 bestFinish: 0,
 notes: "",
 bio: "Historical CFFL franchise owner.",
},

{
 slug: "uncle-jason",
 owner: "Uncle Jason",
 name: "Uncle Jason",
 championships: [],
 ...buildRecord("uncleJason"),
highestScore: 0,
highestPlayoffScore: 0,
moneyWon: "$0",
sleeperTeam: "Uncle Jason",
 bestFinish: 0,
 notes: "",
 bio: "Early-era CFFL franchise owner.",
},
  ];

export const franchises = franchiseData.map((franchise) => ({
  ...franchise,
  championships: history
    .filter(
      (season) =>
        season.champion.toLowerCase() ===
        franchise.owner.toLowerCase()
    )
    .map((season) => season.year),
}));
