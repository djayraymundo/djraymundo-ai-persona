import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { ExternalLink, X } from "lucide-react";
import { useState } from "react";
import zapierCover from "@/assets/zapier-cover-minimal.jpg";
import makeCover from "@/assets/make-cover-minimal.jpg";
import ghlCover from "@/assets/ghl-cover-minimal.jpg";
import n8nCover from "@/assets/n8n-cover-minimal.jpg";

const Portfolio = () => {
  const zapierImages = [
    "/lovable-uploads/1d2268c2-53db-43c4-bce6-404e4067e9af.png",
    "/lovable-uploads/e2855e89-7c36-4456-bd6d-5fae560bded7.png", 
    "/lovable-uploads/0cf05bc5-445b-4da8-82cf-42cb1cce4d7d.png",
    "/lovable-uploads/11d71295-51a5-4826-8ac9-348b6af698ad.png",
    "/lovable-uploads/8e291c3d-b37b-4ccc-bb70-d4900f935609.png",
    "/lovable-uploads/f1678835-ff86-4b8c-83ff-7094fad79af1.png"
  ];

  const makeImages = [
    "/lovable-uploads/4f60e088-ba83-4930-bbd7-eebbd6a3de05.png",
    "/lovable-uploads/1b862f34-dff2-425a-8e86-e6b35a4b7d19.png",
    "/lovable-uploads/3c490aa9-7826-48ea-a4d5-3c9df1eafec4.png",
    "/lovable-uploads/105fa3dc-55d7-4947-a7a5-2b9757a9f471.png"
  ];

  const ghlImages = [
    "/lovable-uploads/25b50c4d-1af6-44a6-a7ee-f02c0d3ab2b9.png",
    "/lovable-uploads/94ff5f08-e9f6-426f-9a36-05f29dea621e.png",
    "/lovable-uploads/ghl-soultree-scoreapp.png",
    "/lovable-uploads/ghl-client-update-report.png",
    "/lovable-uploads/ghl-admin-finance.png",
    "/lovable-uploads/ghl-internal-ops.png",
    "/lovable-uploads/ghl-onboarding.png",
    "/lovable-uploads/ghl-lead-management.png",
    "/lovable-uploads/ghl-social-media-automation.png"
  ];

  const n8nImages = [
    "/lovable-uploads/n8n-fb-chatbot.png",
    "/lovable-uploads/n8n-workflow-video.png",
    "/lovable-uploads/n8n-test-project-workflow.png",
    "/lovable-uploads/n8n-leads-triage.png",
    "/lovable-uploads/n8n-internal-solutions.png"
  ];

  const projects = [
    {
      title: "Zapier Projects",
      description: "Advanced automation workflows using Zapier to connect apps and streamline business processes.",
      images: zapierImages,
      coverImage: zapierCover
    },
    {
      title: "Make.com Projects", 
      description: "Complex automation scenarios built with Make.com for sophisticated business integrations.",
      images: makeImages,
      coverImage: makeCover
    },
    {
      title: "GHL Automation",
      description: "Go High Level automation systems for lead management, SMS campaigns, and sales funnels.",
      images: ghlImages,
      coverImage: ghlCover
    },
    {
      title: "n8n Automation Projects",
      description: "Custom n8n automation workflows featuring Google Drive triggers, AI integrations with ChatGPT and Gemini, database operations, and multi-platform notifications through Slack and email.",
      images: n8nImages,
      coverImage: n8nCover
    }
  ];

  const websiteProjects = [
    {
      title: "Operis VA - Virtual Assistant Platform",
      description: "A comprehensive virtual assistant platform providing professional business support services.",
      link: "https://operis-va.onrender.com",
      status: "Ongoing",
      technologies: ["React", "Node.js", "Modern UI/UX"]
    }
  ];

  const [selectedProject, setSelectedProject] = useState<typeof projects[0] | null>(null);
  const [fullSizeImage, setFullSizeImage] = useState<string | null>(null);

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

          {/* Automation Projects */}
          <div className="mb-16">
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 fade-in">
              Automation Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <Dialog key={index}>
                <DialogTrigger asChild>
                  <Card 
                    className="bg-card/50 border-border/50 shadow-card hover:shadow-glow transition-all duration-300 group hover:-translate-y-2 fade-in-up cursor-pointer hover-scale"
                    style={{ animationDelay: `${index * 0.1}s` }}
                  >
                    <CardHeader>
                      <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      {/* Display striking cover image */}
                      <div className="w-full h-48 mb-4 overflow-hidden rounded-lg relative">
                        <img 
                          src={project.coverImage} 
                          alt={`${project.title} cover`} 
                          className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg"></div>
                        <div className="absolute bottom-4 left-4">
                          <Button variant="secondary" size="sm" className="text-sm font-medium">
                            View Projects
                          </Button>
                        </div>
                      </div>
                      
                      <p className="text-muted-foreground leading-relaxed">
                        {project.description}
                      </p>
                    </CardContent>
                  </Card>
                </DialogTrigger>
                
                <DialogContent className="max-w-4xl max-h-[80vh] overflow-y-auto">
                  <DialogHeader>
                    <DialogTitle className="text-2xl font-bold">{project.title}</DialogTitle>
                  </DialogHeader>
                  
                  <div className="space-y-4">
                    <p className="text-muted-foreground text-lg">{project.description}</p>
                    
                    {/* Display original project images in modal */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {project.images?.map((image, imgIndex) => (
                        <div key={imgIndex} className="rounded-lg overflow-hidden cursor-pointer hover:opacity-80 transition-opacity" onClick={() => setFullSizeImage(image)}>
                          <img 
                            src={image} 
                            alt={`${project.title} workflow ${imgIndex + 1}`}
                            className="w-full h-auto object-cover hover:scale-105 transition-transform duration-300"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </DialogContent>
              </Dialog>
            ))}
            </div>
          </div>

          {/* Website Projects */}
          <div>
            <h3 className="text-2xl md:text-3xl font-bold text-foreground mb-8 fade-in">
              Website Projects
            </h3>
            <div className="grid md:grid-cols-2 gap-8">
              {websiteProjects.map((project, index) => (
                <Card 
                  key={index}
                  className="bg-card/50 border-border/50 shadow-card hover:shadow-glow transition-all duration-300 group hover:-translate-y-2 fade-in-up"
                  style={{ animationDelay: `${index * 0.1}s` }}
                >
                  <CardHeader>
                    <div className="flex items-start justify-between">
                      <CardTitle className="text-xl font-bold text-foreground group-hover:text-primary transition-colors">
                        {project.title}
                      </CardTitle>
                      <Badge variant="secondary" className="ml-2">
                        {project.status}
                      </Badge>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-muted-foreground">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, techIndex) => (
                        <Badge key={techIndex} variant="outline">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                    <Button 
                      variant="default" 
                      className="w-full group/btn"
                      onClick={() => window.open(project.link, '_blank')}
                    >
                      <span>Visit Website</span>
                      <ExternalLink className="ml-2 h-4 w-4 group-hover/btn:translate-x-1 transition-transform" />
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      {/* Full-size image dialog */}
      <Dialog open={!!fullSizeImage} onOpenChange={() => setFullSizeImage(null)}>
        <DialogContent className="max-w-[95vw] max-h-[95vh] p-2">
          <div className="relative w-full h-full flex items-center justify-center">
            <img 
              src={fullSizeImage || ""} 
              alt="Full size view"
              className="max-w-full max-h-full object-contain"
            />
            <Button
              variant="outline"
              size="icon"
              className="absolute top-2 right-2 bg-background/80 backdrop-blur-sm"
              onClick={() => setFullSizeImage(null)}
            >
              <X className="h-4 w-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  );
};

export default Portfolio;
