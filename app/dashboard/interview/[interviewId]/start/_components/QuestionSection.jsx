import { Lightbulb, Volume2 } from "lucide-react";
import React from "react";
import { FancyCard } from "@/components/ui/card";

const QuestionSection = ({ mockInterviewQuestion, activeQuestionIndex }) => {
  const textToSpeech = (text) => {
    if ("speechSynthesis" in window) {
      const speech = new SpeechSynthesisUtterance(text);
      window.speechSynthesis.speak(speech);
    } else {
      alert("Sorry, your browser does not support text to speech.");
    }
  };
  return (
    mockInterviewQuestion && (
  <FancyCard className="flex flex-col justify-between p-6 my-1 rounded-xl bg-white/80 dark:bg-slate-800/60 border border-orange-100/20 dark:border-orange-900 shadow-sm">
        <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
          {mockInterviewQuestion &&
            mockInterviewQuestion.map((question, index) => (
              <button
                key={index}
                onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                className={`p-2 rounded-full text-center text-xs md:text-sm cursor-pointer transition-all duration-200 inline-flex items-center justify-center font-medium ${
                  activeQuestionIndex == index
                    ? 'bg-gradient-to-r from-[#a855f7] via-[#ec4899] to-[#ff9966] text-white shadow-[0_6px_20px_rgba(99,102,241,0.12)]'
                    : 'gradient-border-light bg-transparent text-slate-700 dark:text-slate-200 hover:bg-gradient-to-r hover:from-[#a855f7] hover:via-[#ec4899] hover:to-[#ff9966] hover:text-transparent hover:bg-clip-text'
                }`}
              >
                Q{index + 1}
              </button>
            ))}
        </div>
        <h2 className="my-6 text-md md:text-lg text-slate-800 dark:text-slate-100 font-semibold">
          {mockInterviewQuestion[activeQuestionIndex]?.Question}
        </h2>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <button
              onClick={() =>
                textToSpeech(mockInterviewQuestion[activeQuestionIndex]?.Question)
              }
              className="rounded-full p-0.5 gradient-border-light dark:gradient-border-dark inline-flex items-center justify-center"
              aria-label={`Listen to question ${activeQuestionIndex + 1}`}
            >
              <div className="p-2 rounded-full bg-white/90 dark:bg-slate-700 text-indigo-600 dark:text-indigo-300">
                <Volume2 />
              </div>
            </button>
            <span className="text-sm text-slate-600 dark:text-slate-300">Listen</span>
          </div>
          <div className="hidden md:block">
            <div className="gradient-border-light rounded-xl overflow-hidden dark:gradient-border-dark">
              <div className="p-4 mt-6 bg-white/60 dark:bg-slate-900/40 text-sm text-slate-700 dark:text-slate-300">
                <h2 className="flex gap-2 items-center text-orange-600 dark:text-yellow-400">
                  <Lightbulb />
                  <strong>Note:</strong>
                </h2>
                <h2 className="text-sm text-slate-600 dark:text-yellow-300 my-2">
                  {process.env.NEXT_PUBLIC_QUESTION_NOTE}
                </h2>
              </div>
            </div>
          </div>
        </div>
      </FancyCard>
    )
  );
};

export default QuestionSection;
