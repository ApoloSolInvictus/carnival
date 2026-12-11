# Future API contracts

These are design contracts, not implemented routes. The current `/app` keeps demo state in the browser. All requests below require a verified server session, request schema validation, abuse limits, and server-derived user IDs.

| Route | Purpose | Required checks |
| --- | --- | --- |
| `POST /api/profiles` | Create the onboarding profile | Normalize and uniquely index nickname; validate age/country/locale/interest inputs; store consent explicitly |
| `PATCH /api/profiles/me/mask` | Save public Venetian mask and private version | Validate only supported Colombina/Bauta/Volto properties; owner-only history; apply optimistic revision check |
| `POST /api/masks/proposals` | Request three generated mask images | Premium entitlement from database, rate/cost limits, provider configured, no identity inference; return clear unavailable response if not configured |
| `POST /api/connections` | Request or accept a connection | Idempotent state transition; no chat until both participants accept |
| `POST /api/conversations/{id}/messages` | Send text or a private media reference | Verify participation and mutual connection, reject blocked pairs, limit spam; text remains untrusted and escaped on display |
| `POST /api/conversations/{id}/voice-upload` | Start an authenticated voice upload | Short-lived private upload authorization, MIME/size/duration checks, retention policy; revalidate on completion |
| `POST /api/conversations/{id}/music-links` | Share a service URL | HTTPS allow-list check on server; no arbitrary server-side fetch; do not download or proxy music |
| `POST /api/reveals` | Request a Live Reveal exchange | Require both current participants and unambiguous consent; create an opaque reveal record with a ten-minute expiry |
| `POST /api/reveals/{id}/consent` | Accept or withdraw reveal consent | Authenticated participant only; withdrawal invalidates the reveal and temporary object |
| `POST /api/reveals/{id}/claim` | Open the received selfie once | Atomic conditional consumption in the database, correct recipient, unexpired consent, no block; stream from private storage and delete |
| `DELETE /api/reveals/{id}` | Revoke and erase the temporary reveal | Idempotent object deletion, audit metadata only; scheduled cleanup is the expiry backstop |
| `POST /api/blocks` / `DELETE /api/blocks/{id}` | Block or unblock an account | Authenticated actor; immediately deny new messages/media in either direction |
| `POST /api/reports` | Submit a report | Validate category and target; throttle; restrict case access; never log report body or private media |
| `POST /api/billing/webhook` | Update subscription entitlement | Verify provider signature, idempotency, server-only plan mapping; never trust a browser plan value |

Do not implement `POST /api/reveals/{id}/claim` with a read followed by a separate update. The consume check and state change must be one atomic database operation before media bytes are returned. The production gate, retention rules, and reference SQL are documented in [`security-architecture.md`](security-architecture.md).

Translation and affinity APIs should use configured providers only after consent and privacy review. Preserve original user text separately, avoid psychological diagnoses or sensitive-trait inference, and never let a model alter access control, block lists, or entitlements.
