import { ArrowUpRight, Mail } from "lucide-react";
import { CALENDLY_URL, EMAIL, PROFILES } from "@/lib/site";

const [mainProfile, ...otherProfiles] = PROFILES;

const Contact = () => (
  <section id="contact" className="py-16 sm:py-24">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="sheet px-6 py-10 sm:px-14 sm:py-14">
        <h2 className="text-3xl font-extrabold tracking-[-0.03em] sm:text-[2.6rem]">Let's talk.</h2>
        <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted-foreground">
          Book a 30-minute call. If you're hiring for a remote automation or AI integration role, use it to set up an
          interview. If you have a workflow to automate, bring it and we'll look at what it would take.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Book a call
          </a>
          <a href={`mailto:${EMAIL}`} className="btn">
            <Mail className="h-4 w-4" />
            {EMAIL}
          </a>
        </div>
        <p className="text-signal mt-5 text-sm font-semibold">Available for remote AI automation and integration work.</p>
        <div className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-1 border-t border-dashed border-muted-foreground pt-4 text-sm text-muted-foreground">
          <a
            href={mainProfile.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-11 items-center gap-1 font-bold text-foreground hover:text-signal"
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
                  className="inline-flex min-h-11 items-center underline underline-offset-4 hover:text-signal"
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
