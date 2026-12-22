import { NAV_LINKS } from "@/lib/site";

const Footer = () => (
  <footer className="border-t-[1.5px] border-foreground bg-background">
    <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p className="font-mono text-xs uppercase tracking-[0.08em]">© {new Date().getFullYear()} DJ Raymundo</p>
      <nav className="flex flex-wrap gap-x-6">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} className="flex min-h-11 items-center hover:text-signal">
            {l.label}
          </a>
        ))}
      </nav>
    </div>
  </footer>
);

export default Footer;
