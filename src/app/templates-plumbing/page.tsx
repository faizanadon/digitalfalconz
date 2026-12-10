import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, TwoColumnHero, Stagger } from "@/components/Motion";
import { metaFor } from "@/data/site";
import { TEMPLATES } from "@/data/templates";
import TemplateCard from "@/components/TemplateCard";

export const metadata: Metadata = (() => {
  const m = metaFor("/templates-plumbing");
  return { title: m?.seo_title, description: m?.meta_description, alternates: { canonical: m?.canonical } };
})();

const INSIDE = [
  { title: "Four trades", text: "“Four trades. One number.” — plumbing, heating and electrical under one licensed crew, so a homeowner saves one number for the whole house." },
  { title: "Upfront pricing", text: "“You know the price before we pick up a tool.” — the price agreed before the work starts, answering the first question every customer asks." },
  { title: "Price estimator", text: "“A price range in four taps.” — a quick estimator that turns a vague worry into a ballpark figure and a booked visit." },
  { title: "The team", text: "“The people at your door.” — the crew introduced by name and face, because trust is the product in home services." },
  { title: "Before / after", text: "“Same cabinet, two hours apart.” — before-and-after proof of real jobs, the most persuasive gallery a trade can show." },
  { title: "Reviews", text: "“What customers say” — reviews given their own section, closing the loop between the promise and the proof." },
];

export default function TemplatesPlumbingPage() {
  const plumbing = TEMPLATES.filter((t) => t.niche === "plumbing");
  const workline = plumbing[0];
  return (
    <>
      <TwoColumnHero
        kicker="Templates · Plumbing"
        title="Plumbing templates"
        graphic={
          <Image
            src={workline.image}
            alt="A plumber at work under a sink — the Workline plumbing template preview"
            width={1200}
            height={800}
            sizes="(max-width: 1100px) 100vw, 45vw"
            style={{ width: "100%", height: "auto", borderRadius: 18, display: "block" }}
            priority
          />
        }
      >
        <p className="lede">
          <strong>Three plumbing templates live, with more on the way.</strong>
        </p>
        <p className="plain-p">
          Workline is a complete website for a plumbing, heating and
          electrical company — four trades under one number, fixed
          properly and priced first. Plumbinx covers plumbing services
          and home maintenance with flexible pricing plans and recent
          projects. Fixwell Plumbing is the 24/7 emergency plumber:
          fixed prices before work starts, at your door within the hour.
          More plumbing templates are coming to this niche.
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
            <h2>The plumbing templates</h2>
            <p className="plain-p">
              Three templates live in this niche today — Workline,
              Plumbinx and Fixwell Plumbing. Complete, working sites you
              can walk through before you commit, with more plumbing
              templates on the way.
            </p>
          </Reveal>
          <Stagger className="card-grid">
            {plumbing.map((t) => (
              <TemplateCard key={t.slug} t={t} />
            ))}
          </Stagger>

          <Reveal>
            <h2 style={{ marginTop: 56 }}>What&apos;s inside these templates</h2>
            <p className="plain-p">
              Everything a plumbing or home-services company needs to turn
              a visit into a booked job — shown here through the Workline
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
              Need a template for another plumbing or home-services
              business? Tell us the trade and we will build the next one
              around it.
            </p>
            <p>
              <Link className="btn" href="/contact">
                Request a template
              </Link>{" "}
              <Link className="btn ghost" href="/templates-electrical">
                See the electrical templates →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
