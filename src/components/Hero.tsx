import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CALENDLY_URL } from "@/lib/site";

const stats = [
  { value: "8+ years", label: "in IT" },
  { value: "UTC+8", label: "works US hours" },
];

const Hero = () => (
  <section id="top" className="pb-20 pt-28 sm:pb-28 sm:pt-40">
    <div className="mx-auto grid max-w-5xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-[1fr_auto] lg:gap-16">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-primary">
          Automation &amp; AI Integrations Specialist
        </p>
        <h1 className="mt-4 text-4xl font-semibold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
          I build automations, API integrations and AI agents.
        </h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">
          I connect CRMs like GoHighLevel to clinic systems, forms, chat and internal tools using n8n, Zapier and
          APIs. I also use Claude Code to turn no-code workflows into maintainable services. Before this, I spent 8+
          years in IT.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              Book a call
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href="#work">
              See case studies <ArrowRight className="ml-1 h-4 w-4" />
            </a>
          </Button>
        </div>
        <p className="mt-4 text-sm text-muted-foreground">Available for remote AI automation and integration work.</p>

        <dl className="mt-12 grid max-w-xl grid-cols-2 gap-6 border-t pt-6">
          {stats.map((s) => (
            <div key={s.label}>
              <dt className="sr-only">{s.label}</dt>
              <dd className="font-mono text-sm font-medium">{s.value}</dd>
              <dd className="text-sm text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </dl>
      </div>

      <img
        src="/photos/portrait-bw-square.png"
        alt="DJ Raymundo"
        width={452}
        height={476}
        className="order-first h-28 w-28 rounded-2xl border object-cover sm:h-36 sm:w-36 lg:order-last lg:h-80 lg:w-72"
      />
    </div>
  </section>
);

export default Hero;
