import SectionHeader from "./SectionHeader";

const steps = [
  {
    title: "Audit",
    text: "A short call and a look at your current tools. You get a plain list of what to automate first and why.",
  },
  {
    title: "Build",
    text: "I build in your accounts, test with real data, and update you as each workflow goes live.",
  },
  {
    title: "Hand off",
    text: "Each build comes with documentation and a walkthrough, so your team can run it without me.",
  },
];

const Process = () => (
  <section id="process" className="border-t py-20 sm:py-28">
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <SectionHeader index="03" label="Process" title="How I work" />
      <ol className="grid gap-10 sm:grid-cols-3">
        {steps.map((s, i) => (
          <li key={s.title} className="border-t-2 border-primary pt-5">
            <p className="font-mono text-xs text-muted-foreground">Step {i + 1}</p>
            <h3 className="mt-1 text-lg font-semibold">{s.title}</h3>
            <p className="mt-2 text-muted-foreground">{s.text}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);

export default Process;
