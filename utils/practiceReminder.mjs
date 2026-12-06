import { Temporal } from "@js-temporal/polyfill";
import ICAL from "ical.js";
import { strict } from "chrono-node/en";

const hour = 3_600_000;
const minute = 60_000;

export function wallTime(epoch, zone) {
  return Temporal.Instant.fromEpochMilliseconds(epoch).toZonedDateTimeISO(zone)
    .toPlainDateTime().toString({ smallestUnit: "minute" });
}

export function instantAt(value, zone) {
  return Temporal.PlainDateTime.from(value)
    .toZonedDateTime(zone, { disambiguation: "reject" }).epochMilliseconds;
}

export function readInvite(text, deviceZone, now = Date.now()) {
  const calendar = new ICAL.Component(ICAL.parse(text.replace(/^\uFEFF/, "")));
  const events = calendar.getAllSubcomponents("vevent");
  if (events.length !== 1) throw new Error("Use a calendar file with one interview event.");
  const event = events[0];
  if (calendar.getFirstPropertyValue("method")?.toUpperCase() === "CANCEL" ||
      event.getFirstPropertyValue("status")?.toUpperCase() === "CANCELLED") {
    throw new Error("This calendar invitation is marked as cancelled.");
  }
  if (event.hasProperty("rrule") || event.hasProperty("rdate")) {
    throw new Error("Enter the date of the specific occurrence you want to prepare for.");
  }
  const property = event.getFirstProperty("dtstart");
  const start = property?.getFirstValue();
  if (!start || start.isDate) throw new Error("This invite does not include a start time. Enter it below.");
  const zoneId = property.getParameter("tzid");
  const value = start.toString();
  if (value.endsWith("Z")) {
    return { value: wallTime(Date.parse(value), deviceZone), zone: deviceZone, message: "Invite time shown in your device time zone. Check it before continuing." };
  }
  if (!zoneId) return { value, zone: deviceZone, message: "The invite has no time zone. Verify the time zone below." };

  const embedded = calendar.getAllSubcomponents("vtimezone")
    .find(component => component.getFirstPropertyValue("tzid") === zoneId);
  if (embedded) {
    const zoned = start.clone();
    zoned.zone = new ICAL.Timezone({ component: embedded, tzid: zoneId });
    return { value: wallTime(zoned.toUnixTime() * 1000, deviceZone), zone: deviceZone, message: "Invite time shown in your device time zone. Check it before continuing." };
  }
  try {
    wallTime(now, zoneId);
  } catch {
    throw new Error("The invite uses an unfamiliar time zone. Enter the interview time and time zone below.");
  }
  return { value, zone: zoneId, message: "Check the interview time and time zone below." };
}

function offsetZone(minutes) {
  const absolute = Math.abs(minutes);
  return (minutes < 0 ? "-" : "+") + String(Math.floor(absolute / 60)).padStart(2, "0") + ":" + String(absolute % 60).padStart(2, "0");
}

