import n8n from "@/assets/icons/n8n.png";
import zapier from "@/assets/icons/zapier.png";
import make from "@/assets/icons/make.png";
import webhooks from "@/assets/icons/webhooks.png";
import gohighlevel from "@/assets/icons/gohighlevel.png";
import hubspot from "@/assets/icons/hubspot.png";
import activecampaign from "@/assets/icons/activecampaign.png";
import chatgpt from "@/assets/icons/chatgpt.png";
import claude from "@/assets/icons/claude.png";
import gemini from "@/assets/icons/gemini.png";
import copilot from "@/assets/icons/copilot-studio.jpg";
import airtable from "@/assets/icons/airtable.png";
import googleWorkspace from "@/assets/icons/google-workspace.png";
import notion from "@/assets/icons/notion.png";
import slack from "@/assets/icons/slack.png";
import clickup from "@/assets/icons/clickup.png";
import asana from "@/assets/icons/asana.png";
import monday from "@/assets/icons/monday.png";
import wordpress from "@/assets/icons/wordpress.png";
import shopify from "@/assets/icons/shopify.png";
import SectionHeader from "./SectionHeader";

const groups = [
  {
    name: "Automation",
    tools: [
      ["n8n", n8n],
      ["Zapier", zapier],
      ["Make", make],
      ["APIs & webhooks", webhooks],
    ],
  },
  {
    name: "CRM",
    tools: [
      ["GoHighLevel", gohighlevel],
      ["HubSpot", hubspot],
      ["ActiveCampaign", activecampaign],
    ],
  },
  {
    name: "AI",
    tools: [
      ["ChatGPT", chatgpt],
      ["Claude", claude],
      ["Gemini", gemini],
      ["Copilot Studio", copilot],
    ],
  },
  {
    name: "Data, ops & web",
    tools: [
      ["Airtable", airtable],
      ["Google Workspace", googleWorkspace],
      ["Notion", notion],
      ["Slack", slack],
      ["ClickUp", clickup],
      ["Asana", asana],
      ["Monday.com", monday],
      ["WordPress", wordpress],
      ["Shopify", shopify],
    ],
  },
];

const TechStack = () => (
  <section id="stack" className="border-t py-20 sm:py-28">
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <SectionHeader index="04" label="Stack" title="Tools I work in" />
      <div className="grid gap-10 sm:grid-cols-2">
        {groups.map((g) => (
          <div key={g.name}>
            <h3 className="font-mono text-xs uppercase tracking-widest text-muted-foreground">{g.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.tools.map(([name, icon]) => (
                <li key={name} className="flex items-center gap-2 rounded-md border bg-card py-1.5 pl-1.5 pr-3 text-sm">
                  <img src={icon} alt="" className="h-6 w-6 rounded object-contain" loading="lazy" />
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default TechStack;
