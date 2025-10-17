import { Card, CardContent } from "@/components/ui/card";

// Import the specific software icons
import activecampaignIcon from "@/assets/icons/activecampaign.png";
import airtableIcon from "@/assets/icons/airtable.png";
import asanaIcon from "@/assets/icons/asana.png";
import chatgptIcon from "@/assets/icons/chatgpt.png";
import clickupIcon from "@/assets/icons/clickup.png";
import copilotStudioIcon from "@/assets/icons/copilot-studio.jpg";
import gohighlevelIcon from "@/assets/icons/gohighlevel.jpg";
import hubspotIcon from "@/assets/icons/hubspot.png";
import makeIcon from "@/assets/icons/make.png";
import mondayIcon from "@/assets/icons/monday.png";
import n8nIcon from "@/assets/icons/n8n.png";
import notionIcon from "@/assets/icons/notion.png";
import shopifyIcon from "@/assets/icons/shopify.png";
import slackIcon from "@/assets/icons/slack.png";
import wordpressIcon from "@/assets/icons/wordpress.png";
import zapierIcon from "@/assets/icons/zapier.png";

interface SoftwareTool {
  name: string;
  icon: string;
  category: string;
}

const softwareTools: SoftwareTool[] = [
  { name: "ActiveCampaign", icon: activecampaignIcon, category: "Marketing" },
  { name: "Airtable", icon: airtableIcon, category: "Database" },
  { name: "Asana", icon: asanaIcon, category: "Project Management" },
  { name: "ChatGPT", icon: chatgptIcon, category: "AI" },
  { name: "ClickUp", icon: clickupIcon, category: "Project Management" },
  { name: "Copilot Studio", icon: copilotStudioIcon, category: "AI" },
  { name: "GoHighLevel", icon: gohighlevelIcon, category: "CRM" },
  { name: "HubSpot", icon: hubspotIcon, category: "CRM" },
  { name: "Make", icon: makeIcon, category: "Automation" },
  { name: "Monday.com", icon: mondayIcon, category: "Project Management" },
  { name: "n8n", icon: n8nIcon, category: "Automation" },
  { name: "Notion", icon: notionIcon, category: "Productivity" },
  { name: "Shopify", icon: shopifyIcon, category: "E-commerce" },
  { name: "Slack", icon: slackIcon, category: "Communication" },
  { name: "WordPress", icon: wordpressIcon, category: "CMS" },
  { name: "Zapier", icon: zapierIcon, category: "Automation" },
];

const TechStack = () => {
  return (
    <section id="techstack" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto text-center mb-12">
          <h2 className="font-display font-bold text-4xl text-foreground mb-4">
            Tools & Technologies
          </h2>
        </div>

        <div className="relative overflow-hidden py-8">
          <div className="flex gap-12 animate-scroll">
            {/* First set of tools */}
            {softwareTools.map((tool) => (
              <div
                key={`first-${tool.name}`}
                className="flex-shrink-0"
              >
                <div className="flex items-center justify-center w-20 h-20 p-3 rounded-lg hover:scale-110 transition-transform duration-300">
                  <img
                    src={tool.icon}
                    alt={`${tool.name} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {softwareTools.map((tool) => (
              <div
                key={`second-${tool.name}`}
                className="flex-shrink-0"
              >
                <div className="flex items-center justify-center w-20 h-20 p-3 rounded-lg hover:scale-110 transition-transform duration-300">
                  <img
                    src={tool.icon}
                    alt={`${tool.name} logo`}
                    className="w-full h-full object-contain"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TechStack;