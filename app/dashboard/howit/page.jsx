import Link from "next/link";
import SpotlightCard from "@/app/_components/SpotlightCard";
import { AudioLines, ArrowRight, BookOpen, ClipboardCheck, Mic } from "lucide-react";

const steps = [
  { title: "Set up a mock interview", description: "Choose a job title, the skills you want to cover, and your experience level. VocalHire uses those details to create a set of practice questions.", icon: AudioLines },
  { title: "Answer out loud", description: "Open an interview and read or listen to the question. Allow microphone access when you record. You can review the mic level as you speak and move on once your answer is saved.", icon: Mic },
  { title: "Review your answers", description: "Open Feedback from your practice history to compare your transcript with a sample answer. Use the feedback to pick one thing to improve next time.", icon: ClipboardCheck },
  { title: "Practice with the question bank", description: "Generate a set for a role or company, then open any question to study its sample answer without recording.", icon: BookOpen },
];

export default function Guide() {
  return (
    <main>
      <header className="vh-hero-panel vh-workspace-hero">
        <div><h1 className="vh-title">Your practice guide</h1><p className="vh-muted">From your first question to a stronger answer.</p></div>
        <Link data-tour="replay" className="vh-button" href="/dashboard?tour=1">Take the tour <ArrowRight size={16} aria-hidden /></Link>
      </header>
      <div className="vh-guide-grid">
        {steps.map(({ title, description, icon: Icon }) => (
          <SpotlightCard as="article" className="vh-panel vh-guide-step" key={title}>
            <span className="vh-icon"><Icon size={21} aria-hidden /></span>
            <div><h2 className="vh-section-title">{title}</h2><p className="vh-muted">{description}</p></div>
          </SpotlightCard>
        ))}
      </div>
    </main>
  );
}
