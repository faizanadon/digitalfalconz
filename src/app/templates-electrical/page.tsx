import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, TwoColumnHero, Stagger } from "@/components/Motion";
import { metaFor } from "@/data/site";
import { TEMPLATES } from "@/data/templates";
import TemplateCard from "@/components/TemplateCard";

export const metadata: Metadata = (() => {
  const m = metaFor("/templates-electrical");
  return { title: m?.seo_title, description: m?.meta_description, alternates: { canonical: m?.canonical } };
})();

const INSIDE = [
  { title: "Disciplines", text: "“Four disciplines. One accountable partner.” — the services presented as one accountable offer, so a client sees who owns the whole job." },
  { title: "Sectors", text: "“Built for the places where power matters most.” — sector pages that speak to each market in its own terms." },
  { title: "Storage systems", text: "“Store it now. Dispatch it when it counts.” — energy-storage systems explained around when the power is needed, not just how it is stored." },
  { title: "Selected work", text: "“Selected work across three continents.” — project proof at infrastructure scale, presented with the confidence the sector expects." },
  { title: "Platform", text: "“One platform runs every asset.” — the monitoring and control platform given its own moment, because software is part of the offer now." },
  { title: "Enquiry flow", text: "“Let’s build infrastructure for what’s next.” — a serious enquiry form for serious projects, closing the page with a clear next step." },
];

export default function TemplatesElectricalPage() {
  const electrical = TEMPLATES.filter((t) => t.niche === "electrical");
  const arqvolt = electrical[0];
  return (
    <>
      <TwoColumnHero
        kicker="Templates · Electrical"
        title="Electrical templates"
        graphic={
          <Image
            src={arqvolt.image}
            alt="Solar panels under a bright sky — the Arqvolt power-infrastructure template preview"
            width={1200}
            height={800}
            sizes="(max-width: 1100px) 100vw, 45vw"
            style={{ width: "100%", height: "auto", borderRadius: 18, display: "block" }}
            priority
          />
        }
      >
        <p className="lede">
          <strong>Three electrical templates live, with more on the way.</strong>
        </p>
        <p className="plain-p">
          Arqvolt is a complete website for an energy-storage and
          power-infrastructure company: disciplines, sectors, storage
          systems, selected work and the platform that runs every asset.
          Electrical is its counterpart for the trade itself — licensed
          master electricians with services, reviews, process and a written
          guarantee on every job. Halden Electric Co. is the residential
          specialist — a circuit-directory hero, panel upgrades, EV
          chargers, lighting and rewiring, with written estimates and every
          circuit labeled before the crew leaves. Power that doesn&apos;t
          blink at infrastructure scale, and careful work in people&apos;s
          homes. More electrical templates are coming to this niche.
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
            <h2>The electrical templates</h2>
            <p className="plain-p">
              Three templates live in this niche today — Arqvolt,
              Electrical and Halden Electric Co. Complete, working sites
              you can walk through before you commit, with more electrical
              templates on the way.
            </p>
          </Reveal>
          <Stagger className="card-grid">
            {electrical.map((t) => (
              <TemplateCard key={t.slug} t={t} />
            ))}
          </Stagger>

          <Reveal>
            <h2 style={{ marginTop: 56 }}>What&apos;s inside these templates</h2>
            <p className="plain-p">
              Everything an electrical or energy company needs to turn a
              visit into an enquiry — shown here through the Arqvolt
              template.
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
              Need a template for another electrical or energy business?
              Tell us the trade and we will build the next one around it.
            </p>
            <p>
              <Link className="btn" href="/contact">
                Request a template
              </Link>{" "}
              <Link className="btn ghost" href="/templates-barbershops">
                See the barbershop templates →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
