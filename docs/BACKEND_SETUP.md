# Cloudflare backend setup (not deployed)
The repository now includes a Cloudflare Worker at `worker/index.js` and D1 schema at `db/schema.sql`.

## Before deployment
1. Create a Cloudflare D1 database for W0P in your Cloudflare account.
2. Apply `db/schema.sql` to that database using the Cloudflare D1 console or CLI.
3. Create a Worker with `worker/index.js` as its entrypoint, bind the D1 database as `DB`, and bind the Vite `dist/` static assets as `ASSETS` with SPA fallback.
4. Run `npm install` and `npm run build` in CI or your local environment. Configure Cloudflare Workers Builds to publish only after the build passes.
5. The React preview currently uses sample people and sample numbers; wire `src/api.js` into the registration, login, profile, feed and discovery screens before real onboarding.
6. Add edge rate limiting, Turnstile on registration/login, email verification, password reset, moderation and monitoring before opening public signups. Restrict production CORS/origin and verify request limits.
7. Test unique-number concurrency, session expiration, blocked users, mobile layout, accessibility, and asset fidelity before launch.

## API routes implemented
`GET /api/health`, `POST /api/auth/register`, `POST /api/auth/login`, `POST /api/auth/logout`, `GET /api/me`, `GET /api/people?q=`, `GET /api/posts`, `POST /api/posts`, `POST /api/follows`, `POST /api/blocks`.

## Security notes
Passwords are PBKDF2 hashed with individual random salts; session tokens are hashed in D1 and delivered via HttpOnly Secure SameSite cookies. No secret should be committed to this public repo. The current Worker API is a foundation, not a production security sign-off. Chat, media upload, voice/video calling, and Live World real-time infrastructure remain unimplemented.

## Approved design
Use the user-approved white/orange ten-screen reference as the source of truth. The present UI is an initial coded approximation and must not be presented as an exact visual match. The logo is not yet an extracted production asset.
