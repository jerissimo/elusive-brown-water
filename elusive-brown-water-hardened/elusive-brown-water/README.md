# Elusive Brown Water

A production-ready Next.js + Supabase whiskey tracker with an old-west wanted poster theme. The public site is mobile-friendly for friends traveling between stores, and the admin page lets you maintain the bottle list without touching code.

## Stack

- Next.js App Router
- TypeScript
- Tailwind CSS
- Supabase Postgres + Auth
- Vercel deployment

## Features included

- Old-west poster visual design
- Search bar
- Priority filter
- Wanted / Found filter
- MSRP and max-buy guidance per bottle
- Admin page for editing bottles
- Magic-link sign-in for admin
- Seed data for your bottle list

## Hardened admin changes included

- Only the configured admin email can receive a magic link from the site
- The login form no longer accepts arbitrary email addresses
- The sign-in action returns a generic message instead of exposing auth details
- `shouldCreateUser: false` is used on magic-link sign-in so the site does not create new users during login attempts
- Server actions still require both the approved email and the `admin_emails` table entry before any write is allowed

## 1) Create Supabase project

Create a new Supabase project, then copy these values into `.env.local`:

```bash
NEXT_PUBLIC_SUPABASE_URL=your-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key
NEXT_PUBLIC_SITE_URL=http://localhost:3000
ADMIN_EMAILS=jerissimo384@gmail.com
```

## 2) Run the schema and seed SQL

Open the Supabase SQL Editor and paste in `supabase/schema.sql`.

That creates:

- `bottles` table
- `admin_emails` table
- row-level security policies
- your initial bottle records
- your admin email seed entry

## 3) Enable email auth

In Supabase, go to **Authentication > Sign In / Providers** and enable **Email**.

Also make sure your redirect URLs include:

- `http://localhost:3000/auth/callback`
- your production callback URL, for example `https://your-site-name.vercel.app/auth/callback`

## 4) Local development

```bash
npm install
npm run dev
```

Public board:

- `http://localhost:3000`

Admin page:

- `http://localhost:3000/admin`

## 5) Deploy to Vercel

Push this project to GitHub, then import it into Vercel.

Add the same environment variables in Vercel Project Settings:

- `NEXT_PUBLIC_SUPABASE_URL`
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- `NEXT_PUBLIC_SITE_URL`
- `ADMIN_EMAILS`

Set `NEXT_PUBLIC_SITE_URL` to your production URL, for example:

```bash
https://your-site-name.vercel.app
```

Redeploy after saving the variables.

## Adding bottle photos

Open `/admin` and paste an image URL into the bottle record. Good options:

- your own hosted images
- Supabase Storage public URLs
- direct image links from another image host you control

## Security notes

- Public visitors can read bottles only.
- Only the configured admin email and the matching `admin_emails` database entry can create, update, or delete bottles.
- The admin page uses Supabase magic-link auth.
- For even stronger protection, the next upgrade would be adding Cloudflare Turnstile or hCaptcha to the sign-in flow.

## Recommended next upgrades

- Add photo uploads directly to Supabase Storage
- Add Cloudflare Turnstile to the admin login form
- Add a "spotted by" field for friends
- Add a public submission form that emails or texts you
- Add bottle detail pages for sharing direct links
