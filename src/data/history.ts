const historicalChampions = [
{
year: 2022,
champion: "Nick",
team: "Orangeman",
},
{
year: 2021,
champion: "Drew E",
team: "The Mahomies",
},
{
year: 2020,
champion: "Danny",
team: "Danny",
},
{
year: 2019,
champion: "Tim",
championSlug: "tim",
team: "Chiefs 2020 Champs",
runnerUp: "Danny",
highestScore: 1750.02,
championshipScore: "TBD",
mvp: "Tim",
storyline:
"Tim captured the 2019 championship with Chiefs 2020 Champs.",
pointsLeader: "Tim",
sacko: "Your 2020 Champs",
 
semifinals: [
"TBD",
"TBD",
],
 
thirdPlaceGame:
"The Mahomies finished 3rd",
 
championship:
"Chiefs 2020 Champs def. No Name",
 
awards: [
"Champion: Tim",
"Runner-Up: Danny",
"Third Place: Drew",
],
 
standings: [
"1. Chiefs 2020 Champs (10-3)",
"2. No Name (9-4)",
"3. The Mahomies (6-7)",
"4. Orangeman (7-5-1)",
"5. Luck be a Lady (6-7)",
"6. Lockett Up (6-7)",
"7. Better Than Nuke (6-7)",
"8. Your 2020 Champs (3-10)",
"9. Scoops Ahoy (5-7-1)",
"10. The Biggest Losers (6-7)",
],
 
records: [
"Most Points For: Chiefs 2020 Champs (1750.02)",
"Best Record: Chiefs 2020 Champs (10-3)",
],
 
notes:
"Data imported from Yahoo archive."
},
{
year: 2018,
champion: "Drew E",
team: "Moose Knuckles",
},
{
year: 2017,
champion: "Tim",
team: "Tim",
},
{
year: 2016,
champion: "Brian",
team: "Brian",
},
{
year: 2015,
champion: "Jason",
team: "Jason",
},
{
year: 2014,
champion: "Uncle Lyle",
team: "Orangeman",
},
{
year: 2013,
champion: "Danny",
team: "Danny",
},
{
year: 2012,
champion: "Tim",
team: "Tim",
},
{
year: 2011,
champion: "Drew",
team: "#4",
},
{
year: 2010,
champion: "Brian",
team: "Brian",
},
{
year: 2009,
champion: "Chris",
team: "Chris",
},
{
year: 2008,
champion: "Danny",
team: "Danny",
},
{
year: 2007,
champion: "League Hiatus",
team: "N/A",
storyline:
"No official CFFL season was played in 2007.",
},
{
year: 2006,
champion: "Danny",
championSlug: "danny",
team: "Best Brother 06",
runnerUp: "Brian",
highestScore: 0,
championshipScore: "TBD",
mvp: "Brian",
storyline:
"Brian controlled the 2006 regular season with an 11-3 record and the league's highest point total, but Danny's Best Brother 06 captured the inaugural CFFL championship.",
pointsLeader: "Brian",
sacko: "Matt",

semifinals: [
"Danny advanced to the championship",
"Brian advanced to the championship",
],

thirdPlaceGame:
"Ryan Ederle finished 3rd",

championship:
"Best Brother 06 def. not this year rams",

awards: [
"Champion: Danny",
"Runner-Up: Brian",
"Third Place: Ryan Ederle",
],

standings: [
"1. Danny (Best Brother 06) 7-7",
"2. Brian (not this year rams) 11-3",
"3. Ryan Ederle (ItsGoinDown) 7-7",
"4. Tim (The Main Event) 9-5",
"5. Drew (drewd) 6-8",
"6. Tom (jack meoff) 6-8",
"7. Team 2 (sspbaseball47) 5-9",
"8. Matt (Ramslers) 5-9",
],

records: [
"Most Points For: Brian (12,190)",
"Best Record: Brian (11-3)",
"Most High-Score Weeks: Brian (6)",
],

notes:
"Inaugural CFFL season. Danny won the league's first championship.",
},
].map((season) => ({
runnerUp: "TBD",
highestScore: 0,
championshipScore: "TBD",
mvp: season.champion,
storyline: `${season.champion} won the CFFL Championship.`,
pointsLeader: "TBD",
sacko: "TBD",
semifinals: [],
thirdPlaceGame: "TBD",
championship: "TBD",
awards: [],
standings: [],
records: [],
notes: "Historical season data pending.",
...season,
}));

