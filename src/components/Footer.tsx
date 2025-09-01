import { Button } from "@/components/ui/button";
import { ArrowUp, Mail, Linkedin, Github, Twitter, Youtube } from "lucide-react";

const Footer = () => {
  const socialLinks = [
    { icon: <Mail className="h-5 w-5" />, href: "mailto:djay.raymundo@gmail.com", label: "Email" },
    { icon: <Linkedin className="h-5 w-5" />, href: "#", label: "LinkedIn" },
    { icon: <Twitter className="h-5 w-5" />, href: "#", label: "Twitter" },
    { icon: <Youtube className="h-5 w-5" />, href: "#", label: "YouTube" },
    { icon: <Github className="h-5 w-5" />, href: "#", label: "GitHub" }
  ];

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-muted/30 border-t border-border/50">
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          {/* Main Footer Content */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4 gap-8 lg:gap-12 mb-12">
            {/* Brand & Contact */}
            <div className="md:col-span-2 xl:col-span-2">
              <h3 className="font-display font-bold text-3xl bg-gradient-primary bg-clip-text text-transparent mb-6">
                DJ RAYMUNDO
              </h3>
              <p className="text-muted-foreground leading-relaxed text-lg mb-8 max-w-md">
                AI Automations Specialist transforming businesses through intelligent automation 
                and seamless digital workflows.
              </p>
              
              {/* Contact Info */}
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <a href="mailto:djay.raymundo@gmail.com" className="text-muted-foreground hover:text-primary transition-colors">
                    djay.raymundo@gmail.com
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-5 w-5 flex items-center justify-center">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  </div>
                  <span className="text-muted-foreground">Available for new projects</span>
                </div>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h4 className="font-semibold text-foreground mb-6 text-lg">Navigation</h4>
              <ul className="space-y-3">
                <li>
                  <a href="#about" className="text-muted-foreground hover:text-primary transition-colors hover:translate-x-1 inline-block">
                    About Me
                  </a>
                </li>
                <li>
                  <a href="#services" className="text-muted-foreground hover:text-primary transition-colors hover:translate-x-1 inline-block">
                    Services
                  </a>
                </li>
                <li>
                  <a href="#portfolio" className="text-muted-foreground hover:text-primary transition-colors hover:translate-x-1 inline-block">
                    Portfolio
                  </a>
                </li>
                <li>
                  <a href="#experience" className="text-muted-foreground hover:text-primary transition-colors hover:translate-x-1 inline-block">
                    Experience
                  </a>
                </li>
                <li>
                  <a href="#contact" className="text-muted-foreground hover:text-primary transition-colors hover:translate-x-1 inline-block">
                    Get In Touch
                  </a>
                </li>
              </ul>
            </div>

            {/* Services */}
            <div>
              <h4 className="font-semibold text-foreground mb-6 text-lg">Expertise</h4>
              <ul className="space-y-3">
                <li className="text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  No-Code Automation
                </li>
                <li className="text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  CRM Management
                </li>
                <li className="text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  WordPress Setup
                </li>
                <li className="text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Chatbot Development
                </li>
                <li className="text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  Process Automation
                </li>
                <li className="text-muted-foreground flex items-center gap-2">
                  <div className="w-1.5 h-1.5 bg-primary rounded-full"></div>
                  AI Integration
                </li>
              </ul>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="flex flex-col md:flex-row md:items-center md:justify-between pt-8 border-t border-border/50 gap-4">
            <p className="text-muted-foreground text-sm">
              © 2024 DJ Raymundo. All rights reserved. Built with passion for automation.
            </p>
            <Button
              variant="ghost"
              size="sm"
              onClick={scrollToTop}
              className="hover:bg-primary/10 hover:text-primary w-fit"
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