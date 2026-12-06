"use client";

import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useUser } from "@clerk/nextjs";
import { ArrowLeft, ArrowRight, Compass, X } from "lucide-react";

const home = "/dashboard";
const bank = home + "/question";
const sample = home + "/pyq/example";
const guide = home + "/howit";
const plans = home + "/upgrade";

function walkthrough(interview) {
  return [
    { path: home, selector: '[data-tour="new-interview"] button', title: "Set up an interview", text: "Open New interview to see how to tailor the questions to a role. You can explore the form without generating a session.", action: "Open form" },
    { path: home, form: true, title: "Choose your practice brief" },
    { path: home, selector: interview ? '[data-tour="saved-interview"]' : '[data-tour="practice-history"]', title: "Your practice history", text: interview ? "This card belongs to a saved session. Start interview opens its setup. Feedback opens your previous answers. Let's open the session." : "After you create an interview, its card appears here. Start interview reopens setup. Feedback takes you to the answers you have recorded.", action: interview ? "Open interview" : "Visit bank" },
    ...(interview ? [
      { path: interview, selector: '[data-tour="setup-devices"]', title: "Get ready to speak", text: "Check the role and experience level, then use Preview camera if you want to see your framing. Start interview takes you to the first question.", action: "Enter studio" },
      { path: interview + "/start", selector: '[data-tour="studio-question"]', title: "Read or listen", text: "Read aloud speaks the current question. The progress bar shows where you are. Previous and Next question let you move through this set." },
      { path: interview + "/start", selector: '[data-tour="studio-record"]', title: "Record an answer", text: "Show camera lets you check your framing. Record answer starts the microphone. Choose Stop recording when you finish so VocalHire can process your response.", action: "Visit bank" },
    ] : []),
    { path: bank, selector: '.vh-hero-panel button', title: "Build a question bank", text: "New question set asks for a role, company, experience, and topics. Your saved sets stay on this page. You can try the reading experience with the sample below." },
    { path: bank, selector: '[data-tour="example-card"]', title: "Open this practice card", text: "Choose Open sample set on the card or below. Inside, each question expands so you can rehearse your answer before reading an example.", action: "Open sample set" },
    { path: sample, selector: '[data-tour="sample-question"] summary', title: "Try answering first", text: "Think of a disagreement you helped resolve. Select the question to reveal the sample response.", action: "Reveal answer" },
    { path: sample, selector: '[data-tour="sample-question"] .vh-question-answer', expanded: true, title: "Compare the answers", text: "Notice how the speaker names a specific disagreement, describes what they did, and gives the outcome. Look for those three details in your own answer.", action: "View plans" },
    { path: plans, selector: '[data-tour="plan-card"]', title: "Read a plan card", text: "Check the price, billing period, and included features. Open test checkout is available on each card.", action: "Visit guide" },
    { path: guide, selector: '[data-tour="replay"]', title: "Replay the walkthrough", text: "The Guide covers preparation, recording, feedback, and question sets. Choose Take the tour here whenever you want another walkthrough." },
  ];
}

