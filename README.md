# Harsh Panchal: Developer Portfolio

Personal portfolio of **Harsh Panchal**, Full Stack Developer (MERN) based in Bhopal, India.

**Live:** https://harshpanchal-portfolio.vercel.app

Built with Next.js (App Router), React, TypeScript and Tailwind CSS, with Motion, GSAP ScrollTrigger and Lenis for animation, and React Three Fiber for a small, lazy-loaded 3D accent.

---

## Tech stack

| Area | Tools |
| --- | --- |
| Framework | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS v4, CSS variables (design tokens), shadcn/ui conventions (`cva`, `cn`) |
| Animation | Motion, GSAP + ScrollTrigger, Lenis smooth scroll |
| 3D | Three.js, React Three Fiber, Drei (desktop only, lazy-loaded) |
| Forms | React Hook Form + Zod (shared client/server schema) |
| Email | Resend via a Next.js route handler |
| Icons | Lucide React (UI), React Icons (brand/technology logos) |
| Theme | next-themes (dark-first, light mode toggle) |
| Hosting | Vercel |

## Getting started

Requires **Node.js 20.9+**.

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
| --- | --- |
| `npm run dev` | Development server |
| `npm run build` | Production build |
| `npm start` | Serve the production build |
| `npm run lint` | ESLint |
| `npm run typecheck` | TypeScript (no emit) |

## Environment variables

See `.env.example`. Never commit `.env.local`.

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | Recommended | Canonical URL for metadata, sitemap and Open Graph. Defaults to the Vercel URL. |
| `RESEND_API_KEY` | For the contact form | API key from https://resend.com/api-keys |
| `CONTACT_EMAIL` | For the contact form | Inbox that receives messages |
| `CONTACT_FROM_EMAIL` | Optional | Verified sender, e.g. `Portfolio <contact@yourdomain.com>`. Defaults to `onboarding@resend.dev`, which only delivers to your own Resend account email. |
| `GITHUB_TOKEN` | Optional | Raises the GitHub API rate limit and enables the contribution graph. A fine-grained token with **no permissions** is enough. |

Without `RESEND_API_KEY`/`CONTACT_EMAIL`, the form shows a friendly error with a direct email link instead of failing silently.

## Project structure

```
app/
  layout.tsx            fonts, metadata, JSON-LD (Person), providers
  page.tsx              section composition (ISR, revalidates every 6 h)
  api/contact/route.ts  Resend email: validation, honeypot, rate limit
  opengraph-image.tsx   generated social preview image
  sitemap.ts, robots.ts, not-found.tsx, icon.jpg, globals.css
components/
  layout/               Navbar, Footer, ThemeProvider
  sections/             Hero, About, Skills, Projects, Experience, GitHub, Contact(+Form)
  ui/                   Button, Badge, SectionHeading, ProjectCard, SkillCard, ThemeToggle, icons
  animations/           SmoothScroll (Lenis↔GSAP), Reveal, Parallax, FadeIn, TimelineProgress
  three/                HeroScene (R3F), HeroBackdrop (lazy loader + fallbacks)
data/                   projects.ts, skills.ts, experience.ts (all site content lives here)
lib/                    constants.ts, validations.ts, github.ts, utils.ts
hooks/                  useTheme, useMediaQuery
public/                 images/, certificates/, resume/
legacy/                 previous HTML/CSS/JS site and full-resolution original images (not served)
```

**Updating content:** edit the files in `data/` and `lib/constants.ts`. To change the resume, add the PDF to `public/resume/` and update `PROFILE.resume.href` in `lib/constants.ts`.

## Deploying to Vercel

1. **Push to GitHub**
   ```bash
   git add -A
   git commit -m "Migrate portfolio to Next.js"
   git push origin nextjs-migration
   ```
   Open a pull request into `main` (or merge locally) when you are happy with the preview.
2. **Connect Vercel:** in Vercel, go to **Add New → Project**, import the `portfolio` repository. The framework preset is detected as **Next.js**; keep the default build settings. If the existing `harshpanchal-portfolio` project is already linked to this repo, it will pick up the change automatically.
3. **Environment variables:** in **Project → Settings → Environment Variables**, add the variables above for *Production* (and *Preview* if you want the form to work on previews).
4. **Deploy:** every push to `main` deploys to production; every other branch or PR gets a preview URL.
5. **Custom domain (optional):** go to **Project → Settings → Domains → Add**, then follow the DNS instructions (an `A` record `76.76.21.21` for the apex, or a `CNAME` to `cname.vercel-dns.com` for `www`). HTTPS certificates are issued automatically. Then set `NEXT_PUBLIC_SITE_URL` to the new domain and redeploy.
6. **Resend domain:** to send from your own domain, add it in Resend → Domains, create the DNS records it shows, and set `CONTACT_FROM_EMAIL`.
7. **Verify:** open the production URL and check that `/robots.txt`, `/sitemap.xml` and `/opengraph-image` load. Send a test message through the contact form, run Lighthouse in Chrome DevTools, and test the link preview with the LinkedIn Post Inspector.

---

Made by Harsh Panchal
