import SectionHeader from "./SectionHeader";

const facts = [
  ["Location", "Philippines (UTC+8), fully remote, used to US hours"],
  ["Now", "AI automation and integrations for US clients, since 2025"],
  ["Experience", "IT, DBP Service Corporation, May 2016 – Oct 2024"],
  ["Certifications", "Microsoft Certified: Azure Fundamentals · Cisco Introduction to Cybersecurity"],
  ["Industries", "Healthcare, wellness, home services, legal"],
];

const About = () => (
  <section id="about" className="border-t py-20 sm:py-28">
    <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 md:grid-cols-[1fr_280px]">
      <div>
        <SectionHeader index="05" label="About" title="Hi, I'm DJ." />
        <div className="-mt-4 max-w-2xl space-y-4 text-lg text-muted-foreground">
          <p>
            Before automation, I spent 8+ years in IT at DBP Service Corporation, from 2016 to 2024. I handled Tier-2
            support, hardware and networks across 6 branches and 3 satellite offices, managed user accounts and
            access, and worked on a Windows 11 upgrade for 300+ workstations.
          </p>
          <p>
            That job taught me to map a process before changing it, test before launch, and document what I hand
            over. I bring the same habits to automation: most of my builds connect a CRM like GoHighLevel to the rest
            of a business, with n8n or Zapier in between and AI where it helps.
          </p>
        </div>
      </div>
      <dl className="space-y-5 self-end border-t pt-6 md:border-l md:border-t-0 md:pl-8 md:pt-0">
        {facts.map(([k, v]) => (
          <div key={k}>
            <dt className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{k}</dt>
            <dd className="mt-1">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
