import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import heroImage from "@/assets/hero-workspace.jpg";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-hero">
      {/* Background overlay */}
      <div className="absolute inset-0 bg-background/30 z-10" />
      
      {/* Hero background image */}
      <div className="absolute inset-0 z-0">
        <img 
          src={heroImage} 
          alt="AI Automation Workspace" 
          className="w-full h-full object-cover opacity-40"
        />
      </div>

      {/* Content */}
      <div className="relative z-20 container mx-auto px-4 text-center">
        <div className="max-w-4xl mx-auto fade-in">
          {/* Logo/Name */}
          <div className="mb-8">
            <h1 className="font-display text-5xl md:text-7xl lg:text-8xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              DJ
            </h1>
            <h2 className="font-display text-4xl md:text-6xl lg:text-7xl font-bold bg-gradient-primary bg-clip-text text-transparent">
              RAYMUNDO
            </h2>
            <p className="text-xl md:text-2xl text-muted-foreground mt-4 font-medium">
              AI Automations Specialist
            </p>
          </div>

          {/* Description */}
          <div className="mb-12 fade-in-up">
            <p className="text-lg md:text-xl text-foreground/90 max-w-3xl mx-auto leading-relaxed">
              I turn complex processes into smart, seamless systems that just work. 
              Transforming bottlenecks into smooth, automated flows with cutting-edge AI and no-code solutions.
            </p>
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center fade-in-up">
            <Button size="lg" className="btn-glow bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold px-8 py-3">
              <Download className="mr-2 h-5 w-5" />
              Download CV
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="btn-glow border-primary text-primary hover:bg-primary hover:text-primary-foreground font-semibold px-8 py-3"
            >
              Let's Talk
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>

          {/* Contact Info */}
          <div className="mt-12 fade-in">
            <p className="text-muted-foreground">
              <a 
                href="mailto:djay.raymundo@gmail.com" 
                className="text-accent hover:text-accent/80 transition-colors"
              >
                djay.raymundo@gmail.com
              </a>
            </p>
          </div>
        </div>
      </div>

      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 bg-primary/20 rounded-full blur-xl float" />
      <div className="absolute bottom-32 right-16 w-32 h-32 bg-secondary/20 rounded-full blur-xl float" style={{ animationDelay: '2s' }} />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-accent/20 rounded-full blur-xl float" style={{ animationDelay: '4s' }} />
    </section>
  );
};

export default Hero;