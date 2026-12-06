import { practiceDescription } from "./practiceReminder.mjs";

export const calendarScope = "https://www.googleapis.com/auth/calendar.app.created";
const baseUrl = "https://www.googleapis.com/calendar/v3";
const marker = "practice-reminder";

function compactUtc(date) {
  return date.replace(/[-:]/g, "").replace(/\.\d{3}Z$/, "Z");
}

export function googleCalendarDraft(slot) {
  const url = new URL("https://calendar.google.com/calendar/render");
  url.search = new URLSearchParams({
    action: "TEMPLATE",
    text: "VocalHire mock interview",
    dates: compactUtc(slot.start) + "/" + compactUtc(slot.end),
    details: practiceDescription(slot.practiceUrl, slot.description),
  });
  return url.href;
}

async function calendarRequest(token, path, method = "GET", body) {
  const response = await fetch(baseUrl + path, {
    method,
    headers: {
      Authorization: "Bearer " + token,
      ...(body && { "Content-Type": "application/json" }),
    },
    body: body && JSON.stringify(body),
    cache: "no-store",
    signal: AbortSignal.timeout(15_000),
  });
  if (!response.ok) {
    const error = new Error(response.status === 401 ? "Google Calendar access expired. Connect again to continue." : "Google Calendar could not complete the request. Try again.");
    error.status = response.status;
    throw error;
  }
  return response.json();
}

export function createPracticeCalendar(token) {
  return calendarRequest(token, "/calendars", "POST", { summary: "VocalHire Practice" });
}

function eventsPath(calendarId) {
  return "/calendars/" + encodeURIComponent(calendarId) + "/events";
}

export async function listPracticeReminders(token, calendarId) {
  const items = [];
  let pageToken;

  do {
    const params = new URLSearchParams({
      timeMin: new Date().toISOString(),
      singleEvents: "true",
      orderBy: "startTime",
      privateExtendedProperty: "vocalhire=" + marker,
      fields: "nextPageToken,items(id,htmlLink,start)",
    });
    if (pageToken) params.set("pageToken", pageToken);
    const page = await calendarRequest(token, eventsPath(calendarId) + "?" + params);
    items.push(...(page.items ?? []));
    pageToken = page.nextPageToken;
  } while (pageToken);

  return items;
}

export async function savePracticeReminder(token, calendarId, slot, existingId, newId) {
  const timing = {
    start: { dateTime: slot.start },
    end: { dateTime: slot.end },
    reminders: { useDefault: false, overrides: [{ method: "popup", minutes: slot.alertMinutes }] },
  };
  const description = practiceDescription(slot.practiceUrl, slot.description)
    .replace(/[&<>]/g, character => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;" })[character])
    .replace(/\r?\n/g, "<br>");
  const path = eventsPath(calendarId);
  if (existingId) {
    const updates = slot.description?.trim() ? { ...timing, description } : timing;
    return calendarRequest(token, path + "/" + encodeURIComponent(existingId), "PATCH", updates);
  }
  try {
    return await calendarRequest(token, path, "POST", {
      id: newId,
      ...timing,
      summary: "VocalHire mock interview",
      description,
      visibility: "private",
      extendedProperties: { private: { vocalhire: marker } },
    });
  } catch (failure) {
    if (failure.status !== 409 || !newId) throw failure;
    return calendarRequest(token, path + "/" + encodeURIComponent(newId));
  }
}
