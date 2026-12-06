import SpotlightCard from "@/app/_components/SpotlightCard";
import AddNewInterview from "./_components/AddNewInterview";
import PracticeGreeting from "./_components/PracticeGreeting";
import SavedPracticeList from "./_components/SavedPracticeList";
import { AudioLines, CalendarPlus } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  return (
    <main>

      <section className="vh-hero-panel vh-practice-hero">
        <div className="vh-hero-decoration" aria-hidden="true">
          <AudioLines size={156} strokeWidth={1} />
          {[0, 1, 2, 3, 4].map(index => <i key={index} />)}
        </div>
        <div>
          <PracticeGreeting />
          <p className="vh-muted">Start a mock interview for your next role or come back to a previous session.</p>
        </div>
        <div className="vh-practice-hero-actions" data-tour="new-interview">
          <AddNewInterview />
          <Link className="vh-quiet-link" href="/dashboard/howit">View guide</Link>
        </div>
      </section>
      <SpotlightCard as="section" className="vh-panel vh-example-set">
        <div><h2 className="vh-section-title">Have an interview coming up?</h2><p className="vh-muted">Make time for a mock interview before the real one.</p></div>
        <Link className="vh-secondary" href="/dashboard/reminder"><CalendarPlus size={17} aria-hidden /> Set a practice reminder</Link>
      </SpotlightCard>
      <SavedPracticeList kind="interview" />
    </main>
  );
}
