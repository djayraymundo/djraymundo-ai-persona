import SectionHeader from "./SectionHeader";

const services = [
  {
    title: "Lead capture & routing",
    description:
      "Forms, funnels and pipelines in GoHighLevel that capture every lead and send it to the right person the moment it comes in.",
    tools: ["GoHighLevel", "Zapier"],
  },
  {
    title: "Custom workflows & API integrations",
    description:
      "n8n workflows that connect tools with no native integration, from clinic systems to internal databases, through their APIs and webhooks.",
    tools: ["n8n", "REST APIs", "Webhooks"],
  },
  {
    title: "AI agents & chatbots",
    description:
      "Chat and back-office agents built on GPT, Claude or Gemini, grounded in your own documents and wired into your CRM.",
    tools: ["n8n", "GPT", "Claude", "Gemini"],
  },
  {
    title: "CRM setup & migrations",
    description:
      "GoHighLevel and HubSpot setups and cleanups, plus moves off Zapier or Typeform when you are paying twice for the same job.",
    tools: ["GoHighLevel", "HubSpot", "n8n"],
  },
];

const Services = () => (
  <section id="services" className="py-16 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeader title="What I build" />
      <div className="grid border-[1.5px] border-foreground bg-background sm:grid-cols-2">
        {services.map(({ title, description, tools }, i) => (
          <div
            key={title}
            className={`border-foreground p-6 sm:p-8 ${i > 0 ? "border-t-[1.5px]" : ""} ${i === 1 ? "sm:border-t-0" : ""} ${i % 2 === 1 ? "sm:border-l-[1.5px]" : ""}`}
          >
            <h3 className="text-lg font-extrabold">{title}</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{description}</p>
            <p className="mt-4 font-mono text-xs text-muted-foreground">{tools.join(" · ")}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
