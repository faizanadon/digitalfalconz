import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, TwoColumnHero, Stagger } from "@/components/Motion";
import { metaFor } from "@/data/site";
import { TEMPLATES } from "@/data/templates";
import TemplateCard from "@/components/TemplateCard";

export const metadata: Metadata = (() => {
  const m = metaFor("/templates-roofing");
  return { title: m?.seo_title, description: m?.meta_description, alternates: { canonical: m?.canonical } };
})();

const INSIDE = [
  { title: "Built with proof", text: "“Proof is in the build.” — drawings, materials, structure and handover stay visible, so the work can be priced, sequenced and inspected without theatre." },
  { title: "Roofing, spelled out", text: "Inspection, replacement, repair and storm restoration sit alongside custom homes, renovations and commercial work — each service with its own imagery and tags." },
  { title: "Frame-by-frame archive", text: "“A build is a sequence, not a moodboard.” — scaffold, timber, crane windows and envelope logged as they happened, ready to be inspected." },
  { title: "Six process gates", text: "“Six gates from first drawing to handover.” — each one with a record of what was decided, what was built, and what still needs a signature." },
  { title: "Planning estimator", text: "“Not a quote. A first number.” — project type, area and finish move a live planning range, with roofing priced per square metre." },
  { title: "Material index", text: "“Specified, not substituted.” — concrete, steel, white oak, stone and glass, each with its application and finish on record." },
];

export default function TemplatesRoofingPage() {
  const roofing = TEMPLATES.filter((t) => t.niche === "roofing");
  const greyforge = roofing[0];
  return (
    <>
      <TwoColumnHero
        kicker="Templates · Roofing"
        title="Roofing templates"
        graphic={
          <Image
            src={greyforge.image}
            alt="A timber-and-steel structure under construction — the GreyForge roofing template preview"
            width={1200}
            height={800}
            sizes="(max-width: 1100px) 100vw, 45vw"
            style={{ width: "100%", height: "auto", borderRadius: 18, display: "block" }}
            priority
          />
        }
      >
        <p className="lede">
          <strong>Four roofing templates live, with more on the way.</strong>
        </p>
        <p className="plain-p">
          GreyForge is a complete website for a documented build practice —
          roofing inspection, replacement, repair and storm restoration
          alongside custom homes, renovations and commercial fit-outs,
          with a frame-by-frame site archive and a planning estimator.
          Northbeam leads with roofing and carries HVAC, plumbing and
          electrical with it — service areas, before-and-after proof,
          financing and maintenance plans. Crest Roofing is roofing only:
          installation, repairs, replacement, leak detection, gutters
          and inspections, backed by a 25-year workmanship warranty.
          Roofora is the friendly home-repairs option — roof maintenance,
          replacement and emergency repair alongside plumbing and
          electrical, with project stories, a journal and free estimates.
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
            <h2>The roofing templates</h2>
            <p className="plain-p">
              Four templates live in this niche today — GreyForge,
              Northbeam, Crest Roofing and Roofora. Complete, working sites
              you can walk through before you commit, with more roofing
              templates on the way.
            </p>
          </Reveal>
          <Stagger className="card-grid">
            {roofing.map((t) => (
              <TemplateCard key={t.slug} t={t} />
            ))}
          </Stagger>

          <Reveal>
            <h2 style={{ marginTop: 56 }}>What&apos;s inside these templates</h2>
            <p className="plain-p">
              Everything a roofing or construction company needs to turn a
              visit into an estimate request — shown here through the
              GreyForge template.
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
              Need a template for another roofing, construction or
              home-services business? Tell us the trade and we will build
              the next one around it.
            </p>
            <p>
              <Link className="btn" href="/contact">
                Request a template
              </Link>{" "}
              <Link className="btn ghost" href="/templates-renovation">
                See the renovation templates →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
