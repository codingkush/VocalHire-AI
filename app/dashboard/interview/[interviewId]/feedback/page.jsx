import Link from "next/link";
import { ArrowLeft, ChevronDown, RotateCcw } from "lucide-react";
import { getFeedback } from "@/app/dashboard/data";
import { feedbackScore } from "@/utils/interviewQuestions.mjs";

function AttemptScore({ attempt }) {
  const score = feedbackScore(attempt.rating);
  return <span className="vh-rating">{score === null ? "Unrated" : score + "/10"}</span>;
}

export default async function Feedback({ params }) {
  const items = await getFeedback(params.interviewId).catch(() => null);
  const answered = (items ?? []).filter(item => item.recent);
  const ratings = answered.map(item => feedbackScore(item.recent.rating)).filter(score => score !== null);
  const average = ratings.length ? (ratings.reduce((sum, rating) => sum + rating, 0) / ratings.length).toFixed(1) : null;

  return (
    <main>
      <Link href="/dashboard" className="vh-back"><ArrowLeft size={16} aria-hidden /> Practice</Link>
      <header className="vh-hero-panel mt-4">
        <div>
          <h1 className="vh-title">Interview feedback</h1>
          <p className="vh-muted">{items ? `${answered.length} of ${items.length} answered` : "Review your saved answers."}{average && <> · Average <strong className="vh-rating">{average}/10</strong></>}</p>
          {items?.length > 0 && <p className="vh-muted text-sm">The average uses scores from recent attempts.</p>}
        </div>
        <Link className="vh-secondary" href={`/dashboard/interview/${params.interviewId}/start`}><RotateCcw size={16} aria-hidden /> Practice again</Link>
      </header>
      {!items && <p className="vh-empty" role="alert">Could not load your feedback. Refresh to try again.</p>}
      {items?.length === 0 && <p className="vh-empty">No questions are available for this interview.</p>}
      <div className="vh-review">
        {items?.map(item => (
          <article className="vh-panel" key={item.question}>
            <details>
              <summary>
                {item.question}
                <span className="flex items-center gap-2">
                  {item.recent ? <AttemptScore attempt={item.recent} /> : <span className="vh-muted text-sm">Unanswered</span>}
                  <ChevronDown size={17} aria-hidden />
                </span>
              </summary>
              <div className="vh-review-grid">
                <div>
                  <h3>Recent attempt</h3>
                  <p>{item.recent ? item.recent.userAns || "No transcript saved." : "No answer was recorded for this question."}</p>
                </div>
                <div><h3>Example response</h3><p>{item.example || "No example response available."}</p></div>
                {item.recent && <div className="vh-review-feedback"><h3>Recent feedback</h3><p>{item.recent.feedback || "No feedback saved."}</p></div>}
              </div>
              {item.recent && (
                <details className="vh-review-best">
                  <summary>
                    Best attempt
                    <span className="flex items-center gap-2">
                      {item.best && <AttemptScore attempt={item.best} />}
                      <ChevronDown size={17} aria-hidden />
                    </span>
                  </summary>
                  <div className="vh-review-grid">
                    {!item.best ? <div><p>No scored attempt yet.</p></div> : item.best.id === item.recent.id ? (
                      <div><p>Your recent attempt is also your best.</p></div>
                    ) : (
                      <>
                        <div><h3>Your answer</h3><p>{item.best.userAns || "No transcript saved."}</p></div>
                        <div><h3>Feedback</h3><p>{item.best.feedback || "No feedback saved."}</p></div>
                      </>
                    )}
                  </div>
                </details>
              )}
            </details>
          </article>
        ))}
      </div>
    </main>
  );
}
