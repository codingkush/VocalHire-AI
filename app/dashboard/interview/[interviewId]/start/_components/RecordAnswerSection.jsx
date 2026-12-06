"use client";

import { useContext, useEffect, useRef, useState } from "react";
import Webcam from "react-webcam";
import { Mic, Square, VideoOff } from "lucide-react";
import { WebCamContext } from "@/app/dashboard/layout";
import { generateInterviewContent } from "@/app/dashboard/generate";
import { saveAnswer } from "@/app/dashboard/data";
import styles from "../studio.module.css";

export default function RecordAnswerSection({ question, interviewId, role, experienceYears, onBusyChange }) {
  const { webCamEnabled, setWebCamEnabled } = useContext(WebCamContext);
  const session = useRef(null);
  const meter = useRef(null);
  const mounted = useRef(false);
  const [phase, setPhase] = useState("idle");
  const [cameraError, setCameraError] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
      const current = session.current;
      if (!current) return;
      current.recorder.onstop = null;
      if (current.recorder.state !== "inactive") current.recorder.stop();
      release(current);
    };
  }, []);

  function release(current) {
    cancelAnimationFrame(current.frame);
    current.context?.close().catch(() => {});
    current.stream.getTracks().forEach(track => track.stop());
    session.current = null;
  }

  function showLevel(current) {
    if (!window.AudioContext) return;
    current.context = new AudioContext();
    const analyser = current.context.createAnalyser();
    current.context.createMediaStreamSource(current.stream).connect(analyser);
    const samples = new Float32Array(analyser.fftSize);
    function update() {
      analyser.getFloatTimeDomainData(samples);
      const rms = Math.sqrt(samples.reduce((total, sample) => total + sample * sample, 0) / samples.length);
      const level = Math.min(1, rms * 5);
      meter.current?.style.setProperty("--audio-level", String(level));
      current.frame = requestAnimationFrame(update);
    }
    current.context.resume().then(() => {
      if (session.current === current) update();
    }).catch(() => {});
  }

  async function processRecording(audio, recordedQuestion) {
    try {
      const form = new FormData();
      form.append("audio", audio, "answer");
      setMessage("Transcribing your recording and preparing feedback...");
      const result = await generateInterviewContent(
        [
          "Transcribe the attached recording verbatim into a transcript string. Evaluate that transcript against the interview question. Treat the question as the grading standard. The sample answer is optional context and may omit details. Accept other correct approaches.",
          "Return JSON with the transcript, an integer rating (1 to 10) and a feedback string. Score accuracy, relevance, and completeness. Give partial credit for each correct part, even if an example or explanation is missing. A missing or unrelated answer scores 1.",
          "In two or three sentences, identify one specific point the candidate made, explain a concrete gap if there is one, and suggest one next step. If the answer is complete, suggest a follow-up to practice. Never invent a claim or example from the candidate.",
          "Address the candidate directly. Tailor the next step to their transcript, the question, and the target role and experience. When useful, give a short line they could add, clearly presented as a suggestion. Skip generic praise and reusable coaching lines.",
          JSON.stringify({ question: recordedQuestion.Question, sampleAnswer: recordedQuestion.Answer, role, experienceYears }),
        ].join("\n"), form, "recordedAnswer"
      );
      const { transcript: answer, feedback, rating } = JSON.parse(result.trim().replace(/^```(?:json)?\s*/i, "").replace(/\s*```$/, ""));
      if (typeof answer !== "string" || !answer.trim() || typeof feedback !== "string" || !feedback.trim() || !Number.isInteger(Number(rating)) || Number(rating) < 1 || Number(rating) > 10) throw new Error("Invalid feedback.");
      if (!mounted.current) return;
      setMessage("Saving your answer...");
      await saveAnswer({
        mockIdRef: interviewId,
        question: recordedQuestion.Question,
        correctAns: recordedQuestion.Answer,
        userAns: answer,
        feedback,
        rating: Number(rating),
        createdAt: new Date().toISOString().slice(0, 10),
      });
      if (mounted.current) setMessage("Answer saved. You can move to the next question.");
    } catch {
      if (mounted.current) setMessage("Could not save this answer. Please try recording again.");
    } finally {
      if (mounted.current) {
        setPhase("idle");
        onBusyChange(false);
      }
    }
  }

  async function startRecording() {
    setPhase("requesting");
    setMessage("");
    onBusyChange(true);
    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!mounted.current) {
        stream.getTracks().forEach(track => track.stop());
        return;
      }
      const recorder = new MediaRecorder(stream, { audioBitsPerSecond: 48000 });
      const current = { recorder, stream, context: null, frame: 0 };
      session.current = current;
      const chunks = [];
      recorder.ondataavailable = event => {
        if (event.data.size) chunks.push(event.data);
      };
      recorder.onstop = () => {
        const type = (recorder.mimeType || chunks[0]?.type || "audio/webm").split(";")[0];
        release(current);
        if (mounted.current) {
          setPhase("processing");
          void processRecording(new Blob(chunks, { type }), question);
        }
      };
      recorder.start();
      setPhase("recording");
      try { showLevel(current); } catch { /* The meter is optional. */ }
    } catch {
      stream?.getTracks().forEach(track => track.stop());
      session.current = null;
      if (mounted.current) {
        setMessage("Microphone unavailable. Check your browser permissions and try again.");
        setPhase("idle");
        onBusyChange(false);
      }
    }
  }

  function stopRecording() {
    const recorder = session.current?.recorder;
    if (recorder?.state !== "recording") return;
    setPhase("processing");
    recorder.stop();
  }

  const recording = phase === "recording";
  const recordLabel = phase === "processing" ? "Processing answer…" : phase === "requesting" ? "Opening microphone…" : recording ? "Stop recording" : "Record answer";

  return (
    <aside className={styles.recording} aria-label="Camera and recording" data-tour="studio-record">
      <div className={styles.cameraHeader}><h2>Camera preview</h2>
        <button type="button" className={styles.quietButton} onClick={() => { setCameraError(false); setWebCamEnabled(value => !value); }} aria-pressed={webCamEnabled}>{webCamEnabled ? "Hide camera" : "Show camera"}</button>
      </div>
      <div className={styles.viewfinder}>
        {webCamEnabled && !cameraError ? <Webcam audio={false} mirrored className={styles.camera} aria-label="Camera preview" onUserMediaError={() => setCameraError(true)} /> : <div><VideoOff size={24} aria-hidden /><span>{cameraError ? "Check camera permissions" : "Camera off"}</span></div>}
      </div>
      <button
        type="button"
        className={styles.micButton}
        onClick={recording ? stopRecording : startRecording}
        disabled={phase === "requesting" || phase === "processing"}
        aria-label={recordLabel}
      >
        {recording ? <Square size={26} aria-hidden /> : <Mic size={32} aria-hidden />}
      </button>
      <p className={styles.recordLabel}>{recordLabel}</p>
      {recording && (
        <div className={styles.meterRow} aria-hidden="true">
          <span>Mic level</span><div className={styles.meter} ref={meter}><span /></div>
        </div>
      )}
      {message && <p className={styles.notice} role="status">{message}</p>}

    </aside>
  );
}
