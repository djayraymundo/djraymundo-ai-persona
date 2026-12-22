// Temporary design preview: three hero + case-study versions to compare. Not linked from the homepage.
import { useEffect, type ReactNode } from "react";
import { Link, useSearchParams } from "react-router-dom";
import ThemeToggle from "@/components/ThemeToggle";
import { CALENDLY_URL } from "@/lib/site";
import "./preview.css";

const FONTS =
  "https://fonts.googleapis.com/css2?family=Libre+Franklin:wght@400;500;700;800&family=Chivo:wght@400;500;700;800&family=Chivo+Mono:wght@400;500&family=Overpass:wght@400;500;700;800&family=Overpass+Mono:wght@400;600&display=swap";

// Approved copy, duplicated here so the real homepage files stay untouched during the preview.
const H1 = "I build automations, API integrations and AI agents.";
const SUB =
  "I connect CRMs like GoHighLevel to clinic systems, forms, chat and internal tools using n8n, Zapier and APIs. I also use Claude Code to turn no-code workflows into maintainable services. Before this, I spent 8+ years in IT.";
const AVAIL = "Available for remote AI automation and integration work.";
const NAME = "DJ Raymundo";
const ROLE = "Automation & AI Integrations Specialist";
const PHOTO = "/photos/portrait-bw-square.png";
const CASE = {
  client: "Medical clinic",
  title: "GoHighLevel to AthenaHealth integration",
  problem: "Staff re-entered new patients and payments from GoHighLevel into AthenaHealth by hand.",
  build:
    "n8n workflows that take new patients and payments from GoHighLevel, create the patient record and record the payment in AthenaHealth through its API.",
  result: "Patients and payments now sync automatically, with no manual entry between systems.",
  tags: ["n8n", "GoHighLevel", "AthenaHealth API"],
};
const CASE_HEAD = "Selected case studies";
const CASE_INTRO = "A few recent builds. Client names are kept private.";
const ROWS = [
  ["Problem", CASE.problem],
  ["Build", CASE.build],
  ["Result", CASE.result],
] as const;

const Book = ({ className }: { className: string }) => (
  <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className={className}>
    Book a call
  </a>
);
const See = ({ className }: { className: string }) => (
  <a href="#case" className={className}>
    See case studies →
  </a>
);

