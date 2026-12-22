# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

People deciding whether to hire DJ Raymundo.

**Primary audience:** hiring managers and technical leads filling remote AI automation, integration and AI-assisted developer roles. They are screening candidates and need to judge technical depth, how DJ works, and whether to move to an interview.

**Secondary audiences:**

- **Agencies** (marketing or GoHighLevel agencies) that need an automation specialist to build for their clients.
- **Small business owners** (clinics, home-services companies and similar) who need their CRM and tools connected and usually have no in-house tech team.
- **Freelance-platform clients** who found DJ on Upwork or OnlineJobs.ph and check the site before hiring.

When the needs of these groups conflict, the primary audience wins.

Their job on the site: judge quickly whether DJ can do the work, then make contact.

## Product Purpose

A one-page personal portfolio for DJ Raymundo, Automation & AI Integrations Specialist. It shows what DJ builds, with proof of the work, and turns a convinced visitor into a booked call.

Success: a qualified visitor books the 30-minute Calendly call. The call works for interviews as well as client sales calls, so "Book a call" and the copy around it must read naturally to a hiring manager, not only to a buyer. Backup route: email.

## Positioning

- **IT background:** 8+ years in IT before moving into automation, so builds are tested, documented and maintainable rather than quick one-off zaps.
- **Code beyond no-code:** goes past no-code tools into APIs, custom n8n workflows and Chrome extensions when a job needs it.

Core stack: n8n, GoHighLevel, Zapier, REST APIs and webhooks, and AI agents (GPT, Claude, Gemini). Make.com appears only as a project tag, never as a headline skill.

## Operating Context

- Hiring managers usually arrive from a job application, resume or LinkedIn, comparing candidates. Other visitors arrive from an Upwork or OnlineJobs.ph profile or a direct link, comparing freelancers.
- Contact routes: Calendly (`https://calendly.com/djay-raymundo/30min`), email (`djay.raymundo@gmail.com`), LinkedIn, Upwork and OnlineJobs.ph. All are kept in `src/lib/site.ts`.
- Live at `https://drayai.site`.

## Capabilities and Constraints

- Existing codebase: Vite, React 18, TypeScript, Tailwind CSS, a few shadcn/ui primitives, and `next-themes` for light and dark mode.
- Sections: Hero, Services, Work (case studies and workflow gallery), Process, Stack, About, Contact.
- Client names stay private. Case studies are anonymized by client type, for example "Medical clinic" or "Roofing company".
- No invented numbers. Results are qualitative until DJ supplies real figures.
- Terminology: "GoHighLevel" in full on first use, "GHL" afterwards. Case studies use the Problem / Build / Result structure.

## Brand Commitments

- Name: DJ Raymundo. Title: Automation & AI Integrations Specialist.
- Voice: plain, first-person and specific. Concrete outcomes, no hype, no claims that can't be backed up.
- Portrait: `public/photos/portrait-bw-square.png` (the current choice). Alternatives in `public/photos/` are kept until DJ picks.
- "David R." shown in the Zapier screenshots is DJ's own account and can stay visible.

## Evidence on Hand

- Five anonymized case studies in `src/components/Work.tsx`:
  - GoHighLevel to AthenaHealth integration for a medical clinic
  - Zapier to n8n migration for several clients
  - AI chatbot in n8n for a two-location wellness clinic
  - GHL estimate form and lead routing that replaced Typeform for a roofing company
  - Coverage update to an existing area code lookup Chrome extension. DJ updated this tool but did not build it originally.
- 19 workflow screenshots in `public/work/` (n8n, GoHighLevel, Zapier, Make).
- Background: 8+ years in IT.
- Experience: shown directly on the site in the About section (work history, certifications, education). There is no resume file and the site does not link to one.
- Absent, so do not fabricate: testimonials, client logos, metrics, Upwork rating or review count, pricing, certifications.

## Product Principles

1. Proof over claims: every capability on the page should point to work that exists.
2. One clear next step: booking a call, for an interview or a project, with nothing competing for it.
3. Honest specifics: real tools, real problems, qualitative results until real numbers exist.
4. Respect client privacy: anonymize clients, never show private data.
5. Serve a quick scan: visitors are comparing candidates or freelancers and should get the answer in seconds.
