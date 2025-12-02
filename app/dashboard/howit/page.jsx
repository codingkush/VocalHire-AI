import Head from "next/head";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";

const HowItWorks = () => {
  return (
    <>
      <Head>
        <title>How It Works - AI Mock Interview</title>
        <meta
          name="description"
          content="Learn how our AI Mock Interview works."
        />
      </Head>
      <main className="p-8 mt-10">
        <h1 className="text-4xl md:text-5xl font-bold text-center mb-10 text-foreground">How It Works</h1>
        <section className="space-y-8 max-w-4xl mx-auto">
          <Accordion type="single" collapsible>
            <AccordionItem className="premium-question-card bg-transparent mb-8" value="item-1">
              <AccordionTrigger>
                <h2 className="text-xl md:text-3xl font-semibold mb-2">
                  Step 1: Prepare for the Interview
                </h2>
              </AccordionTrigger>
              <AccordionContent className="bg-transparent card-inner p-6 md:p-8">
                <div className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  <p className="mb-4">
                    Begin by telling the system what you need — this is the most important step for personalization. Select the interview type (e.g., behavioral, system design, frontend, backend), the target role, your experience level, and the difficulty of questions you want to practice. The more precise you are, the better the AI can tailor question selection, difficulty, and feedback.
                  </p>

                  <h3 className="font-semibold mb-2">What the AI learns from your selections</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Role & domain context — to focus on relevant topics and terminology.</li>
                    <li>Experience level — to calibrate question difficulty and pacing.</li>
                    <li>Preferred focus areas — e.g., algorithms, system design, behavioral skills.</li>
                    <li>Response style preferences — time limits, depth of answers, and expected format.</li>
                    <li>Performance objectives — practice for interviews, skill improvement, or mock evaluations.</li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem className="premium-question-card bg-transparent mb-8" value="item-2">
              <AccordionTrigger>
                <h2 className="text-xl md:text-3xl font-semibold mb-2">
                  Step 2: Start the AI Interview
                </h2>
              </AccordionTrigger>
              <AccordionContent className="bg-transparent card-inner p-6 md:p-8">
                <div className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  <p className="mb-4">
                    The AI conducts the interview in a conversational, human-like way. It asks a curated sequence of questions based on your selections, listens to or reads your answers, and evaluates them in real time. You can pause, ask for clarification, or request follow-up questions — the flow is designed to mimic a live interviewer while giving you control.
                  </p>

                  <h3 className="font-semibold mb-2">How responses are evaluated</h3>
                  <ul className="list-disc pl-5 space-y-2">
                    <li><strong>Clarity:</strong> Is the answer structured and easy to follow?</li>
                    <li><strong>Technical understanding:</strong> Does the response show correct concepts, trade-offs, and depth?</li>
                    <li><strong>Confidence & communication:</strong> Is the delivery concise, confident, and professional?</li>
                    <li><strong>Problem-solving:</strong> Are the steps logical — approach, trade-offs, and edge cases?</li>
                    <li><strong>Practicality:</strong> Does the answer include actionable examples or code snippets when applicable?</li>
                  </ul>
                </div>
              </AccordionContent>
            </AccordionItem>

            <AccordionItem className="premium-question-card bg-transparent mb-8" value="item-3">
              <AccordionTrigger>
                <h2 className="text-xl md:text-3xl font-semibold mb-2">
                  Step 3: Receive Feedback
                </h2>
              </AccordionTrigger>
              <AccordionContent className="bg-transparent card-inner p-6 md:p-8">
                <div className="text-base md:text-lg leading-relaxed text-muted-foreground">
                  <p className="mb-4">
                    After your session, the platform generates a clear, actionable feedback report. This includes a score breakdown, written analysis of your answers, and prioritized recommendations to help you improve quickly. Feedback is designed to be specific — not just "good" or "bad" — so you can iterate on your preparation intentionally.
                  </p>

                  <h3 className="font-semibold mb-2">What the feedback includes</h3>
                  <ul className="list-disc pl-5 space-y-2 mb-4">
                    <li><strong>Strengths:</strong> Highlights where you demonstrated depth, clarity, and strong communication.</li>
                    <li><strong>Weaknesses:</strong> Specific gaps, missing details, or areas where confidence or structure could improve.</li>
                    <li><strong>Ideal answer guide:</strong> A short, annotated example of a strong answer — what to cover and how to structure it.</li>
                    <li><strong>Actionable next steps:</strong> Practice prompts, targeted resources, and suggested drills to close gaps.</li>
                    <li><strong>Scores & metrics:</strong> Quantitative indicators (e.g., clarity, technical depth, communication) so you can track progress over time.</li>
                  </ul>

                  <p>
                    Use the feedback to create focused practice plans. Re-run similar questions, follow the suggested actions, and track how your scores evolve — that’s the fastest way to level up before interviews.
                  </p>
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </section>
      </main>
    </>
  );
};

export default HowItWorks;
