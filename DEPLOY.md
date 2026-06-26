# Production deployment — Cirque-Ego

Deploy Cirque-Ego to **GitHub → Vercel** with **Supabase Postgres**, **Google sign-in**, and your production URL.

You do **not** need a static IP. Vercel provides the URL (and optional custom domain via DNS).

---

## Overview

| Service | Purpose |
|---------|---------|
| **GitHub** | Source code + auto-deploy on push |
| **Vercel** | Hosting, HTTPS, environment variables |
| **Supabase** | Production Postgres (`DATABASE_URL`) |
| **Google Cloud** | OAuth for “Sign in with Google” |

---

## 1. GitHub

1. Create a repo at [github.com/new](https://github.com/new) — e.g. `cirque-ego`
2. In your project folder:

```powershell
cd c:\crucialclients\StrapsAcademics
git init
git add .
git commit -m "Initial Cirque-Ego platform"
git branch -M main
git remote add origin https://github.com/YOUR_USERNAME/cirque-ego.git
git push -u origin main
```

`.gitignore` already excludes `.env.local`, `.data/`, and `node_modules/`.

---

## 2. Supabase (production database)

1. Sign up at [supabase.com](https://supabase.com) → **New project**
2. Wait for the database to provision
3. Go to **Project Settings → Database**
4. Copy the **Connection string** (URI mode)
   - Use the **Transaction pooler** string for serverless (port `6543`, `?pgbouncer=true`)
   - Or the **Direct connection** string for local migrations (port `5432`)

Example (pooler — use on Vercel):

```
postgresql://postgres.[ref]:[password]@aws-0-[region].pooler.supabase.com:6543/postgres?pgbouncer=true
```

5. Save this as `DATABASE_URL` (you’ll add it in Vercel and use it locally for migrations)

### Run migrations + seed once

From your machine (use the **direct** connection string for migrations):

```powershell
cd c:\crucialclients\StrapsAcademics
$env:DATABASE_URL="postgresql://postgres:[password]@db.[ref].supabase.co:5432/postgres"
$env:USE_LOCAL_DB=""
npm run db:migrate
npm run db:seed
```

**Do not set** `USE_LOCAL_DB` in production.

---

## 3. Google OAuth (sign-in)

1. [Google Cloud Console](https://console.cloud.google.com/apis/credentials) → **Create OAuth client** → Web application
2. **Authorized JavaScript origins:**
   - `https://your-project.vercel.app`
   - `http://localhost:3000`
3. **Authorized redirect URIs:**
   - `https://your-project.vercel.app/api/auth/callback/google`
   - `http://localhost:3000/api/auth/callback/google`
4. Copy **Client ID** and **Client secret**

Generate an auth secret:

```powershell
[Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 }) -as [byte[]])
```

---

## 4. Vercel (hosting)

1. Sign up at [vercel.com](https://vercel.com)
2. **Add New Project** → Import your GitHub repo
3. Framework: **Next.js** (auto-detected)
4. **Environment variables** (Production + Preview):

| Variable | Value |
|----------|--------|
| `DATABASE_URL` | Supabase pooler connection string |
| `AUTH_SECRET` | Random string from step 3 |
| `AUTH_GOOGLE_ID` | Google OAuth client ID |
| `AUTH_GOOGLE_SECRET` | Google OAuth client secret |
| `NEXTAUTH_URL` | `https://your-project.vercel.app` (no trailing slash) |
| `SUPER_ADMIN_EMAIL` | Your Google email (first super admin) |

**Do not set** `USE_LOCAL_DB` on Vercel.

5. Deploy → Vercel gives you a URL like `https://cirque-ego.vercel.app`

### After first deploy

1. Update Google OAuth origins/redirects to match the real Vercel URL
2. Update `NEXTAUTH_URL` on Vercel if the URL changed
3. Redeploy

---

## 5. Custom domain (optional)

1. Vercel project → **Settings → Domains** → add e.g. `app.cirque-ego.com`
2. Add the DNS records Vercel shows at your registrar
3. Update `NEXTAUTH_URL` and Google OAuth URLs to the custom domain
4. Redeploy

---

## 6. Share links with schools

| Link | Purpose |
|------|---------|
| `https://your-domain.com/s/STRAPS-001/c/001` | Class curriculum |
| `https://your-domain.com/join/straps-aholics-demo?role=teacher` | Teacher join |
| `https://your-domain.com/join/straps-aholics-demo?role=student` | Student join |

School ID: **STRAPS-001** · Class #: **001**

Teachers edit curriculum at:

`/s/STRAPS-001/c/001/manage`

---

## 7. Go-live checklist

- [ ] `DATABASE_URL` set on Vercel (Supabase pooler string)
- [ ] Migrations applied to Supabase (`npm run db:migrate`)
- [ ] Seed run (`npm run db:seed` — creates STRAPS-001 / class 001)
- [ ] Google OAuth redirect URIs match production URL
- [ ] `NEXTAUTH_URL` matches production URL exactly
- [ ] `SUPER_ADMIN_EMAIL` set to your Google account
- [ ] Test: Google sign-in → teacher join → edit move description → upload → grade

---

## Local vs production

| | Local | Production |
|---|--------|------------|
| Database | `USE_LOCAL_DB=1` → `.data/cirque-ego` | Supabase `DATABASE_URL` |
| URL | `http://localhost:3000` | Vercel URL or custom domain |
| OAuth | `localhost:3000` redirects | Production domain redirects |

---

## Curriculum updates

Re-import from PDF:

```powershell
npm run curriculum:import
npm run db:seed
```

Teachers can also edit descriptions and full details in the app at **Edit grades & movements** or on any move page via **Edit description & details**.
