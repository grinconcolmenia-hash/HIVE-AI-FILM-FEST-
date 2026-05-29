# HIVE AI FILM FEST — Deploy

## First-time deploy (Vercel)

1. Push the branch to GitHub.
2. In Vercel: Add New → Project → Import the repo.
3. Set **Root Directory** to `HIVE AI FILM FEST`.
4. Framework Preset: Next.js (auto-detected).
5. In **Environment Variables**, add the 4 Airtable values from `.env.local`:
   - `AIRTABLE_API_KEY`
   - `AIRTABLE_BASE_ID`
   - `AIRTABLE_CREATORS_TABLE_ID`
   - `AIRTABLE_AUDIENCE_TABLE_ID`
6. Deploy. Vercel runs `npm run build` and serves the result.
7. Set the production domain (e.g. `hive.colmenia.co`) under **Domains**.

## Re-deploys

Every push to the configured branch triggers a redeploy. No manual action needed.

## Rolling back

In Vercel → Deployments → click any previous deployment → Promote to Production.
