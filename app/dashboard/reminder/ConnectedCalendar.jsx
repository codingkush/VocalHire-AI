"use client";

import Script from "next/script";
import { useRef, useState } from "react";
import { useUser } from "@clerk/nextjs";
import { calendarScope, createPracticeCalendar, listPracticeReminders, savePracticeReminder } from "@/utils/googlePracticeCalendar.mjs";

const clientId = process.env.NEXT_PUBLIC_GOOGLE_CALENDAR_CLIENT_ID;

export default function ConnectedCalendar({ getSlot, hasTimes }) {
  const { user } = useUser();
  const [loadingSignIn, setLoadingSignIn] = useState(false);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [token, setToken] = useState("");
  const [calendarId, setCalendarId] = useState("");
  const [events, setEvents] = useState([]);
  const [selected, setSelected] = useState("");
  const [notice, setNotice] = useState("");
  const [error, setError] = useState("");
  const pendingCreate = useRef(null);
  const calendarKey = user ? "vocalhire:practice-calendar:" + user.id : null;

  function clearSession() {
    pendingCreate.current = null;
    setToken("");
    setCalendarId("");
    setEvents([]);
    setSelected("");
  }

  async function connectCalendar(oauth, response) {
    try {
      if (response.error || !response.access_token || !oauth.hasGrantedAllScopes(response, calendarScope)) {
        throw new Error("Calendar access was not granted.");
      }
      const accessToken = response.access_token;
      let savedCalendar = "";
      try { savedCalendar = localStorage.getItem(calendarKey) || ""; } catch {}
      if (savedCalendar) {
        try {
          setEvents(await listPracticeReminders(accessToken, savedCalendar));
          setCalendarId(savedCalendar);
        } catch (failure) {
          if (failure.status !== 403 && failure.status !== 404) throw failure;
          setNotice("This Google account cannot open the previously used practice calendar. Saving a new reminder will create a calendar for this account.");
        }
      }
      setToken(accessToken);
    } catch (failure) {
      setError(failure.message);
    } finally {
      setBusy(false);
    }
  }

  function connect() {
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const oauth = window.google.accounts.oauth2;
      oauth.initTokenClient({
        client_id: clientId,
        scope: calendarScope,
        include_granted_scopes: false,
        callback: response => void connectCalendar(oauth, response),
        error_callback: () => {
          setError("Could not complete Google Calendar sign-in. Open the pop-up and try again.");
          setBusy(false);
        },
      }).requestAccessToken({ prompt: "select_account" });
    } catch {
      setError("Google Calendar sign-in is unavailable. Try again.");
      setBusy(false);
    }
  }

  async function save() {
    setError("");
    setNotice("");
    setBusy(true);
    try {
      const slot = getSlot();
      let destination = calendarId;
      if (!destination) {
        const calendar = await createPracticeCalendar(token);
        destination = calendar.id;
        setCalendarId(destination);
        try { localStorage.setItem(calendarKey, destination); } catch {}
      }
      const fingerprint = destination + ":" + slot.start + ":" + slot.end;
      if (!selected && pendingCreate.current?.fingerprint !== fingerprint) {
        pendingCreate.current = { fingerprint, id: crypto.randomUUID().replaceAll("-", "") };
      }
      const event = await savePracticeReminder(token, destination, slot, selected, pendingCreate.current?.id);
      pendingCreate.current = null;
      setEvents(current => [...current.filter(item => item.id !== event.id), event]
        .sort((a, b) => Date.parse(a.start.dateTime) - Date.parse(b.start.dateTime)));
      setNotice(selected ? "Google Calendar reminder updated." : "Reminder scheduled in Google Calendar.");
      setSelected(event.id);
    } catch (failure) {
      if (failure.status === 401) clearSession();
      if (selected && failure.status === 404) {
        setEvents(current => current.filter(item => item.id !== selected));
        setSelected("");
        setError("Google Calendar no longer has that reminder. You can save a new one.");
      } else {
        setError(failure.message);
      }
    } finally {
      setBusy(false);
    }
  }

  function disconnect() {
    clearSession();
    setError("");
    setNotice("Disconnected from this VocalHire session.");
    window.google.accounts.oauth2.revoke(token, response => {
      if (response.successful) setNotice("Google Calendar access revoked.");
    });
  }

  return (
    <section className="vh-panel" aria-labelledby="connected-calendar">
      <h2 id="connected-calendar" className="vh-section-title">Connect Google Calendar</h2>
      <p className="vh-muted">Save and reschedule reminders here using a dedicated VocalHire Practice calendar.</p>
      {clientId && loadingSignIn && (
        <Script src="https://accounts.google.com/gsi/client" onReady={() => setReady(true)}
          onError={() => setError("Google Calendar sign-in could not load. Reload this page to try again.")} />
      )}
      {!clientId && <p className="vh-muted">Direct connection is unavailable until Google Calendar sign-in is configured.</p>}
      {!token && clientId && (
        <button type="button" className="vh-secondary mt-3" disabled={!user || busy || (loadingSignIn && !ready)} onClick={() => ready ? connect() : setLoadingSignIn(true)}>
          {busy ? "Connecting..." : ready ? "Continue to Google" : loadingSignIn && !error ? "Loading Google sign-in..." : "Connect Google Calendar"}
        </button>
      )}
      {token && (
        <>
          {events.length > 0 && (
            <label>
              Reminder to save
              <select className="vh-field" value={selected} disabled={busy} onChange={event => setSelected(event.target.value)}>
                <option value="">New reminder</option>
                {events.map(event => (
                  <option key={event.id} value={event.id}>{new Date(event.start.dateTime).toLocaleString()}</option>
                ))}
              </select>
            </label>
          )}
          {!!selected && <p className="vh-muted text-sm mt-2">Set the new practice time above, then update this reminder.</p>}
          <div className="vh-card-actions">
            <button type="button" className="vh-button" disabled={!hasTimes || busy} onClick={save}>
              {busy ? "Saving..." : selected ? "Update reminder" : "Save new reminder"}
            </button>
            <button type="button" className="vh-secondary" disabled={busy} onClick={disconnect}>Disconnect</button>
          </div>
        </>
      )}
      {error && <p role="alert" className="vh-empty">{error}</p>}
      {notice && <p role="status" className="vh-muted mt-2">{notice}</p>}
    </section>
  );
}
