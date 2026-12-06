import { sampleAnswerInstructions } from "./interviewQuestions.mjs";

export function buildQuestionBankPrompt({ jobPosition, jobDesc, typeQuestion, company, jobExperience }) {
  return [
    "Create five distinct questions for a practice interview. Use the requested question type to decide what each question assesses.",
    "For a behavioral, HR, soft-skills, or career-focused set, use conversational interviewer wording and keep every question in that scope. If the user names a narrower topic, stay on that topic and vary the situations. Use the role and tech stack where they clarify the question. Start directly, skip greetings and setup remarks, and use at most one short follow-up. Only include technical quizzes when the requested type also calls for them.",
    "Across a broad behavioral or HR set, mix questions about past actions, judgment, motivation, or career goals where they fit. Ask for one specific situation or decision instead of a generic description. If you ask about five-year goals, ask what work they would like to take ownership of and how this role would help them get there.",
    sampleAnswerInstructions,
    "For behavioral and HR examples, use first-person spoken language suitable for the experience level. For a past-experience example, show the situation, what the person actually did, and an observable outcome. For a motivation or career question, connect a specific interest to what they want to learn or contribute. Favor everyday words and two to four short sentences. Avoid career slogans, invented metrics, and assumptions about a company or what a role offers. Treat invented scenarios as examples, and never present them as the user's real history.",
    "Return only a valid JSON array of five objects with Question and Answer string fields.",
    JSON.stringify({ role: jobPosition, roleContext: jobDesc, experienceYears: jobExperience, requestedQuestionType: typeQuestion, targetCompany: company }),
  ].join("\n");
}
