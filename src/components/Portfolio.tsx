import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ExternalLink } from "lucide-react";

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
    "/lovable-uploads/94ff5f08-e9f6-426f-9a36-05f29dea621e.png"
  ];

  const projects = [
    {
      title: "Zapier Projects",
      description: "Advanced automation workflows using Zapier to connect apps and streamline business processes.",
      images: zapierImages
    },
    {
      title: "Make.com Projects", 
      description: "Complex automation scenarios built with Make.com for sophisticated business integrations.",
      images: makeImages
    },
    {
      title: "GHL Automation",
      description: "Go High Level automation systems for lead management, SMS campaigns, and sales funnels.",
      images: ghlImages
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
                  {/* Display images for automation projects or placeholder for others */}
                  {project.images ? (
                    <div className="w-full h-48 mb-4 overflow-hidden rounded-lg">
                      {project.images.length === 2 ? (
                        /* Layout for 2 images */
                        <div className="flex gap-2 h-full">
                          <div className="flex-1">
                            <img 
                              src={project.images[0]} 
                              alt="Automation workflow" 
                              className="w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1">
                            <img 
                              src={project.images[1]} 
                              alt="Automation workflow" 
                              className="w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                        </div>
                      ) : (
                        /* Layout for 3+ images */
                        <div className="flex gap-2 h-full">
                          <div className="flex-1">
                            <img 
                              src={project.images[0]} 
                              alt="Automation workflow" 
                              className="w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                            />
                          </div>
                          <div className="flex-1 grid grid-rows-2 gap-2">
                            <img 
                              src={project.images[1]} 
                              alt="Automation workflow" 
                              className="w-full h-full object-cover rounded-lg hover:scale-105 transition-transform duration-300"
                            />
                            <div className="relative">
                              <img 
                                src={project.images[2]} 
                                alt="Automation workflow" 
                                className="w-full h-full object-cover rounded-lg"
                              />
                              {project.images.length > 3 && (
                                <div className="absolute inset-0 bg-black/50 rounded-lg flex items-center justify-center">
                                  <span className="text-white font-semibold">+{project.images.length - 3} more</span>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="w-full h-48 bg-muted/50 rounded-lg mb-4 flex items-center justify-center border-2 border-dashed border-border/30">
                      <p className="text-muted-foreground text-sm">Image coming soon</p>
                    </div>
                  )}
                  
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