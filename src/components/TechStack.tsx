import SectionHeader from "./SectionHeader";

const groups = [
  {
    name: "Automation & CRM",
    tools: [
      "n8n",
      "Zapier",
      "GoHighLevel",
      "APIs & webhooks",
    ],
  },
  {
    name: "AI",
    tools: [
      "ChatGPT",
      "Claude",
      "Claude Code",
      "Gemini",
    ],
  },
  {
    name: "Data & ops",
    tools: [
      "Google Workspace",
      "Slack",
      "Airtable",
      "Monday.com",
      "Asana",
    ],
  },
];

const alsoUsed = ["Make", "HubSpot", "ActiveCampaign", "Copilot Studio", "Notion", "ClickUp", "WordPress", "Shopify"];

const TechStack = () => (
  <section id="stack" className="py-16 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <SectionHeader title="Tools I work in" />
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <div key={g.name}>
            <h3 className="label font-semibold">{g.name}</h3>
            <ul className="mt-4 flex flex-wrap gap-2">
              {g.tools.map((name) => (
                <li
                  key={name}
                  className="border-[1.5px] border-foreground bg-background px-3 py-1.5 text-sm font-semibold"
                >
                  {name}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-10 border-t border-dashed border-muted-foreground pt-6 text-sm text-muted-foreground">
        <span className="font-bold text-foreground">Also used:</span> {alsoUsed.join(" · ")}
      </p>
    </div>
  </section>
);

export default TechStack;
