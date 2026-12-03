import { NAV_LINKS } from "@/lib/site";

const Footer = () => (
  <footer className="border-t">
    <div className="mx-auto flex max-w-5xl flex-col gap-4 px-4 py-8 text-sm text-muted-foreground sm:flex-row sm:items-center sm:justify-between sm:px-6">
      <p>© {new Date().getFullYear()} DJ Raymundo</p>
      <nav className="flex flex-wrap gap-x-6 gap-y-2">
        {NAV_LINKS.map((l) => (
          <a key={l.href} href={l.href} className="hover:text-foreground">
            {l.label}
          </a>
        ))}
        <a href="#contact" className="hover:text-foreground">
          Contact
        </a>
      </nav>
    </div>
  </footer>
);

export default Footer;
