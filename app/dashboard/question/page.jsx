import Link from "next/link";
import SpotlightCard from "@/app/_components/SpotlightCard";
import AddQuestions from "../_components/AddQuestions";
import SavedPracticeList from "../_components/SavedPracticeList";

const Questions = () => {
  return (
    <main>
      <section className="vh-hero-panel">
        <div><h1 className="vh-title">Question bank</h1><p className="vh-muted">Generate and revisit question sets for the roles you&apos;re preparing for.</p></div>
        <AddQuestions />
      </section>
      <SpotlightCard as="article" className="vh-panel vh-example-set" data-tour="example-card">
        <div><h2 className="vh-section-title">Behavioral practice</h2><p className="vh-muted">Try four questions about teamwork, mistakes, feedback, and where you want to grow.</p></div>
        <Link className="vh-secondary" href="/dashboard/pyq/example">Open sample set</Link>
      </SpotlightCard>
      <SavedPracticeList kind="question" />
    </main>
  );
};

export default Questions;