import SectionHeader from "./SectionHeader";

const facts: [string, string | string[]][] = [
  ["Location", "Philippines (UTC+8), fully remote, used to US hours"],
  ["Certifications", ["Microsoft Certified: Azure Fundamentals", "Cisco Introduction to Cybersecurity"]],
  ["Education", "BS Information Technology, Lorma Colleges"],
  ["Industries", "Healthcare, wellness, home services, legal"],
];

const experience = [
  {
    dates: "Nov 2025 – Present",
    role: "AI Automation Specialist, US-based company (remote)",
    points: [
      "Build and maintain n8n workflows on self-hosted AWS EC2, connecting GoHighLevel, MyCase, AthenaHealth and other APIs.",
      "Move production n8n workflows to code-based services using Claude Code.",
      "Built a centralized n8n error-handling and retry workflow.",
    ],
  },
  {
    dates: "May 2025 – Oct 2025",
    role: "Freelance WordPress and Automation Specialist",
    points: ["Built custom WordPress sites and automated client workflows with Zapier, n8n and GoHighLevel."],
  },
  {
    dates: "Nov 2024 – Apr 2025",
    role: "Virtual Assistant, LREI Property Mgmt. LLC (US, remote)",
    points: ["Managed property databases, online listings and client scheduling."],
  },
  {
    dates: "May 2016 – Oct 2024",
    role: "IT Support, DBP Service Corporation (Philippines)",
    points: [
      "Provided Tier-2 support and maintained hardware and networks across 6 branches and 3 satellite offices.",
      "Led the Windows 11 upgrade for 300+ workstations.",
    ],
  },
];

const About = () => (
  <section id="about" className="py-16 sm:py-24">
    <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_420px] lg:gap-14">
      <div>
        <SectionHeader title="Hi, I'm DJ." />
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
          <p>Before automation, I spent 8+ years in IT, supporting users, hardware and networks across multiple branches.</p>
          <p>
            That job taught me to map a process before changing it, test before launch, and document what I hand
            over. I bring the same habits to automation: most of my builds connect a CRM like GoHighLevel to the rest
            of a business, with n8n or Zapier in between and AI where it helps.
          </p>
        </div>
      </div>
      <dl className="self-end border-[1.5px] border-foreground bg-background">
        {facts.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[8.75rem_1fr] border-t-[1.5px] border-foreground first:border-t-0">
            <dt className="label border-r-[1.5px] border-foreground p-2.5 font-semibold">{k}</dt>
            <dd className="p-2.5 text-[15px] font-semibold leading-snug">
              {Array.isArray(v) ? v.map((line) => <span key={line} className="mt-1.5 block first:mt-0">{line}</span>) : v}
            </dd>
          </div>
        ))}
      </dl>
      <div className="lg:col-span-2">
        <h3 className="label font-semibold">Experience</h3>
        <ol className="mt-3 border-t border-dashed border-muted-foreground">
          {experience.map((e) => (
            <li key={e.dates} className="grid gap-1 border-b border-dashed border-muted-foreground py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
              <p className="font-mono text-xs leading-[1.9] text-muted-foreground">{e.dates}</p>
              <div>
                <p className="font-bold">{e.role}</p>
                <ul className="mt-1 space-y-1 text-[15px] leading-relaxed text-muted-foreground">
                  {e.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </div>
  </section>
);

export default About;
