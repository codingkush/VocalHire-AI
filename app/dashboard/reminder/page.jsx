"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, CalendarPlus, Download } from "lucide-react";
import { instantAt, practiceSlot } from "@/utils/practiceReminder.mjs";
import { googleCalendarDraft } from "@/utils/googlePracticeCalendar.mjs";
import ConnectedCalendar from "./ConnectedCalendar";

export default function PracticeReminder() {
  const [deviceZone, setDeviceZone] = useState("UTC");
  const [zone, setZone] = useState("UTC");
  const [source, setSource] = useState("");
  const [interview, setInterview] = useState("");
  const [practice, setPractice] = useState("");
  const [description, setDescription] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  useEffect(() => {
    const detected = Intl.DateTimeFormat().resolvedOptions().timeZone || "UTC";
    setDeviceZone(detected);
    setZone(detected);
  }, []);

  async function readInput(file) {
    setError("");
    setNotice("");
    if (!file && !source.trim()) return;
    setBusy(true);
    try {
      if (file?.size > 512 * 1024) throw new Error("Choose a calendar file smaller than 512 KB.");
      const { readInvite, readSchedulingText, wallTime, instantAt, suggestPractice } = await import("@/utils/practiceReminder.mjs");
      const result = file ? readInvite(await file.text(), deviceZone) : readSchedulingText(source, deviceZone);
      setInterview(result.value.slice(0, 16));
      setZone(result.zone);
      setSource("");
      setPractice("");
      setNotice(result.message);
      // A detected time is always editable, even when its zone needs correction.
      try {
        const now = Date.now();
        const proposed = suggestPractice(instantAt(result.value.slice(0, 16), result.zone), now);
        setPractice(wallTime(proposed, result.zone));
      } catch {
        // The user can confirm or correct the time in the form below.
      }
    } catch (failure) {
      setError(failure instanceof Error && !file ? failure.message : "Could not import this invitation. Check that it contains one upcoming interview with a start time, or enter it below.");
    } finally {
      setBusy(false);
    }
  }

  function getSlot() {
    const { protocol, hostname, origin } = window.location;
    const practiceUrl = protocol === "https:" && hostname !== "localhost" ? new URL("/dashboard", origin).href : "";
    let interviewTime;
    let practiceTime;
    try {
      interviewTime = instantAt(interview, zone.trim());
      practiceTime = instantAt(practice, zone.trim());
    } catch {
      throw new Error("Check both dates, times, and the time zone. If the clock repeats an hour, specify a UTC offset.");
    }
    return { ...practiceSlot(interviewTime, practiceTime, practiceUrl), description };
  }

  function openCalendarDraft() {
    setError("");
    setNotice("");
    try {
      window.open(googleCalendarDraft(getSlot()), "_blank", "noopener,noreferrer");
      setNotice("Save the prefilled event in Google Calendar to finish scheduling.");
    } catch (failure) {
      setError(failure.message);
    }
  }

  async function updateCalendar(exportEvent) {
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const { instantAt, suggestPractice, wallTime, makePracticeCalendar } = await import("@/utils/practiceReminder.mjs");
      let eventTime;
      let practiceTime;
      try {
        eventTime = instantAt(interview, zone.trim());
        if (exportEvent) practiceTime = instantAt(practice, zone.trim());
      } catch {
        throw new Error("Check the date, time, and time zone. If a clock change repeats an hour, choose a specific UTC offset.");
      }
      if (!exportEvent) {
        setPractice(wallTime(suggestPractice(eventTime), zone.trim()));
        setNotice("Practice time suggested. You can adjust it before saving.");
        return;
      }
      const calendar = makePracticeCalendar({
        interview: eventTime,
        practice: practiceTime,
        practiceUrl: new URL("/dashboard", window.location.origin).href,
        description,
      });
      const url = URL.createObjectURL(new Blob([calendar], { type: "text/calendar;charset=utf-8" }));
      const download = document.createElement("a");
      download.href = url;
      download.download = "vocalhire-practice.ics";
      download.click();
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      setNotice("Open the downloaded file in your calendar and save the event. Check that calendar notifications are enabled.");
      setSource("");
    } catch (failure) {
      setError(failure instanceof Error ? failure.message : "Could not prepare the reminder.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <main className="vh-reminder">
      <Link className="vh-back" href="/dashboard"><ArrowLeft size={16} aria-hidden /> Practice</Link>
      <header className="vh-hero-panel vh-workspace-hero mt-4">
        <div>
          <h1 className="vh-title">Practice before an interview</h1>
          <p className="vh-muted">Set a mock interview reminder in your calendar.</p>
        </div>
      </header>

      <section className="vh-panel" aria-labelledby="import-invite">
        <h2 id="import-invite" className="vh-section-title">Import an invitation</h2>
        <p className="vh-muted">Paste the scheduling details or choose a calendar invite. VocalHire reads the invitation in this browser.</p>
        <label>
          Scheduling details
          <textarea className="vh-field" placeholder="15 January 2027 at 2:00 PM UTC" rows={4}
            value={source} maxLength={20000} onChange={event => setSource(event.target.value)} />
        </label>
        <div className="vh-card-actions">
          <button className="vh-secondary" type="button" disabled={busy || !source.trim()} onClick={() => readInput()}>Read date and time</button>
          <label className="vh-reminder-file vh-secondary">
            Choose .ics file
            <input className="sr-only" type="file" accept=".ics,text/calendar" disabled={busy}
              onChange={event => {
                const file = event.target.files[0];
                event.target.value = "";
                if (file) void readInput(file);
              }} />
          </label>
        </div>
      </section>

      <form className="vh-panel" onSubmit={event => { event.preventDefault(); void updateCalendar(true); }}>
        <h2 className="vh-section-title">Confirm your times</h2>
        <div className="vh-reminder-fields">
          <label>
            Interview date and time
            <input className="vh-field" type="datetime-local" required value={interview}
              onChange={event => { setInterview(event.target.value); setPractice(""); }} />
          </label>
          <label>
            Time zone for both times
            <input className="vh-field" autoComplete="off" spellCheck={false} required maxLength={80}
              aria-describedby="reminder-zone-help" value={zone}
              onChange={event => { setZone(event.target.value); setPractice(""); }} />
          </label>
        </div>
        <p className="vh-muted text-sm" id="reminder-zone-help">Use a time zone such as Asia/Kolkata or America/New_York, or an offset such as +05:30.</p>
        <label>
          Mock practice date and time
          <input className="vh-field" type="datetime-local" required value={practice} onChange={event => setPractice(event.target.value)} />
        </label>
        <label>
          Description (optional)
          <textarea className="vh-field" rows={3} maxLength={500} value={description}
            placeholder="What would you like to practice?"
            onChange={event => setDescription(event.target.value)} />
        </label>
        <div className="vh-card-actions">
          <button type="button" className="vh-secondary" disabled={busy || !interview || !zone.trim()} onClick={() => updateCalendar(false)}>
            <CalendarPlus size={17} aria-hidden /> Suggest a time
          </button>
          <button type="button" className="vh-button" disabled={busy || !interview || !zone.trim() || !practice} onClick={openCalendarDraft}>
            <CalendarPlus size={17} aria-hidden /> Add to Google Calendar
          </button>
          <button type="submit" className="vh-secondary" disabled={busy || !interview || !zone.trim() || !practice}>
            <Download size={17} aria-hidden /> Download calendar reminder
          </button>
        </div>
      </form>
      {busy && <p role="status" className="vh-muted">Working in your browser...</p>}
      {error && <p role="alert" className="vh-empty">{error}</p>}
      {notice && <p role="status" className="vh-muted">{notice}</p>}
      <ConnectedCalendar getSlot={getSlot} hasTimes={!busy && !!(interview && zone.trim() && practice)} />
    </main>
  );
}
