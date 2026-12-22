import SectionHeader from "./SectionHeader";

const facts = [
  ["Location", "Philippines (UTC+8), fully remote, used to US hours"],
  ["Now", "AI automation and integrations for US clients, since 2025"],
  ["Experience", "IT, DBP Service Corporation, May 2016 – Oct 2024"],
  ["Certifications", "Microsoft Certified: Azure Fundamentals · Cisco Introduction to Cybersecurity"],
  ["Industries", "Healthcare, wellness, home services, legal"],
];

const About = () => (
  <section id="about" className="py-16 sm:py-24">
    <div className="mx-auto grid max-w-6xl gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_420px] lg:gap-14">
      <div>
        <SectionHeader title="Hi, I'm DJ." />
        <div className="max-w-2xl space-y-4 text-lg leading-relaxed text-muted-foreground">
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
      <dl className="self-end border-[1.5px] border-foreground bg-background">
        {facts.map(([k, v]) => (
          <div key={k} className="grid grid-cols-[8.75rem_1fr] border-t-[1.5px] border-foreground first:border-t-0">
            <dt className="label border-r-[1.5px] border-foreground p-2.5 font-semibold">{k}</dt>
            <dd className="p-2.5 text-[15px] font-semibold leading-snug">{v}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);

export default About;
