import { history } from "../data/history";
import { allTimeStandings } from "../data/allTimeStandings";
import { headToHeadRecords } from "../data/headToHeadRecords";
import { seasonStandings } from "../data/seasonStandings";
import { historianQuestions } from "../data/historianQuestions";

export type HistorianAnswer = {
  answer: string;
  link?: string;
  linkText?: string;
};

export function askCFFLHistorian(
  question: string
): HistorianAnswer {
  const query = question.toLowerCase().trim();

  if (!query) {
    return {
      answer: "Ask me a question about CFFL history!",
    };
  }

// ----------------------------------
  // WINNINGEST CHAMPIONSHIP PLAYOFF SEED
  // ----------------------------------

  const isWinningestSeedQuestion =
    /\b(which|what)\s+(playoff\s+)?seed\b/.test(query) &&
    (
      query.includes("most championship") ||
      query.includes("most title") ||
      query.includes("most ring") ||
      query.includes("won the most") ||
      query.includes("most often")
    );

  if (isWinningestSeedQuestion) {
    const championsBySeed = Object.entries(seasonStandings)
      .flatMap(([year, standings]) =>
        standings
          .filter(
            (team) =>
              team.rank === 1 &&
              team.playoffSeed != null
          )
          .map((team) => ({
            year: Number(year),
            seed: team.playoffSeed as number,
          }))
      );

    if (championsBySeed.length === 0) {
      return {
        answer:
          "Championship seed statistics are not available yet.",
      };
    }

    const seedCounts: Record<number, number> = {};

    championsBySeed.forEach((champion) => {
      seedCounts[champion.seed] =
        (seedCounts[champion.seed] ?? 0) + 1;
    });

    const maxCount = Math.max(
      ...Object.values(seedCounts)
    );

    const leadingSeeds = Object.entries(seedCounts)
      .filter(([, count]) => count === maxCount)
      .map(([seed]) => `No. ${seed}`);

    return {
      answer:
        `${leadingSeeds.join(" and ")} seeds have won ` +
        `the most recorded CFFL championships ` +
        `with ${maxCount} titles.`,
    };
  }
  
  // ----------------------------------
  // CUSTOM CFFL QUESTIONS & ANSWERS
  // ----------------------------------

  const normalizeQuestion = (text: string) =>
    text
      .toLowerCase()
      .replace(/[’‘]/g, "'")
      .replace(/[^a-z0-9\s]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

const normalizedCustomQuery = normalizeQuestion(query);

  // ----------------------------------
  // EXACT CUSTOM QUESTION MATCH
  // ----------------------------------

  const exactCustomMatch = historianQuestions.find((entry) =>
    entry.questions.some(
      (question) =>
        normalizeQuestion(question) === normalizedCustomQuery
    )
  );

  if (exactCustomMatch) {
    return {
      answer: exactCustomMatch.answer,
      link: exactCustomMatch.link,
      linkText: exactCustomMatch.linkText,
    };
  }

  // ----------------------------------
  // CUSTOM KEYWORD MATCH
  // ----------------------------------

  const queryWords = normalizedCustomQuery.split(" ");

  const keywordMatch = historianQuestions.find((entry) => {
    if (!entry.keywords || entry.keywords.length === 0) {
      return false;
    }

    return entry.keywords.every((keyword) => {
      const normalizedKeyword = normalizeQuestion(keyword);

      if (!normalizedKeyword) {
        return false;
      }

      const keywordWords = normalizedKeyword.split(" ");

      return keywordWords.every((word, index) => {
        if (keywordWords.length === 1) {
          return queryWords.includes(word);
        }

        const phrase = keywordWords.join(" ");

        return (
          ` ${normalizedCustomQuery} `.includes(` ${phrase} `)
        );
      });
    });
  });

  if (keywordMatch) {
    return {
      answer: keywordMatch.answer,
      link: keywordMatch.link,
      linkText: keywordMatch.linkText,
    };
  }

  // ----------------------------------
  // PLAYOFF SEED & CHAMPIONSHIP TRIVIA
  // ----------------------------------

  const championshipSeasons = Object.entries(seasonStandings)
    .flatMap(([year, standings]) =>
      standings
        .filter(
          (team) =>
            team.rank === 1 &&
            team.playoffSeed != null
        )
        .map((team) => ({
          year: Number(year),
          owner: team.owner,
          team: team.team,
          seed: team.playoffSeed as number,
        }))
    );

  // LOWEST-SEEDED CHAMPION

  if (
    query.includes("lowest seed") ||
    query.includes("lowest-seeded") ||
    query.includes("biggest underdog champion")
  ) {
    const lowestSeed = Math.max(
      ...championshipSeasons.map((season) => season.seed)
    );

    const champions = championshipSeasons.filter(
      (season) => season.seed === lowestSeed
    );

    return {
      answer:
        `The lowest seed to win a CFFL championship ` +
        `was the No. ${lowestSeed} seed. ` +
        champions
          .map(
            (season) =>
              `${season.owner} (${season.year})`
          )
          .join(", ") +
        ` accomplished it.`,
    };
  }

// ----------------------------------
  // OWNER-SPECIFIC PLAYOFF SEED QUESTIONS
  // ----------------------------------

  // ----------------------------------
  // NATURAL LANGUAGE SEED RECOGNITION
  // ----------------------------------

  const seedWords: Record<string, number> = {
    first: 1,
    second: 2,
    third: 3,
    fourth: 4,
    fifth: 5,
    sixth: 6,
  };

  // Recognize numeric and written playoff seeds.
  // Examples:
  // 6 seed, 6-seed, 6th seed, sixth seed,
  // number 6 seed, No. 6 seed, #6 seed,
  // 6 spot, sixth spot, from the 6 spot.

  const seedMatch =
    query.match(
      /\b(?:number\s+|no\.?\s*|#\s*)?([1-6])(?:st|nd|rd|th)?[\s-]*(?:seeds?|spots?)\b/
    ) ||
    query.match(
      /\b(first|second|third|fourth|fifth|sixth)[\s-]+(?:seeds?|spots?)\b/
    );

  const requestedSeedNumber = seedMatch
    ? /^[1-6]$/.test(seedMatch[1])
      ? Number(seedMatch[1])
      : seedWords[seedMatch[1]]
    : null; 
  const seedOwnerNames: Record<string, string> = {
    tim: "Tim",
    danny: "Danny",
    brian: "Brian",
    nick: "Nick",
    chris: "Chris",
    drewE: "Drew E",
    drew: "Drew",
    jason: "Jason",
    jeff: "Jeff",
    spencer: "Spencer",
    tom: "Tom",
    matt: "Matt",
    getsy: "Getsy",
    ryanEderle: "Ryan Ederle",
    uncleLyle: "Uncle Lyle",
    uncleJason: "Uncle Jason",
    eMan: "E-Man",
    michael: "Michael",
  };

  const normalizedSeedQuery = query
    .replace(/\bdrew\s+e\b/g, "drewe")
    .replace(/\bryan?\s+ederle\b/g, "ryanederle")
    .replace(/\buncle\s+lyle\b/g, "unclelyle")
    .replace(/\buncle\s+jason\b/g, "unclejason")
    .replace(/\be-man\b/g, "eman");

 const mentionedSeedOwner = Object.entries(seedOwnerNames)
  .sort((a, b) => b[1].length - a[1].length)
  .find(([key]) => {
    const normalizedKey = key.toLowerCase();

    const pattern = new RegExp(
      `\\b${normalizedKey}\\b`
    );

      return pattern.test(normalizedSeedQuery);
    });  

if (
  seedMatch &&
  mentionedSeedOwner &&
  (
    query.includes("champion") ||
    query.includes("won") ||
    query.includes("win") ||
    query.includes("title") ||
    query.includes("ring") ||
    query.includes("won it all")
  )
) {
    const requestedSeed = requestedSeedNumber!;

    const [ownerKey, ownerName] = mentionedSeedOwner;

    const matchingChampionships = championshipSeasons.filter(
      (season) =>
        season.owner.toLowerCase() === ownerName.toLowerCase() &&
        season.seed === requestedSeed
    );

    if (matchingChampionships.length > 0) {
      const years = matchingChampionships
        .map((season) => season.year)
        .sort((a, b) => a - b);

      return {
        answer:
          `Yes! ${ownerName} won the CFFL championship ` +
          `as the No. ${requestedSeed} seed in ` +
          `${years.join(", ")}.`,
        link: `/season/${years[0]}`,
        linkText: `View ${years[0]} Season Review`,
      };
    }

    return {
      answer:
        `No. ${ownerName} has not won a recorded ` +
        `CFFL championship as the No. ${requestedSeed} seed.`,
    };
  }

  // ----------------------------------
  // CHAMPIONS WHO WON AS A SPECIFIC SEED
  // ----------------------------------

if (
    seedMatch &&
    (
      query.includes("champion") ||
      query.includes("won") ||
      query.includes("win") ||
      query.includes("title") ||
      query.includes("ring") ||
      query.includes("won it all") ||
      query.includes("ever won")
 ) &&
    !query.match(/\b20\d{2}\b/) &&
    !query.includes("how many") &&
    !query.includes("how often") &&
    !query.includes("how frequently") &&
    !query.includes("number of times") &&
    !query.includes("percentage") &&
    !query.includes("percent") &&
    !query.includes("%")
  ) {
    const seed = requestedSeedNumber!;

    const champions = championshipSeasons.filter(
      (season) => season.seed === seed
    );

    if (champions.length === 0) {
      return {
        answer:
          `No CFFL championship is recorded ` +
          `for a No. ${seed} seed.`,
      };
    }

    return {
      answer:
        `The following owners won CFFL championships ` +
        `as the No. ${seed} seed: ` +
        champions
          .map(
            (season) =>
              `${season.owner} (${season.year})`
          )
          .join(", ") +
        `.`,
    };
  }

 // ----------------------------------
  // CHAMPIONSHIP SEED STATISTICS
  // ----------------------------------

  const isChampionshipSeedQuestion =
    query.includes("champion") ||
    query.includes("title") ||
    query.includes("ring") ||
    query.includes("won") ||
    query.includes("win");

  const isSeedCountQuestion =
    query.includes("how many") ||
    query.includes("how often") ||
    query.includes("how frequently") ||
    query.includes("number of times");

  const isSeedPercentageQuestion =
    query.includes("percentage") ||
    query.includes("percent") ||
    query.includes("%");

  // CHAMPIONSHIP PERCENTAGE BY SEED

  if (
    seedMatch &&
    isChampionshipSeedQuestion &&
    isSeedPercentageQuestion
  ) {
    const seed = requestedSeedNumber!;

    const total = championshipSeasons.length;

    const count = championshipSeasons.filter(
      (season) => season.seed === seed
    ).length;

    if (total === 0) {
      return {
        answer:
          "Championship seed statistics are not available yet.",
      };
    }

    const percentage = (count / total) * 100;

    return {
      answer:
        `No. ${seed} seeds have won ${count} of ` +
        `${total} recorded CFFL championships ` +
        `(${percentage.toFixed(1)}%).`,
    };
  }

  // NUMBER OF CHAMPIONSHIPS BY SEED

  if (
    seedMatch &&
    isChampionshipSeedQuestion &&
    isSeedCountQuestion
  ) {
    const seed = requestedSeedNumber!;

    const count = championshipSeasons.filter(
      (season) => season.seed === seed
    ).length;

    return {
      answer:
        `No. ${seed} seeds have won ${count} ` +
        `recorded CFFL championships.`,
    };
  }

  // MOST SUCCESSFUL CHAMPIONSHIP SEED

if (
    /\b(which|what)\s+(playoff\s+)?seed\b/.test(query) &&
    (
      query.includes("most championship") ||
      query.includes("most title") ||
      query.includes("most ring") ||
      query.includes("won the most") ||
      query.includes("most often")
    )
  ) {
    if (championshipSeasons.length === 0) {
      return {
        answer:
          "Championship seed statistics are not available yet.",
      };
    }

    const seedCounts: Record<number, number> = {};

    championshipSeasons.forEach((season) => {
      seedCounts[season.seed] =
        (seedCounts[season.seed] ?? 0) + 1;
    });

    const maxCount = Math.max(
      ...Object.values(seedCounts)
    );

    const leadingSeeds = Object.entries(seedCounts)
      .filter(([, count]) => count === maxCount)
      .map(([seed]) => `No. ${seed}`);

    return {
      answer:
        `${leadingSeeds.join(" and ")} seeds have won ` +
        `the most recorded CFFL championships ` +
        `with ${maxCount} titles.`,
    };
  } 
  
  // CHAMPIONSHIPS WON BY NO. 1 SEEDS

  if (
    query.includes("how many") &&
    query.includes("championship") &&
    (
      query.includes("1 seed") ||
      query.includes("1-seed") ||
      query.includes("number one seed") ||
      query.includes("top seed")
    )
  ) {
    const topSeedChampions = championshipSeasons.filter(
      (season) => season.seed === 1
    );

    return {
      answer:
        `${topSeedChampions.length} CFFL championships ` +
        `have been won by No. 1 seeds.`,
    };
  }

  // CHAMPION'S SEED IN A SPECIFIC YEAR

  const seedYearMatch = query.match(/\b(20\d{2})\b/);

  if (
    seedYearMatch &&
    (
      query.includes("seed") ||
      query.includes("underdog")
    )
  ) {
    const year = Number(seedYearMatch[1]);

    const champion = championshipSeasons.find(
      (season) => season.year === year
    );

    if (champion) {
      return {
        answer:
          `${champion.owner} won the ${year} ` +
          `CFFL championship as the No. ${champion.seed} seed.`,
        link: `/season/${year}`,
        linkText: `View ${year} Season Review`,
      };
    }
  }

  // ----------------------------------
  // CHAMPIONSHIP QUESTIONS BY YEAR
  // ----------------------------------

  const yearMatch = query.match(/\b(20\d{2})\b/);

  if (
    yearMatch &&
    (
      query.includes("champion") ||
      query.includes("won") ||
      query.includes("winner") ||
      query.includes("title")
    )
  ) {
    const year = Number(yearMatch[1]);

    const season = history.find(
      (s) => s.year === year
    );

    if (season) {
      if (season.champion === "League Hiatus") {
        return {
          answer:
            "No official CFFL season was played in 2007.",
        };
      }

      return {
        answer:
          `${season.champion} won the ${year} ` +
          `CFFL championship with ${season.team}.`,
        link: `/season/${year}`,
        linkText: `View ${year} Season Review`,
      };
    }
  }

  // ----------------------------------
  // MOST CHAMPIONSHIPS
  // ----------------------------------

  if (
    (
      query.includes("most championships") ||
      query.includes("most titles") ||
      query.includes("most rings")
    ) &&
    !query.includes("between") &&
    !query.includes("compare")
  ) {
    const counts: Record<string, number> = {};

    history.forEach((season) => {
      if (season.champion === "League Hiatus") {
        return;
      }

      counts[season.champion] =
        (counts[season.champion] ?? 0) + 1;
    });

    const leader = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])[0];

    if (leader) {
      return {
        answer:
          `${leader[0]} leads CFFL history with ` +
          `${leader[1]} championships.`,
      };
    }
  }

  // ----------------------------------
  // CAREER HEAD-TO-HEAD QUESTIONS
  // ----------------------------------

  const rivalryOwners: Record<string, string> = {
    tim: "Tim",
    danny: "Danny",
    brian: "Brian",
    nick: "Nick",
    chris: "Chris",
    drew: "Drew",
    drewE: "Drew E",
    jason: "Jason",
    jeff: "Jeff",
    spencer: "Spencer",
    tom: "Tom",
    matt: "Matt",
    getsy: "Getsy",
    ryanEderle: "Ryan Ederle",
    uncleLyle: "Uncle Lyle",
    uncleJason: "Uncle Jason",
    eMan: "E-Man",
    michael: "Michael",
  };

  const normalizedRivalryQuery = query
    .replace(/\bdrew\s+e\b/g, "drewe")
    .replace(/\bryan?\s+ederle\b/g, "ryanederle")
    .replace(/\buncle\s+lyle\b/g, "unclelyle")
    .replace(/\buncle\s+jason\b/g, "unclejason")
    .replace(/\be-man\b/g, "eman");

  const mentionedOwners = Object.entries(rivalryOwners)
    .filter(([key, name]) => {
      const normalizedName = name
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

      const pattern = new RegExp(
        `\\b${normalizedName}\\b`
      );

      return pattern.test(normalizedRivalryQuery);
    })
    .map(([key]) => key);

  const isRivalryQuestion =
    query.includes("against") ||
    query.includes(" vs ") ||
    query.includes("versus") ||
    query.includes("head-to-head") ||
    query.includes("rivalry") ||
    query.includes("beaten");

  if (
    isRivalryQuestion &&
    mentionedOwners.length === 2
  ) {
    const [ownerA, ownerB] = mentionedOwners;

    const ownerRecords =
      headToHeadRecords[
        ownerA as keyof typeof headToHeadRecords
      ];

    const record = ownerRecords
      ? (
          ownerRecords as Record<
            string,
            {
              wins: number;
              losses: number;
              ties: number;
              playoffWins: number;
              playoffLosses: number;
            }
          >
        )[ownerB]
      : undefined;

    const nameA = rivalryOwners[ownerA];
    const nameB = rivalryOwners[ownerB];

    if (!record) {
      return {
        answer:
          `I don't have a recorded head-to-head ` +
          `matchup between ${nameA} and ${nameB}.`,
      };
    }

    const regularRecord =
      `${record.wins}-${record.losses}` +
      (record.ties > 0
        ? `-${record.ties}`
        : "");

    const playoffRecord =
      `${record.playoffWins}-${record.playoffLosses}`;

    const leader =
      record.wins > record.losses
        ? nameA
        : record.losses > record.wins
          ? nameB
          : "Neither owner";

    const leaderText =
      leader === "Neither owner"
        ? "The regular-season rivalry is tied."
        : `${leader} leads the regular-season rivalry.`;

    return {
      answer:
        `${nameA} is ${regularRecord} against ${nameB} ` +
        `in the regular season and ${playoffRecord} ` +
        `against ${nameB} in the playoffs. ` +
        leaderText,
      link: `/franchise/${
        ownerA === "drewE"
          ? "drew-e"
          : ownerA === "uncleLyle"
            ? "uncle-lyle"
            : ownerA === "ryanEderle"
              ? "ryan-ederle"
              : ownerA === "uncleJason"
                ? "uncle-jason"
                : ownerA === "eMan"
                  ? "e-man"
                  : ownerA
      }`,
      linkText: `View ${nameA}'s Career`,
    };
  }

  // ----------------------------------
  // OWNER CAREER STATISTICS
  // ----------------------------------

  const ownerNames: Record<string, string> = {
    tim: "Tim",
    danny: "Danny",
    brian: "Brian",
    nick: "Nick",
    chris: "Chris",
    drew: "Drew",
    drewE: "Drew E",
    jason: "Jason",
    jeff: "Jeff",
    spencer: "Spencer",
    tom: "Tom",
    matt: "Matt",
    getsy: "Getsy",
    ryanEderle: "Ryan Ederle",
    uncleLyle: "Uncle Lyle",
    uncleJason: "Uncle Jason",
    eMan: "E-Man",
    michael: "Michael",
  };

  const ownerSlugs: Record<string, string> = {
    drewE: "drew-e",
    uncleLyle: "uncle-lyle",
    ryanEderle: "ryan-ederle",
    uncleJason: "uncle-jason",
    eMan: "e-man",
  };

  const ownerEntries = Object.entries(allTimeStandings);

 // ----------------------------------
  // OWNER CHAMPIONSHIP COMPARISONS
  // ----------------------------------

  const comparisonQuery = query
    .replace(/\bdrew\s+e\b/g, "drewe")
    .replace(/\bryan?\s+ederle\b/g, "ryanederle")
    .replace(/\buncle\s+lyle\b/g, "unclelyle")
    .replace(/\buncle\s+jason\b/g, "unclejason")
    .replace(/\be-man\b/g, "eman");

  const comparisonOwners = Object.keys(ownerNames).filter(
    (key) => {
      const normalizedName = ownerNames[key]
        .toLowerCase()
        .replace(/[^a-z0-9]/g, "");

      return new RegExp(
        `\\b${normalizedName}\\b`
      ).test(comparisonQuery);
    }
  );

  const isChampionshipComparison =
    query.includes("championship") ||
    query.includes("title") ||
    query.includes("ring");

  const isComparisonQuestion =
    query.includes("more") ||
    query.includes("most") ||
    query.includes("combined") ||
    query.includes("between") ||
    query.includes("compare");

  if (
    isChampionshipComparison &&
    isComparisonQuestion &&
    comparisonOwners.length === 2
  ) {
    const [ownerA, ownerB] = comparisonOwners;

    const statsA =
      allTimeStandings[
        ownerA as keyof typeof allTimeStandings
      ];

    const statsB =
      allTimeStandings[
        ownerB as keyof typeof allTimeStandings
      ];

    const nameA = ownerNames[ownerA];
    const nameB = ownerNames[ownerB];

    const titlesA = statsA.championships;
    const titlesB = statsB.championships;

    if (query.includes("combined") || query.includes("together")) {
      return {
        answer:
          `${nameA} and ${nameB} have won ` +
          `${titlesA + titlesB} combined CFFL championships. ` +
          `${nameA} has ${titlesA}, and ${nameB} has ${titlesB}.`,
      };
    }

    if (titlesA === titlesB) {
      return {
        answer:
          `${nameA} and ${nameB} are tied with ` +
          `${titlesA} CFFL championships each.`,
      };
    }

    const leader = titlesA > titlesB ? nameA : nameB;
    const leaderTitles = Math.max(titlesA, titlesB);

    return {
      answer:
        `${leader} leads with ${leaderTitles} CFFL championships. ` +
        `${nameA} has ${titlesA}, while ${nameB} has ${titlesB}.`,
    };
  }
  
  // ----------------------------------
  // ALL-TIME STATISTICAL LEADERS
  // ----------------------------------

  if (
    query.includes("most playoff") ||
    query.includes("most postseason")
  ) {
    const maxTrips = Math.max(
      ...ownerEntries.map(([, stats]) => stats.playoffTrips)
    );

    const leaders = ownerEntries
      .filter(([, stats]) => stats.playoffTrips === maxTrips)
      .map(([key]) => ownerNames[key] ?? key);

    return {
      answer:
        `${leaders.join(" and ")} lead CFFL history ` +
        `with ${maxTrips} playoff appearances each.`,
    };
  }

  if (
    query.includes("highest winning percentage") ||
    query.includes("best winning percentage") ||
    query.includes("highest win percentage") ||
    query.includes("best win percentage") ||
    query.includes("highest win pct")
  ) {
    const sorted = [...ownerEntries].sort(
      (a, b) => b[1].winPct - a[1].winPct
    );

    const [ownerKey, stats] = sorted[0];

    return {
      answer:
        `${ownerNames[ownerKey] ?? ownerKey} has the ` +
        `highest recorded career winning percentage ` +
        `at ${(stats.winPct * 100).toFixed(1)}%.`,
      link:
        `/franchise/${ownerSlugs[ownerKey] ?? ownerKey}`,
      linkText: "View Owner Career",
    };
  }

  // ----------------------------------
  // IDENTIFY THE OWNER
  // ----------------------------------

  const normalizedQuery = query
    .replace(/\bdrew\s+e\b/g, "drewe")
    .replace(/\bryan?\s+ederle\b/g, "ryanederle")
    .replace(/\buncle\s+lyle\b/g, "unclelyle")
    .replace(/\buncle\s+jason\b/g, "unclejason")
    .replace(/\be-man\b/g, "eman");

  const ownerAliases: Record<string, string> = {
    drewe: "drewE",
    ryanederle: "ryanEderle",
    unclelyle: "uncleLyle",
    unclejason: "uncleJason",
    eman: "eMan",
    d: "danny",
  };

  const matchedOwner = Object.keys(ownerNames).find((key) => {
    const name = ownerNames[key]
      .toLowerCase()
      .replace(/[^a-z0-9]/g, "");

    const alias = Object.entries(ownerAliases).find(
      ([, ownerKey]) => ownerKey === key
    )?.[0];

    return (
      new RegExp(`\\b${name}\\b`).test(normalizedQuery) ||
      (alias
        ? new RegExp(`\\b${alias}\\b`).test(normalizedQuery)
        : false)
    );
  });

  if (matchedOwner) {
    const stats =
      allTimeStandings[
        matchedOwner as keyof typeof allTimeStandings
      ];

    const ownerName = ownerNames[matchedOwner];

    const ownerLink =
      `/franchise/${ownerSlugs[matchedOwner] ?? matchedOwner}`;

    // CHAMPIONSHIPS BY OWNER

    // CHAMPIONSHIPS BY OWNER

    const isOwnerChampionshipQuestion =
      query.includes("championship") ||
      query.includes("champion") ||
      query.includes("title") ||
      query.includes("ring") ||
      query.includes("won it all") ||
      query.includes("won the league") ||
      query.includes("won the cffl") ||
      query.includes("won the whole thing");

    if (isOwnerChampionshipQuestion) {
      const championshipCount = stats.championships;

      const isYesNoQuestion =
        query.startsWith("has ") ||
        query.startsWith("did ") ||
        query.startsWith("does ") ||
        query.startsWith("is ");

      if (isYesNoQuestion) {
        return {
          answer:
            championshipCount > 0
              ? `Yes! ${ownerName} has won ${championshipCount} ` +
                `CFFL championship${championshipCount === 1 ? "" : "s"}.`
              : `No. ${ownerName} has not won a CFFL championship.`,
          link: ownerLink,
          linkText: `View ${ownerName}'s Career`,
        };
      }

      return {
        answer:
          `${ownerName} has won ${championshipCount} ` +
          `CFFL championship${championshipCount === 1 ? "" : "s"}.`,
        link: ownerLink,
        linkText: `View ${ownerName}'s Career`,
      };
    }
    // PLAYOFF APPEARANCES BY OWNER

    if (
      query.includes("playoff") ||
      query.includes("postseason")
    ) {
      return {
        answer:
          `${ownerName} has ${stats.playoffTrips} ` +
          `recorded playoff appearances through 2025.`,
        link: ownerLink,
        linkText: `View ${ownerName}'s Playoff History`,
      };
    }

// ----------------------------------
    // NATURAL LANGUAGE CAREER STATISTICS
    // ----------------------------------

    const isCareerRecordQuestion =
      query.includes("record") ||
      query.includes("wins") ||
      query.includes("losses") ||
      query.includes("win percentage") ||
      query.includes("winning percentage") ||
      query.includes("win-loss") ||
      query.includes("games won") ||
      query.includes("games lost") ||
      query.includes("games played") ||
      query.includes("how many games") ||
      query.includes("how many times");

    if (isCareerRecordQuestion) {
      const totalGames =
        stats.wins + stats.losses + stats.ties;

      const record =
        `${stats.wins}-${stats.losses}` +
        (stats.ties > 0 ? `-${stats.ties}` : "");

      // SPECIFIC WIN QUESTIONS

      if (
        query.includes("how many wins") ||
        query.includes("games won") ||
        query.includes("times has") && query.includes("won")
      ) {
        return {
          answer:
            `${ownerName} has won ${stats.wins} ` +
            `recorded CFFL games through 2025.`,
          link: ownerLink,
          linkText: `View ${ownerName}'s Career`,
        };
      }

      // SPECIFIC LOSS QUESTIONS

      if (
        query.includes("how many losses") ||
        query.includes("games lost") ||
        query.includes("times has") && query.includes("lost")
      ) {
        return {
          answer:
            `${ownerName} has lost ${stats.losses} ` +
            `recorded CFFL games through 2025.`,
          link: ownerLink,
          linkText: `View ${ownerName}'s Career`,
        };
      }

      // GAMES PLAYED

      if (
        query.includes("games played") ||
        query.includes("how many games")
      ) {
        return {
          answer:
            `${ownerName} has played ${totalGames} ` +
            `recorded CFFL games through 2025.`,
          link: ownerLink,
          linkText: `View ${ownerName}'s Career`,
        };
      }

      // WINNING PERCENTAGE

      if (
        query.includes("winning percentage") ||
        query.includes("win percentage") ||
        query.includes("win pct")
      ) {
        return {
          answer:
            `${ownerName}'s historical CFFL winning ` +
            `percentage through 2025 is ` +
            `${(stats.winPct * 100).toFixed(1)}%.`,
          link: ownerLink,
          linkText: `View ${ownerName}'s Career`,
        };
      }

      // FULL CAREER RECORD

      return {
        answer:
          `${ownerName}'s historical career record ` +
          `through 2025 is ${record}, with a ` +
          `${(stats.winPct * 100).toFixed(1)}% ` +
          `winning percentage.`,
        link: ownerLink,
        linkText: `View ${ownerName}'s Career`,
      };
    }   
  }

  // ----------------------------------
  // FALLBACK
  // ----------------------------------

  return {
    answer:
      "I couldn't find an answer to that question yet. " +
      "Try asking about an owner's championships, " +
      "playoff appearances, career record, or " +
      "all-time league leaders.",
  };
}
