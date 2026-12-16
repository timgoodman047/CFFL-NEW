export type SeasonStanding = {
  rank: number;
  owner: string;
  team: string;
  wins: number;
  losses: number;
  ties: number;
  pointsFor: number;
  playoffSeed?: number | null;
};

export const seasonStandings: Record<
  number,
  SeasonStanding[]
> = {
  2006: [
    { rank: 1, owner: "Danny", team: "Best Brother 06", wins: 7, losses: 7, ties: 0, pointsFor: 9971, playoffSeed: 3 },
    { rank: 2, owner: "Brian", team: "not this year rams", wins: 11, losses: 3, ties: 0, pointsFor: 12190, playoffSeed: 1 },
    { rank: 3, owner: "Ryan Ederle", team: "ItsGoinDown", wins: 7, losses: 7, ties: 0, pointsFor: 9776, playoffSeed: 4 },
    { rank: 4, owner: "Tim", team: "The Main Event", wins: 9, losses: 5, ties: 0, pointsFor: 11006, playoffSeed: 2 },
    { rank: 5, owner: "Drew", team: "drewd", wins: 6, losses: 8, ties: 0, pointsFor: 9379, playoffSeed: null },
    { rank: 6, owner: "Tom", team: "jack meoff", wins: 6, losses: 8, ties: 0, pointsFor: 8926, playoffSeed: null },
    { rank: 7, owner: "Team 2", team: "sspbaseball47", wins: 5, losses: 9, ties: 0, pointsFor: 9239, playoffSeed: null },
    { rank: 8, owner: "Matt", team: "Ramslers", wins: 5, losses: 9, ties: 0, pointsFor: 8329, playoffSeed: null },
  ],

  2008: [
    { rank: 1, owner: "Danny", team: "Smoke You Linehan", wins: 7, losses: 6, ties: 0, pointsFor: 1218, playoffSeed: 4 },
    { rank: 2, owner: "Ryan Ederle", team: "MIZZOU", wins: 6, losses: 6, ties: 1, pointsFor: 1162, playoffSeed: 6 },
    { rank: 3, owner: "Tim", team: "Reggie's Bush", wins: 10, losses: 3, ties: 0, pointsFor: 1241, playoffSeed: 1 },
    { rank: 4, owner: "Tom", team: "Rowin down the river", wins: 8, losses: 5, ties: 0, pointsFor: 1254, playoffSeed: 2 },
    { rank: 5, owner: "Brian", team: "MT (Michael Turner)", wins: 7, losses: 5, ties: 1, pointsFor: 1222, playoffSeed: 3 },
    { rank: 6, owner: "Drew", team: "#4", wins: 7, losses: 6, ties: 0, pointsFor: 1123, playoffSeed: 5 },
    { rank: 7, owner: "Spencer", team: "Livin on a Prayer", wins: 6, losses: 7, ties: 0, pointsFor: 1103, playoffSeed: null },
    { rank: 8, owner: "Matt", team: "Colts in 08", wins: 5, losses: 8, ties: 0, pointsFor: 1047, playoffSeed: null },
    { rank: 9, owner: "Chris", team: "Yadi's Team", wins: 5, losses: 8, ties: 0, pointsFor: 954, playoffSeed: null },
    { rank: 10, owner: "Michael", team: "TheSidewaysRaindrops", wins: 3, losses: 10, ties: 0, pointsFor: 874, playoffSeed: null },
  ],

  2009: [
    { rank: 1, owner: "Chris", team: "Yadi's Team", wins: 6, losses: 7, ties: 0, pointsFor: 1344, playoffSeed: 6 },
    { rank: 2, owner: "Ryan Ederle", team: "DaBoobs", wins: 12, losses: 1, ties: 0, pointsFor: 1491, playoffSeed: 1 },
    { rank: 3, owner: "Tim", team: "Fuck Tebow", wins: 9, losses: 4, ties: 0, pointsFor: 1496, playoffSeed: 2 },
    { rank: 4, owner: "Danny", team: "The Commish", wins: 9, losses: 4, ties: 0, pointsFor: 1400, playoffSeed: 4 },
    { rank: 5, owner: "Tom", team: "*The Replacements", wins: 6, losses: 7, ties: 0, pointsFor: 1366, playoffSeed: 5 },
    { rank: 6, owner: "Drew", team: "#4", wins: 9, losses: 4, ties: 0, pointsFor: 1403, playoffSeed: 3 },
    { rank: 7, owner: "Brian", team: "The Comeback Kids", wins: 5, losses: 8, ties: 0, pointsFor: 1239, playoffSeed: null },
    { rank: 8, owner: "Michael", team: "thesteelcurtain", wins: 4, losses: 9, ties: 0, pointsFor: 1125, playoffSeed: null },
    { rank: 9, owner: "Matt", team: "Slaton On Thin Ice", wins: 3, losses: 10, ties: 0, pointsFor: 1275, playoffSeed: null },
    { rank: 10, owner: "Spencer", team: "The Rams", wins: 2, losses: 11, ties: 0, pointsFor: 1194, playoffSeed: null },
  ],

  2010: [
    { rank: 1, owner: "Brian", team: "Go Team!", wins: 6, losses: 7, ties: 0, pointsFor: 1330, playoffSeed: 6 },
    { rank: 2, owner: "Getsy", team: "GetsysGoons", wins: 9, losses: 4, ties: 0, pointsFor: 1586, playoffSeed: 1 },
    { rank: 3, owner: "Ryan Ederle", team: "DaBear", wins: 9, losses: 4, ties: 0, pointsFor: 1499, playoffSeed: 2 },
    { rank: 4, owner: "Tom", team: "Callahan Auto Parts", wins: 7, losses: 6, ties: 0, pointsFor: 1298, playoffSeed: 5 },
    { rank: 5, owner: "Tim", team: "TD's 'N Beer", wins: 8, losses: 5, ties: 0, pointsFor: 1316, playoffSeed: 4 },
    { rank: 6, owner: "Matt", team: "Bradford's Bunch", wins: 9, losses: 4, ties: 0, pointsFor: 1436, playoffSeed: 3 },
    { rank: 7, owner: "Danny", team: "Dayman", wins: 5, losses: 8, ties: 0, pointsFor: 1189, playoffSeed: null },
    { rank: 8, owner: "Chris", team: "Yadi's Team", wins: 4, losses: 9, ties: 0, pointsFor: 1337, playoffSeed: null },
    { rank: 9, owner: "Drew", team: "#4", wins: 4, losses: 9, ties: 0, pointsFor: 1172, playoffSeed: null },
    { rank: 10, owner: "Spencer", team: "Sam Walkingstick", wins: 4, losses: 9, ties: 0, pointsFor: 1262, playoffSeed: null },
  ],

  2011: [
    { rank: 1, owner: "Drew", team: "#4", wins: 5, losses: 8, ties: 0, pointsFor: 1609, playoffSeed: 6 },
    { rank: 2, owner: "Tom", team: "2 Mannings 1 bowl", wins: 6, losses: 7, ties: 0, pointsFor: 1379, playoffSeed: 5 },
    { rank: 3, owner: "Getsy", team: "CecilShortsOwnsYou", wins: 12, losses: 1, ties: 0, pointsFor: 1738, playoffSeed: 1 },
    { rank: 4, owner: "Danny", team: "Annie's Boobs", wins: 9, losses: 4, ties: 0, pointsFor: 1407, playoffSeed: 2 },
    { rank: 5, owner: "Jason", team: "Rodgers Rabbit", wins: 8, losses: 5, ties: 0, pointsFor: 1429, playoffSeed: 3 },
    { rank: 6, owner: "Tim", team: "Carmenjello", wins: 6, losses: 7, ties: 0, pointsFor: 1431, playoffSeed: 4 },
    { rank: 7, owner: "Spencer", team: "Vinegar Strokes", wins: 5, losses: 8, ties: 0, pointsFor: 1436, playoffSeed: null },
    { rank: 8, owner: "Brian", team: "Kiss the Baby", wins: 5, losses: 8, ties: 0, pointsFor: 1191, playoffSeed: null },
    { rank: 9, owner: "Matt", team: "Amendola Billz Y'all", wins: 4, losses: 9, ties: 0, pointsFor: 1418, playoffSeed: null },
    { rank: 10, owner: "Chris", team: "Yadi's Team", wins: 5, losses: 8, ties: 0, pointsFor: 1291, playoffSeed: null },
  ],

  2012: [
    { rank: 1, owner: "Tim", team: "IsaiahPeadTheBed", wins: 8, losses: 5, ties: 0, pointsFor: 1040, playoffSeed: 3 },
    { rank: 2, owner: "Getsy", team: "Cecil'sNewShorts", wins: 10, losses: 3, ties: 0, pointsFor: 1270, playoffSeed: 1 },
    { rank: 3, owner: "Matt", team: "Amendola Billz Y'all", wins: 7, losses: 6, ties: 0, pointsFor: 986, playoffSeed: 5 },
    { rank: 4, owner: "Chris", team: "Yadi's Team", wins: 8, losses: 5, ties: 0, pointsFor: 1087, playoffSeed: 2 },
    { rank: 5, owner: "Tom", team: "Sparta", wins: 7, losses: 6, ties: 0, pointsFor: 875, playoffSeed: 6 },
    { rank: 6, owner: "Brian", team: "Commish", wins: 8, losses: 5, ties: 0, pointsFor: 1019, playoffSeed: 4 },
    { rank: 7, owner: "Uncle Lyle", team: "realman", wins: 5, losses: 8, ties: 0, pointsFor: 963, playoffSeed: null },
    { rank: 8, owner: "Danny", team: "Ya Heard With Perd", wins: 4, losses: 9, ties: 0, pointsFor: 825, playoffSeed: null },
    { rank: 9, owner: "Spencer", team: "The Fear Boners", wins: 4, losses: 9, ties: 0, pointsFor: 811, playoffSeed: null },
    { rank: 10, owner: "Jason", team: "Angry Bowel Syndrome", wins: 4, losses: 9, ties: 0, pointsFor: 900, playoffSeed: null },
  ],

  2013: [
    { rank: 1, owner: "Danny", team: "Heisenberg", wins: 7, losses: 6, ties: 0, pointsFor: 1291, playoffSeed: 4 },
    { rank: 2, owner: "Matt", team: "This is bullshit!", wins: 6, losses: 7, ties: 0, pointsFor: 1203, playoffSeed: 6 },
    { rank: 3, owner: "Brian", team: "Manning of Steel", wins: 9, losses: 4, ties: 0, pointsFor: 1322, playoffSeed: 2 },
    { rank: 4, owner: "Getsy", team: "ShartShorts", wins: 10, losses: 3, ties: 0, pointsFor: 1378, playoffSeed: 1 },
    { rank: 5, owner: "Spencer", team: "Mr McGibblets", wins: 7, losses: 6, ties: 0, pointsFor: 1236, playoffSeed: 5 },
    { rank: 6, owner: "Jason", team: "Kegel the Elf", wins: 8, losses: 5, ties: 0, pointsFor: 1128, playoffSeed: 3 },
    { rank: 7, owner: "Tim", team: "Best 9th Place Team!", wins: 4, losses: 9, ties: 0, pointsFor: 1122, playoffSeed: null },
    { rank: 8, owner: "Uncle Lyle", team: "realman", wins: 4, losses: 9, ties: 0, pointsFor: 1001, playoffSeed: null },
    { rank: 9, owner: "Tom", team: "my 1st time here", wins: 5, losses: 8, ties: 0, pointsFor: 965, playoffSeed: null },
    { rank: 10, owner: "Chris", team: "(╯°□°）╯︵ ┻━┻", wins: 5, losses: 8, ties: 0, pointsFor: 1046, playoffSeed: null },
  ],

  2014: [
    { rank: 1, owner: "Uncle Lyle", team: "Orangeman", wins: 8, losses: 5, ties: 0, pointsFor: 1272, playoffSeed: 4 },
    { rank: 2, owner: "Chris", team: "(╯°□°）╯︵ ┻━┻", wins: 9, losses: 4, ties: 0, pointsFor: 1216, playoffSeed: 2 },
    { rank: 3, owner: "Brian", team: "Beats by Ray", wins: 7, losses: 6, ties: 0, pointsFor: 1284, playoffSeed: 6 },
    { rank: 4, owner: "Danny", team: "Leauge Champ", wins: 10, losses: 3, ties: 0, pointsFor: 1416, playoffSeed: 1 },
    { rank: 5, owner: "Tom", team: "Rampage @ Chief Zee", wins: 8, losses: 5, ties: 0, pointsFor: 1126, playoffSeed: 5 },
    { rank: 6, owner: "Spencer", team: "Breaston plants", wins: 8, losses: 5, ties: 0, pointsFor: 1290, playoffSeed: 3 },
    { rank: 7, owner: "Jason", team: "Greenman", wins: 5, losses: 8, ties: 0, pointsFor: 1083, playoffSeed: null },
    { rank: 8, owner: "Tim", team: "Going 4 Consolation", wins: 4, losses: 9, ties: 0, pointsFor: 1063, playoffSeed: null },
    { rank: 9, owner: "Uncle Jason", team: "JoffreyJockItch", wins: 4, losses: 9, ties: 0, pointsFor: 963, playoffSeed: null },
    { rank: 10, owner: "Matt", team: "Fucking Ridiculous", wins: 2, losses: 11, ties: 0, pointsFor: 1016, playoffSeed: null },
  ],

  2015: [
    { rank: 1, owner: "Jason", team: "No Name", wins: 6, losses: 7, ties: 0, pointsFor: 1095, playoffSeed: 6 },
    { rank: 2, owner: "Danny", team: "The Fourth Awakens", wins: 9, losses: 3, ties: 1, pointsFor: 1192, playoffSeed: 1 },
    { rank: 3, owner: "Brian", team: "LA Rams", wins: 9, losses: 4, ties: 0, pointsFor: 1278, playoffSeed: 2 },
    { rank: 4, owner: "Matt", team: "No Good Charles", wins: 7, losses: 6, ties: 0, pointsFor: 956, playoffSeed: 4 },
    { rank: 5, owner: "Chris", team: "A.A. Ron", wins: 6, losses: 7, ties: 0, pointsFor: 1160, playoffSeed: 5 },
    { rank: 6, owner: "Tim", team: "Dominic's T-Ravs", wins: 8, losses: 4, ties: 1, pointsFor: 1252, playoffSeed: 3 },
    { rank: 7, owner: "Spencer", team: "Breaston plants", wins: 4, losses: 9, ties: 0, pointsFor: 1215, playoffSeed: null },
    { rank: 8, owner: "Uncle Jason", team: "Mike Honcho Spread", wins: 5, losses: 8, ties: 0, pointsFor: 1025, playoffSeed: null },
    { rank: 9, owner: "Uncle Lyle", team: "Orangeman", wins: 5, losses: 8, ties: 0, pointsFor: 1099, playoffSeed: null },
    { rank: 10, owner: "Tom", team: "Dougie Spoons", wins: 5, losses: 8, ties: 0, pointsFor: 1069, playoffSeed: null },
  ],

  2016: [
    { rank: 1, owner: "Brian", team: "Las Vegas Raiders", wins: 10, losses: 3, ties: 0, pointsFor: 1276, playoffSeed: 1 },
    { rank: 2, owner: "Jason", team: "No Name", wins: 7, losses: 5, ties: 1, pointsFor: 1237, playoffSeed: 3 },
    { rank: 3, owner: "Tim", team: "Papa's John", wins: 7, losses: 6, ties: 0, pointsFor: 1293, playoffSeed: 4 },
    { rank: 4, owner: "Matt", team: "Big Dog HatestheNFL", wins: 8, losses: 5, ties: 0, pointsFor: 1209, playoffSeed: 2 },
    { rank: 5, owner: "Danny", team: "Mr. Manager", wins: 7, losses: 6, ties: 0, pointsFor: 1009, playoffSeed: 5 },
    { rank: 6, owner: "Uncle Lyle", team: "Orangeman", wins: 6, losses: 7, ties: 0, pointsFor: 1003, playoffSeed: 6 },
    { rank: 7, owner: "Tom", team: "DreadsOutForHarambe", wins: 5, losses: 8, ties: 0, pointsFor: 1250, playoffSeed: null },
    { rank: 8, owner: "Chris", team: "Newton's 4th Law", wins: 4, losses: 9, ties: 0, pointsFor: 1188, playoffSeed: null },
    { rank: 9, owner: "Spencer", team: "Breaston plants", wins: 5, losses: 8, ties: 0, pointsFor: 1107, playoffSeed: null },
    { rank: 10, owner: "E-Man", team: "Henry Rowengartner", wins: 5, losses: 7, ties: 1, pointsFor: 1105, playoffSeed: null },
  ],

  2017: [
    { rank: 1, owner: "Tim", team: "The Champ", wins: 10, losses: 3, ties: 0, pointsFor: 1215, playoffSeed: 1 },
    { rank: 2, owner: "Drew E", team: "Moose Knuckles", wins: 6, losses: 6, ties: 1, pointsFor: 1069, playoffSeed: 6 },
    { rank: 3, owner: "Uncle Lyle", team: "Orangeman", wins: 9, losses: 3, ties: 1, pointsFor: 1094, playoffSeed: 2 },
    { rank: 4, owner: "Matt", team: "Fucking Clown Shoes", wins: 7, losses: 6, ties: 0, pointsFor: 1049, playoffSeed: 5 },
    { rank: 5, owner: "Danny", team: "I'm Done", wins: 7, losses: 4, ties: 2, pointsFor: 965, playoffSeed: 4 },
    { rank: 6, owner: "Brian", team: "Las Vegas Raiders", wins: 8, losses: 5, ties: 0, pointsFor: 1184, playoffSeed: 3 },
    { rank: 7, owner: "Jason", team: "No Name", wins: 5, losses: 8, ties: 0, pointsFor: 1080, playoffSeed: null },
    { rank: 8, owner: "Tom", team: "VanDownByTheRivers", wins: 2, losses: 10, ties: 1, pointsFor: 1003, playoffSeed: null },
    { rank: 9, owner: "Chris", team: "Hyde Ya Kids", wins: 2, losses: 9, ties: 2, pointsFor: 889, playoffSeed: null },
    { rank: 10, owner: "Spencer", team: "Breaston plants", wins: 5, losses: 7, ties: 1, pointsFor: 985, playoffSeed: null },
  ],

  2018: [
    { rank: 1, owner: "Drew E", team: "Moose Knuckles", wins: 9, losses: 4, ties: 0, pointsFor: 1428, playoffSeed: 1 },
    { rank: 2, owner: "Tom", team: "BarkleyPremierLeague", wins: 8, losses: 5, ties: 0, pointsFor: 1422, playoffSeed: 2 },
    { rank: 3, owner: "Spencer", team: "Team 4", wins: 7, losses: 6, ties: 0, pointsFor: 1228, playoffSeed: 5 },
    { rank: 4, owner: "Nick", team: "Orangeman", wins: 8, losses: 5, ties: 0, pointsFor: 1325, playoffSeed: 3 },
    { rank: 5, owner: "Jason", team: "No Name", wins: 6, losses: 7, ties: 0, pointsFor: 1257, playoffSeed: 6 },
    { rank: 6, owner: "Matt", team: "Fucking Jesse James", wins: 8, losses: 5, ties: 0, pointsFor: 1274, playoffSeed: 4 },
    { rank: 7, owner: "Danny", team: "Dez's Career", wins: 5, losses: 8, ties: 0, pointsFor: 1161, playoffSeed: null },
    { rank: 8, owner: "Chris", team: "Super Green", wins: 5, losses: 7, ties: 1, pointsFor: 1213, playoffSeed: null },
    { rank: 9, owner: "Tim", team: "The Champ", wins: 4, losses: 8, ties: 1, pointsFor: 1072, playoffSeed: null },
    { rank: 10, owner: "Brian", team: "Las Vegas Raiders", wins: 4, losses: 9, ties: 0, pointsFor: 1036, playoffSeed: null },
  ],

  2019: [
    { rank: 1, owner: "Tim", team: "Chiefs 2020 Champs", wins: 10, losses: 3, ties: 0, pointsFor: 1750.02, playoffSeed: 1 },
    { rank: 2, owner: "Jason", team: "No Name", wins: 9, losses: 4, ties: 0, pointsFor: 1603.14, playoffSeed: 2 },
    { rank: 3, owner: "Drew E", team: "The Mahomies", wins: 6, losses: 7, ties: 0, pointsFor: 1441.94, playoffSeed: 5 },
    { rank: 4, owner: "Nick", team: "Orangeman", wins: 7, losses: 5, ties: 1, pointsFor: 1547.34, playoffSeed: 3 },
    { rank: 5, owner: "Spencer", team: "Luck be a Lady", wins: 6, losses: 7, ties: 0, pointsFor: 1395.80, playoffSeed: 6 },
    { rank: 6, owner: "Chris", team: "Lockett Up", wins: 6, losses: 7, ties: 0, pointsFor: 1444.28, playoffSeed: 4 },
    { rank: 7, owner: "Matt", team: "Better Than Nuke", wins: 6, losses: 7, ties: 0, pointsFor: 1310.32, playoffSeed: null },
    { rank: 8, owner: "Brian", team: "Your 2020 Champs", wins: 3, losses: 10, ties: 0, pointsFor: 1454.90, playoffSeed: null },
    { rank: 9, owner: "Danny", team: "Scoops Ahoy", wins: 5, losses: 7, ties: 1, pointsFor: 1597.42, playoffSeed: null },
    { rank: 10, owner: "Tom", team: "The Biggest Losers", wins: 6, losses: 7, ties: 0, pointsFor: 1360.38, playoffSeed: null },
  ],

  2020: [
    { rank: 1, owner: "Danny", team: "Office S4E09 13m56s", wins: 9, losses: 4, ties: 0, pointsFor: 1805.50, playoffSeed: 2 },
    { rank: 2, owner: "Jason", team: "No Name", wins: 7, losses: 6, ties: 0, pointsFor: 1479.26, playoffSeed: 4 },
    { rank: 3, owner: "Tom", team: "New baby luck", wins: 10, losses: 3, ties: 0, pointsFor: 1710.20, playoffSeed: 1 },
    { rank: 4, owner: "Matt", team: "Fuck You KylerMurray", wins: 6, losses: 7, ties: 0, pointsFor: 1469.30, playoffSeed: 6 },
    { rank: 5, owner: "Tim", team: "CookVid-19", wins: 9, losses: 4, ties: 0, pointsFor: 1603.24, playoffSeed: 3 },
    { rank: 6, owner: "Drew E", team: "The Mahomies", wins: 6, losses: 7, ties: 0, pointsFor: 1546.78, playoffSeed: 5 },
    { rank: 7, owner: "Brian", team: "Your 2020 Champs", wins: 5, losses: 8, ties: 0, pointsFor: 1361.10, playoffSeed: null },
    { rank: 8, owner: "Spencer", team: "Tanking for Trevor", wins: 3, losses: 10, ties: 0, pointsFor: 1235.50, playoffSeed: null },
    { rank: 9, owner: "Chris", team: "Lockett Up", wins: 5, losses: 8, ties: 0, pointsFor: 1419.22, playoffSeed: null },
    { rank: 10, owner: "Nick", team: "Orangeman", wins: 5, losses: 8, ties: 0, pointsFor: 1439.64, playoffSeed: null },
  ],

  2021: [
    { rank: 1, owner: "Drew E", team: "The Mahomies", wins: 7, losses: 6, ties: 1, pointsFor: 1511.70, playoffSeed: 4 },
    { rank: 2, owner: "Brian", team: "THE GREATEST SHOW ON TURF", wins: 6, losses: 8, ties: 0, pointsFor: 1761.34, playoffSeed: 6 },
    { rank: 3, owner: "Chris", team: "Lockett Up", wins: 9, losses: 5, ties: 0, pointsFor: 1847.70, playoffSeed: 1 },
    { rank: 4, owner: "Jeff", team: "Tom's Tears", wins: 9, losses: 5, ties: 0, pointsFor: 1697.60, playoffSeed: 2 },
    { rank: 5, owner: "Tim", team: "CookVid-19", wins: 8, losses: 6, ties: 0, pointsFor: 1750.74, playoffSeed: 3 },
    { rank: 6, owner: "Danny", team: "Fantasy Football Loki", wins: 7, losses: 7, ties: 0, pointsFor: 1620.84, playoffSeed: 5 },
    { rank: 7, owner: "Nick", team: "Orangeman", wins: 7, losses: 7, ties: 0, pointsFor: 1526.04, playoffSeed: null },
    { rank: 8, owner: "Jason", team: "No Name", wins: 5, losses: 8, ties: 1, pointsFor: 1652.46, playoffSeed: null },
    { rank: 9, owner: "Spencer", team: "Word Police", wins: 6, losses: 8, ties: 0, pointsFor: 1511.70, playoffSeed: null },
    { rank: 10, owner: "Matt", team: "Philip Rivers Sucks", wins: 5, losses: 9, ties: 0, pointsFor: 1503.88, playoffSeed: null },
  ],

  2022: [
    { rank: 1, owner: "Nick", team: "Orangeman", wins: 8, losses: 6, ties: 0, pointsFor: 1801.30, playoffSeed: 3 },
    { rank: 2, owner: "Jeff", team: "Drew's Tears", wins: 10, losses: 4, ties: 0, pointsFor: 1975.72, playoffSeed: 1 },
    { rank: 3, owner: "Tom", team: "Jonesin for Younghoes", wins: 7, losses: 7, ties: 0, pointsFor: 1847.18, playoffSeed: 5 },
    { rank: 4, owner: "Danny", team: "Vecna's 4th Victim", wins: 9, losses: 5, ties: 0, pointsFor: 1700.84, playoffSeed: 2 },
    { rank: 5, owner: "Matt", team: "I Fucking Hate FantasyFootball", wins: 8, losses: 6, ties: 0, pointsFor: 1600.14, playoffSeed: 4 },
    { rank: 6, owner: "Brian", team: "WHO DEY", wins: 7, losses: 7, ties: 0, pointsFor: 1767.08, playoffSeed: 6 },
    { rank: 7, owner: "Spencer", team: "Fournette Flix n Chill", wins: 3, losses: 11, ties: 0, pointsFor: 1554.68, playoffSeed: null },
    { rank: 8, owner: "Jason", team: "No Name", wins: 5, losses: 9, ties: 0, pointsFor: 1679.22, playoffSeed: null },
    { rank: 9, owner: "Chris", team: "Lockett Up", wins: 6, losses: 8, ties: 0, pointsFor: 1742.40, playoffSeed: null },
    { rank: 10, owner: "Tim", team: "CookVid-19", wins: 7, losses: 7, ties: 0, pointsFor: 1722.74, playoffSeed: null },
  ],

  2023: [
    { rank: 1, owner: "Nick", team: "Orangeman", wins: 6, losses: 8, ties: 0, pointsFor: 1744.82, playoffSeed: 5 },
    { rank: 2, owner: "Spencer", team: "1-0 mentality", wins: 10, losses: 4, ties: 0, pointsFor: 2007.10, playoffSeed: 2 },
    { rank: 3, owner: "Jason", team: "Bills Mafia", wins: 10, losses: 4, ties: 0, pointsFor: 1771.78, playoffSeed: 3 },
    { rank: 4, owner: "Danny", team: "Purdy Good", wins: 10, losses: 4, ties: 0, pointsFor: 2034.26, playoffSeed: 1 },
    { rank: 5, owner: "Jeff", team: "Nothing can save this team", wins: 4, losses: 10, ties: 0, pointsFor: 1675.84, playoffSeed: 6 },
    { rank: 6, owner: "Tim", team: "Red Kingdom", wins: 9, losses: 5, ties: 0, pointsFor: 2008.72, playoffSeed: 4 },
    { rank: 7, owner: "Tom", team: "Puka and Rally", wins: 3, losses: 11, ties: 0, pointsFor: 1556.80, playoffSeed: null },
    { rank: 8, owner: "Chris", team: "2 Coops 1 Kupp", wins: 6, losses: 8, ties: 0, pointsFor: 1634.40, playoffSeed: null },
    { rank: 9, owner: "Matt", team: "I Fucking Hate FantasyFootball", wins: 6, losses: 8, ties: 0, pointsFor: 1669.80, playoffSeed: null },
    { rank: 10, owner: "Brian", team: "We Will Rally Around Jake", wins: 6, losses: 8, ties: 0, pointsFor: 1566.68, playoffSeed: null },
  ],

  2024: [
    { rank: 1, owner: "Jeff", team: "Link?", wins: 10, losses: 4, ties: 0, pointsFor: 1937.16, playoffSeed: 1 },
    { rank: 2, owner: "Jason", team: "Bills Mafia", wins: 9, losses: 5, ties: 0, pointsFor: 1870.64, playoffSeed: 2 },
    { rank: 3, owner: "Matt", team: "I Fucking Hate FantasyFootball", wins: 8, losses: 6, ties: 0, pointsFor: 1879.36, playoffSeed: 4 },
    { rank: 4, owner: "Chris", team: "On Board Champ", wins: 4, losses: 10, ties: 0, pointsFor: 1837.96, playoffSeed: 6 },
    { rank: 5, owner: "Tim", team: "Red Kingdom", wins: 8, losses: 6, ties: 0, pointsFor: 1879.76, playoffSeed: 3 },
    { rank: 6, owner: "Danny", team: "Lisan al-Gaib of Fantasy", wins: 8, losses: 6, ties: 0, pointsFor: 1845.76, playoffSeed: 5 },
    { rank: 7, owner: "Nick", team: "Orangeman", wins: 6, losses: 8, ties: 0, pointsFor: 1721.88, playoffSeed: null },
    { rank: 8, owner: "Brian", team: "WHO DEY", wins: 7, losses: 7, ties: 0, pointsFor: 1734.52, playoffSeed: null },
    { rank: 9, owner: "Tom", team: "Alvin and the McChiPmUnKAs", wins: 4, losses: 10, ties: 0, pointsFor: 1631.96, playoffSeed: null },
    { rank: 10, owner: "Spencer", team: "Baby Back Gibbs", wins: 6, losses: 8, ties: 0, pointsFor: 1659.40, playoffSeed: null },
  ],

  2025: [
    { rank: 1, owner: "Chris", team: "Short Board Champ", wins: 8, losses: 6, ties: 0, pointsFor: 1830.44, playoffSeed: 6 },
    { rank: 2, owner: "Nick", team: "Orangeman", wins: 8, losses: 6, ties: 0, pointsFor: 1926.92, playoffSeed: 3 },
    { rank: 3, owner: "Danny", team: "Mr. Handsome", wins: 11, losses: 3, ties: 0, pointsFor: 1890.56, playoffSeed: 1 },
    { rank: 4, owner: "Spencer", team: "Butt Hurts", wins: 10, losses: 4, ties: 0, pointsFor: 1895.26, playoffSeed: 2 },
    { rank: 5, owner: "Tim", team: "Red Kingdom", wins: 7, losses: 7, ties: 0, pointsFor: 1878.90, playoffSeed: 5 },
    { rank: 6, owner: "Brian", team: "WHO DEY", wins: 8, losses: 6, ties: 0, pointsFor: 1776.72, playoffSeed: 4 },
    { rank: 7, owner: "Jason", team: "Bills Mafia", wins: 8, losses: 6, ties: 0, pointsFor: 1677.56, playoffSeed: null },
    { rank: 8, owner: "Tom", team: "Dress to impress", wins: 4, losses: 10, ties: 0, pointsFor: 1573.76, playoffSeed: null },
    { rank: 9, owner: "Jeff", team: "Dirty Mike", wins: 3, losses: 11, ties: 0, pointsFor: 1777.50, playoffSeed: null },
    { rank: 10, owner: "Matt", team: "Fuck You FantasyFootball", wins: 3, losses: 11, ties: 0, pointsFor: 1689.62, playoffSeed: null },
  ],
};
