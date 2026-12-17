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

    // Get the existing Historian answer first.
    const result = askCFFLHistorian(value);

    // Only request live statistics for career-record questions.
    const normalizedQuestion = value.toLowerCase();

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

    try {
      const response = await fetch(
        "/api/historian/stats",
        { cache: "no-store" }
      );

      if (!response.ok) {
        throw new Error("Unable to retrieve live statistics");
      }

      const data = await response.json();

      // Live statistics are now available.
      // We'll connect them to the answer logic next.
      console.log(
        "CFFL Historian live career stats:",
        data.stats
      );

      setAnswer(result);
    } catch (error) {
      console.error(
        "CFFL Historian live stats error:",
        error
      );

      // Preserve the existing historical answer if the API fails.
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
