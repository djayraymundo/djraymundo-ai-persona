import SectionHeader from "./SectionHeader";

const facts = [
  ["Background", "8+ years in IT"],
  ["Industries", "Healthcare, wellness, home services"],
  ["Location", "Remote, working worldwide"],
];

const About = () => (
  <section id="about" className="border-t py-20 sm:py-28">
    <div className="mx-auto grid max-w-5xl gap-12 px-4 sm:px-6 md:grid-cols-[1fr_280px]">
      <div>
        <SectionHeader index="05" label="About" title="Hi, I'm DJ." />
        <div className="-mt-4 max-w-2xl space-y-4 text-lg text-muted-foreground">
          <p>
            I spent 8+ years in IT before moving into automation. That background shapes how I build: I map the
            process first, test with real data, and document what I ship so it keeps working after I hand it off.
          </p>
          <p>
            Most of my work connects a CRM like GoHighLevel to the rest of a business, such as clinic systems, forms,
            chat and internal tools, with n8n or Zapier in between and AI where it actually saves time.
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
