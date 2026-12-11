import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, TwoColumnHero, Stagger } from "@/components/Motion";
import { metaFor } from "@/data/site";
import { TEMPLATES } from "@/data/templates";
import TemplateCard from "@/components/TemplateCard";

export const metadata: Metadata = (() => {
  const m = metaFor("/templates");
  return { title: m?.seo_title, description: m?.meta_description, alternates: { canonical: m?.canonical } };
})();

export default function TemplatesPage() {
  const retreats = TEMPLATES.filter((t) => t.niche === "retreats");
  const lev = TEMPLATES.filter((t) => t.niche === "lev");
  const barbershops = TEMPLATES.filter((t) => t.niche === "barbershops");
  const electrical = TEMPLATES.filter((t) => t.niche === "electrical");
  const plumbing = TEMPLATES.filter((t) => t.niche === "plumbing");
  const renovation = TEMPLATES.filter((t) => t.niche === "renovation");
  const roofing = TEMPLATES.filter((t) => t.niche === "roofing");
  const flooring = TEMPLATES.filter((t) => t.niche === "flooring");
  return (
    <>
      <TwoColumnHero
        kicker="Templates"
        title="Website templates, ready to make yours"
        graphic={
          <Image
            src={TEMPLATES[0].image}
            alt="Tegalalang rice terraces, Ubud, Bali — the Bali retreat template preview"
            width={1200}
            height={800}
            sizes="(max-width: 1100px) 100vw, 45vw"
            style={{ width: "100%", height: "auto", borderRadius: 18, display: "block" }}
            priority
          />
        }
      >
        <p className="lede">
          <strong>Start from a finished design, not a blank page.</strong>
        </p>
        <p className="plain-p">
          Every template below is a complete website — design, copy structure,
          imagery and booking flow — built to a premium standard. Pick one,
          preview it live, and we tailor the words, photos and colours to your
          business.
        </p>
        <p>
          <Link className="btn" href="/contact">
            Ask about a template
          </Link>{" "}
          <Link className="btn ghost" href="/work">
            See our work
          </Link>
        </p>
      </TwoColumnHero>

      <section className="tight">
        <div className="wrap">
          <Reveal>
            <h2>Available templates</h2>
            <p className="plain-p">
              Eight niches live today — Retreats, LEV Testing &amp; Compliance,
              Barbershops, Electrical, Plumbing, Renovation, Roofing and
              Flooring — with more niches on the way. Each template is a
              complete, working site you can walk through before you commit.
            </p>
          </Reveal>
          <div className="cat-block">
            <Reveal>
              <h2>Retreats</h2>
              <p className="plain-p">
                Retreat, wellness and hospitality templates — from a Bali retreat
                to a yoga studio, a restaurant, a gym and a salon.
              </p>
            </Reveal>
            <Stagger className="card-grid">
              {retreats.map((t) => (
                <TemplateCard key={t.slug} t={t} />
              ))}
            </Stagger>
            <Reveal>
              <p className="plain-p" style={{ marginTop: 20 }}>
                <Link href="/templates-retreats">See all retreat templates →</Link>
              </p>
            </Reveal>
          </div>
          <div className="cat-block">
            <Reveal>
              <h2>LEV Testing &amp; Compliance</h2>
              <p className="plain-p">
                A clean, serious industrial template for a LEV testing company —
                statutory 14-month testing, services, sectors and a quote form.
              </p>
            </Reveal>
            <Stagger className="card-grid">
              {lev.map((t) => (
                <TemplateCard key={t.slug} t={t} />
              ))}
            </Stagger>
            <Reveal>
              <p className="plain-p" style={{ marginTop: 20 }}>
                <Link href="/templates-lev">See the LEV template →</Link>
              </p>
            </Reveal>
          </div>
          <div className="cat-block">
            <Reveal>
              <h2>Barbershops</h2>
              <p className="plain-p">
                Five templates for barbershops — Fade &amp; Fury, Taper
                Barbers, Street Barber, Stropwell and Duckbutt — with services and
                prices, the crew, galleries, reviews and booking flows.
              </p>
            </Reveal>
            <Stagger className="card-grid">
              {barbershops.map((t) => (
                <TemplateCard key={t.slug} t={t} />
              ))}
            </Stagger>
            <Reveal>
              <p className="plain-p" style={{ marginTop: 20 }}>
                <Link href="/templates-barbershops">See the barbershop templates →</Link>
              </p>
            </Reveal>
          </div>
          <div className="cat-block">
            <Reveal>
              <h2>Electrical</h2>
              <p className="plain-p">
                Three templates for electrical and energy companies — Arqvolt,
                an energy-storage and power-infrastructure site, Electrical,
                a licensed master electrician site with services, reviews,
                process and a written guarantee, and Halden Electric Co., a
                calm residential-electrician site built around a circuit
                directory, panel upgrades and written estimates.
              </p>
            </Reveal>
            <Stagger className="card-grid">
              {electrical.map((t) => (
                <TemplateCard key={t.slug} t={t} />
              ))}
            </Stagger>
            <Reveal>
              <p className="plain-p" style={{ marginTop: 20 }}>
                <Link href="/templates-electrical">See the electrical templates →</Link>
              </p>
            </Reveal>
          </div>
          <div className="cat-block">
            <Reveal>
              <h2>Plumbing</h2>
              <p className="plain-p">
                Three templates for plumbing, heating and home-services
                companies — Workline, with four trades under one number;
                Plumbinx, with flexible pricing plans and recent
                projects; and Fixwell Plumbing, the 24/7 emergency
                plumber with fixed prices before work starts.
              </p>
            </Reveal>
            <Stagger className="card-grid">
              {plumbing.map((t) => (
                <TemplateCard key={t.slug} t={t} />
              ))}
            </Stagger>
            <Reveal>
              <p className="plain-p" style={{ marginTop: 20 }}>
                <Link href="/templates-plumbing">See the plumbing templates →</Link>
              </p>
            </Reveal>
          </div>
          <div className="cat-block">
            <Reveal>
              <h2>Renovation</h2>
              <p className="plain-p">
                Four renovation templates — Beamhurst, a design-and-build
                contractor with a live build programme and projects with
                prices; Plumb, a design-build studio drawn like an
                architectural sheet, with a cost estimator; Renover, built
                around before-and-after sliders; and Harlow &amp; Birch, a
                carpentry-led renovation firm with a multi-step estimate
                form.
              </p>
            </Reveal>
            <Stagger className="card-grid">
              {renovation.map((t) => (
                <TemplateCard key={t.slug} t={t} />
              ))}
            </Stagger>
            <Reveal>
              <p className="plain-p" style={{ marginTop: 20 }}>
                <Link href="/templates-renovation">See the renovation templates →</Link>
              </p>
            </Reveal>
          </div>
          <div className="cat-block">
            <Reveal>
              <h2>Roofing</h2>
              <p className="plain-p">
                Four roofing templates — GreyForge, a documented build
                practice with a site archive and planning estimator;
                Northbeam, roofing-led home services with financing and
                maintenance plans; Crest Roofing, roofing only, with
                a 25-year workmanship warranty; and Roofora, friendly
                home repairs led by roofing, with projects and a journal.
              </p>
            </Reveal>
            <Stagger className="card-grid">
              {roofing.map((t) => (
                <TemplateCard key={t.slug} t={t} />
              ))}
            </Stagger>
            <Reveal>
              <p className="plain-p" style={{ marginTop: 20 }}>
                <Link href="/templates-roofing">See the roofing templates →</Link>
              </p>
            </Reveal>
          </div>
          <div className="cat-block">
            <Reveal>
              <h2>Flooring</h2>
              <p className="plain-p">
                Three flooring and surfaces templates — Plankwell, an
                owner-run installer for hardwood, LVP, tile, refinishing
                and stairs; PaveStone, architectural pavers, concrete,
                pool decks and polyaspartic epoxy floors with live planning
                tools; and Grainhouse, a showroom and fitters with priced
                ranges, free samples and fitting prices.
              </p>
            </Reveal>
            <Stagger className="card-grid">
              {flooring.map((t) => (
                <TemplateCard key={t.slug} t={t} />
              ))}
            </Stagger>
            <Reveal>
              <p className="plain-p" style={{ marginTop: 20 }}>
                <Link href="/templates-flooring">See the flooring templates →</Link>
              </p>
            </Reveal>
          </div>
          <Reveal>
            <p className="plain-p" style={{ marginTop: 28 }}>
              Want a template for a different kind of business — a restaurant, a
              salon, a clinic, a hotel? Tell us the business and we will build
              the next one around it.
            </p>
            <p>
              <Link className="btn" href="/contact">
                Request a template
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
