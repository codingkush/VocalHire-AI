"use client";

import Link from "next/link";
import { ArrowRight, AudioLines, BookOpen, Trash2 } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { deleteInterview, deleteQuestion } from "@/app/dashboard/data";
import SpotlightCard from "@/app/_components/SpotlightCard";

export default function PracticeCard({ item, kind }) {
  const [pending, setPending] = useState(false);
  const interview = kind === "interview";
  const url = `/dashboard/${interview ? "interview" : "pyq"}/${item.mockId}`;
  const Icon = interview ? AudioLines : BookOpen;

  async function remove() {
    if (!window.confirm(`Delete this ${interview ? "interview" : "question set"}?`)) return;
    setPending(true);
    try {
      await (interview ? deleteInterview : deleteQuestion)(item.mockId);
      toast.success("Deleted.");
    } catch {
      toast.error("Could not delete this item.");
    } finally {
      setPending(false);
    }
  }

  return (
    <SpotlightCard className="vh-app-card vh-practice-card">
      <article data-tour={interview ? "saved-interview" : "saved-set"}>
        <div className="vh-practice-card-top">
          <span className="vh-icon"><Icon size={19} aria-hidden /></span>
          <button type="button" className="vh-card-delete" onClick={remove} disabled={pending} aria-label={`Delete ${item.jobPosition}`}>
            <Trash2 size={15} aria-hidden /> {pending ? "Deleting…" : "Delete"}
          </button>
        </div>
        <div className="vh-practice-card-info">
          <h3>{item.jobPosition}</h3>
          <p className="vh-muted text-sm">
            {[!interview && item.company, !interview && item.typeQuestion, item.jobExperience && `${item.jobExperience} years of experience`].filter(Boolean).join(" · ")}
          </p>
          {item.createdAt && <p className="vh-muted text-xs">{item.createdAt}</p>}
        </div>
        <div className="vh-practice-card-actions">
          {interview && <Link className="vh-quiet-link" href={url + "/feedback"}>Feedback</Link>}
          <Link className="vh-secondary" href={url}>{interview ? "Start interview" : "Open question set"} <ArrowRight size={15} aria-hidden /></Link>
        </div>
      </article>
    </SpotlightCard>
  );
}