export const history = [
{
year: 2025,
champion: "Chris",
championSlug: "chris",
team: "Short Board Champ",
runnerUp: "Spencer",
highestScore: 195.94,
championshipScore: "164.2 - 141.5",
mvp: "Chris",
storyline: "Chris captured the championship.",
pointsLeader: "Chris",
sacko: "Matt",
 
semifinals: [
"Chris def. Nick",
"Spencer def. Brian"
],
 
thirdPlaceGame:
"Nick def. Brian",
 
championship:
"Chris def. Spencer 164.2 - 141.5",
 
awards: [
"MVP: Chris",
"Best Draft: Nick",
"Waiver Wizard: Spencer"
],
 
standings: [
"1. Spencer",
"2. Chris",
"3. Nick",
"4. Brian",
"5. Jason",
"6. Tim",
"7. Tom",
"8. Danny",
"9. Jeff",
"10. Matt"
],
 
records: [
"Highest Weekly Score: 195.94",
"Most Points For: Chris",
"Best Record: Spencer"
],
 
notes:
"Chris won the championship after defeating Spencer."
},
 
{
year: 2024,
champion: "Jeff",
championSlug: "jeff",
team: "Link?",
runnerUp: "Chris",
highestScore: 191.22,
championshipScore: "152.8 - 138.9",
mvp: "Jeff",
storyline: "Jeff won his first title.",
pointsLeader: "Spencer",
sacko: "Tom",
 
semifinals: [
"Jeff def. Danny",
"Chris def. Jason"
],
 
thirdPlaceGame:
"Danny def. Jason",
 
championship:
"Jeff def. Chris 152.8 - 138.9",
 
awards: [
"MVP: Jeff",
"Best Draft: Spencer",
"Waiver Wizard: Chris"
],
 
standings: [
"1. Spencer",
"2. Chris",
"3. Jason",
"4. Danny",
"5. Tim",
"6. Nick",
"7. Brian",
"8. Matt",
"9. Jeff",
"10. Tom"
],
 
records: [
"Highest Weekly Score: 191.22",
"Most Points For: Spencer",
"Best Record: Spencer"
],
 
notes:
"Jeff earned his first league championship."
},
 
{
year: 2023,
champion: "Nick",
championSlug: "nick",
team: "Orangeman",
runnerUp: "Spencer",
highestScore: 206.96,
championshipScore: "171.4 - 145.8",
mvp: "Nick",
storyline:
"Nick completed back-to-back championships.",
pointsLeader: "Nick",
sacko: "Matt",
 
semifinals: [
"Nick def. Danny",
"Spencer def. Jason"
],
 
thirdPlaceGame:
"Danny def. Jason",
 
championship:
"Nick def. Spencer 171.4 - 145.8",
 
awards: [
"MVP: Nick",
"Best Draft: Nick",
"Waiver Wizard: Jason"
],
 
standings: [
"1. Nick",
"2. Spencer",
"3. Danny",
"4. Jason",
"5. Tim",
"6. Tom",
"7. Chris",
"8. Brian",
"9. Jeff",
"10. Matt"
],
 
records: [
"Highest Weekly Score: 206.96",
"Most Points For: Nick",
"Best Record: Nick"
],
 
notes:
"Nick secured consecutive championships."
},
 
...historicalChampions,
].sort((a, b) => b.year - a.year);
