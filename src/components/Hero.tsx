import { Button } from "@/components/ui/button";
import { ArrowRight, Download } from "lucide-react";
import heroImage from "@/assets/hero-workspace.jpg";

const Hero = () => {
  return (
    <section className="min-h-screen bg-primary text-primary-foreground relative overflow-hidden">
      <div className="container mx-auto px-6 py-20 h-screen flex items-center">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center w-full">
          {/* Left Side - Brand Identity */}
          <div className="space-y-8">
            <div>
              <h1 className="font-display text-6xl md:text-8xl lg:text-9xl font-black tracking-tight">
                DJ
              </h1>
              <h2 className="font-display text-3xl md:text-5xl lg:text-6xl font-black tracking-tight -mt-4">
                BRAND
              </h2>
              <h3 className="font-display text-2xl md:text-4xl lg:text-5xl font-bold tracking-tight">
                PORTFOLIO
              </h3>
            </div>
            
            <div className="space-y-4">
              <p className="text-xl md:text-2xl font-bold">
                CREATIVE
              </p>
              <p className="text-xl md:text-2xl font-bold">
                STUDIO
              </p>
            </div>

            <div className="space-y-2 text-lg">
              <p>+63 123 4567</p>
              <p>djay.raymundo@gmail.com</p>
            </div>
          </div>

          {/* Right Side - Profile Image */}
          <div className="relative">
            <div className="bg-background text-foreground rounded-lg p-8 aspect-square flex items-center justify-center">
              <img 
                src={heroImage} 
                alt="DJ Raymundo - AI Automations Specialist" 
                className="w-full h-full object-cover rounded-lg grayscale"
              />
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