import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, TwoColumnHero, Stagger } from "@/components/Motion";
import { metaFor } from "@/data/site";
import { TEMPLATES } from "@/data/templates";
import TemplateCard from "@/components/TemplateCard";

export const metadata: Metadata = (() => {
  const m = metaFor("/templates-flooring");
  return { title: m?.seo_title, description: m?.meta_description, alternates: { canonical: m?.canonical } };
})();

const INSIDE = [
  { title: "Credentials up front", text: "“Licensed, insured and on every job since 2008.” — years in business, rating, warranty and finished floors, before a single service is sold." },
  { title: "Work you can walk through", text: "“A glimpse of our work.” — rift-sawn oak, herringbone hallways, curved stairs and smoked parquet, each project named, placed and dated." },
  { title: "Every floor, priced", text: "“Every floor, priced up front.” — hardwood, refinishing, LVP and stairs with starting prices, timelines and exactly what is included." },
  { title: "Measured twice", text: "“Measured twice. Finished once.” — moisture, levels and layout checked first, then preparation, laying and three finish coats in four clear steps." },
  { title: "Questions, answered", text: "The practical questions homeowners ask before booking a measure, answered plainly — with the owner one phone call away." },
  { title: "Notes from the job site", text: "A journal on refinishing, materials and moisture that shows the crew knows floors, not just how to sell them." },
];

export default function TemplatesFlooringPage() {
  const flooring = TEMPLATES.filter((t) => t.niche === "flooring");
  const plankwell = flooring[0];
  return (
    <>
      <TwoColumnHero
        kicker="Templates · Flooring"
        title="Flooring templates"
        graphic={
          <Image
            src={plankwell.image}
            alt="A finished wood floor in a Portland home — the Plankwell flooring template preview"
            width={1200}
            height={800}
            sizes="(max-width: 1100px) 100vw, 45vw"
            style={{ width: "100%", height: "auto", borderRadius: 18, display: "block" }}
            priority
          />
        }
      >
        <p className="lede">
          <strong>Three flooring templates live, with more on the way.</strong>
        </p>
        <p className="plain-p">
          Plankwell is a complete website for an owner-run flooring crew —
          hardwood, LVP, tile, refinishing and stairs, with selected
          projects, upfront pricing and a free measure. PaveStone covers
          the surfaces outside and under the car: interlocking pavers,
          architectural concrete, pool decks, outdoor kitchens and
          one-day polyaspartic epoxy floors, with a cost calculator,
          finish studio and surface matcher. Grainhouse is the showroom
          that fits what it sells — hardwood, engineered wood, vinyl,
          laminate, tile and carpet, priced products, free samples and
          fitting prices.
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
            <h2>The flooring templates</h2>
            <p className="plain-p">
              Three templates live in this niche today — Plankwell,
              PaveStone and Grainhouse. Complete, working sites you can
              walk through before you commit, with more flooring templates
              on the way.
            </p>
          </Reveal>
          <Stagger className="card-grid">
            {flooring.map((t) => (
              <TemplateCard key={t.slug} t={t} />
            ))}
          </Stagger>

          <Reveal>
            <h2 style={{ marginTop: 56 }}>What&apos;s inside these templates</h2>
            <p className="plain-p">
              Everything a flooring company needs to turn a visit into a
              measure or an estimate request — shown here through the
              Plankwell template.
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
              Need a template for another flooring, surfaces or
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
