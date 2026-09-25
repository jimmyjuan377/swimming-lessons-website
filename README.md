# Leesure Swimming — website

A single-page static site. No build step, no dependencies, no server required.

## Files

| File | What it is |
|---|---|
| `index.html` | All page content — this is the file you edit most |
| `styles.css` | All styling. Colors live in the `:root` block at the top |
| `script.js` | Mobile menu, FAQ accordion, contact-form validation + sending |
| `images/` | Drop `hero.jpg` and `instructor.jpg` here |

## Run it locally

Just open `index.html` in a browser. Or, for a proper local server:

    python3 -m http.server 8000

then visit http://localhost:8000

## What still needs your real information

Only three placeholders are left, all the same thing. Find them with:

    grep -n "PLACEHOLDER" index.html

1. **Lesson length** — the site currently says "30 minutes" in the Lessons and
   Pricing sections. Change it if your lessons are a different length.
2. **Form endpoint** — see the next section.

Optional additions, if you want them:

- **Phone number** — there's no phone listed right now, email only.
- **A testimonial** — nothing beats a real parent quote for a lesson business.
  Ask a family you've taught, get their OK, and I'll add it to the hero.
- **Photos** — `images/hero.svg` and `images/about.svg` are illustrations I
  drew, not photographs. A real photo of you teaching would convert far better;
  drop it in `images/` and swap the `src` in `index.html`.

## Content already filled in

- Instructor: Josh Lee, BYU student, WSI + CPR/AED, 3 years teaching,
  former swim team and lifeguard
- Ages 3–12, group and private lessons
- $50 per week for group lessons; private lessons by inquiry
- Location: shown publicly as "Pleasant View, Utah" only. The street address
  is deliberately NOT on the site — it goes to families by email once a
  lesson time is confirmed.
- Payment: Venmo or cash · cancel anytime, no fees
- Contact: Leejosh1777@gmail.com

## Making the contact form actually deliver mail

Right now the form validates and then falls back to opening the visitor's
email client with the details pre-filled. That works, but it's not great —
people on phones without a configured mail app will drop off.

To get real form delivery without running a server, pick one:

- **Formspree** (formspree.io) — free tier, works on any host. Create a form,
  then replace the `action` URL in `index.html`:
  `action="https://formspree.io/f/YOUR_FORM_ID"`
- **Netlify Forms** — free if you host on Netlify. Add `netlify` and
  `name="contact"` attributes to the `<form>` tag instead of an action URL.
- **Web3Forms / Basin / Getform** — same idea, drop-in `action` URL.

`script.js` already handles the POST + success/error messaging once a real
URL is in place; it only uses the mail-client fallback while the action still
contains the word `PLACEHOLDER`.

## Deploying

Since it's plain static files, anything works. Easiest free options:

- **Netlify Drop** — drag this folder onto app.netlify.com/drop. Live in seconds.
- **Cloudflare Pages** or **Vercel** — connect a Git repo, zero config.
- **GitHub Pages** — push to a repo, enable Pages on the main branch.

A custom domain (e.g. leesureswimming.com) is roughly $12–15/yr from
Cloudflare Registrar, Namecheap, or Porkbun, and all of the hosts above let
you point it at the site for free.

## Before going live

- [ ] Confirm the lesson length (the last `PLACEHOLDER`)
- [ ] Real form endpoint configured and tested with a live submission
- [ ] Check on a phone (the layout is responsive, but see it yourself)
- [ ] Sort out a liability waiver — this site collects inquiries only, it does
      not collect signed waivers. Have parents sign one before the first lesson.
- [ ] Check whether Pleasant View requires a home business license for lessons
