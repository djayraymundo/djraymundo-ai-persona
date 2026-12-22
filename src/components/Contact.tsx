import { ArrowUpRight, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import { CALENDLY_URL, EMAIL, PROFILES } from "@/lib/site";

const [mainProfile, ...otherProfiles] = PROFILES;

const Contact = () => (
  <section id="contact" className="border-t py-20 sm:py-28">
    <div className="mx-auto max-w-5xl px-4 sm:px-6">
      <div className="rounded-xl border bg-card p-8 sm:p-12">
        <p className="text-sm text-muted-foreground">Available for remote AI automation and integration work.</p>
        <h2 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">Let's talk.</h2>
        <p className="mt-4 max-w-xl text-lg text-muted-foreground">
          Book a 30-minute call. If you're hiring for a remote automation or AI integration role, use it to set up an
          interview. If you have a workflow to automate, bring it and we'll look at what it would take.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button asChild size="lg">
            <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
              Book a call
            </a>
          </Button>
          <Button asChild size="lg" variant="outline">
            <a href={`mailto:${EMAIL}`}>
              <Mail className="mr-2 h-4 w-4" />
              {EMAIL}
            </a>
          </Button>
        </div>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-2 border-t pt-4 text-sm text-muted-foreground">
          <a
            href={mainProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-medium text-foreground hover:text-primary"
          >
            {mainProfile.name} <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
          <p>
            Also on{" "}
            {otherProfiles.map((p, i) => (
              <span key={p.name}>
                {i > 0 && " · "}
                <a
                  href={p.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center underline-offset-4 hover:text-foreground hover:underline"
                >
                  {p.name}
                </a>
              </span>
            ))}
          </p>
        </div>
      </div>
    </div>
  </section>
);

export default Contact;
