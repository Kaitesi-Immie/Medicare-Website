# Medicare Hospital Mpigi: website and CMS

A custom hospital website with a built-in content management area. Next.js (App Router) and TypeScript, Tailwind CSS, Supabase (PostgreSQL, Auth, Storage).

Public pages: Home, About us, Medical services, Departments, Our medical team, Health insights, Contact us.
Admin area (`/admin`): services, departments, doctors, health articles, announcements, images and site settings. There is no page builder.

## Preview without a database

```bash
npm install
npm run dev
```

With no Supabase keys the public site renders the sample content, so the design can be reviewed straight away. `/admin` stays locked until the database is connected.

## Go live: set-up steps

1. **Create a Supabase project** (supabase.com).
2. **Create the tables.** Open *SQL Editor*, paste in `supabase/migrations/0001_init.sql` and run it. This creates the content tables, row-level security (visitors can only read *published* rows; only the signed-in admin can write) and the public `media` image bucket.
3. **Create the administrator.** *Authentication → Users → Add user*, with the admin's email and a strong password. Then turn **off** *Authentication → Sign In / Providers → Allow new users to sign up*, so nobody else can ever create an account.
4. **Add keys.** Copy `.env.example` to `.env.local` and fill it in from *Project Settings → API*.
5. **Load the sample content (optional but recommended).** `npm run seed`. Re-running is safe; it never overwrites edited content.
6. **Run it.** `npm run dev`, then sign in at `/admin/login`.
7. **Deploy to Vercel.** Import the repository and add `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` and `NEXT_PUBLIC_SITE_URL`. Never add `SUPABASE_SERVICE_ROLE_KEY` to Vercel: only the seed script on your own computer needs it. Set `NEXT_PUBLIC_SITE_URL` to the final domain.

## How the CMS works

- Every item is saved as a **draft** or **published**. Drafts never appear on the website.
- Saving anything refreshes the public site immediately (and pages refresh at least every 5 minutes regardless).
- Long text uses simple formatting: a blank line starts a new paragraph, `## ` starts a heading, `- ` starts a bullet. No raw HTML is ever rendered.
- Photos are uploaded to Supabase Storage. Phone photos are reduced in the browser to 2000px before upload.

## Sample content

Everything seeded is marked **sample**. Sample doctors, services, articles and contact details show a "Sample" label on the website, and a banner appears at the top of the site while the site settings are still sample. When the hospital's real details go in, the administrator unticks **Still sample content** on that item and the label disappears. The dashboard counts what is still sample.

No doctors, qualifications, statistics or accreditations in this project are real.

## Images

`public/images/` holds the hospital's own photographs, resized for the web. Services, departments and articles point at them by default; uploads made through the CMS go to Supabase Storage instead. The campus gallery on the About page, the Contact page photos and the Team page banner use fixed files from `public/images/`.

To replace a fixed photo, save the new one over the old file in `public/images/` with the same name (JPEG, long edge 1000 to 2200px). Service, department, doctor and article photos are changed in the CMS instead.

Before launch, confirm the hospital has consent to publish any photograph that shows patients or identifiable staff.

## Logo

The supplied logo is `brand/logo-source.jpg`. To change it, replace that file (stacked logo on white, same three colours) and run `npm run logo`. This rewrites the transparent, white and background versions in `public/brand/`, plus the browser tab icons.

## Useful commands

| Command | Purpose |
| --- | --- |
| `npm run dev` | Local development |
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck` | TypeScript check |
| `npm run seed` | Load sample content into Supabase |
| `npm run logo` | Rebuild the logo files from `brand/logo-source.jpg` |
