import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Calendar, MapPin } from "lucide-react";

const Experience = () => {
  const experiences = [
    {
      title: "Senior AI Automation Specialist",
      company: "Freelance Consultant",
      period: "2023 - Present",
      location: "Remote",
      type: "Freelance",
      description: "Leading AI automation projects for small to enterprise-level businesses, implementing no-code solutions that reduce manual work by 80% and increase operational efficiency.",
      achievements: [
        "Automated over 100+ business workflows saving 1000+ hours monthly",
        "Implemented CRM automations increasing lead conversion by 45%",
        "Designed chatbot systems handling 500+ customer inquiries daily",
        "Built custom integrations connecting 50+ different platforms"
      ],
      technologies: ["Zapier", "Make.com", "n8n", "HubSpot", "Go High Level", "AI Tools"]
    },
    {
      title: "Virtual Assistant & Automation Specialist",
      company: "Various Clients",
      period: "2021 - 2023",
      location: "Remote",
      type: "Contract",
      description: "Provided comprehensive virtual assistance services while specializing in process automation and workflow optimization for busy entrepreneurs and growing businesses.",
      achievements: [
        "Managed administrative tasks for 20+ clients simultaneously",
        "Reduced client workload by 60% through strategic automation",
        "Streamlined email management and scheduling systems",
        "Created SOPs and training materials for team efficiency"
      ],
      technologies: ["WordPress", "CRM Systems", "Email Marketing", "Project Management"]
    },
    {
      title: "Business Process Consultant",
      company: "Digital Solutions Provider",
      period: "2020 - 2021",
      location: "Remote",
      type: "Full-time",
      description: "Analyzed business processes and implemented digital solutions to optimize operations for SMBs transitioning to digital-first approaches during the pandemic.",
      achievements: [
        "Helped 30+ businesses transition to remote operations",
        "Implemented cloud-based solutions improving accessibility by 90%",
        "Created automation workflows reducing processing time by 70%",
        "Trained teams on new digital tools and processes"
      ],
      technologies: ["Cloud Solutions", "Workflow Automation", "Team Training"]
    }
  ];

  return (
    <section id="experience" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16 fade-in">
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-primary bg-clip-text text-transparent mb-4">
              Work Experience
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              A track record of delivering exceptional automation solutions and virtual assistance services
            </p>
          </div>

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <Card 
                key={index}
                className="bg-card/50 border-border/50 shadow-card fade-in-up"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <CardHeader>
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                    <div>
                      <CardTitle className="text-xl font-bold text-primary mb-2">
                        {exp.title}
                      </CardTitle>
                      <p className="text-lg font-semibold text-foreground">
                        {exp.company}
                      </p>
                    </div>
                    <div className="flex flex-col md:items-end gap-2">
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>{exp.period}</span>
                      </div>
                      <div className="flex items-center gap-2 text-muted-foreground">
                        <MapPin className="h-4 w-4" />
                        <span>{exp.location}</span>
                      </div>
                      <Badge variant="secondary" className="bg-accent/10 text-accent border-accent/20 w-fit">
                        {exp.type}
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {exp.description}
                  </p>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-foreground mb-3">Key Achievements:</h4>
                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex} className="flex items-start gap-2 text-muted-foreground">
                          <span className="text-primary mt-2">•</span>
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h4 className="font-semibold text-foreground mb-3">Technologies Used:</h4>
                    <div className="flex flex-wrap gap-2">
                      {exp.technologies.map((tech, techIndex) => (
                        <Badge 
                          key={techIndex}
                          variant="outline" 
                          className="border-border/50 text-muted-foreground"
                        >
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Experience;