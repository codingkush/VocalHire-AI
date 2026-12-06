export const sampleAnswerInstructions = [
  "Write each sample answer as a concise, technically accurate response someone could say aloud.",
  "Answer every part of the question. If it asks for an example, name a specific example, describe its use case, and explain what happens. Include a short inline code expression when useful.",
  "Adapt the depth and examples to the target role, experience, and technologies provided. Use company context only when relevant and avoid claims about its private systems or interview process.",
  "Choose a structure that fits each question. Explain concepts with a practical use case, show steps and verification for debugging, compare trade-offs for design decisions, and use a clearly hypothetical situation and outcome for behavioral questions.",
  "Vary the openings, examples, and phrasing across the set. Avoid repeating the same project or stock introduction. Never write as if the candidate personally did something they did not report.",
  "Distinguish what a technique guarantees from what depends on implementation or measurement. In hypothetical stories, prefer concrete observed outcomes over speculative performance gains.",
  "Before returning the set, check each answer against its question and fill in any missing parts.",
].join(" ");

function questionKey(text) {
  return text.normalize("NFKC").trim().replace(/\s+/g, " ").replace(/[?!.]+$/, "").trimEnd().toLowerCase();
}

export function feedbackScore(rating) {
  const value = String(rating ?? "").trim().match(/^(\d+(?:\.\d+)?)\s*(?:\/\s*10)?$/)?.[1];
  const score = Number(value);
  return score >= 0 && score <= 10 ? score : null;
}

export function questionFeedbackHistory(rows, questions) {
  const history = new Map();
  for (const row of rows) {
    const key = questionKey(row.question);
    const group = history.get(key) ?? { recent: null, best: null };

    if (!group.recent || row.id > group.recent.id) group.recent = row;

    const score = feedbackScore(row.rating);
    const bestScore = feedbackScore(group.best?.rating);
    if (score !== null && (bestScore === null || score > bestScore || (score === bestScore && row.id > group.best.id))) {
      group.best = row;
    }
    history.set(key, group);
  }

  const ordered = questions.map(({ Question, Answer }) => {
    const key = questionKey(Question);
    const group = history.get(key) ?? { recent: null, best: null };
    history.delete(key);
    return { question: Question, example: group.recent?.correctAns || Answer, ...group };
  });

  for (const group of history.values()) {
    ordered.push({ question: group.recent.question, example: group.recent.correctAns, ...group });
  }
  return ordered;
}

export function parseInterviewQuestions(raw) {
  let value = raw;
  for (let depth = 0; depth < 2 && typeof value === "string"; depth++) {
    const source = value.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "");
    try {
      value = JSON.parse(source);
    } catch {
      const block = source.match(/\{[\s\S]*\}|\[[\s\S]*\]/)?.[0];
      if (!block) return [];
      try {
        value = JSON.parse(block);
      } catch {
        return [];
      }
    }
  }

  const items = Array.isArray(value) ? value : value?.questions ?? value?.Questions;
  if (!Array.isArray(items)) return [];

  const seen = new Set();
  return items.flatMap(item => {
    const question = item?.Question ?? item?.question;
    const answer = item?.Answer ?? item?.answer;
    if (typeof question !== "string" || !question.trim()) return [];
    const key = questionKey(question);
    if (seen.has(key)) return [];
    seen.add(key);
    return [{ Question: question.trim(), Answer: typeof answer === "string" ? answer : null }];
  });
}
