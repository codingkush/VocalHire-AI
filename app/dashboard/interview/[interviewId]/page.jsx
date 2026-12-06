"use client";

import SpotlightCard from "@/app/_components/SpotlightCard";
import LoadingCards from "@/app/_components/LoadingCards";

import { useContext, useEffect, useState } from "react";
import Link from "next/link";
import Webcam from "react-webcam";
import { ArrowLeft, ArrowRight, Mic, Video, VideoOff } from "lucide-react";
import { WebCamContext } from "@/app/dashboard/layout";
import { getInterview } from "@/app/dashboard/data";

export default function InterviewSetup({ params }) {
  const [interview, setInterview] = useState(null);
  const [error, setError] = useState("");
  const { webCamEnabled, setWebCamEnabled } = useContext(WebCamContext);

  useEffect(() => {
    let active = true;
    setInterview(null);
    setError("");
    getInterview(params.interviewId).then(([record]) => {
      if (!active) return;
      if (record) setInterview(record);
      else setError("This interview could not be found.");
    }).catch(() => { if (active) setError("Could not load this interview."); });
    return () => { active = false; };
  }, [params.interviewId]);

  return (
    <main>
      <Link href="/dashboard" className="vh-back"><ArrowLeft size={16} aria-hidden /> Practice</Link>
      <h1 className="vh-title">Before you start.</h1>
      {!error && !interview && <LoadingCards label="Preparing your interview..." />}
      {error && <p role="alert" className="vh-empty">{error}</p>}
      {interview && (
        <div className="vh-grid mt-6">
          <SpotlightCard as="section" className="vh-panel vh-setup-card">
            <h2 className="vh-section-title">{interview.jobPosition}</h2>
            <p className="vh-muted whitespace-pre-wrap">{interview.jobDesc}</p>
            <p className="vh-muted mt-3">{interview.jobExperience} years of experience</p>
          </SpotlightCard>
          <SpotlightCard as="section" data-tour="setup-devices" className="vh-panel vh-setup-card">
            <h2 className="vh-section-title">Microphone and camera</h2>
            <p className="vh-muted flex gap-2"><Mic size={19} aria-hidden /> The browser will ask for microphone access when you first record. Camera is optional.</p>
            {process.env.NEXT_PUBLIC_INFORMATION && <p className="vh-muted mt-3">{process.env.NEXT_PUBLIC_INFORMATION}</p>}
            <div className="vh-card-actions">
              <button type="button" className="vh-secondary" onClick={() => setWebCamEnabled(value => !value)} aria-pressed={webCamEnabled}>
                {webCamEnabled ? <VideoOff size={16} aria-hidden /> : <Video size={16} aria-hidden />}
                {webCamEnabled ? "Hide camera" : "Preview camera"}
              </button>
              <Link className="vh-button vh-start-interview" href={`/dashboard/interview/${interview.mockId}/start`}>Start interview <ArrowRight size={17} aria-hidden /></Link>
            </div>
            {webCamEnabled && <Webcam audio={false} mirrored className="vh-camera" aria-label="Camera preview" />}
          </SpotlightCard>
        </div>
      )}
    </main>
  );
}
