# Future Google and Apple OAuth setup

OAuth is documented for the next backend phase; neither provider is wired into this prototype. The buttons on `/login` and `/register` only explain that provider credentials are pending. They do not authenticate users or create sessions.

## Credentials and environment

When a server-side Auth.js integration is implemented, configure these values in the local, untracked `.env.local` file and in the Vercel project's **Environment Variables**. Keep every secret server-side; never use a `NEXT_PUBLIC_` prefix for provider secrets.

```dotenv
AUTH_SECRET=
AUTH_GOOGLE_ID=
AUTH_GOOGLE_SECRET=
AUTH_APPLE_ID=
AUTH_APPLE_SECRET=
```

These are names for the planned Auth.js integration, not variables consumed by this prototype. Generate `AUTH_SECRET` using a cryptographically secure generator. Google provides the OAuth client ID and secret. Apple requires a Services ID, Team ID, Key ID, and private `.p8` key; the integration must securely derive and rotate the Apple client secret JWT according to Apple's requirements. Do not put the `.p8` key or generated JWT in the repository or browser bundle.

## Provider callback URLs

Register exact callback URLs with each provider once a stable deployment domain and server-side auth handler exist:

| Environment | Google redirect URI | Apple return URL |
| --- | --- | --- |
| Local | `http://localhost:3000/api/auth/callback/google` | `http://localhost:3000/api/auth/callback/apple` |
| Production | `https://<your-carnival-domain>/api/auth/callback/google` | `https://<your-carnival-domain>/api/auth/callback/apple` |

Replace `<your-carnival-domain>` with the verified Vercel custom domain or the selected production hostname. For Google, also register the matching authorized JavaScript origin (`http://localhost:3000` or the production origin). For Apple, configure the Services ID's primary app domain and return URL, and verify the domain with Apple. Preview deployments need their own allow-listed callback configuration if sign-in is to be tested there; do not use broad wildcard redirects.

The callback paths above are the planned Auth.js defaults. Confirm the exact paths against the selected Auth.js version and provider configuration before registering them. Add CSRF/state validation, secure HTTP-only cookies, exact redirect allow-lists, account-linking protections, rate limiting, and provider token handling on the server before enabling either button.

## Vercel

1. Create separate OAuth applications for development and production where supported.
2. Add the variables above in Vercel for the intended environments (Preview and Production only when those callbacks are configured).
3. Redeploy after changing server environment variables.
4. Keep `.env.local`, downloaded provider keys, and generated credentials out of Git. Vercel's encrypted environment-variable storage is the production source of secrets.

No provider credentials, callback handler, identity verification, or authenticated session are included in the current code.
