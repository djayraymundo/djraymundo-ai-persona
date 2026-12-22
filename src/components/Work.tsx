import { useState } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import SectionHeader from "./SectionHeader";

// Client names are deliberately anonymized.
const caseStudies = [
  {
    client: "Medical clinic",
    title: "GoHighLevel to AthenaHealth integration",
    problem:
      "Staff re-entered new patients and payments from GoHighLevel into AthenaHealth by hand.",
    build:
      "n8n workflows that take new patients and payments from GoHighLevel, create the patient record and record the payment in AthenaHealth through its API.",
    result: "Patients and payments now sync automatically, with no manual entry between systems.",
    tags: ["n8n", "GoHighLevel", "AthenaHealth API"],
  },
  {
    client: "Multiple clients",
    title: "Zapier to n8n migration",
    problem: "Several clients' workflows ran on Zapier and needed to move to n8n without breaking anything live.",
    build:
      "Rebuilt each client's Zaps as n8n workflows, tested them against live data, and switched clients over one at a time.",
    result: "Client workflows moved to self-hosted n8n, removing per-task Zapier costs.",
    tags: ["Zapier", "n8n"],
  },
  {
    client: "Wellness clinic, two locations",
    title: "AI chatbot in n8n",
    problem: "The same patient questions came in all day across both locations.",
    build:
      "An n8n AI agent that answers patient questions for both locations, using each location's own details.",
    result: "Answers common patient questions for two clinic locations, around the clock.",
    tags: ["n8n", "AI agent", "Gemini"],
  },
  {
    client: "Roofing company",
    title: "Estimate form and lead routing",
    problem: "Estimate requests came in through Typeform, outside the CRM.",
    build:
      "A custom GoHighLevel estimate form that replaced Typeform, plus a workflow that routes each new lead as soon as it is submitted.",
    result: "Leads go straight into the GHL pipeline, and the Typeform subscription is no longer needed.",
    tags: ["GoHighLevel", "Workflows"],
  },
  {
    client: "Internal tool",
    title: "Area code lookup Chrome extension (coverage update)",
    problem: "The team's area code lookup extension returned no result for some US area codes.",
    build:
      "Updated the extension so every US area code returns a result, mapping missing codes to the geographically closest covered code, and shipped the update through the Chrome Web Store.",
    result: "Teammates get a location for any US area code instead of hitting blank results.",
    tags: ["Chrome extension", "JavaScript"],
  },
];

const gallery = [
  {
    src: "/work/n8n-5.png",
    title: "Project intake assistant (n8n)",
    caption:
      "A form submission is sorted by urgency, an AI agent structures it, and it becomes a Monday.com item with a Google Chat alert. A follow-up branch emails people who react.",
  },
  {
    src: "/work/n8n-2.png",
    title: "Video publishing pipeline (n8n + APIs)",
    caption:
      "A new Drive file is transcribed with Whisper, gets metadata from GPT and a thumbnail from Bannerbear, then is posted through the Vista Social API, with Asana, Slack and email on failure.",
  },
  {
    src: "/work/n8n-1.png",
    title: "Messenger chatbot (n8n)",
    caption:
      "Verifies the Facebook webhook, answers from a knowledge-base document with a Gemini agent, and checks or books Google Calendar slots.",
  },
  {
    src: "/work/ghl-2.png",
    title: "SMS lead follow-up (GoHighLevel)",
    caption: "Form submission, then a tag, an SMS and a call, with branches for replies and timeouts.",
  },
  {
    src: "/work/ghl-3.png",
    title: "Score-based email (GoHighLevel)",
    caption: "New contacts tagged low, medium or high get a matching email.",
  },
  {
    src: "/work/zapier-7.png",
    title: "Quiz score routing (Zapier)",
    caption: "ScoreApp results split by score and update the contact in GoHighLevel.",
  },
];
// Small flow diagram per case study, using only terms from its approved Build text. Keyed by title.
const flows: Record<string, { nodes: [string, string, string]; edges: [string, string] }> = {
  "GoHighLevel to AthenaHealth integration": { nodes: ["GoHighLevel", "n8n", "AthenaHealth"], edges: ["patients · payments", "API"] },
  "Zapier to n8n migration": { nodes: ["Zapier", "Rebuild & test", "n8n"], edges: ["each client", "one at a time"] },
  "AI chatbot in n8n": { nodes: ["Patient question", "n8n AI agent", "Answer"], edges: ["either location", "location-specific"] },
  "Estimate form and lead routing": { nodes: ["GHL estimate form", "Workflow", "GHL pipeline"], edges: ["on submit", "route lead"] },
  "Area code lookup Chrome extension (coverage update)": { nodes: ["US area code", "Extension", "Location"], edges: ["lookup", "closest code"] },
};

