import { Bot, Database, Plug, Workflow } from "lucide-react";
import SectionHeader from "./SectionHeader";

const services = [
  {
    icon: Workflow,
    title: "Lead capture & routing",
    description:
      "Forms, funnels and pipelines in GoHighLevel that capture every lead and send it to the right person the moment it comes in.",
    tools: ["GoHighLevel", "Zapier"],
  },
  {
    icon: Plug,
    title: "Custom workflows & API integrations",
    description:
      "n8n workflows that connect tools with no native integration, from clinic systems to internal databases, through their APIs and webhooks.",
    tools: ["n8n", "REST APIs", "Webhooks"],
  },
  {
    icon: Bot,
    title: "AI agents & chatbots",
    description:
      "Chat and back-office agents built on GPT, Claude or Gemini, grounded in your own documents and wired into your CRM.",
    tools: ["n8n", "OpenAI", "Gemini"],
  },
  {
    icon: Database,
    title: "CRM setup & migrations",
    description:
      "GoHighLevel and HubSpot setups and cleanups, plus moves off Zapier or Typeform when you are paying twice for the same job.",
    tools: ["GoHighLevel", "HubSpot", "n8n"],
  },
];

const Services = () => (
  <section id="services" className="border-t py-20 sm:py-28">
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <SectionHeader index="01" label="Services" title="What I build" />
      <div className="grid gap-px overflow-hidden rounded-lg border bg-border sm:grid-cols-2">
        {services.map(({ icon: Icon, title, description, tools }) => (
          <div key={title} className="bg-background p-6 sm:p-8">
            <Icon className="h-5 w-5 text-primary" aria-hidden />
            <h3 className="mt-4 text-lg font-semibold">{title}</h3>
            <p className="mt-2 text-muted-foreground">{description}</p>
            <p className="mt-4 font-mono text-xs text-muted-foreground">{tools.join(" · ")}</p>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default Services;
