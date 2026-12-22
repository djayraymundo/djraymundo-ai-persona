# DJ Raymundo: portfolio

Personal site for DJ Raymundo, Automation & AI Integrations Specialist (n8n, GoHighLevel, Zapier, APIs, AI agents).

## Stack

Vite, React 18, TypeScript, Tailwind CSS, and a few shadcn/ui primitives (button, badge, dialog). Light and dark mode come from `next-themes`.

## Develop

```sh
npm install
npm run dev      # http://localhost:8080
npm run build    # outputs to dist/
npm run lint
```

## Where things live

| What | Where |
|---|---|
| Page sections | `src/components/` (Hero, Services, Work, Process, TechStack, About, Contact) |
| Case studies and gallery list | `src/components/Work.tsx` |
| Calendly link, email, profile links, nav | `src/lib/site.ts` |
| Colors (the accent is `--primary`) | `src/index.css` |
| Workflow screenshots | `public/work/` |
| Portrait photos | `public/photos/` |
| Meta tags, favicon, OG image | `index.html`, `public/` |
