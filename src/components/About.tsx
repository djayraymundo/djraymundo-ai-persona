import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import profileImage from "@/assets/profile-photo.jpg";

const About = () => {
  const skills = [
    "AI Automation", "No-Code Solutions", "CRM Management", "Zapier", "Make.com", 
    "n8n", "HubSpot", "Go High Level", "WordPress", "Chatbot Development"
  ];

  return (
    <section id="about" className="py-20 bg-muted/30">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              About Me
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Transforming businesses through intelligent automation and seamless digital workflows
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Profile Image */}
            <div className="fade-in">
              <Card className="bg-card/50 border-border/50 shadow-card overflow-hidden">
                <CardContent className="p-0">
                  <img 
                    src={profileImage} 
                    alt="DJ Raymundo - AI Automations Specialist" 
                    className="w-full h-auto rounded-lg"
                  />
                </CardContent>
              </Card>
            </div>

            {/* About Content */}
            <div className="fade-in-up">
              <Card className="bg-card/50 border-border/50 shadow-card">
                <CardContent className="p-8">
                  <h3 className="text-2xl font-bold text-primary mb-6">
                    Automation Specialist & Virtual Assistant
                  </h3>
                  
                  <div className="space-y-4 text-foreground/90 leading-relaxed">
                    <p>
                      I'm an AI Automation Specialist who turns complex processes into smart, seamless systems that just work. 
                      I thrive on finding better, faster ways to get things done, transforming bottlenecks into smooth, automated flows.
                    </p>
                    
                    <p>
                      With real-world experience in CRM platforms like HubSpot and Go High Level, and automation tools such as 
                      Zapier, Make, and n8n, I build digital pipelines that work around the clock — faster, smarter, and with zero guesswork.
                    </p>
                    
                    <p>
                      From automating lead follow-ups to streamlining onboarding and designing multi-step workflows across multiple platforms, 
                      I make businesses run like precision engines.
                    </p>
                    
                    <p className="font-semibold text-accent">
                      I don't just automate tasks. I create systems that think ahead, adapt instantly, and keep everything moving without missing a beat.
                    </p>
                  </div>

                  {/* Skills */}
                  <div className="mt-8">
                    <h4 className="text-lg font-semibold text-foreground mb-4">Core Expertise</h4>
                    <div className="flex flex-wrap gap-2">
                      {skills.map((skill, index) => (
                        <Badge 
                          key={index} 
                          variant="secondary" 
                          className="bg-primary/10 text-primary border-primary/20 hover:bg-primary/20 transition-colors"
                        >
                          {skill}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;