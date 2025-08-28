import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

const Portfolio = () => {
  const projects = [
    {
      title: "Accounting Transactions with CSV Export",
      description: "Automated accounting workflow that processes transactions and exports data to CSV files for seamless financial reporting.",
      tags: ["Automation", "CSV Export", "Financial Data"],
      category: "Data Processing"
    },
    {
      title: "Content Repurposing System",
      description: "AI-powered content automation that repurposes blog posts into social media content across multiple platforms.",
      tags: ["Content AI", "Social Media", "Multi-platform"],
      category: "Content Automation"
    },
    {
      title: "WordPress Form Integration",
      description: "Complete form automation system connecting WordPress contact forms to CRM and email marketing platforms.",
      tags: ["WordPress", "Forms", "CRM Integration"],
      category: "Web Integration"
    },
    {
      title: "Lead Enrichment Pipeline",
      description: "Automated lead qualification and enrichment system that enhances contact data and scores prospects.",
      tags: ["Lead Generation", "Data Enrichment", "CRM"],
      category: "Sales Automation"
    },
    {
      title: "GHL Leads Automation",
      description: "Go High Level automation for lead capture with SMS proposals and follow-up sequences.",
      tags: ["Go High Level", "SMS", "Lead Capture"],
      category: "CRM Automation"
    },
    {
      title: "Multi-Platform Email Scheduler",
      description: "Scheduled email campaigns across multiple platforms with personalization and A/B testing.",
      tags: ["Email Marketing", "Scheduling", "Personalization"],
      category: "Email Automation"
    },
    {
      title: "Company Leads Workflow",
      description: "Enterprise-grade lead management system with automated scoring, routing, and nurturing sequences.",
      tags: ["Enterprise", "Lead Scoring", "Workflow"],
      category: "Lead Management"
    },
    {
      title: "Webhook Integration System",
      description: "Custom webhook solutions for real-time data synchronization between multiple business applications.",
      tags: ["Webhooks", "Real-time", "Integration"],
      category: "API Integration"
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

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <Card 
                key={index}
                className="bg-card/50 border-border/50 shadow-card hover:shadow-glow transition-all duration-300 group hover:-translate-y-2 fade-in-up cursor-pointer"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="secondary" className="bg-primary/10 text-primary border-primary/20">
                      {project.category}
                    </Badge>
                    <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <CardTitle className="text-lg font-bold text-foreground group-hover:text-primary transition-colors">
                    {project.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-4">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map((tag, tagIndex) => (
                      <Badge 
                        key={tagIndex} 
                        variant="outline" 
                        className="text-xs border-border/50 text-muted-foreground"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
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