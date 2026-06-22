import { createFileRoute, Link } from "@tanstack/react-router";
import {
  Phone,
  FileText,
  ShieldCheck,
  Clock,
  MapPin,
  ArrowRight,
} from "lucide-react";
import heroImg from "../assets/hero-truck.jpg";
import serviceImg from "../assets/mobile-service.jpg";
import { ServiceCard } from "../components/ServiceCard";
import { SERVICES } from "../lib/services";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "A&R Truck & Trailer Repairs Ltd. | On-Site Repair in Calgary" },
      {
        name: "description",
        content:
          "Mobile commercial truck and trailer repair serving Calgary & Area. 24/7 roadside assistance, CVIP inspections, diagnostics, brakes and suspension.",
      },
      { property: "og:title", content: "A&R Truck & Trailer Repairs Ltd." },
      {
        property: "og:description",
        content:
          "We bring the shop to you. Yard, job site, or shoulder of the highway.",
      },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      {/* HERO */}
      <section className="relative isolate overflow-hidden">
        <img
          src={heroImg}
          alt="Heavy-duty semi truck on the highway being serviced by a mobile mechanic"
          width={1920}
          height={1080}
          className="absolute inset-0 -z-10 h-full w-full object-cover"
        />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[oklch(0.15_0.06_260/0.92)] via-[oklch(0.18_0.06_260/0.75)] to-[oklch(0.18_0.06_260/0.35)]" />

        <div className="container-x py-24 md:py-36 text-white">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--safety)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[oklch(0.15_0.04_260)]">
            <span className="h-2 w-2 rounded-full bg-[oklch(0.15_0.04_260)] animate-pulse" />
            Dispatching Now · Calgary & Area
          </div>
          <h1 className="mt-5 max-w-3xl text-4xl md:text-6xl font-extrabold leading-[1.05]">
            On-Site Truck & Trailer Repair —
            <span className="text-[var(--safety)]"> Wherever You Need Us.</span>
          </h1>
          <p className="mt-5 max-w-2xl text-base md:text-lg text-white/85 leading-relaxed">
            We bring the shop to you. Yard, job site, or the shoulder of the
            highway — we get your rig back to work faster.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a href="tel:+18257604242" className="btn-safety text-base">
              <Phone className="h-5 w-5" /> Call Now · (825) 760-4242
            </a>
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2 rounded-lg bg-white/95 px-5 py-2.5 text-base font-semibold text-[var(--navy)] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[var(--safety)] hover:text-[oklch(0.15_0.04_260)] hover:scale-[1.02] hover:shadow-lg"
            >
              <FileText className="h-5 w-5" /> Request a Quote
            </Link>
          </div>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl">
            {[
              { icon: Clock, label: "Fast Dispatch" },
              { icon: ShieldCheck, label: "CVIP Certified" },
              { icon: MapPin, label: "Mobile to You" },
              { icon: Phone, label: "Direct Mechanic" },
            ].map(({ icon: Icon, label }) => (
              <div
                key={label}
                className="flex items-center gap-2 text-sm text-white/85"
              >
                <Icon className="h-5 w-5 text-[var(--safety)] shrink-0" />
                <span className="font-semibold">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* VALUE PROP BANNER */}
      <section className="bg-[var(--safety)] text-[oklch(0.15_0.04_260)]">
        <div className="container-x py-5 flex flex-col md:flex-row items-center justify-center gap-3 text-center">
          <ShieldCheck className="h-6 w-6 shrink-0" />
          <p className="font-display font-extrabold text-base md:text-lg tracking-tight">
            Every job is done 100% on-site — yard, job site, or the shoulder of
            the highway.
          </p>
        </div>
      </section>

      {/* SERVICES */}
      <section id="services" className="py-20 md:py-28 bg-[var(--surface)]">
        <div className="container-x">
          <div className="max-w-2xl">
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety-dark)]">
              What We Fix
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl text-[var(--navy)]">
              Heavy-duty repair, delivered to your location.
            </h2>
            <p className="mt-3 text-muted-foreground">
              Six core services that keep commercial fleets moving across
              Calgary and the surrounding region.
            </p>
          </div>

          <div className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SERVICES.map((s) => (
              <ServiceCard
                key={s.slug}
                icon={s.icon}
                title={s.title}
                description={s.description}
              />
            ))}
          </div>

          <div className="mt-10">
            <Link
              to="/services"
              className="inline-flex items-center gap-2 font-bold text-[var(--navy)] hover:text-[var(--safety-dark)]"
            >
              View full service details <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* SPLIT FEATURE */}
      <section className="py-20 md:py-28">
        <div className="container-x grid gap-10 lg:grid-cols-2 items-center">
          <div>
            <div className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety-dark)]">
              Why A&amp;R
            </div>
            <h2 className="mt-2 text-3xl md:text-4xl text-[var(--navy)]">
              A tow and a wait costs more than a repair.
            </h2>
            <p className="mt-4 text-muted-foreground leading-relaxed">
              Our mobile units are equipped to handle the majority of mechanical
              repairs right where your truck sits. That means no tow bills, no
              shop queues, and your driver back on the road in hours — not days.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Direct line to a working mechanic — not a dispatcher.",
                "Honest diagnostics, clear quotes before we turn a wrench.",
                "Compliant CVIP work that keeps you legally on the road.",
              ].map((t) => (
                <li key={t} className="flex gap-3 text-sm">
                  <span className="mt-1 h-2 w-2 rounded-full bg-[var(--safety)] shrink-0" />
                  <span className="text-foreground/90">{t}</span>
                </li>
              ))}
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="tel:+18257604242" className="btn-primary">
                <Phone className="h-4 w-4" /> Speak to a Mechanic
              </a>
              <Link to="/about" className="btn-outline">
                Learn More
              </Link>
            </div>
          </div>
          <div className="relative">
            <img
              src={serviceImg}
              alt="A&R mobile service truck assisting a commercial vehicle on the highway"
              width={1600}
              height={1000}
              loading="lazy"
              className="rounded-xl shadow-2xl w-full h-auto object-cover"
            />
            <div className="hidden md:block absolute -bottom-6 -left-6 bg-[var(--safety)] text-[oklch(0.15_0.04_260)] rounded-xl p-5 shadow-xl max-w-xs">
              <div className="font-display text-3xl font-extrabold leading-none">
                24/7
              </div>
              <div className="mt-1 text-sm font-semibold">
                Roadside dispatch across Calgary & Area
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA STRIP */}
      <section className="bg-[var(--navy)] text-white">
        <div className="container-x py-14 grid gap-6 md:grid-cols-[1fr_auto] items-center">
          <div>
            <h2 className="text-2xl md:text-3xl">
              Down on the side of the highway right now?
            </h2>
            <p className="mt-2 text-white/75">
              We'll head your way and get you moving again safely.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a href="tel:+18257604242" className="btn-safety">
              <Phone className="h-5 w-5" /> Call (825) 760-4242
            </a>
            <Link
              to="/contact"
              className="btn-outline border-white text-white hover:bg-white hover:text-[var(--navy)]"
            >
              Request Help
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
