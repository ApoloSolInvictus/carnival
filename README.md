# CARNIVAL — Where Minds Meet

Carnival is a responsive social experience centered on intellectual and emotional affinity. People meet through ideas and values first; masks keep visual identity private until both people choose to reveal it.

## Phase 2 routes

- `/` — public landing page and product introduction.
- `/login` — email form and Google/Apple buttons marked as pending provider credentials. Submitting does not create a session.
- `/register` — profile onboarding prototype with name, nickname, country, language, interests, mask, and Free/Premium selection. It does not persist an account or activate payments.
- `/app` — the original interactive Carnival demo, including discovery, connections, messages, Agora, preferences, settings, and profile.

The app uses demo data. Authentication, unique nickname enforcement, storage, matching/AI, private messaging, identity verification, photo reveal, automatic message translation, moderation services, and billing still require backend providers and secure server-side integration. The language selector translates interface copy in Spanish and English. It does not translate user-generated content.

## Stack and structure

- **Web:** Next.js App Router, React, TypeScript, and CSS modules/styles in the app.
- **UI:** `components/` contains responsive interface components. `lib/demo-data.ts` contains prototype data; `lib/i18n.ts` contains typed Spanish and English interface strings and locale resolution.
- **Routes:** `app/` contains the landing, app, login, and registration pages.
- **OAuth setup:** See [`docs/oauth-setup.md`](docs/oauth-setup.md) for the future Google/Apple provider configuration and callback URLs.

Vercel detects Next.js and uses `npm run build`. No environment variables are needed for the current prototype. Never commit provider secrets.

## Run locally

Requires Node.js 20.9 or later.

```bash
npm install
npm run dev
```

Open `http://localhost:3000`.

## Development phases

1. **Design and navigation:** completed responsive demo, public landing, authentication/onboarding screens, and interface localization.
2. **Identity and backend:** implement provider-backed authentication, profile persistence, unique nickname checks, and access controls.
3. **Connections and communication:** mutual acceptance, secure chat, explainable affinity assistance, and translation through a configured service.
4. **Trust and privacy:** blocking, reports, moderation, private identity verification, and mutually authorized photo sharing.
5. **Monetization and launch:** define and configure plan terms, billing, webhooks, security review, observability, and mobile readiness.
