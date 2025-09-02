import { Button } from "@/components/ui/button";
import { ArrowUp, Mail, Linkedin, Github, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-background border-t border-border">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Main Content */}
          <div className="space-y-8">
            <div>
              <h3 className="font-display font-bold text-3xl text-foreground mb-4">
                DJ Raymundo
              </h3>
              <p className="text-muted-foreground text-lg leading-relaxed max-w-2xl mx-auto">
                AI Automations Specialist transforming businesses through intelligent automation 
                and seamless digital workflows.
              </p>
            </div>

            {/* Contact Info */}
            <div className="flex flex-col sm:flex-row justify-center items-center gap-8 text-sm">
              <a 
                href="mailto:djay.raymundo@gmail.com" 
                className="text-muted-foreground hover:text-foreground transition-colors"
              >
                djay.raymundo@gmail.com
              </a>
              <span className="hidden sm:block text-border">•</span>
              <span className="text-muted-foreground">Available for new projects</span>
            </div>

            {/* Quick Navigation */}
            <div className="flex flex-wrap justify-center gap-6 text-sm">
              <a href="#about" className="text-muted-foreground hover:text-foreground transition-colors">
                About
              </a>
              <a href="#services" className="text-muted-foreground hover:text-foreground transition-colors">
                Services
              </a>
              <a href="#portfolio" className="text-muted-foreground hover:text-foreground transition-colors">
                Portfolio
              </a>
              <a href="#contact" className="text-muted-foreground hover:text-foreground transition-colors">
                Contact
              </a>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-8 mt-8 border-t border-border gap-4">
            <p className="text-muted-foreground text-sm">
              © 2024 DJ Raymundo. All rights reserved.
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="hover:bg-muted w-fit mx-auto md:mx-0"
            >
              Back to Top
              <ArrowUp className="ml-2 h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;