export default function PracticeTour() {
  const path = usePathname();
  const router = useRouter();
  const [interview, setInterview] = useState(null);
  const steps = useMemo(() => walkthrough(interview), [interview]);
  const [step, setStep] = useState(null);
  const current = steps[step] ?? null;
  function start() {
    setInterview(document.querySelector('[data-tour="saved-interview"] .vh-secondary')?.getAttribute("href") || null);
    setPrompt(false);
    setStep(0);
  }
  function go(index) {
    const next = steps[index];
    if (next.path !== path) router.push(next.path);
    if (next.form) document.querySelector('[data-tour="new-interview"] button')?.click();
    setStep(index);
  }
  const { user } = useUser();
  const userId = user?.id;
  const [prompt, setPrompt] = useState(false);
  const [bounds, setBounds] = useState(null);
  const panelRef = useRef(null);
  const returnFocus = useRef(null);

  useEffect(() => {
    if (!userId || path !== home) return;
    const url = new URL(window.location.href);
    if (url.searchParams.has("tour")) {
      url.searchParams.delete("tour");
      window.history.replaceState(window.history.state, "", url.pathname + url.search + url.hash);
      start();
      return;
    }
    let seen = false;
    try { seen = localStorage.getItem(`vocalhire:tour:v2:${userId}`) === "seen"; } catch {}
    setPrompt(!seen);
  }, [userId, path]);

  const finish = useCallback(() => {
    try { localStorage.setItem(`vocalhire:tour:v2:${userId}`, "seen"); } catch {}
    setPrompt(false);
    setStep(null);
    requestAnimationFrame(() => {
      const fallback = document.querySelector('[data-tour="new-interview"] button');
      if (returnFocus.current?.isConnected) returnFocus.current.focus();
      else fallback?.focus();
    });
  }, [userId]);

  useEffect(() => {
    if (!current || current.form || current.path !== path) { setBounds(null); return; }
    let target;
    const details = document.querySelector('[data-tour="sample-question"]');
    if (path === sample && details) details.open = !!current.expanded;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function measure() {
      const found = document.querySelector(current.selector);
      if (found && target !== found) {
        target = found;
        observer?.observe(target);
        target.scrollIntoView({ block: "center", inline: "nearest", behavior: reduceMotion ? "instant" : "smooth" });
      }
      const rect = target?.getBoundingClientRect();
      if (!rect || rect.width === 0 || rect.height === 0) {
        setBounds(null);
        return;
      }
      const top = Math.max(4, rect.top - 5);
      const left = Math.max(4, rect.left - 5);
      const right = Math.min(window.innerWidth - 4, rect.right + 5);
      const bottom = Math.min(window.innerHeight - 4, rect.bottom + 5);
      setBounds(right > left && bottom > top ? { top, left, width: right - left, height: bottom - top, dockTop: top > window.innerHeight * .48 } : null);
    }

    const observer = typeof ResizeObserver === "function" ? new ResizeObserver(measure) : null;
    const changes = new MutationObserver(measure);
    const main = document.querySelector("main");
    if (main) changes.observe(main, { childList: true, subtree: true });
    measure();
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      changes.disconnect();
      observer?.disconnect();
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [current, path]);

  useEffect(() => {
    if (step === 0) panelRef.current?.focus({ preventScroll: true });
  }, [step]);

  useEffect(() => {
    if (!current || current.path !== path) return;
    function follow(event) {
      if (!(event.target instanceof Element)) return;
      const link = event.target.closest("a");
      const next = steps[step + 1];
      if (current.form) return;
      if (step === 0 && event.target.closest(current.selector)) setStep(1);
      else if (next && link?.getAttribute("href") === next.path) setStep(step + 1);
      else if (link) finish();
      else if (path === sample && !current.expanded && event.target.closest(current.selector)) setStep(step + 1);
    }
    function closed() {
      if (!current.form) return;
      setInterview(document.querySelector('[data-tour="saved-interview"] .vh-secondary')?.getAttribute("href") || null);
      setStep(step + 1);
    }
    document.addEventListener("click", follow);
    window.addEventListener("vh-interview-form-closed", closed);
    return () => { document.removeEventListener("click", follow); window.removeEventListener("vh-interview-form-closed", closed); };
  }, [current, path, step, steps, finish]);

  useEffect(() => {
    if (!current?.form || path !== home) return;
    document.documentElement.dataset.interviewFormTour = "true";
    return () => { delete document.documentElement.dataset.interviewFormTour; };
  }, [current?.form, path]);
  const last = step === steps.length - 1;

  return (
    <>
      {path === home && prompt && step === null && (
        <aside className="vh-tour-invite" aria-label="Guided tour prompt">
          <Compass size={23} aria-hidden />
          <div><strong>New to VocalHire?</strong><p>Walk through interview setup, explore a question set, and reveal a sample answer.</p></div>
          <button type="button" className="vh-secondary" onClick={event => { returnFocus.current = event.currentTarget; start(); }}>Take guided tour</button>
          <button type="button" className="vh-tour-close" aria-label="Dismiss tour prompt" onClick={finish}><X size={17} aria-hidden /></button>
        </aside>
      )}
      {current && !current.form && current.path === path && createPortal(
        <div className="vh-theme vh-workspace vh-coach-layer">
          {bounds && <div className="vh-coach-outline" aria-hidden style={{ top: bounds.top, left: bounds.left, width: bounds.width, height: bounds.height }} />}
          <section
            role="dialog" aria-labelledby="vh-tour-heading" tabIndex={-1} ref={panelRef}
            className={`vh-coach-card${bounds?.dockTop ? " vh-coach-top" : ""}`}
            onKeyDown={event => { if (event.key === "Escape") { event.stopPropagation(); finish(); } }}
          >
            <div className="vh-tour-top">
              <span className="vh-coach-step">Step {step + 1} of {steps.length}</span>
              <button type="button" className="vh-tour-close" aria-label="Close guided tour" onClick={finish}><X size={17} aria-hidden /></button>
            </div>
            <div aria-live="polite"><h2 id="vh-tour-heading">{current.title}</h2><p>{current.text}</p></div>
            <div className="vh-coach-actions">
              <button type="button" className="vh-quiet-link" onClick={finish}>Skip tour</button>
              <button type="button" className="vh-secondary" disabled={!step} onClick={() => go(step - 1)}><ArrowLeft size={14} aria-hidden /> Back</button>
              <button type="button" className="vh-button" onClick={last ? finish : () => go(step + 1)}>
                {last ? "Done" : <>{current.action || "Next"} <ArrowRight size={14} aria-hidden /></>}
              </button>
            </div>
          </section>
        </div>,
        document.body
      )}
    </>
  );
}