/* A — Reference manual: the quick-reference card is the signature. */
const Manual = () => (
  <div className="v1">
    <header className="v1-nav"><div className="v1-wrap v1-nav-in"><span className="v1-mark">{NAME}</span><Book className="v1-btn v1-btn--sm" /></div></header>
    <section className="v1-hero">
      <div className="v1-wrap v1-grid">
        <div>
          <h1 className="v1-h1">{H1}</h1>
          <p className="v1-sub">{SUB}</p>
          <div className="v1-actions">
            <Book className="v1-btn v1-btn--primary" />
            <See className="v1-btn" />
          </div>
        </div>
        <aside className="v1-card" aria-label="Quick reference">
          <p className="v1-card-head">Quick reference</p>
          <figure className="v1-fig">
            <img src={PHOTO} alt={NAME} width={452} height={476} />
            <figcaption>Fig. 1 — {NAME}</figcaption>
          </figure>
          <dl className="v1-dl">
            <div><dt>Name</dt><dd>{NAME}</dd></div>
            <div><dt>Role</dt><dd>{ROLE}</dd></div>
            <div><dt>Background</dt><dd>8+ years in IT</dd></div>
            <div><dt>Hours</dt><dd>UTC+8 · works US hours</dd></div>
            <div><dt>Status</dt><dd>{AVAIL}</dd></div>
          </dl>
        </aside>
      </div>
    </section>
    <section id="case" className="v1-case">
      <div className="v1-wrap">
        <h2 className="v1-h2">{CASE_HEAD}</h2>
        <p className="v1-intro">{CASE_INTRO}</p>
        <article className="v1-article">
          <header>
            <p className="v1-client">{CASE.client}</p>
            <h3 className="v1-h3">{CASE.title}</h3>
          </header>
          <dl className="v1-steps">
            {ROWS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <ul className="v1-tags">{CASE.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </article>
      </div>
    </section>
  </div>
);

/* B — Desktop window: the hero lives in an application window on a desktop field. */
const Win = ({ title, children, labelId }: { title: string; children: ReactNode; labelId: string }) => (
  <div className="v2-win" role="group" aria-labelledby={labelId}>
    <div className="v2-titlebar">
      <span className="v2-box" aria-hidden />
      <span id={labelId} className="v2-title">{title}</span>
      <span className="v2-box" aria-hidden />
    </div>
    {children}
  </div>
);

const Desktop = () => (
  <div className="v2">
    <header className="v2-menubar"><span className="v2-mark">{NAME}</span><span className="v2-menu-role">{ROLE}</span><Book className="v2-menu-cta" /></header>
    <section className="v2-field">
      <Win title={`${NAME} — ${ROLE}`} labelId="v2-hero-title">
        <div className="v2-body v2-grid">
          <div>
            <h1 className="v2-h1">{H1}</h1>
            <p className="v2-sub">{SUB}</p>
            <div className="v2-actions">
              <Book className="v2-btn v2-btn--default" />
              <See className="v2-btn" />
            </div>
          </div>
          <div className="v2-well">
            <img src={PHOTO} alt={NAME} width={452} height={476} />
          </div>
        </div>
        <div className="v2-status">
          <span>8+ years in IT</span>
          <span>UTC+8 · works US hours</span>
          <span>{AVAIL}</span>
        </div>
      </Win>
    </section>
    <section id="case" className="v2-field v2-field--case">
      <div className="v2-casehead">
        <h2 className="v2-h2">{CASE_HEAD}</h2>
        <p>{CASE_INTRO}</p>
      </div>
      <Win title={`Case study — ${CASE.client}`} labelId="v2-case-title">
        <div className="v2-body">
          <h3 className="v2-h3">{CASE.title}</h3>
          {ROWS.map(([k, v]) => (
            <fieldset key={k} className="v2-group">
              <legend>{k}</legend>
              <p className={k === "Result" ? "v2-strong" : undefined}>{v}</p>
            </fieldset>
          ))}
          <ul className="v2-tags">{CASE.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      </Win>
    </section>
  </div>
);

/* C — Technical drawing: a data-flow diagram of the work is the signature. */
const Node = ({ children, hub }: { children: ReactNode; hub?: boolean }) => (
  <span className={hub ? "v3-node v3-node--hub" : "v3-node"}>{children}</span>
);
const Edge = ({ label }: { label: string }) => (
  <span className="v3-edge" aria-hidden>
    <span className="v3-edge-label">{label}</span>
  </span>
);

const Schematic = () => (
  <div className="v3">
    <header className="v3-nav"><div className="v3-wrap v3-nav-in"><span className="v3-mark">{NAME}</span><Book className="v3-btn v3-btn--sm" /></div></header>
    <section className="v3-hero">
      <div className="v3-wrap">
        <div className="v3-frame">
          <h1 className="v3-h1">{H1}</h1>
          <p className="v3-sub">{SUB}</p>
          <div className="v3-actions">
            <Book className="v3-btn v3-btn--primary" />
            <See className="v3-btn" />
          </div>

          <figure className="v3-flow" aria-label="Forms and chat feed a CRM like GoHighLevel, which n8n and Zapier connect to clinic systems and internal tools through APIs.">
            <div className="v3-col"><Node>Forms</Node><Node>Chat</Node></div>
            <Edge label="webhook" />
            <div className="v3-col"><Node>CRM · GoHighLevel</Node></div>
            <Edge label="trigger" />
            <div className="v3-col"><Node hub>n8n · Zapier</Node></div>
            <Edge label="API" />
            <div className="v3-col"><Node>Clinic systems</Node><Node>Internal tools</Node></div>
            <figcaption>Fig. 1 — Typical build</figcaption>
          </figure>

          <table className="v3-titleblock">
            <tbody>
              <tr>
                <td rowSpan={3} className="v3-tb-photo"><img src={PHOTO} alt={NAME} width={452} height={476} /></td>
                <th scope="row">Drawn by</th><td>{NAME}</td>
              </tr>
              <tr><th scope="row">Title</th><td>{ROLE}</td></tr>
              <tr><th scope="row">Experience</th><td>8+ years in IT · UTC+8 · works US hours</td></tr>
              <tr><td colSpan={3} className="v3-tb-status">{AVAIL}</td></tr>
            </tbody>
          </table>
        </div>
      </div>
    </section>
    <section id="case" className="v3-case">
      <div className="v3-wrap">
        <h2 className="v3-h2">{CASE_HEAD}</h2>
        <p className="v3-intro">{CASE_INTRO}</p>
        <article className="v3-article">
          <p className="v3-client">{CASE.client}</p>
          <h3 className="v3-h3">{CASE.title}</h3>
          <figure className="v3-flow v3-flow--small" aria-label="GoHighLevel sends new patients and payments to n8n, which creates the patient and records the payment in AthenaHealth through its API.">
            <div className="v3-col"><Node>GoHighLevel</Node></div>
            <Edge label="patients · payments" />
            <div className="v3-col"><Node hub>n8n</Node></div>
            <Edge label="API" />
            <div className="v3-col"><Node>AthenaHealth</Node></div>
          </figure>
          <dl className="v3-steps">
            {ROWS.map(([k, v]) => (
              <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <ul className="v3-tags">{CASE.tags.map((t) => <li key={t}>{t}</li>)}</ul>
        </article>
      </div>
    </section>
  </div>
);

const VERSIONS = {
  a: { name: "A · Manual", View: Manual },
  b: { name: "B · Desktop", View: Desktop },
  c: { name: "C · Schematic", View: Schematic },
} as const;
type Key = keyof typeof VERSIONS;

const Preview = () => {
  const [params, setParams] = useSearchParams();
  const key = (params.get("v") as Key) in VERSIONS ? (params.get("v") as Key) : "a";
  const { View } = VERSIONS[key];

  useEffect(() => {
    document.title = "Design preview · DJ Raymundo";
    if (document.getElementById("preview-fonts")) return;
    const link = Object.assign(document.createElement("link"), { id: "preview-fonts", rel: "stylesheet", href: FONTS });
    document.head.appendChild(link);
  }, []);

  return (
    <>
      <nav className="pv-bar" aria-label="Preview versions">
        <Link to="/" className="pv-home">← Site</Link>
        <div className="pv-tabs">
          {(Object.keys(VERSIONS) as Key[]).map((k) => (
            <button key={k} aria-pressed={k === key} onClick={() => setParams({ v: k })}>
              {VERSIONS[k].name}
            </button>
          ))}
        </div>
        <ThemeToggle />
      </nav>
      <main>
        <View />
      </main>
    </>
  );
};

export default Preview;
