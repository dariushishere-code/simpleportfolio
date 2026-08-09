<img width="1894" height="904" alt="Screenshot 2026-08-09 114836" src="https://github.com/user-attachments/assets/38744c43-226f-4332-9ad7-50ba14b46702" />


****<img width="1900" height="892" alt="image" src="https://github.com/user-attachments/assets/7aaca202-4bf8-42c2-bb5e-58023fb92b9c" />


<<<<<<< HEAD
# Alireza Ebrahimi — Portfolio (Next.js + React)

A statically-generated Next.js site: fast, SEO-friendly, deployable to
Netlify with zero server config. Includes a working blog you can publish
to from a browser-based admin panel — no code editor required once it's
set up.

## Project structure

```
components/        All UI pieces (Hero, About, Work, Contact, MusicPlayer, etc.)
content/posts/      Blog posts as markdown files — this is what the admin panel writes to
lib/posts.js        Reads markdown files at build time and hands them to the blog pages
pages/              Next.js routes: / , /blog , /blog/[slug]
public/             Static files: images, favicon, and the /admin CMS panel
styles/globals.css  All styling and design tokens
```

## 1. Run it locally (optional, needs Node.js installed)

```bash
npm install
npm run dev
```

Opens at `http://localhost:3000`.

## 2. Things marked `// TODO` for you to fill in

Search the project for `TODO` — every spot where I used placeholder
content instead of your real details is commented. The main ones:

- `components/About.js` — your bio paragraph
- `components/Work.js` — the Gold Marketplace description/stack/link,
  the Cyberpunk Portfolio description, and the two empty placeholder
  project cards
- `components/Contact.js` — your GitHub/LinkedIn/X links (currently `#`)
- `components/MusicPlayer.js` — track title/artist text, and you'll need
  to add the actual audio file (see below)
- `public/images/alireza-photo.jpg` and `public/images/album-cover.jpg` —
  replace with real files any time, same filenames

**Music player**: the UI is fully wired (play/pause, seek, time display),
but there's no real audio yet. Create `public/audio/track.mp3` with your
track and it'll work immediately — no code changes needed.

## 3. Deploying to Netlify

1. Push this project to a **GitHub repo** — required for both Netlify
   deploys and the blog admin panel below.
2. In Netlify: **Add new site → Import an existing project** → pick the
   repo. Build command and publish directory are already set via
   `netlify.toml` (`npm run build`, publishing the `out/` folder), so you
   shouldn't need to change anything.
3. Deploy. Your site goes live at a `*.netlify.app` URL (or your own
   domain once you add one).

## 4. Turning on the blog admin panel (`/admin`)

This is what makes "write a post and hit send" work. It uses **Decap
CMS** (the actively maintained fork of Netlify CMS) — the standard way
to run a blog on a static site with no backend of your own.

1. Netlify dashboard → **Site configuration → Identity → Enable Identity**.
2. Still under Identity → **Services → Git Gateway → Enable Git Gateway**
   (lets the admin panel commit new posts to your GitHub repo for you).
3. Identity → **Registration** → set to **Invite only**.
4. Identity → **Invite users** → invite your own email. You'll get an
   email — click it, set a password.
5. Go to `yoursite.netlify.app/admin` and log in.

From then on: open `/admin` → **New Post** → fill in title, date,
excerpt, and body → **Publish**. That commits a new markdown file to
`content/posts/` in your GitHub repo. Netlify sees the push, runs
`npm run build` again, and the new post is live on `/blog` — usually
within a minute or two (it's a real rebuild, not an instant database
write, since the pages are statically generated for speed and SEO).

## Notes

- Fonts (Fraunces, Inter, JetBrains Mono) load from Google Fonts.
- Respects `prefers-reduced-motion` throughout (blobs, terminal typing
  effect, reveal animations).
- The mobile menu has a full keyboard focus trap and closes on `Escape`.
- The site uses `output: 'export'` in `next.config.js`, so it builds to
  a plain `out/` folder of static HTML/CSS/JS — no serverless functions,
  no Netlify Next.js plugin required.
=======
# simpleportfolio
build with next js + React
>>>>>>> 798ee6382878e498ab1c0cc8baf0446d385d9d95
