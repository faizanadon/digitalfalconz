import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, TwoColumnHero, Stagger } from "@/components/Motion";
import { metaFor } from "@/data/site";
import { TEMPLATES } from "@/data/templates";
import TemplateCard from "@/components/TemplateCard";

export const metadata: Metadata = (() => {
  const m = metaFor("/templates-renovation");
  return { title: m?.seo_title, description: m?.meta_description, alternates: { canonical: m?.canonical } };
})();

const INSIDE = [
  { title: "One contract", text: "“One contract, one team and one number.” — design and build under one roof, from the first sketch to the final coat of paint." },
  { title: "Three kinds of project", text: "“Three kinds of project. One way of working.” — new homes, extensions and renovations, each with a fixed price and a written programme." },
  { title: "Live programme", text: "“Every week accounted for.” — the full build programme before a deposit, then a marked-up copy and photo report every Friday." },
  { title: "Projects with prices", text: "“Built, handed over, lived in.” — finished work shown with its place, timeline and fixed price, so prospects can judge the fit before calling." },
  { title: "Five dated steps", text: "“Five steps, each with a date.” — site visit, design and price, permits, build and handover, with the weeks spelled out." },
  { title: "Named site manager", text: "“A named site manager, on site every day.” — one person runs the job from groundworks to handover, and the client has their number." },
];

export default function TemplatesRenovationPage() {
  const renovation = TEMPLATES.filter((t) => t.niche === "renovation");
  const beamhurst = renovation[0];
  return (
    <>
      <TwoColumnHero
        kicker="Templates · Renovation"
        title="Renovation templates"
        graphic={
          <Image
            src={beamhurst.image}
            alt="A finished design-and-build home — the Beamhurst renovation template preview"
            width={1200}
            height={800}
            sizes="(max-width: 1100px) 100vw, 45vw"
            style={{ width: "100%", height: "auto", borderRadius: 18, display: "block" }}
            priority
          />
        }
      >
        <p className="lede">
          <strong>One renovation template live, with more on the way.</strong>
        </p>
        <p className="plain-p">
          Beamhurst is a complete website for a design-and-build general
          contractor — new homes, extensions and whole-house renovations
          under one contract, at a fixed price and on a written programme.
          Finished projects carry their timelines and prices, a live
          programme shows every week accounted for, and a free site visit
          starts the conversation. More renovation templates are coming
          to this niche.
        </p>
        <p>
          <Link className="btn" href="/contact">
            Ask about a template
          </Link>{" "}
          <Link className="btn ghost" href="/templates">
            ← All templates
          </Link>
        </p>
      </TwoColumnHero>

      <section className="tight">
        <div className="wrap">
          <Reveal>
            <h2>The renovation templates</h2>
            <p className="plain-p">
              One template live in this niche today — Beamhurst. A complete,
              working site you can walk through before you commit, with more
              renovation templates on the way.
            </p>
          </Reveal>
          <Stagger className="card-grid">
            {renovation.map((t) => (
              <TemplateCard key={t.slug} t={t} />
            ))}
          </Stagger>

          <Reveal>
            <h2 style={{ marginTop: 56 }}>What&apos;s inside these templates</h2>
            <p className="plain-p">
              Everything a renovation or design-and-build contractor needs
              to turn a visit into a booked site visit — shown here through
              the Beamhurst template.
            </p>
          </Reveal>
          <Stagger className="card-grid">
            {INSIDE.map((f) => (
              <article className="card" key={f.title}>
                <div className="work-card-body">
                  <h3>{f.title}</h3>
                  <p>{f.text}</p>
                </div>
              </article>
            ))}
          </Stagger>

          <Reveal>
            <p className="plain-p" style={{ marginTop: 28 }}>
              Need a template for another renovation, extension or
              construction business? Tell us the trade and we will build
              the next one around it.
            </p>
            <p>
              <Link className="btn" href="/contact">
                Request a template
              </Link>{" "}
              <Link className="btn ghost" href="/templates-plumbing">
                See the plumbing templates →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
