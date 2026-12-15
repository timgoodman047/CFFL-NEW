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
  2020: [
    { rank: 1, owner: "Danny", team: "Office S4E09 13m56s", wins: 9, losses: 4, ties: 0, pointsFor: 1805.50, playoffSeed: null },
    { rank: 2, owner: "Jason", team: "No Name", wins: 7, losses: 6, ties: 0, pointsFor: 1479.26, playoffSeed: null },
    { rank: 3, owner: "Tom", team: "New baby luck", wins: 10, losses: 3, ties: 0, pointsFor: 1710.20, playoffSeed: null },
    { rank: 4, owner: "Matt", team: "Fuck You KylerMurray", wins: 6, losses: 7, ties: 0, pointsFor: 1469.30, playoffSeed: null },
    { rank: 5, owner: "Tim", team: "CookVid-19", wins: 9, losses: 4, ties: 0, pointsFor: 1603.24, playoffSeed: null },
    { rank: 6, owner: "Drew E", team: "The Mahomies", wins: 6, losses: 7, ties: 0, pointsFor: 1546.78, playoffSeed: null },
    { rank: 7, owner: "Brian", team: "Your 2020 Champs", wins: 5, losses: 8, ties: 0, pointsFor: 1361.10, playoffSeed: null },
    { rank: 8, owner: "Spencer", team: "Tanking for Trevor", wins: 3, losses: 10, ties: 0, pointsFor: 1235.50, playoffSeed: null },
    { rank: 9, owner: "Chris", team: "Lockett Up", wins: 5, losses: 8, ties: 0, pointsFor: 1419.22, playoffSeed: null },
    { rank: 10, owner: "Nick", team: "Orangeman", wins: 5, losses: 8, ties: 0, pointsFor: 1439.64, playoffSeed: null },
  ],

  2021: [
    { rank: 1, owner: "Drew E", team: "The Mahomies", wins: 7, losses: 6, ties: 1, pointsFor: 1511.70, playoffSeed: null },
    { rank: 2, owner: "Brian", team: "THE GREATEST SHOW ON TURF", wins: 6, losses: 8, ties: 0, pointsFor: 1761.34, playoffSeed: null },
    { rank: 3, owner: "Chris", team: "Lockett Up", wins: 9, losses: 5, ties: 0, pointsFor: 1847.70, playoffSeed: null },
    { rank: 4, owner: "Jeff", team: "Tom's Tears", wins: 9, losses: 5, ties: 0, pointsFor: 1697.60, playoffSeed: null },
    { rank: 5, owner: "Tim", team: "CookVid-19", wins: 8, losses: 6, ties: 0, pointsFor: 1750.74, playoffSeed: null },
    { rank: 6, owner: "Danny", team: "Fantasy Football Loki", wins: 7, losses: 7, ties: 0, pointsFor: 1620.84, playoffSeed: null },
    { rank: 7, owner: "Nick", team: "Orangeman", wins: 7, losses: 7, ties: 0, pointsFor: 1526.04, playoffSeed: null },
    { rank: 8, owner: "Jason", team: "No Name", wins: 5, losses: 8, ties: 1, pointsFor: 1652.46, playoffSeed: null },
    { rank: 9, owner: "Spencer", team: "Word Police", wins: 6, losses: 8, ties: 0, pointsFor: 1511.70, playoffSeed: null },
    { rank: 10, owner: "Matt", team: "Philip Rivers Sucks", wins: 5, losses: 9, ties: 0, pointsFor: 1503.88, playoffSeed: null },
  ],

  2022: [
    { rank: 1, owner: "Nick", team: "Orangeman", wins: 8, losses: 6, ties: 0, pointsFor: 1801.30, playoffSeed: null },
    { rank: 2, owner: "Jeff", team: "Drew's Tears", wins: 10, losses: 4, ties: 0, pointsFor: 1975.72, playoffSeed: null },
    { rank: 3, owner: "Tom", team: "Jonesin for Younghoes", wins: 7, losses: 7, ties: 0, pointsFor: 1847.18, playoffSeed: null },
    { rank: 4, owner: "Danny", team: "Vecna's 4th Victim", wins: 9, losses: 5, ties: 0, pointsFor: 1700.84, playoffSeed: null },
    { rank: 5, owner: "Matt", team: "I Fucking Hate FantasyFootball", wins: 8, losses: 6, ties: 0, pointsFor: 1600.14, playoffSeed: null },
    { rank: 6, owner: "Brian", team: "WHO DEY", wins: 7, losses: 7, ties: 0, pointsFor: 1767.08, playoffSeed: null },
    { rank: 7, owner: "Spencer", team: "Fournette Flix n Chill", wins: 3, losses: 11, ties: 0, pointsFor: 1554.68, playoffSeed: null },
    { rank: 8, owner: "Jason", team: "No Name", wins: 5, losses: 9, ties: 0, pointsFor: 1679.22, playoffSeed: null },
    { rank: 9, owner: "Chris", team: "Lockett Up", wins: 6, losses: 8, ties: 0, pointsFor: 1742.40, playoffSeed: null },
    { rank: 10, owner: "Tim", team: "CookVid-19", wins: 7, losses: 7, ties: 0, pointsFor: 1722.74, playoffSeed: null },
  ],

  2023: [
    { rank: 1, owner: "Nick", team: "Orangeman", wins: 6, losses: 8, ties: 0, pointsFor: 1744.82, playoffSeed: null },
    { rank: 2, owner: "Spencer", team: "1-0 mentality", wins: 10, losses: 4, ties: 0, pointsFor: 2007.10, playoffSeed: null },
    { rank: 3, owner: "Jason", team: "Bills Mafia", wins: 10, losses: 4, ties: 0, pointsFor: 1771.78, playoffSeed: null },
    { rank: 4, owner: "Danny", team: "Purdy Good", wins: 10, losses: 4, ties: 0, pointsFor: 2034.26, playoffSeed: null },
    { rank: 5, owner: "Jeff", team: "Nothing can save this team", wins: 4, losses: 10, ties: 0, pointsFor: 1675.84, playoffSeed: null },
    { rank: 6, owner: "Tim", team: "Red Kingdom", wins: 9, losses: 5, ties: 0, pointsFor: 2008.72, playoffSeed: null },
    { rank: 7, owner: "Tom", team: "Puka and Rally", wins: 3, losses: 11, ties: 0, pointsFor: 1556.80, playoffSeed: null },
    { rank: 8, owner: "Chris", team: "2 Coops 1 Kupp", wins: 6, losses: 8, ties: 0, pointsFor: 1634.40, playoffSeed: null },
    { rank: 9, owner: "Matt", team: "I Fucking Hate FantasyFootball", wins: 6, losses: 8, ties: 0, pointsFor: 1669.80, playoffSeed: null },
    { rank: 10, owner: "Brian", team: "We Will Rally Around Jake", wins: 6, losses: 8, ties: 0, pointsFor: 1566.68, playoffSeed: null },
  ],

  2024: [
    { rank: 1, owner: "Jeff", team: "Link?", wins: 10, losses: 4, ties: 0, pointsFor: 1937.16, playoffSeed: null },
    { rank: 2, owner: "Jason", team: "Bills Mafia", wins: 9, losses: 5, ties: 0, pointsFor: 1870.64, playoffSeed: null },
    { rank: 3, owner: "Matt", team: "I Fucking Hate FantasyFootball", wins: 8, losses: 6, ties: 0, pointsFor: 1879.36, playoffSeed: null },
    { rank: 4, owner: "Chris", team: "On Board Champ", wins: 4, losses: 10, ties: 0, pointsFor: 1837.96, playoffSeed: null },
    { rank: 5, owner: "Tim", team: "Red Kingdom", wins: 8, losses: 6, ties: 0, pointsFor: 1879.76, playoffSeed: null },
    { rank: 6, owner: "Danny", team: "Lisan al-Gaib of Fantasy", wins: 8, losses: 6, ties: 0, pointsFor: 1845.76, playoffSeed: null },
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