export function readSchedulingText(text, deviceZone, now = Date.now()) {
  let input = text.replace(/https?:\/\/\S+/gi, "");
  const namedZones = [...new Set(input.match(/\b(?:Africa|America|Antarctica|Asia|Atlantic|Australia|Europe|Indian|Pacific)\/[\w+\-/]+/g))];
  if (namedZones.length > 1) throw new Error("More than one time zone was found. Enter the intended time below.");
  const namedZone = namedZones[0];
  if (namedZone) input = input.replaceAll(namedZone, "");
  if (/\b(?:0?[1-9]|1[0-2])\s*[/.\-]\s*(?:0?[1-9]|1[0-2])\s*[/.\-]\s*\d{2,4}\b/.test(input)) {
    throw new Error("This numeric date could have two meanings. Enter it below or spell out the month.");
  }

  const matches = strict.parse(input, new Date(now), { forwardDate: true })
    .filter(({ start }) => ["day", "month", "hour"].every(part => start.isCertain(part)));
  if (matches.length !== 1) {
    throw new Error(matches.length ? "More than one date and time was found. Enter the interview time below." :
      "Could not find a clear date and time. Try text such as “15 January 2027 at 2:00 PM UTC”, or enter it below.");
  }

  const { start, text: match } = matches[0];
  const numericZone = /(?:\b(?:UTC|GMT)\b\s*(?:[+-]\d{1,2}(?::?\d{2})?)?|[+-]\d{2}:?\d{2})\s*\)?\s*$/i.test(match);
  const explicitOffset = numericZone && start.isCertain("timezoneOffset");
  if (!namedZone && !explicitOffset && start.isCertain("timezoneOffset")) {
    throw new Error("The invitation uses a time zone abbreviation. Enter the interview time with its full time zone or UTC offset below.");
  }
  const zone = namedZone || (explicitOffset ? offsetZone(start.get("timezoneOffset")) : deviceZone);
  const pad = value => String(value).padStart(2, "0");
  const value = start.get("year") + "-" + pad(start.get("month")) + "-" + pad(start.get("day")) +
    "T" + pad(start.get("hour")) + ":" + pad(start.get("minute"));
  return {
    value,
    zone,
    message: namedZone || explicitOffset ? "Check the detected date and time zone below." :
      "Your device time zone is selected. Change it below if the email uses a different time zone.",
  };
}

export function suggestPractice(interview, now = Date.now()) {
  const available = interview - now;
  if (available < 2 * minute) throw new Error("Choose an interview at least two minutes in the future.");
  const lead = available > 24 * hour + minute ? 24 * hour : available > 61 * minute ? hour : available / 2;
  return Math.ceil((interview - lead) / minute) * minute;
}

export function practiceSlot(interview, practice, practiceUrl, now = Date.now()) {
  if (!Number.isFinite(practice) || !Number.isFinite(interview) || practice <= now || practice >= interview) {
    throw new Error("Choose a practice time in the future and before the interview.");
  }
  return {
    start: new Date(practice).toISOString(),
    end: new Date(Math.min(practice + 30 * minute, interview)).toISOString(),
    practiceUrl,
    alertMinutes: practice - now > 15 * minute ? 15 : 0,
  };
}

export function practiceDescription(practiceUrl, description = "") {
  const link = practiceUrl ? "Start practicing: " + practiceUrl : "";
  return [description.trim(), link].filter(Boolean).join("\n\n") || "Practice for your upcoming interview.";
}

export function makePracticeCalendar({ interview, practice, practiceUrl, description, now = Date.now() }) {
  const slot = practiceSlot(interview, practice, practiceUrl, now);
  const calendar = new ICAL.Component("vcalendar");
  calendar.addPropertyWithValue("version", "2.0");
  calendar.addPropertyWithValue("prodid", "-//VocalHire AI//Practice Reminder//EN");
  const event = new ICAL.Component("vevent");
  const utc = time => ICAL.Time.fromJSDate(new Date(time), true);
  event.addPropertyWithValue("uid", crypto.randomUUID() + "@vocalhire");
  event.addPropertyWithValue("dtstamp", utc(now));
  event.addPropertyWithValue("dtstart", utc(Date.parse(slot.start)));
  event.addPropertyWithValue("dtend", utc(Date.parse(slot.end)));
  event.addPropertyWithValue("summary", "VocalHire mock interview");
  event.addPropertyWithValue("description", practiceDescription(practiceUrl, description));
  event.addPropertyWithValue("class", "PRIVATE");
  const alarm = new ICAL.Component("valarm");
  alarm.addPropertyWithValue("action", "DISPLAY");
  alarm.addPropertyWithValue("description", "Your mock interview starts soon.");
  alarm.addPropertyWithValue("trigger", ICAL.Duration.fromString(slot.alertMinutes ? "-PT15M" : "PT0M"));
  event.addSubcomponent(alarm);
  calendar.addSubcomponent(event);
  return calendar.toString() + "\r\n";
}
