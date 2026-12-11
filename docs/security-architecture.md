# Security architecture and implementation boundary

## Repository audit (11 December 2026)

The repository is a Next.js/React/TypeScript front-end with in-memory demo data. The email and social sign-in screens do not authenticate; `/app` is not protected by a session; connections, text messages, Agora posts, preferences, blocks, and reports are not persisted. There is no database, object store, rate limiter, identity provider, image-generation provider, or payment provider configured. The Vercel configuration only declares the Next.js framework and build command.

The following are now functional in the browser prototype:

- A Venetian mask editor with Colombina, Bauta, and Volto forms; color, finish, ornament, and symbol controls; three curated vector proposals; local version history; and application of the selected mask to the demo profile and its Agora posts. The three proposals are preset compositions, not AI-generated images. Mask preferences/history remain in this browser's local storage and are not account data.
- Microphone recording through `getUserMedia` and `MediaRecorder`, pause/resume, cancel, preview, playback, and adding a recording to the current demo conversation in memory. Voice is captured without requested echo cancellation, noise suppression, or automatic gain control. Clips are limited to 120 seconds and 5 MiB and checked for supported audio MIME types. They are never uploaded or shared with another account.
- HTTPS links to an explicit music-service host allow-list. The prototype does not download audio, embed remote players, or retrieve provider metadata. The card links out to the original service.
- Pure policy helpers and Node's built-in test runner for media limits, safe music links, conversation access rules, block denial, reveal expiry/one-time claim semantics, Premium entitlement checks, and contact-sharing review hints.

These browser features are demos, not a production social service. Browser state and UI checks can be changed by the user and must never be used as server authorization.

## Data model proposal

Keep the following records in a relational database, with IDs owned by the server and user IDs derived from a verified session:

| Entity | Fields and constraints |
| --- | --- |
| `profiles` | `user_id` primary/foreign key, display name, unique normalized nickname, country, locale, public mask design JSON, created/updated timestamps |
| `profile_preferences` | private interests, values, languages, discovery filters and consent flags; inaccessible to other users |
| `mask_versions` | user ID, validated Venetian design fields, creation time; private owner-only history, capped/retained by policy |
| `connections` | two user IDs stored in canonical order, request/accept timestamps, state; unique pair and explicit mutual acceptance required before chat |
| `conversations` / `messages` | participant IDs; text or private media object reference; sender, timestamps, moderation state; access limited to current participants and denied when either side blocks the other |
| `music_shares` | sender, conversation, validated HTTPS URL and recognized provider host; no copied commercial audio |
| `blocks` / `reports` | actor, target, reason category, timestamps, moderation state; report content restricted to authorized moderators |
| `plan_entitlements` | user, provider subscription reference, verified status, server-defined feature set and validity dates; client input never establishes Premium |
| `live_reveals` | non-guessable ID, two participants, explicit consent timestamps, private object key, creation and expiry timestamps, atomic `consumed_at`/`deleted_at` state |
| `security_events` | event type, actor/target IDs where necessary, request correlation ID and timestamp; never store message bodies, OAuth tokens, selfies, or audio bytes in logs |

Use foreign keys, uniqueness constraints, server-side schema validation, least-privilege database roles, and row-level access policies. Profile nickname uniqueness must be enforced by a normalized unique database index, not a browser availability check. A block immediately denies new messages and private-media access in both directions. Report and block writes must be authenticated, rate-limited, auditable, and idempotent where retries are possible.

## Private voice/media boundary

Production voice messages require an authenticated upload route or short-lived private upload authorization, strict MIME/size/duration revalidation on the server, private object storage, participant-scoped playback authorization, retention rules, and deletion. The current Blob URLs exist only in the open browser tab and are revoked when `/app` unmounts. There is no server upload or playback endpoint.

Music sharing is URL-only. The hostname allow-list is exact (not suffix matching), only HTTPS is accepted, embedded credentials and custom ports are rejected, and links open with `noopener noreferrer nofollow`. Do not add a remote embed or fetch a URL server-side without a provider allow-list and SSRF protections.

## Live Reveal: fail closed until configured

The live camera exchange is not implemented or enabled. There is no camera capture UI, upload endpoint, private temporary bucket, session authentication, expiry worker, backup exclusion, or atomic database claim. The existing lock button only explains that the flow is pending. No gallery upload control is present.

Do not enable this capability for real users until every server-side requirement is met:

1. Require a verified session and store each participant's explicit consent for the same reveal ID. Revoke the request if either participant withdraws or a block is created.
2. Capture through the live front-facing camera using `getUserMedia`; do not accept a file input or gallery upload. Camera capture alone cannot establish a live physical person or prevent virtual cameras, screen photographs, or external screenshots.
3. Stream to a private, temporary object store through an authenticated server path. Use opaque random IDs, short retention, no public ACLs, no CDN cache, no ordinary backups, and deletion verification. Configure an optional liveness provider only when its credentials, privacy terms, and retention behavior are reviewed.
4. Give the recipient access through a server endpoint that checks identity, participant membership, consent, expiry, and block state on every request. Never expose a reusable object-store URL.
5. Consume the reveal with one atomic conditional write before returning bytes. A PostgreSQL implementation should use a single statement or transaction similar to:

   ```sql
   UPDATE live_reveals
      SET consumed_at = CURRENT_TIMESTAMP
    WHERE id = $1
      AND recipient_user_id = $2
      AND consumed_at IS NULL
      AND expires_at > CURRENT_TIMESTAMP
      AND deleted_at IS NULL
   RETURNING private_object_key;
   ```

   Return media only when exactly one row was claimed. Concurrent requests, replays, expired IDs, wrong recipients, and blocked pairs must return no media. Stream the object through the server and delete it after the response closes; deletion must also run after errors.
6. A scheduled server cleanup must remove unconsumed objects and rows after ten minutes, and consumed objects immediately. Storage TTL is a backstop, not a substitute for application cleanup. Exclude the temporary bucket from backups and verify the provider's deletion guarantees before release.

`lib/security-policy.mjs` provides a fail-closed readiness predicate and an adapter contract for atomic consumption. Its unit test uses an in-memory reference adapter to test policy behavior; it does not prove database, object-store, multi-instance, or network atomicity. The UI remains unavailable until these production adapters exist.

## Moderation and entitlement rules

`detectContactShareRisk` normalizes compatibility Unicode, common zero-width characters, and a small Spanish/English/Italian set of digit/contact obfuscations. It returns `review` as a heuristic hint; it does not block or modify messages. It is not exhaustive and is not wired as an enforcement boundary. Production moderation belongs in an authenticated server pipeline with rate limits, clear user feedback, contextual review, an appeal path, and no logging of message contents. No moderation model is currently configured.

Premium checks must load entitlement state from a trusted server-side database/provider webhook. `canUsePremiumFeature` is a policy predicate for server code only; importing it into a client component does not provide security. No payment provider is configured, so no charges or prices are shown. Voice, text conversations, and future Live Reveal are intended to remain available to Free members; Premium can add mask-generation counts, advanced editor controls, filters, and music tools after server authorization is implemented.

## Services and environment still required

No values should be committed. Configure only after choosing providers and implementing server handlers:

| Variable/service | Purpose | Status |
| --- | --- | --- |
| `AUTH_SECRET`, `AUTH_GOOGLE_ID`, `AUTH_GOOGLE_SECRET`, `AUTH_APPLE_ID`, `AUTH_APPLE_SECRET` | Auth.js session and OAuth providers | Names/callback guidance in [`oauth-setup.md`](oauth-setup.md); no handler or credentials |
| `DATABASE_URL` | Relational records, uniqueness, access policies, and atomic reveal claims | Not configured |
| Private object-store endpoint, bucket and server credentials | Voice playback/upload and short-lived reveal objects | Not configured; exact names depend on provider |
| `MASK_IMAGE_PROVIDER` and server-only provider credential | Optional image generation after safety and cost review | Not configured; editor uses local vector shapes |
| Subscription provider keys and webhook signing secret | Server-verified Premium entitlement | Not configured; payments disabled |
| Optional liveness-provider keys | Specialized presence checks | Not configured; camera alone cannot verify identity |

Use Vercel's encrypted environment variables per environment and separate Preview credentials from Production. Never prefix secret variables with `NEXT_PUBLIC_`. Keep local `.env.local`, private keys, user media, and provider payloads out of Git.

## Italian localization

The current typed dictionaries fully cover Spanish and English. Italian is the next localization priority for the initial audience; until its complete dictionary is reviewed, automatic detection of an Italian browser uses the available English interface. Add Italian as a complete dictionary in `lib/i18n.ts`, add `it` to the explicit language selector, and verify every existing key before exposing the option. Do not silently route users to machine-translated messages; user-generated content translation remains a separate opt-in service that needs a configured provider.
