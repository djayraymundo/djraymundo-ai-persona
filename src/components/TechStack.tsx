import { Card, CardContent } from "@/components/ui/card";

// Import all the software icons
import zapierIcon from "@/assets/icons/zapier.png";
import makeIcon from "@/assets/icons/make.png";
import gohighlevelIcon from "@/assets/icons/gohighlevel.png";
import hubspotIcon from "@/assets/icons/hubspot.png";
import wordpressIcon from "@/assets/icons/wordpress.png";
import azureIcon from "@/assets/icons/azure.png";
import macosIcon from "@/assets/icons/macos.png";
import photoshopIcon from "@/assets/icons/photoshop.png";
import lightroomIcon from "@/assets/icons/lightroom.png";
import davinciIcon from "@/assets/icons/davinci.png";
import slackIcon from "@/assets/icons/slack.png";
import notionIcon from "@/assets/icons/notion.png";
import mondayIcon from "@/assets/icons/monday.png";
import servicenowIcon from "@/assets/icons/servicenow.png";
import zoomIcon from "@/assets/icons/zoom.png";
import googleWorkspaceIcon from "@/assets/icons/google-workspace.png";
import ringcentralIcon from "@/assets/icons/ringcentral.png";
import xeroIcon from "@/assets/icons/xero.png";
import buildiumIcon from "@/assets/icons/buildium.png";
import rentengineIcon from "@/assets/icons/rentengine.png";
import dropboxIcon from "@/assets/icons/dropbox.png";
import webhooksIcon from "@/assets/icons/webhooks.png";
import airtableIcon from "@/assets/icons/airtable.png";

interface SoftwareTool {
  name: string;
  icon: string;
  category: string;
}

const softwareTools: SoftwareTool[] = [
  { name: "Zapier", icon: zapierIcon, category: "Automation" },
  { name: "Make.com", icon: makeIcon, category: "Automation" },
  { name: "GoHighLevel", icon: gohighlevelIcon, category: "CRM" },
  { name: "HubSpot", icon: hubspotIcon, category: "CRM" },
  { name: "WordPress", icon: wordpressIcon, category: "Web" },
  { name: "Azure", icon: azureIcon, category: "Cloud" },
  { name: "macOS", icon: macosIcon, category: "OS" },
  { name: "Photoshop", icon: photoshopIcon, category: "Creative" },
  { name: "Lightroom", icon: lightroomIcon, category: "Creative" },
  { name: "DaVinci Resolve", icon: davinciIcon, category: "Creative" },
  { name: "Slack", icon: slackIcon, category: "Communication" },
  { name: "Notion", icon: notionIcon, category: "Productivity" },
  { name: "Monday.com", icon: mondayIcon, category: "Project Management" },
  { name: "ServiceNow", icon: servicenowIcon, category: "Enterprise" },
  { name: "Zoom", icon: zoomIcon, category: "Communication" },
  { name: "Google Workspace", icon: googleWorkspaceIcon, category: "Productivity" },
  { name: "RingCentral", icon: ringcentralIcon, category: "Communication" },
  { name: "Xero", icon: xeroIcon, category: "Finance" },
  { name: "Buildium", icon: buildiumIcon, category: "Property Management" },
  { name: "RentEngine", icon: rentengineIcon, category: "Property Management" },
  { name: "Dropbox", icon: dropboxIcon, category: "Storage" },
  { name: "Webhooks", icon: webhooksIcon, category: "Integration" },
  { name: "Airtable", icon: airtableIcon, category: "Database" },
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

        <div className="relative overflow-hidden">
          <div className="flex animate-marquee space-x-8">
            {/* First set of tools */}
            {softwareTools.map((tool) => (
              <div
                key={`first-${tool.name}`}
                className="flex-shrink-0 group"
              >
                <div className="flex items-center justify-center w-16 h-16 p-2 rounded-lg bg-card/50 border border-border/50 hover:bg-card transition-all duration-300 hover:scale-110">
                  <img
                    src={tool.icon}
                    alt={`${tool.name} logo`}
                    className="w-10 h-10 object-contain"
                  />
                </div>
              </div>
            ))}
            {/* Duplicate set for seamless loop */}
            {softwareTools.map((tool) => (
              <div
                key={`second-${tool.name}`}
                className="flex-shrink-0 group"
              >
                <div className="flex items-center justify-center w-16 h-16 p-2 rounded-lg bg-card/50 border border-border/50 hover:bg-card transition-all duration-300 hover:scale-110">
                  <img
                    src={tool.icon}
                    alt={`${tool.name} logo`}
                    className="w-10 h-10 object-contain"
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