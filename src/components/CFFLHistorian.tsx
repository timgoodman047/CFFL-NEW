"use client";

import { useState } from "react";
import Link from "next/link";
import {
  askCFFLHistorian,
  type HistorianAnswer,
} from "../lib/cfflHistorian";
import { historianQuestions } from "../data/historianQuestions";

export default function CFFLHistorian() {
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] =
    useState<HistorianAnswer | null>(null);

  const suggestedQuestions = [
    "Who has the most championships?",
    "Who won the 2011 championship?",
    "Who won the 2025 championship?",
    ...historianQuestions
      .map((entry) => entry.questions[0])
      .filter((question): question is string => Boolean(question)),
  ];

async function handleAsk(value: string) {
    setQuestion(value);

    const result = askCFFLHistorian(value);
    const normalizedQuestion = value.toLowerCase();

    // ----------------------------------
    // CUSTOM QUESTIONS ALWAYS TAKE PRIORITY
    // ----------------------------------

    const normalizeCustomQuestion = (text: string) =>
      text
        .toLowerCase()
        .replace(/[’‘]/g, "'")
        .replace(/[^a-z0-9\s]/g, " ")
        .replace(/\s+/g, " ")
        .trim();

    const normalizedCustomQuery =
      normalizeCustomQuestion(value);

    // Check exact custom questions first.
    const exactCustomMatch = historianQuestions.find(
      (entry) =>
        entry.questions.some(
          (question) =>
            normalizeCustomQuestion(question) ===
            normalizedCustomQuery
        )
    );

    if (exactCustomMatch) {
      setAnswer({
        answer: exactCustomMatch.answer,
        link: exactCustomMatch.link,
        linkText: exactCustomMatch.linkText,
      });
      return;
    }

    // Check custom keyword questions second.
    const keywordCustomMatch = historianQuestions.find(
      (entry) => {
        if (
          !entry.keywords ||
          entry.keywords.length === 0
        ) {
          return false;
        }

        return entry.keywords.every((keyword) => {
          const normalizedKeyword =
            normalizeCustomQuestion(keyword);

          if (!normalizedKeyword) {
            return false;
          }

          return (
            ` ${normalizedCustomQuery} `.includes(
              ` ${normalizedKeyword} `
            )
          );
        });
      }
    );

    if (keywordCustomMatch) {
      setAnswer({
        answer: keywordCustomMatch.answer,
        link: keywordCustomMatch.link,
        linkText: keywordCustomMatch.linkText,
      });
      return;
    }

    // ----------------------------------
    // LIVE ALL-TIME LEADERBOARDS
    // ----------------------------------

    const isChampionshipLeaderboard =
      normalizedQuestion.includes("most championships") ||
      normalizedQuestion.includes("most titles") ||
      normalizedQuestion.includes("most rings");

    const isPlayoffLeaderboard =
      normalizedQuestion.includes("most playoff appearances") ||
      normalizedQuestion.includes("most playoff trips") ||
      normalizedQuestion.includes("most postseason appearances");

    const isSeasonsLeaderboard =
      normalizedQuestion.includes("most seasons") ||
      normalizedQuestion.includes("most years played") ||
      normalizedQuestion.includes("longest career");

    const isWinPctLeaderboard =
      normalizedQuestion.includes("highest winning percentage") ||
      normalizedQuestion.includes("best winning percentage") ||
      normalizedQuestion.includes("highest win percentage") ||
      normalizedQuestion.includes("best win percentage") ||
      normalizedQuestion.includes("best career win percentage");

    if (
      isChampionshipLeaderboard ||
      isPlayoffLeaderboard ||
      isSeasonsLeaderboard ||
      isWinPctLeaderboard
    ) {
      try {
        const response = await fetch(
          "/api/historian/stats",
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Unable to retrieve live statistics");
        }

        const data = await response.json();

        const stats = data.stats as Record<
          string,
          {
            championships: number;
            playoffTrips: number;
            seasons: number;
            winPct: number;
          }
        >;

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

        const category:
          | "championships"
          | "playoffTrips"
          | "seasons"
          | "winPct" =
          isChampionshipLeaderboard
            ? "championships"
            : isPlayoffLeaderboard
              ? "playoffTrips"
              : isSeasonsLeaderboard
                ? "seasons"
                : "winPct";

        const minimumFiveSeasons =
          isWinPctLeaderboard &&
          (
            normalizedQuestion.includes("minimum 5") ||
            normalizedQuestion.includes("at least 5") ||
            normalizedQuestion.includes("five seasons") ||
            normalizedQuestion.includes("5 seasons")
          );

        const eligibleOwners = Object.entries(stats)
          .filter(
            ([, ownerStats]) =>
              !minimumFiveSeasons ||
              ownerStats.seasons >= 5
          );

        const maxValue = Math.max(
          ...eligibleOwners.map(
            ([, ownerStats]) => ownerStats[category]
          )
        );

        const leaders = eligibleOwners
          .filter(
            ([, ownerStats]) =>
              ownerStats[category] === maxValue
          )
          .map(
            ([ownerKey]) =>
              ownerNames[ownerKey] ?? ownerKey
          );

        const leaderText = leaders.join(" and ");

        let answerText = "";

        if (category === "championships") {
          answerText =
            `${leaderText} lead CFFL history with ` +
            `${maxValue} championships.`;
        }

        if (category === "playoffTrips") {
          answerText =
            `${leaderText} lead CFFL history with ` +
            `${maxValue} playoff appearances.`;
        }

        if (category === "seasons") {
          answerText =
            `${leaderText} have played the most CFFL seasons ` +
            `with ${maxValue} each.`;
        }

        if (category === "winPct") {
          answerText =
            `${leaderText} lead CFFL history with a ` +
            `${(maxValue * 100).toFixed(1)}% ` +
            `career winning percentage` +
            (
              minimumFiveSeasons
                ? " among owners with at least five seasons."
                : "."
            );
        }

        setAnswer({
          answer: answerText,
        });

        return;
      } catch (error) {
        console.error(
          "CFFL Historian leaderboard error:",
          error
        );

        setAnswer(result);
        return;
      }
    }

    // ----------------------------------
    // LIVE CAREER WINS & LOSSES LEADERBOARDS
    // ----------------------------------

    const isWinsLeaderboard =
      (
        normalizedQuestion.includes("most career wins") ||
        normalizedQuestion.includes("most wins") ||
        normalizedQuestion.includes("all-time wins") ||
        normalizedQuestion.includes("all time wins") ||
        normalizedQuestion.includes("second in all-time wins") ||
        normalizedQuestion.includes("second in all time wins")
      ) &&
      !normalizedQuestion.includes("against");

    const isLossesLeaderboard =
      (
        normalizedQuestion.includes("most career losses") ||
        normalizedQuestion.includes("most losses") ||
        normalizedQuestion.includes("all-time losses") ||
        normalizedQuestion.includes("all time losses") ||
        normalizedQuestion.includes("second-most career losses")
      ) &&
      !normalizedQuestion.includes("against");

    if (isWinsLeaderboard || isLossesLeaderboard) {
      try {
        const response = await fetch(
          "/api/historian/stats",
          { cache: "no-store" }
        );

        if (!response.ok) {
          throw new Error("Unable to retrieve live statistics");
        }

        const data = await response.json();

        const stats = data.stats as Record<
          string,
          {
            wins: number;
            losses: number;
          }
        >;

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

        const category = isWinsLeaderboard
          ? "wins"
          : "losses";

        const sorted = Object.entries(stats)
          .sort(
            (a, b) =>
              b[1][category] - a[1][category]
          );

        const isSecondPlace =
          normalizedQuestion.includes("second") ||
          normalizedQuestion.includes("2nd");

        const position = isSecondPlace ? 1 : 0;

        const [ownerKey, ownerStats] = sorted[position];

        const ownerName =
          ownerNames[ownerKey] ?? ownerKey;

        const total = ownerStats[category];

        const label =
          category === "wins" ? "wins" : "losses";

        const placement =
          isSecondPlace ? "second-most" : "most";

        setAnswer({
          answer:
            `${ownerName} has the ${placement} career ` +
            `${label} in CFFL history with ${total}.`,
          link: `/franchise/${
            ownerKey === "drewE"
              ? "drew-e"
              : ownerKey === "uncleLyle"
                ? "uncle-lyle"
                : ownerKey === "ryanEderle"
                  ? "ryan-ederle"
                  : ownerKey === "uncleJason"
                    ? "uncle-jason"
                    : ownerKey === "eMan"
                      ? "e-man"
                      : ownerKey
          }`,
          linkText: `View ${ownerName}'s Career`,
        });

        return;
      } catch (error) {
        console.error(
          "CFFL Historian leaderboard error:",
          error
        );

        setAnswer(result);
        return;
      }
    }

    // ----------------------------------
    // IDENTIFY CAREER STATISTICS QUESTIONS
    // ----------------------------------

    const isCareerRecordQuestion =
      (
        normalizedQuestion.includes("career") ||
        normalizedQuestion.includes("record") ||
        normalizedQuestion.includes("wins") ||
        normalizedQuestion.includes("losses") ||
        normalizedQuestion.includes("winning percentage")
      ) &&
      !normalizedQuestion.includes("against") &&
      !normalizedQuestion.includes("head-to-head") &&
      !normalizedQuestion.includes("rivalry");

    if (!isCareerRecordQuestion) {
      setAnswer(result);
      return;
    }

    // ----------------------------------
    // IDENTIFY THE OWNER
    // ----------------------------------

    const ownerNames: Record<string, string> = {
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

    const normalizedOwnerQuery = normalizedQuestion
      .replace(/\bdrew\s+e\b/g, "drewe")
      .replace(/\bryan\s+ederle\b/g, "ryanederle")
      .replace(/\buncle\s+lyle\b/g, "unclelyle")
      .replace(/\buncle\s+jason\b/g, "unclejason")
      .replace(/\be-man\b/g, "eman");

    const matchedOwner = Object.entries(ownerNames).find(
      ([key, name]) => {
        const normalizedName = name
          .toLowerCase()
          .replace(/[^a-z0-9]/g, "");

        return new RegExp(
          `\\b${normalizedName}\\b`
        ).test(normalizedOwnerQuery);
      }
    );

    if (!matchedOwner) {
      setAnswer(result);
      return;
    }

    const [ownerKey, ownerName] = matchedOwner;

    // ----------------------------------
    // RETRIEVE LIVE CAREER STATISTICS
    // ----------------------------------

    try {
      const response = await fetch(
        "/api/historian/stats",
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("Unable to retrieve live statistics");
      }

      const data = await response.json();

      const stats = data.stats?.[ownerKey];

      if (!stats) {
        setAnswer(result);
        return;
      }

      // ----------------------------------
      // BUILD LIVE CAREER ANSWER
      // ----------------------------------

      const record =
        `${stats.wins}-${stats.losses}` +
        (stats.ties > 0 ? `-${stats.ties}` : "");

      const winPct =
        (stats.winPct * 100).toFixed(1);

      const ownerSlugs: Record<string, string> = {
        drewE: "drew-e",
        uncleLyle: "uncle-lyle",
        ryanEderle: "ryan-ederle",
        uncleJason: "uncle-jason",
        eMan: "e-man",
      };

      const ownerLink =
        `/franchise/${ownerSlugs[ownerKey] ?? ownerKey}`;

      setAnswer({
        answer:
          `${ownerName}'s current CFFL career record ` +
          `is ${record}, with a ${winPct}% ` +
          `winning percentage across ${stats.seasons} seasons.`,
        link: ownerLink,
        linkText: `View ${ownerName}'s Career`,
      });

    } catch (error) {
      console.error(
        "CFFL Historian live stats error:",
        error
      );

      // Preserve historical answer if live data is unavailable.
      setAnswer(result);
    }
  } 

  return (
    <div
      style={{
        background: "#111c2d",
        padding: "24px",
        borderRadius: "16px",
        marginBottom: "24px",
      }}
    >
      <h2
        style={{
          color: "#22c55e",
          fontSize: "26px",
          marginTop: 0,
        }}
      >
        🤖 Ask the CFFL Historian
      </h2>

      <p
        style={{
          color: "#94a3b8",
          marginBottom: "20px",
        }}
      >
        Have a question about CFFL history?
        Ask the Historian and explore 20 years
        of championships, owners, and rivalries.
      </p>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          handleAsk(question);
        }}
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "10px",
          marginBottom: "16px",
        }}
      >
        <input
          type="text"
          value={question}
          onChange={(e) =>
            setQuestion(e.target.value)
          }
          placeholder="Ask about CFFL history..."
          aria-label="Ask a CFFL history question"
          style={{
            flex: "1 1 240px",
            minWidth: 0,
            padding: "12px",
            borderRadius: "8px",
            border: "1px solid #334155",
            background: "#1b2a40",
            color: "#ffffff",
            fontSize: "16px",
          }}
        />

        <button
          type="submit"
          style={{
            background: "#22c55e",
            color: "#111827",
            padding: "12px 20px",
            borderRadius: "8px",
            border: "none",
            fontWeight: "bold",
            cursor: "pointer",
          }}
        >
          Ask
        </button>
      </form>

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: "8px",
          marginBottom: "20px",
        }}
      >
        {suggestedQuestions.map((suggestion) => (
          <button
            key={suggestion}
            type="button"
            onClick={() => handleAsk(suggestion)}
            style={{
              background: "#1b2a40",
              color: "#cbd5e1",
              padding: "8px 12px",
              borderRadius: "8px",
              border: "1px solid #334155",
              cursor: "pointer",
            }}
          >
            {suggestion}
          </button>
        ))}
      </div>

      {answer && (
        <div
          role="status"
          aria-live="polite"
          style={{
            background: "#1b2a40",
            padding: "20px",
            borderRadius: "12px",
            borderLeft: "4px solid #22c55e",
          }}
        >
          <div
            style={{
              color: "#94a3b8",
              fontSize: "13px",
              marginBottom: "8px",
            }}
          >
            CFFL HISTORIAN
          </div>

          <div
            style={{
              color: "#e2e8f0",
              fontSize: "17px",
              lineHeight: "1.6",
            }}
          >
            {answer.answer}
          </div>

          {answer.link && (
            <div style={{ marginTop: "14px" }}>
              <Link
                href={answer.link}
                style={{
                  color: "#22c55e",
                  fontWeight: "bold",
                  textDecoration: "none",
                }}
              >
                {answer.linkText ?? "View Source"} →
              </Link>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
