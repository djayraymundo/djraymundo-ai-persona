import n8n from "@/assets/icons/n8n.png";
import zapier from "@/assets/icons/zapier.png";
import webhooks from "@/assets/icons/webhooks.png";
import gohighlevel from "@/assets/icons/gohighlevel.png";
import chatgpt from "@/assets/icons/chatgpt.png";
import claude from "@/assets/icons/claude.png";
import gemini from "@/assets/icons/gemini.png";
import airtable from "@/assets/icons/airtable.png";
import googleWorkspace from "@/assets/icons/google-workspace.png";
import slack from "@/assets/icons/slack.png";
import asana from "@/assets/icons/asana.png";
import monday from "@/assets/icons/monday.png";
import SectionHeader from "./SectionHeader";

const groups = [
  {
    name: "Automation & CRM",
    tools: [
      ["n8n", n8n],
      ["Zapier", zapier],
      ["GoHighLevel", gohighlevel],
      ["APIs & webhooks", webhooks],
    ],
  },
  {
    name: "AI",
    tools: [
      ["ChatGPT", chatgpt],
      ["Claude", claude],
      ["Claude Code", claude],
      ["Gemini", gemini],
    ],
  },
  {
    name: "Data & ops",
    tools: [
      ["Google Workspace", googleWorkspace],
      ["Slack", slack],
      ["Airtable", airtable],
      ["Monday.com", monday],
      ["Asana", asana],
    ],
  },
];

const alsoUsed = ["Make", "HubSpot", "ActiveCampaign", "Copilot Studio", "Notion", "ClickUp", "WordPress", "Shopify"];

const TechStack = () => (
  <section id="stack" className="border-t py-20 sm:py-28">
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <SectionHeader title="Tools I work in" />
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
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
      <p className="mt-10 border-t pt-6 text-sm text-muted-foreground">
        <span className="font-medium text-foreground">Also used:</span> {alsoUsed.join(" · ")}
      </p>
    </div>
  </section>
);

export default TechStack;