const Flow = ({ title }: { title: string }) => {
  const f = flows[title];
  if (!f) return null;
  return (
    <div className="flow mt-6 max-w-[720px] [--edge:150px]" aria-hidden>
      <div className="flow-col md:[&>.node]:flex-1"><span className="node">{f.nodes[0]}</span></div>
      <span className="edge"><span className="edge-label">{f.edges[0]}</span></span>
      <div className="flow-col md:[&>.node]:flex-1"><span className="node node-hub">{f.nodes[1]}</span></div>
      <span className="edge"><span className="edge-label">{f.edges[1]}</span></span>
      <div className="flow-col md:[&>.node]:flex-1"><span className="node">{f.nodes[2]}</span></div>
    </div>
  );
};

const Work = () => {
  const [open, setOpen] = useState<(typeof gallery)[number] | null>(null);

  return (
    <section id="work" className="py-16 sm:py-24">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <SectionHeader title="Selected case studies" intro="A few recent builds. Client names are kept private." />

        <div className="space-y-6">
          {caseStudies.map((c) => (
            <article key={c.title} className="border-[1.5px] border-foreground bg-background px-5 py-6 sm:px-12 sm:py-10">
              <p className="label font-semibold">{c.client}</p>
              <h3 className="mt-1.5 text-[1.375rem] font-extrabold leading-tight tracking-[-0.015em]">{c.title}</h3>
              <Flow title={c.title} />
              <dl className="mt-7">
                {[
                  ["Problem", c.problem],
                  ["Build", c.build],
                  ["Result", c.result],
                ].map(([k, v]) => (
                  <div key={k} className="grid gap-1 border-t border-dashed border-muted-foreground py-3.5 sm:grid-cols-[6.5rem_1fr] sm:gap-4">
                    <dt className="text-signal font-mono text-xs font-semibold uppercase leading-[1.9] tracking-[0.08em]">{k}</dt>
                    <dd className={k === "Result" ? "text-[17px] font-bold leading-relaxed" : "text-[17px] leading-relaxed text-muted-foreground"}>
                      {v}
                    </dd>
                  </div>
                ))}
              </dl>
              <ul className="mt-3 flex flex-wrap gap-2">
                {c.tags.map((t) => (
                  <li key={t} className="border border-foreground px-2.5 py-0.5 font-mono text-xs">
                    {t}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <h3 className="mt-16 text-2xl font-extrabold tracking-[-0.02em]">Workflow gallery</h3>
        <p className="mt-1 text-muted-foreground">Screenshots from other builds. Click to enlarge.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {gallery.map((g, i) => (
            <button
              key={g.src}
              onClick={() => setOpen(g)}
              className="group border-[1.5px] border-foreground bg-background text-left transition-colors hover:border-signal"
            >
              <img
                src={g.src}
                alt={`${g.title} workflow screenshot`}
                loading="lazy"
                className="aspect-[16/10] w-full border-b-[1.5px] border-foreground bg-muted object-contain p-1.5"
              />
              <span className="block px-4 py-3">
                <span className="label block">Plate {i + 1}</span>
                <span className="mt-1 block font-bold group-hover:text-signal">{g.title}</span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">{g.caption}</span>
              </span>
            </button>
          ))}
        </div>
      </div>

      <Dialog open={!!open} onOpenChange={(o) => !o && setOpen(null)}>
        <DialogContent className="max-w-[95vw] border-[1.5px] border-foreground p-2 sm:max-w-5xl">
          <DialogTitle className="sr-only">{open?.title}</DialogTitle>
          {open && <img src={open.src} alt={`${open.title} workflow screenshot`} className="max-h-[85vh] w-full object-contain" />}
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Work;
