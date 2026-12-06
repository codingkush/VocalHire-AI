# VocalHire AI

VocalHire is an AI mock interview practice app. Set a target role, answer questions out loud, and review the feedback before your next attempt.

## What you can do

- **Practice aloud.** Generate a mock interview from a job title, role details or tech stack, and years of experience. The studio can read questions aloud and record answers for transcription and feedback. Camera preview is optional.
- **Review what you said.** See the latest transcript and feedback for each question, compare it with your best-scoring saved attempt, and review example responses for questions you skipped.
- **Build a question bank.** Create sets for technical, behavioral, or HR interviews. The built-in behavioral set has four questions with example responses and tips for using your own experience.
- **Set a practice reminder.** Paste scheduling details or import an iCalendar invite, confirm the time, and add a mock interview to Google Calendar or download an `.ics` file.
- **Get oriented.** Take the guided tour from the dashboard or replay it from the Guide.

The app uses Next.js, React, Tailwind CSS, Clerk, Gemini, and Neon Postgres with Drizzle ORM.

## Run locally

Use Node.js 24 and npm. You will need Clerk development keys, a Gemini API key, and a Postgres database.

```bash
git clone https://github.com/codingkush/VocalHire-AI.git
cd VocalHire-AI
npm ci
```

Create a `.env.local` file in the project root. Add your own values for the variables below.

| Variable | Used for |
| --- | --- |
| `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY` | Clerk sign-in and sign-up in the browser |
| `CLERK_SECRET_KEY` | Server-side authentication |
| `DRIZZLE_DB_URL` | Server-side Postgres connection |
| `GEMINI_API_KEY` | Server-side question generation, transcription, and feedback |
| `NEXT_PUBLIC_GOOGLE_CALENDAR_CLIENT_ID` | Optional Google Calendar connection |

Keep the database URL and secret keys in your local environment or hosting provider's secret settings. For a fresh database, set `DRIZZLE_DB_URL` in the shell and run `npm run db:push` to initialize the schema. Drizzle CLI reads this value from the process environment.

```bash
npm run dev -- --port 3011
```

Open [VocalHire on localhost](http://localhost:3011/) and sign in.

## Google Calendar reminders

You can open a prefilled Google Calendar event or download an `.ics` file without connecting an account. Original invitation text is parsed in the browser. The calendar event contains the confirmed practice time and any optional description you enter.

To enable **Connect Google Calendar**, enable the Google Calendar API, create a Web application OAuth client, and add your app origin under Authorized JavaScript origins. Use `http://localhost:3011` for local testing and add any test accounts required by your OAuth consent screen. Set `NEXT_PUBLIC_GOOGLE_CALENDAR_CLIENT_ID` and restart the development server or rebuild the deployed app. The app requests the `calendar.app.created` scope for a dedicated VocalHire Practice calendar and keeps access tokens in browser memory.

## Checks and deployment

```bash
npm run lint -- --max-warnings 0
npm run build
```

Deploy as a Next.js server with the environment variables above. Set public variables at build time and provide the server-side variables when the app runs. If you use Google Calendar, add the deployed origin to your OAuth client's authorized origins.

## Feedback and contributions

Open a GitHub issue for a bug or feature request. Contributions are welcome through pull requests. Run lint and the production build before submitting changes.

You can also reach [Kush Gupta by email](mailto:mekushgupta@gmail.com) or connect on [LinkedIn](https://www.linkedin.com/in/mekushgupta/).
