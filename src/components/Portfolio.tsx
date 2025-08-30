import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "Zapier Projects",
      description: "Advanced automation workflows using Zapier to connect apps and streamline business processes.",
      placeholder: "zapier-projects-placeholder"
    },
    {
      title: "Make.com Projects", 
      description: "Complex automation scenarios built with Make.com for sophisticated business integrations.",
      placeholder: "make-projects-placeholder"
    },
    {
      title: "GHL Automation",
      description: "Go High Level automation systems for lead management, SMS campaigns, and sales funnels.",
      placeholder: "ghl-automation-placeholder"
    },
    {
      title: "n8n Automation Projects",
      description: "Open-source automation workflows using n8n for custom business process optimization.",
      placeholder: "n8n-projects-placeholder"
    }
  ];

  return (
    <section id="portfolio" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Portfolio
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Real-world automation projects that deliver measurable results
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="bg-card/50 border-border/50 shadow-card hover:shadow-glow transition-all duration-300 group hover:-translate-y-2 fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  {/* Image placeholder - will be replaced with actual images */}
                  <div className="w-full h-48 bg-muted/50 rounded-lg mb-4 flex items-center justify-center border-2 border-dashed border-border/30">
                    <p className="text-muted-foreground text-sm">Image coming soon</p>
                  </div>
                  
                  <p className="text-muted-foreground leading-relaxed">
                    {project.description}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Portfolio;