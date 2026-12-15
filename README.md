# RAJVERSE MUSIC

Independent artist website for Raju Mahato (RAJVERSE), built with Next.js, PostgreSQL and Drizzle. This is a separate project; the source portfolio repository is not modified. No tracks, events, profile links, achievements or photographs of the artist are invented. The cinematic hero image is AI-generated editorial artwork, **not a portrait of Raju Mahato**; replace it with an authorized artist photograph before launch.

## Local setup

1. Install Node.js 20.9+ and PostgreSQL with a UTF-8 database. Run `npm ci`.
2. Copy `.env.example` to `.env.local` for Next.js. Set `DATABASE_URL` to your PostgreSQL connection string, `AUTH_SECRET` to a random secret, and `NEXT_PUBLIC_SITE_URL` to the public origin. Never commit credentials.
3. The CLI scripts read `.env`, not `.env.local`. Export the same `DATABASE_URL` in your shell (or put it in an untracked `.env`), then run `npm run db:migrate`.
4. Export `ADMIN_EMAIL` and a unique `ADMIN_PASSWORD` of at least 12 characters and run `npm run db:seed`. The seed creates an admin only if one does not already exist, and adds no fictional content. Remove the bootstrap password from the environment afterward.
5. Run `npm run dev` and sign in at `/admin/login`. Create content as drafts, add authorized media URLs, and publish when ready. The website renders empty catalog states if no database is configured; writes and sign-in require a database.

## Publishing and media

Tracks, albums, videos, gallery photos, and shows share an editable publishing model. Lyrics go in a track's body; audio URLs go in its media URL. YouTube watch or short URLs are supported for video embeds. Shows use the date, venue/location and external ticket URL fields. Booking inquiries are stored in the admin inbox. Social links are editable in the admin and only appear publicly once set.

The admin media library stores JPEG, PNG, WebP, MP3, WAV and Ogg bytes in PostgreSQL, with a 4 MB limit per file and byte-range responses for seeking. This small-file implementation is not a substitute for object storage or a CDN; Vercel request limits also apply. For larger recordings, use authorized HTTPS audio URLs hosted on a suitable CORS-enabled storage/CDN service. Uploaded media URLs are public and deleting a file does not automatically remove references to it.

## Deployment

Provision managed PostgreSQL and configure `DATABASE_URL`, `AUTH_SECRET`, and `NEXT_PUBLIC_SITE_URL` in Vercel. Apply the checked-in migrations to the target database and bootstrap the administrator via a secure one-off shell. Deploy the Next.js application and verify public pages, authentication, uploads and playback against the deployed environment. Database connection pooling, storage capacity, backup, monitoring, account recovery and abuse protection should be configured for the chosen providers before a public launch.

## Checks

- `npm run typecheck`
- `npm run lint`
- `npm run build`
- `TEST_ADMIN_EMAIL=... TEST_ADMIN_PASSWORD=... npm test` against a running application and **isolated test database**. The smoke test creates and deletes its own content, upload and inquiry; never run it against a production database. `TEST_BASE_URL` defaults to `http://localhost:3000`.

## Known gaps before production

This is not yet the complete platform in the project brief. The database uses a shared content table rather than separate relational album/track/lyrics/artist tables; there is no album-track relationship, duration field, queue editor, lyrics share control, newsletter, individual streaming links, past/upcoming event split, analytics, artist biography/homepage/SEO editors, or full settings CRUD. The player has not been verified in an actual browser with a real audio recording. The admin UI and APIs have not had exhaustive module-by-module or browser accessibility/security testing. No deployment has been made. Add these features and complete security, responsive and real-media QA before treating the site as production-ready.
