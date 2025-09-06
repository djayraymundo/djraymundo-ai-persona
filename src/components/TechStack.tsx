import { Card, CardContent } from "@/components/ui/card";

// Import the specific software icons
import shopifyIcon from "@/assets/icons/shopify.png";
import n8nIcon from "@/assets/icons/n8n.png";
import chatgptIcon from "@/assets/icons/chatgpt.png";
import zapierIcon from "@/assets/icons/zapier.png";
import gohighlevelIcon from "@/assets/icons/gohighlevel.png";
import perplexityIcon from "@/assets/icons/perplexity.png";
import claudeIcon from "@/assets/icons/claude.png";
import geminiIcon from "@/assets/icons/gemini.png";
import mondayIcon from "@/assets/icons/monday.png";
import assistableIcon from "@/assets/icons/assistable.png";

interface SoftwareTool {
  name: string;
  icon: string;
  category: string;
}

const softwareTools: SoftwareTool[] = [
  { name: "Shopify", icon: shopifyIcon, category: "E-commerce" },
  { name: "n8n", icon: n8nIcon, category: "Automation" },
  { name: "ChatGPT", icon: chatgptIcon, category: "AI" },
  { name: "Zapier", icon: zapierIcon, category: "Automation" },
  { name: "GoHighLevel", icon: gohighlevelIcon, category: "CRM" },
  { name: "Perplexity", icon: perplexityIcon, category: "AI" },
  { name: "Claude", icon: claudeIcon, category: "AI" },
  { name: "Gemini", icon: geminiIcon, category: "AI" },
  { name: "Monday.com", icon: mondayIcon, category: "Project Management" },
  { name: "Assistable.ai", icon: assistableIcon, category: "AI" },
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
          <div className="flex animate-marquee space-x-12">
            {/* First set of tools */}
            {softwareTools.map((tool) => (
              <div
                key={`first-${tool.name}`}
                className="flex-shrink-0 group"
              >
                <div className="flex items-center justify-center w-20 h-20 p-3 rounded-lg hover:scale-110 transition-all duration-300">
                  <img
                    src={tool.icon}
                    alt={`${tool.name} logo`}
                    className="w-14 h-14 object-contain"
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
                <div className="flex items-center justify-center w-20 h-20 p-3 rounded-lg hover:scale-110 transition-all duration-300">
                  <img
                    src={tool.icon}
                    alt={`${tool.name} logo`}
                    className="w-14 h-14 object-contain"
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