import { ArrowRight } from "lucide-react";
import { CALENDLY_URL } from "@/lib/site";

const Hero = () => (
  <section id="top" className="pb-14 pt-24 sm:pb-20 sm:pt-32">
    <div className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="sheet px-5 pb-6 pt-8 sm:px-14 sm:pb-10 sm:pt-14">
        <h1 className="max-w-[15ch] text-[2.4rem] font-extrabold leading-[1.02] tracking-[-0.03em] sm:text-6xl lg:text-[4.3rem]">
          I build automations, API integrations and AI agents.
        </h1>
        <p className="mt-5 max-w-[38rem] text-lg leading-relaxed text-muted-foreground">
          I connect CRMs like GoHighLevel to clinic systems, forms, chat and internal tools using n8n, Zapier and
          APIs. I also use Claude Code to turn no-code workflows into maintainable services. Before this, I spent 8+
          years in IT.
        </p>

        <div className="mt-7 flex flex-wrap gap-3">
          <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Book a call
          </a>
          <a href="#work" className="btn">
            See case studies <ArrowRight className="h-4 w-4" />
          </a>
        </div>

        <figure
          className="relative mt-10 pb-7"
          aria-label="Forms and chat feed a CRM like GoHighLevel, which n8n and Zapier connect to clinic systems and internal tools through APIs."
        >
          <div className="flow" aria-hidden>
            <div className="flow-col">
              <span className="node">Forms</span>
              <span className="node">Chat</span>
            </div>
            <span className="edge"><span className="edge-label">webhook</span></span>
            <div className="flow-col"><span className="node">CRM · GoHighLevel</span></div>
            <span className="edge"><span className="edge-label">trigger</span></span>
            <div className="flow-col"><span className="node node-hub">n8n · Zapier</span></div>
            <span className="edge"><span className="edge-label">API</span></span>
            <div className="flow-col">
              <span className="node">Clinic systems</span>
              <span className="node">Internal tools</span>
            </div>
          </div>
          <figcaption className="absolute bottom-0 left-0 font-mono text-xs text-muted-foreground">
            Fig. 1 — Typical build
          </figcaption>
        </figure>

        <table className="ml-auto mt-7 w-full max-w-[520px] border-collapse text-[13px] sm:text-sm">
          <tbody className="[&_td]:border-[1.5px] [&_td]:border-foreground [&_th]:border-[1.5px] [&_th]:border-foreground">
            <tr>
              <td rowSpan={3} className="w-16 p-0 sm:w-[92px]">
                <img
                  src="/photos/portrait-bw-square.png"
                  alt="DJ Raymundo"
                  width={452}
                  height={476}
                  className="block h-full min-h-[110px] w-16 object-cover grayscale sm:w-[92px]"
                />
              </td>
              <th scope="row" className="label w-[5.5rem] p-1.5 text-left align-top font-semibold sm:w-[7.5rem] sm:p-2">
                Drawn by
              </th>
              <td className="p-1.5 font-semibold sm:p-2">DJ Raymundo</td>
            </tr>
            <tr>
              <th scope="row" className="label p-1.5 text-left align-top font-semibold sm:p-2">
                Title
              </th>
              <td className="p-1.5 font-semibold sm:p-2">Automation &amp; AI Integrations Specialist</td>
            </tr>
            <tr>
              <th scope="row" className="label p-1.5 text-left align-top font-semibold sm:p-2">
                Experience
              </th>
              <td className="p-1.5 font-semibold sm:p-2">8+ years in IT · UTC+8 · works US hours</td>
            </tr>
            <tr>
              <td colSpan={3} className="text-signal p-1.5 font-semibold sm:p-2">
                Available for remote AI automation and integration work.
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>
);

export default Hero;
