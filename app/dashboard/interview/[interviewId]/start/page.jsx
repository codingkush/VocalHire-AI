"use client";

import LoadingCards from "@/app/_components/LoadingCards";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, AudioLines, Volume2 } from "lucide-react";
import { getInterview } from "@/app/dashboard/data";
import { ModeToggle } from "@/components/ModeToggle";
import { parseInterviewQuestions } from "@/utils/interviewQuestions.mjs";
import RecordAnswerSection from "./_components/RecordAnswerSection";
import styles from "./studio.module.css";

export default function StartInterview({ params }) {
  const interviewId = params.interviewId;
  const [interview, setInterview] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let active = true;
    setInterview(null);
    setError("");
    setIndex(0);
    getInterview(interviewId).then(([result]) => {
      if (!active) return;
      if (!result) {
        setError("This interview could not be found.");
        return;
      }
      const items = parseInterviewQuestions(result.jsonMockResp);
      if (!items.length) {
        setError("This interview has no readable questions.");
        return;
      }
      setQuestions(items);
      setInterview(result);
    }).catch(() => {
      if (active) setError("Could not load this interview. Please try again.");
    });
    return () => {
      active = false;
      window.speechSynthesis?.cancel();
    };
  }, [interviewId, attempt]);

  function moveQuestion(offset) {
    window.speechSynthesis?.cancel();
    setIndex(current => current + offset);
  }

  function readQuestion() {
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(questions[index].Question));
  }

  const question = questions[index];
  const last = index === questions.length - 1;

  return (
    <main className={`vh-theme ${styles.studio}`} aria-labelledby="studio-title" data-busy={busy || undefined}>
      <header className={styles.header}>
        <Link href="/dashboard" className={styles.quietButton}><ArrowLeft size={16} aria-hidden /> Dashboard</Link>
        <ModeToggle />
      </header>
      <div className={styles.content}>
        <div className={styles.title}>
          <AudioLines size={24} aria-hidden />
          <h1 id="studio-title" className="vh-title">Interview studio</h1>
        </div>
        {error && <div className={styles.notice}><p role="alert">{error}</p><button type="button" className={styles.quietButton} onClick={() => setAttempt(value => value + 1)}>Try again</button></div>}
        {!error && !interview && <LoadingCards label="Opening the studio..." />}
        {interview && (
          <>
            <div className={styles.progressLabel}><span>{interview.jobPosition}</span><span>Question {index + 1} of {questions.length}</span></div>
            <progress className={styles.progress} aria-label="Interview progress" value={index + 1} max={questions.length} />
            <div className={styles.columns}><div className={styles.questionColumn}>
            <section data-tour="studio-question" className={styles.questionCard} aria-label="Current question">
              <h2>{question.Question}</h2>
              <button type="button" className={styles.quietButton} onClick={readQuestion} disabled={busy || (typeof window !== "undefined" && !window.speechSynthesis)}>
                <Volume2 size={17} aria-hidden /> Read aloud
              </button>
            </section>

            <nav className={styles.navigation} aria-label="Interview questions">
              <button type="button" className={styles.quietButton} onClick={() => moveQuestion(-1)} disabled={!index || busy}>
                <ArrowLeft size={17} aria-hidden /> Previous
              </button>
              {last && !busy ? (
                <Link className="vh-secondary" href={`/dashboard/interview/${interviewId}/feedback`}>View feedback <ArrowRight size={17} aria-hidden /></Link>
              ) : (
                <button type="button" className="vh-secondary" onClick={() => moveQuestion(1)} disabled={busy}>
                  {last ? "View feedback" : "Next question"} <ArrowRight size={17} aria-hidden />
                </button>
              )}
            </nav>
            </div>
            <RecordAnswerSection key={index} question={question} interviewId={interviewId} role={interview.jobPosition} experienceYears={interview.jobExperience} onBusyChange={setBusy} />
            </div>
          </>
        )}
      </div>
    </main>
  );
}
