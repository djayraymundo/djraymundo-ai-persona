import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CALENDLY_URL, EMAIL, PROFILES } from "@/lib/site";

const Contact = () => (
  <section id="contact" className="border-t py-20 sm:py-28">
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <div className="rounded-xl border bg-card p-8 sm:p-12">
        <p className="font-mono text-xs uppercase tracking-widest text-muted-foreground">
          <span className="text-primary">06</span> / Contact
        </p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
          Have a process that should run itself?
        </h2>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Book a 30-minute call. Bring the workflow that eats the most of your team's time, and we'll look at what
          it would take to automate it.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              Book a call
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`mailto:${EMAIL}?subject=Automation%20inquiry`}>
              <Mail className="mr-2 h-4 w-4" />
              {EMAIL}
            </a>
          </Button>
        </div>
        <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t pt-6 text-sm">
          {PROFILES.map((p) => (
            <li key={p.name}>
              <a
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-muted-foreground hover:text-foreground"
              >
                {p.name} <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);

export default Contact;
