import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import heroImage from "@/assets/hero-workspace.jpg";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen bg-background text-foreground relative overflow-hidden">
      <div className="container mx-auto px-6 py-20 h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Side - Brand Identity */}
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-black tracking-tight">
                DJ
              </h1>
              <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-black tracking-tight -mt-4">
                RAYMUNDO
              </h2>
            </div>
            
            <div className="space-y-6">
              <p className="text-xl md:text-2xl font-bold">
                AI AUTOMATION SPECIALIST
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Button 
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <a 
                    href="https://www.onlinejobs.ph/jobseekers/info/1467140" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex items-center gap-2"
                  >
                    Hire Me
                    <ArrowRight className="w-4 h-4" />
                  </a>
                </Button>
                
                <Button 
                  asChild
                  size="lg"
                  className="bg-primary text-primary-foreground hover:bg-accent hover:text-accent-foreground transition-colors"
                >
                  <a href="#portfolio" className="flex items-center gap-2">
                    See my Work
                  </a>
                </Button>
              </div>
              
              <p className="text-lg md:text-xl italic text-primary-foreground/80 mt-8">
                "Turning clicks into flows, and flows into freedom."
              </p>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="relative">
            <div className="bg-card/50 backdrop-blur-sm rounded-2xl p-6 border border-border/20">
              <div className="relative overflow-hidden rounded-xl">
                <img 
                  src="/lovable-uploads/ac29adb3-64c4-47ea-9690-dc3f67ba722f.png" 
                  alt="DJ Raymundo - AI Automations Specialist" 
                  className="w-full h-auto object-cover object-top max-h-96"
                  style={{
                    clipPath: 'inset(0 0 40% 0)'
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating geometric elements */}
      <div className="absolute top-20 right-20 w-16 h-16 bg-primary-foreground/10 rounded-full" />
      <div className="absolute bottom-40 left-20 w-24 h-24 bg-primary-foreground/10 rounded-lg rotate-45" />
    </section>
  );
};

export default Hero;