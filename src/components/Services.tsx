import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Bot, Database, Globe, MessageSquare, Zap, Workflow } from "lucide-react";

const Services = () => {
  const services = [
    {
      icon: <Zap className="h-8 w-8" />,
      title: "No-Code Automation",
      description: "Automate workflows without coding to save time and reduce manual tasks. Build complex systems that work 24/7."
    },
    {
      icon: <Database className="h-8 w-8" />,
      title: "CRM Management",
      description: "Organize and manage customer relationships for smoother sales and support using HubSpot and Go High Level."
    },
    {
      icon: <Globe className="h-8 w-8" />,
      title: "WordPress Setup",
      description: "Build and configure professional websites with seamless integrations and automated workflows."
    },
    {
      icon: <MessageSquare className="h-8 w-8" />,
      title: "Chatbot Setup",
      description: "Create and deploy intelligent chatbots to enhance customer engagement and provide 24/7 support."
    },
    {
      icon: <Workflow className="h-8 w-8" />,
      title: "Process Automation",
      description: "Design multi-step workflows across platforms to eliminate bottlenecks and increase efficiency."
    },
    {
      icon: <Bot className="h-8 w-8" />,
      title: "AI Integration",
      description: "Integrate AI tools and models into existing systems to enhance decision-making and productivity."
    }
  ];

  return (
    <section id="services" className="py-12 sm:py-20 bg-background">
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12 sm:mb-16 fade-in">
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Services
            </h2>
            <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto px-4">
              Comprehensive automation solutions to transform your business operations
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((service, index) => (
              <Card 
                key={index}
                className="bg-card/50 border-border/50 shadow-card hover:shadow-glow transition-all duration-300 group hover:-translate-y-2 fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <CardHeader>
                  <div className="text-primary group-hover:text-accent transition-colors duration-300 mb-4">
                    {service.icon}
                  </div>
                  <CardTitle className="text-xl font-bold text-foreground">
                    {service.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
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

export default Services;