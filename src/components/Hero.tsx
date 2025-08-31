import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import heroImage from "@/assets/hero-workspace.jpg";

const Hero = () => {
  return (
    <section id="hero" className="min-h-screen bg-gradient-to-br from-background via-background to-primary/10 text-foreground relative overflow-hidden">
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
                className="bg-gradient-to-r from-primary to-secondary text-primary-foreground hover:from-secondary hover:to-primary shadow-glow hover:shadow-lg transition-all duration-300"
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
                className="bg-gradient-to-r from-accent to-secondary text-accent-foreground hover:from-secondary hover:to-accent shadow-glow hover:shadow-lg transition-all duration-300"
              >
                <a href="#portfolio" className="flex items-center gap-2">
                  See my Work
                </a>
              </Button>
              </div>
              
              <p className="text-lg md:text-xl italic text-transparent bg-gradient-to-r from-accent to-secondary bg-clip-text font-bold mt-8">
                "Turning clicks into flows, and flows into freedom."
              </p>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="relative">
            <div className="flex items-center justify-center">
              <div className="relative">
                <img 
                  src="/lovable-uploads/1b8c28a3-71ed-40b0-8a0f-eb5c142e0d4d.png"
                  alt="DJ Raymundo - AI Automations Specialist" 
                  className="w-full h-auto max-w-md object-cover rounded-lg border-4 border-accent/30 shadow-2xl"
                />
                <div className="absolute inset-0 rounded-lg border-2 border-primary/20 pointer-events-none"></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Floating geometric elements */}
      <div className="absolute top-20 right-20 w-16 h-16 bg-gradient-to-br from-primary to-secondary rounded-full animate-pulse shadow-glow" />
      <div className="absolute bottom-40 left-20 w-24 h-24 bg-gradient-to-br from-accent to-primary rounded-lg rotate-45 animate-pulse shadow-glow" />
      <div className="absolute top-1/2 left-10 w-8 h-8 bg-gradient-to-br from-secondary to-accent rounded-full animate-bounce" />
    </section>
  );
};

export default Hero;