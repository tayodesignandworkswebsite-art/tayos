# Editing the website (CMS)

Open **https://www.tayodesignandworks.com/admin** and choose **Login with GitHub**.
Edit the text or photos, press **Publish**, and the site rebuilds and goes live in about a minute.

**Who can edit?** Anyone with write access to this GitHub repository (Settings → Collaborators).
Remove someone there and they lose CMS access.

## One-time setup (Vercel)

1. **Vercel project** – import `tayodesignandworkswebsite-art/tayos` (framework: Astro, build `npm run build`, output `dist`). The `api/` folder becomes the login functions automatically.
2. **Domain** – in Vercel → Settings → Domains, add `www.tayodesignandworks.com` (the CMS logs in through that address).
3. **Create a GitHub OAuth App** – GitHub → Settings → Developer settings → OAuth Apps → New:
   - Homepage URL: `https://www.tayodesignandworks.com`
   - Authorization callback URL: `https://www.tayodesignandworks.com/api/callback`
4. In Vercel → Settings → Environment Variables (Production), add:
   - `GITHUB_CLIENT_ID` – from the OAuth App
   - `GITHUB_CLIENT_SECRET` – from the OAuth App
   - `GITHUB_SCOPE` – optional; `public_repo` if the repository is public (default `repo`)
5. Redeploy, then visit `/admin`.

## How it fits together

| Part | Where |
| --- | --- |
| Editable text | `src/data/*.json` (the CMS edits these; `src/data/content.ts` loads them) |
| CMS screens | `public/admin/config.yml` |
| GitHub login | `api/auth.js`, `api/callback.js` |
| Uploaded photos | `public/uploads/` |

Adding a new editable field = add it to the JSON file, add it to `config.yml`, then use it in `src/pages/index.astro`.
Photo width/height are read from the file at build time, so editors only choose the image and describe it.
