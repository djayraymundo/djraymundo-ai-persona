import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import heroImage from "@/assets/hero-workspace.jpg";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen bg-background text-foreground relative">
      <div className="container mx-auto px-4 sm:px-6 py-20 sm:py-32 min-h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center w-full max-w-6xl mx-auto">
          {/* Left Side - Clean Text */}
          <div className="space-y-8 text-center lg:text-left">
            <div className="space-y-2">
              <p className="text-muted-foreground text-lg uppercase tracking-wider font-medium">
                AI Automations Specialist & Business Process Expert
              </p>
              <h1 className="font-display text-5xl sm:text-6xl lg:text-7xl font-bold leading-tight tracking-tight text-foreground">
                I craft intelligent systems and streamlined business processes.
              </h1>
            </div>
            
            <p className="text-xl text-muted-foreground leading-relaxed max-w-2xl">
              With expertise in no-code automation and CRM management, I design and deploy end-to-end solutions — from workflow automation to intelligent business process optimization.
            </p>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start pt-4">
              <Button 
                asChild
                size="lg"
                className="bg-foreground text-background hover:bg-foreground/90 font-medium"
              >
                <a href="#portfolio" className="flex items-center gap-2">
                  View Projects
                </a>
              </Button>
              
              <Button 
                asChild
                variant="outline"
                size="lg"
                className="border-border hover:bg-muted font-medium"
              >
                <a href="#contact">
                  Contact
                </a>
              </Button>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="relative order-first lg:order-last">
            <div className="flex items-center justify-center">
              <div className="relative">
                <img 
                  src="/lovable-uploads/1b8c28a3-71ed-40b0-8a0f-eb5c142e0d4d.png"
                  alt="DJ Raymundo - AI Automations Specialist" 
                  className="w-full h-auto max-w-sm lg:max-w-md object-cover rounded-2xl shadow-lg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;