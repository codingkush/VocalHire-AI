import Link from "next/link";
import { ArrowLeft, ChevronDown } from "lucide-react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { getQuestion } from "@/app/dashboard/data";

const example = {
  jobPosition: "Behavioral practice",
  typeQuestion: "4 questions",
  MockQuestionJsonResp: [
    {
      Question: "Tell me about a time you and a teammate disagreed on what to do next. How did you move things forward?",
      Answer: "On a class project, my teammate wanted to ship the whole dashboard on Friday. I was worried we hadn't tested the charts on older phones. I asked what needed to be ready for the demo, and we agreed to ship the core dashboard first. We made the demo deadline and caught a chart bug before sharing the rest.",
      practiceTip: "Pick a real disagreement. Explain both concerns and the part you played in reaching a decision.",
    },
    {
      Question: "Tell me about something you got wrong on a project. What did you do once you noticed it?",
      Answer: "I built a search filter that worked on my demo data, but I missed the case where no results came back. My teammate caught it during a review. I added an empty state, wrote a test for it, and checked how the filter behaved with a slow connection. Since then, I sketch the loading, empty, and error states before I build the feature.",
      practiceTip: "Choose a mistake you can own. Say what you fixed and what you do differently now.",
    },
    {
      Question: "What?s a piece of feedback you didn?t agree with at first? What did you do with it?",
      Answer: "A designer told me the buttons on a form were hard to tell apart. I thought the labels were clear, so I asked her to walk me through where she hesitated. Once I saw it, I made the main action more prominent and gave the secondary action a quieter treatment. On the next walkthrough, she could go through the form without stopping to ask which button to use.",
      practiceTip: "Use feedback you actually received. Point to a change someone else could see.",
    },
    {
      Question: "When you think about the next five years, what kind of work do you want to be trusted with? How would this role help you get there?",
      Answer: "In five years, I'd like to be the frontend engineer a team trusts to take an awkward workflow and make it easier to use. I enjoyed that part of building a signup flow for a class project, especially seeing where people got stuck. In this role, I'd like to get better at accessibility and debugging real user issues. Over time, I'd like to own a feature from the first conversation with users through the changes we make after launch.",
      practiceTip: "Pick a skill or responsibility you honestly want to grow into. Connect it to something you've already enjoyed doing and one thing you'd learn in this role.",
    },
  ],
};

export default async function QuestionSet({ params }) {
  const isExample = params.pyqId === "example";
  const [record] = isExample ? [example] : await getQuestion(params.pyqId).catch(() => []);
  let items = [];
  if (record?.MockQuestionJsonResp) {
    try {
      const raw = record.MockQuestionJsonResp;
      const parsed = typeof raw === "string" ? JSON.parse(raw.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, "")) : raw;
      items = Array.isArray(parsed) ? parsed : [];
    } catch {}
  }

  return (
    <main>
      <Link className="vh-back" href="/dashboard/question"><ArrowLeft size={16} aria-hidden /> Question bank</Link>
      <header className="vh-hero-panel vh-workspace-hero mt-4">
        <div>
          <h1 className="vh-title">{record?.jobPosition || "Question set"}</h1>
          {record && <p className="vh-muted">{[record.company, record.typeQuestion].filter(Boolean).join(" · ")}</p>}
          {isExample && <p className="vh-muted mt-2">Answer out loud first. The example responses come from a fictional early-career frontend candidate. Use your own projects, school, or work experience.</p>}
        </div>
      </header>
      {!items.length && <p className="vh-empty">{record ? "This set has no readable questions." : "This question set could not be loaded."}</p>}
      <div className="vh-review">
        {items.map((item, index) => (
          <article className="vh-panel" key={index}>
            <details data-tour={isExample && index === 0 ? "sample-question" : undefined}>
              <summary>{item?.Question || `Question ${index + 1}`} <ChevronDown size={18} aria-hidden /></summary>
              <div className="vh-question-answer prose max-w-none dark:prose-invert">
                {isExample && <p className="font-semibold">Example response</p>}
                <ReactMarkdown remarkPlugins={[remarkGfm]}>{typeof item?.Answer === "string" ? item.Answer : "No sample answer is available."}</ReactMarkdown>
                {isExample && <p><strong>Make it yours.</strong> {item.practiceTip}</p>}
              </div>
            </details>
          </article>
        ))}
      </div>
    </main>
  );
}
