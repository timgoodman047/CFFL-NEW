import { history } from "../data/history";
import { allTimeStandings } from "../data/allTimeStandings";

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
    query.includes("most championships") ||
    query.includes("most titles") ||
    query.includes("most rings")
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
  // FALLBACK
  // ----------------------------------

  return {
    answer:
      "I couldn't find an answer to that question yet. " +
      "Try asking who won a championship in a specific year " +
      "or who has the most championships.",
  };
}
