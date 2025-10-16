import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Mail, MessageSquare, MapPin, Linkedin, ExternalLink, Calendar } from "lucide-react";
import { useEffect } from "react";

const Contact = () => {
  useEffect(() => {
    // Load Calendly CSS
    const link = document.createElement('link');
    link.href = 'https://assets.calendly.com/assets/external/widget.css';
    link.rel = 'stylesheet';
    document.head.appendChild(link);

    // Load Calendly JS
    const script = document.createElement('script');
    script.src = 'https://assets.calendly.com/assets/external/widget.js';
    script.async = true;
    document.body.appendChild(script);

    return () => {
      document.head.removeChild(link);
      document.body.removeChild(script);
    };
  }, []);

  const handleScheduleClick = () => {
    if ((window as any).Calendly) {
      (window as any).Calendly.initPopupWidget({ url: 'https://calendly.com/djay-raymundo/30min' });
    }
    return false;
  };

  const contactInfo = [
    {
      icon: <Mail className="h-6 w-6" />,
      title: "Email",
      content: "djay.raymundo@gmail.com",
      link: "mailto:djay.raymundo@gmail.com"
    },
    {
      icon: <Linkedin className="h-6 w-6" />,
      title: "LinkedIn",
      content: "Connect with me professionally",
      link: "https://www.linkedin.com/in/djraymundo"
    },
    {
      icon: <MapPin className="h-6 w-6" />,
      title: "Location",
      content: "Available Worldwide (Remote)",
      link: null
    }
  ];

  const professionalProfiles = [
    {
      name: "OnlineJobs.ph",
      url: "https://www.onlinejobs.ph/jobseekers/info/1467140",
      description: "View my OLJ profile and testimonials"
    },
    {
      name: "Upwork",
      url: "https://www.upwork.com/freelancers/~016c6d2e0242c7057a",
      description: "Check my Upwork portfolio and reviews"
    },
    {
      name: "LinkedIn",
      url: "https://www.linkedin.com/in/djraymundo",
      description: "Connect with me on LinkedIn"
    }
  ];

  return (
    <section id="contact" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Let's Work Together
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Ready to automate your business processes? Let's discuss how I can help transform your operations.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-8 max-w-6xl mx-auto fade-in-up mb-12">
              <Card className="bg-card/50 border-border/50 shadow-card">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-primary">
                    Professional Profiles
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {professionalProfiles.map((profile, index) => (
                      <div key={index} className="flex items-center justify-between p-4 rounded-lg bg-background/50 border border-border/50">
                        <div>
                          <h4 className="font-semibold text-foreground">{profile.name}</h4>
                          <p className="text-sm text-muted-foreground">{profile.description}</p>
                        </div>
                        <Button
                          asChild
                          variant="secondary"
                          size="sm"
                          className="bg-muted hover:bg-muted/80 text-foreground border border-border"
                        >
                          <a 
                            href={profile.url}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <ExternalLink className="h-4 w-4" />
                          </a>
                        </Button>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-card/50 border-border/50 shadow-card">
                <CardHeader>
                  <CardTitle className="text-xl font-bold text-primary">
                    Book a Call with Me
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground mb-6">
                    Schedule a 30-minute consultation to discuss your automation needs and explore how I can help streamline your business processes.
                  </p>
                  <Button 
                    onClick={handleScheduleClick}
                    className="w-full btn-glow bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold mb-4"
                  >
                    <Calendar className="mr-2 h-4 w-4" />
                    Schedule Call
                  </Button>
                  <div className="text-center">
                    <span className="text-sm text-muted-foreground">or</span>
                  </div>
                  <Button 
                    asChild
                    className="w-full btn-glow bg-gradient-primary hover:opacity-90 text-primary-foreground font-semibold mt-4"
                  >
                    <a href="mailto:djay.raymundo@gmail.com?subject=Automation Inquiry&body=Hi DJ,%0D%0A%0D%0AI'm interested in discussing automation solutions for my business.%0D%0A%0D%0APlease tell me more about your services.%0D%0A%0D%0AThank you!">
                      <Mail className="mr-2 h-4 w-4" />
                      Send Message
                    </a>
                  </Button>
                </CardContent>
              </Card>
          </div>

          <div className="max-w-3xl mx-auto mt-12 fade-in">
            <h3 className="text-2xl font-bold text-foreground text-center mb-6">Why Choose Me?</h3>
            <ul className="grid md:grid-cols-2 gap-4 text-muted-foreground">
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Extensive automation expertise</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Proven track record with successful automation projects</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>24/7 support and maintenance</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-primary mt-1">•</span>
                <span>Custom solutions tailored to your needs</span>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;