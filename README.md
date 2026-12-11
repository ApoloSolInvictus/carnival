# CARNIVAL — Where Minds Meet

Carnival is a responsive social experience centered on intellectual and emotional affinity. People meet through ideas and values first; masks keep visual identity private until both people choose to reveal it.

## Phase 2 routes

- `/` — public landing page and product introduction.
- `/login` — email form and Google/Apple buttons marked as pending provider credentials. Submitting does not create a session.
- `/register` — profile onboarding prototype with name, nickname, country, language, interests, mask, and Free/Premium selection. It does not persist an account or activate payments.
- `/app` — the original interactive Carnival demo, including discovery, connections, messages, Agora, preferences, settings, and profile.

The app uses demo data. Authentication, unique nickname enforcement, storage, matching/AI, private messaging, identity verification, photo reveal, automatic message translation, moderation services, and billing still require backend providers and secure server-side integration. The language selector translates interface copy in Spanish and English. It does not translate user-generated content.

## Mask Atelier and media prototype

- The Venetian Mask Atelier edits Colombina, Bauta, and Volto vector designs with colors, finishes, ornaments, and symbols. It offers three curated local compositions and keeps up to twelve saved mask versions in this browser. AI image generation is visibly disabled until a provider is configured.
- Voice notes use the browser microphone for real capture, pause/resume, preview, and playback. A clip is limited to 120 seconds and 5 MiB. Adding it to chat only keeps it in the open browser session; there is no upload or delivery to another account.
- Music sharing accepts HTTPS links from an explicit allow-list of service domains. Carnival does not download music or fetch provider metadata.
- Live Reveal remains unavailable. It requires authenticated consent, private temporary storage, atomic one-time server access, expiry cleanup, and exclusion from backups. See [`docs/security-architecture.md`](docs/security-architecture.md).

Security helper tests run with Node's built-in test runner:

```bash
npm run test:security
```

## Stack and structure

- **Web:** Next.js App Router, React, TypeScript, and CSS modules/styles in the app.
- **UI:** `components/` contains responsive interface components. `lib/demo-data.ts` contains prototype data; `lib/i18n.ts` contains typed Spanish and English interface strings and locale resolution. Italian is the next complete localization priority; it will be enabled after the dictionary is translated and checked.
- **Policies:** `lib/media-policy.mjs` validates browser media/link inputs; `lib/security-policy.mjs` contains reusable server-policy predicates. Neither replaces authenticated server authorization.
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

1. **Design and navigation:** responsive demo, public landing, onboarding screens, and Spanish/English interface localization.
2. **Mask Atelier:** functional local Venetian vector editor and browser-only version history; AI image generation awaits a provider.
3. **Media prototype:** actual browser voice capture and allow-listed music links in local demo state; server delivery/storage awaits authenticated backend services.
4. **Identity and backend:** implement provider-backed authentication, profile persistence, unique nickname checks, and server-enforced access controls.
5. **Trust and privacy:** implement persistent blocks, reports, moderation, private identity verification, and mutually authorized Live Reveal only after its storage and atomic-access requirements are met.
6. **Monetization and launch:** define plan terms and configure server-verified billing, webhooks, security review, observability, Italian localization, and mobile readiness.
