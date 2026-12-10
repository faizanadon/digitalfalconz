import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Reveal, TwoColumnHero, Stagger } from "@/components/Motion";
import { metaFor } from "@/data/site";
import { TEMPLATES } from "@/data/templates";
import TemplateCard from "@/components/TemplateCard";

export const metadata: Metadata = (() => {
  const m = metaFor("/templates-barbershops");
  return { title: m?.seo_title, description: m?.meta_description, alternates: { canonical: m?.canonical } };
})();

const INSIDE = [
  { title: "Services menu", text: "“Pick your weapon” — fades, tapers, beard work, line-ups and hot towel shaves, each with a price and a photo, so clients know exactly what they're booking." },
  { title: "The crew", text: "“Hands you can trust” — barber profiles with specialisms, years behind the chair and social handles, so clients can pick their barber before they arrive." },
  { title: "Gallery & lightbox", text: "“Proof, not promises” — a wall of real cuts that opens into a full-screen lightbox, letting the work sell the shop." },
  { title: "Booking flow", text: "“Your chair's waiting” — a step-by-step booking picker for service, barber, date and time, built to turn a scroll into a booked chair." },
  { title: "Reviews", text: "“Don't take our word for it” — client reviews in the shop's own voice, right where a first-time visitor needs the reassurance." },
  { title: "Visit section", text: "Address, opening hours and a map link for the Northern Quarter shop — everything a walk-in needs to find the door." },
];

export default function TemplatesBarbershopsPage() {
  const barbershops = TEMPLATES.filter((t) => t.niche === "barbershops");
  const fade = barbershops[0];
  return (
    <>
      <TwoColumnHero
        kicker="Templates · Barbershops"
        title="Barbershop templates"
        graphic={
          <Image
            src={fade.image}
            alt="A barber at work on a client's cut — the Fade & Fury barbershop template preview"
            width={1200}
            height={800}
            sizes="(max-width: 1100px) 100vw, 45vw"
            style={{ width: "100%", height: "auto", borderRadius: 18, display: "block" }}
            priority
          />
        }
      >
        <p className="lede">
          <strong>Five barbershop templates with real shop energy.</strong>
        </p>
        <p className="plain-p">
          Fade &amp; Fury is a complete website for a premium barbershop in
          Manchester&apos;s Northern Quarter: fades, tapers, beard work,
          line-ups and hot towel shaves, with a services menu, the crew, a
          gallery, reviews and a booking flow. Dark, confident and built
          around real barbershop photography — real cuts, real people.
          Taper Barbers is its Brooklyn counterpart: skin fades, scissor
          cuts and hot towel shaves with chair booking — forty-five minutes,
          no rush. Street Barber is the classic corner shop: six chairs,
          walk-ins welcome, sharp cuts and no nonsense. Stropwell is the
          refined Clerkenwell grooming house: precision in every cut,
          character in every detail. Duckbutt is the Reykjavík shop on
          Laugavegur: four chairs, one sink and no rush.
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
            <h2>The barbershop templates</h2>
            <p className="plain-p">
              Five templates live in this niche today — Fade &amp; Fury,
              Taper Barbers, Street Barber, Stropwell and Duckbutt. Complete, working
              sites you can walk through before you commit.
            </p>
          </Reveal>
          <Stagger className="card-grid">
            {barbershops.map((t) => (
              <TemplateCard key={t.slug} t={t} />
            ))}
          </Stagger>

          <Reveal>
            <h2 style={{ marginTop: 56 }}>What&apos;s inside the Fade &amp; Fury template</h2>
            <p className="plain-p">
              Everything a barbershop needs to turn a visit into a booking.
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
              Need a template for another grooming or local-services business?
              Tell us the trade and we will build the next one around it.
            </p>
            <p>
              <Link className="btn" href="/contact">
                Request a template
              </Link>{" "}
              <Link className="btn ghost" href="/templates-retreats">
                See the retreat templates →
              </Link>
            </p>
          </Reveal>
        </div>
      </section>
    </>
  );
}
