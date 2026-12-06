import { Suspense } from "react";
import LoadingCards from "@/app/_components/LoadingCards";
import { listInterviews, listQuestions } from "@/app/dashboard/data";
import PracticeCard from "./PracticeCard";
import RetrySavedList from "./RetrySavedList";

const lists = {
  interview: {
    title: "Practice history",
    id: "sessions-title",
    loading: "Loading your interviews...",
    error: "Could not load your interviews.",
    empty: "Your practice history will appear after you create an interview.",
    load: listInterviews,
  },
  question: {
    title: "Saved question sets",
    id: "question-sets",
    loading: "Loading your question sets...",
    error: "Could not load your question sets.",
    empty: "Create a question set to start building your bank.",
    load: listQuestions,
  },
};

async function SavedCards({ kind, list }) {
  let items;
  try {
    items = await list.load();
  } catch {
    return <p role="alert" className="vh-empty">{list.error} <RetrySavedList /></p>;
  }

  if (!items.length) return <p className="vh-empty">{list.empty}</p>;
  return (
    <div className="vh-grid">
      {items.map(item => <PracticeCard key={item.mockId} item={item} kind={kind} />)}
    </div>
  );
}

export default function SavedPracticeList({ kind }) {
  const list = lists[kind];
  return (
    <section aria-labelledby={list.id} data-tour={kind === "interview" ? "practice-history" : undefined}>
      <h2 id={list.id} className="vh-section-title">{list.title}</h2>
      <Suspense fallback={<LoadingCards label={list.loading} />}>
        <SavedCards kind={kind} list={list} />
      </Suspense>
    </section>
  );
}
