import { createFileRoute, Link } from "@tanstack/react-router";
import { Phone, Check } from "lucide-react";
import { SERVICES } from "../lib/services";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services | A&R Truck & Trailer Repairs Ltd." },
      {
        name: "description",
        content:
          "Mobile truck repair, trailer repair, CVIP inspections, diagnostics, roadside assistance, and brake and suspension repair across Calgary & Area.",
      },
      {
        property: "og:title",
        content: "Mobile Truck & Trailer Repair Services",
      },
      {
        property: "og:description",
        content:
          "Six core services that keep commercial fleets moving across Calgary & Area.",
      },
    ],
  }),
  component: ServicesPage,
});

function ServicesPage() {
  return (
    <>
      {/* HEADER */}
      <section className="bg-[var(--navy)] text-white">
        <div className="container-x py-20 md:py-28">
          <div className="text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety)]">
            Services
          </div>
          <h1 className="mt-2 text-4xl md:text-5xl max-w-3xl font-extrabold leading-tight">
            What we fix — and how we get you back on the road.
          </h1>
          <p className="mt-4 max-w-2xl text-white/80 text-base md:text-lg leading-relaxed">
            Six core services delivered 100% on-site by an experienced mobile
            mechanic serving Calgary, Airdrie, Okotoks, Cochrane, Chestermere,
            and surrounding areas.
          </p>
        </div>
      </section>

      {/* CORE SERVICES LIST */}
      <section className="py-20 md:py-28 bg-[var(--surface-light,oklch(0.98_0_0))]">
        <div className="container-x space-y-16 md:space-y-24">
          {SERVICES.map((s, i) => {
            const Icon = s.icon;
            const isEven = i % 2 === 0;
            return (
              <div
                key={s.slug}
                id={s.slug}
                className="grid gap-8 lg:gap-16 lg:grid-cols-2 items-center bg-white p-6 md:p-10 rounded-2xl border border-slate-100 shadow-sm"
              >
                {/* Column 1: Title & Number Badge */}
                <div className={`${!isEven ? "lg:order-2" : ""} space-y-4`}>
                  <div className="flex items-center gap-4">
                    <div className="grid h-14 w-14 place-items-center rounded-xl bg-[var(--navy)] text-white shadow-md shrink-0">
                      <Icon className="h-7 w-7" />
                    </div>
                    <div>
                      <div className="text-xs font-bold uppercase tracking-[0.15em] text-[var(--safety-dark)]">
                        Service {String(i + 1).padStart(2, "0")}
                      </div>
                      <h2 className="text-2xl md:text-3xl font-extrabold text-[var(--navy)] mt-0.5">
                        {s.title}
                      </h2>
                    </div>
                  </div>
                </div>

                {/* Column 2: Description & Action */}
                <div
                  className={`${!isEven ? "lg:order-1" : ""} flex flex-col items-start justify-between h-full`}
                >
                  <p className="text-base text-slate-700 leading-relaxed md:text-lg">
                    {s.description}
                  </p>
                  <a
                    href="tel:+18257604242"
                    className="btn-safety mt-6 inline-flex items-center gap-2 px-5 py-2.5 !text-sm font-bold shadow-sm transition-transform active:scale-95"
                  >
                    <Phone className="h-4 w-4" /> Request this service
                  </a>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* BOTTOM HELP BANNER */}
      <section className="bg-[var(--surface)] py-20 border-t border-slate-100">
        <div className="container-x text-center max-w-2xl">
          <h2 className="text-3xl font-extrabold text-[var(--navy)]">
            Not sure what you need?
          </h2>
          <p className="mt-3 text-slate-600 leading-relaxed">
            Call us and describe what's going on. We'll tell you straight
            whether it's a roadside fix, a tow, or something we can diagnose
            on-site.
          </p>
          <ul className="mt-8 grid sm:grid-cols-2 gap-3 text-left">
            {[
              "Honest assessments",
              "Clear pricing",
              "Compliant CVIP work",
              "Direct mechanic line",
            ].map((t) => (
              <li
                key={t}
                className="flex items-center gap-3 text-sm bg-white border border-slate-200/60 rounded-xl px-4 py-3.5 shadow-sm"
              >
                <Check className="h-4 w-4 text-[var(--safety-dark)] shrink-0" />
                <span className="font-semibold text-slate-800">{t}</span>
              </li>
            ))}
          </ul>
          <div className="mt-10 flex flex-wrap gap-4 justify-center">
            <a
              href="tel:+18257604242"
              className="btn-primary px-6 py-3 font-bold shadow-md"
            >
              <Phone className="h-4 w-4" /> (825) 760-4242
            </a>
            <Link
              to="/contact"
              className="btn-outline px-6 py-3 font-semibold border-slate-300 hover:bg-slate-50"
            >
              Send a Message
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
