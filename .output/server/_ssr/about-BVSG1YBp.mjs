import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as MapPin, i as ShieldCheck, m as Clock, n as Wrench, o as Phone, r as Truck } from "../_libs/lucide-react.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/about-BVSG1YBp.js
var import_jsx_runtime = require_jsx_runtime();
var repair_detail_default = "/assets/repair-detail-DBVGZsB3.jpg";
var AREAS = [
	"Calgary",
	"Airdrie",
	"Okotoks",
	"Cochrane",
	"Chestermere",
	"Surrounding Areas"
];
function AboutPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-[var(--navy)] text-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x py-20 md:py-28 grid gap-10 lg:grid-cols-2 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety)]",
						children: "About Us"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-4xl md:text-5xl",
						children: "Built around uptime, honesty, and on-site service."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-white/80 leading-relaxed",
						children: "A&R Truck & Trailer Repairs Ltd. is a mobile commercial vehicle repair company based in Calgary, Alberta. We focus on one thing: getting working trucks back to working — fast, safely, and right where they sit."
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: repair_detail_default,
					alt: "Mechanic servicing commercial truck brake assembly",
					width: 1200,
					height: 900,
					loading: "lazy",
					className: "rounded-xl w-full h-auto object-cover shadow-2xl"
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-x grid gap-10 md:grid-cols-3",
				children: [
					{
						icon: Wrench,
						t: "Mobile-first",
						d: "Our shop rolls to your yard, job site, or the shoulder of the highway. Most repairs that would mean a tow can be done on-site."
					},
					{
						icon: ShieldCheck,
						t: "CVIP compliant",
						d: "We perform Commercial Vehicle Inspection Program inspections and walk you through anything that needs attention."
					},
					{
						icon: Clock,
						t: "Built for uptime",
						d: "A trailer out of service is a load that isn't moving. We work fast because we know what downtime costs you."
					}
				].map(({ icon: Icon, t, d }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "rounded-xl border border-border p-7 bg-card",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "grid h-12 w-12 place-items-center rounded-lg bg-[var(--safety)] text-[oklch(0.15_0.04_260)]",
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6" })
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
							className: "mt-4 text-lg text-[var(--navy)]",
							children: t
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-2 text-sm text-muted-foreground leading-relaxed",
							children: d
						})
					]
				}, t))
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-[var(--surface)] py-20",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "flex items-center gap-3 text-[var(--safety-dark)]",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(MapPin, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "text-xs font-bold uppercase tracking-[0.2em]",
							children: "Service Area"
						})]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-3xl md:text-4xl text-[var(--navy)] max-w-2xl",
						children: "Proudly serving Calgary & Area."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-muted-foreground max-w-2xl",
						children: "Wherever your truck or trailer goes down in the greater Calgary region, we're ready to roll out to you."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: AREAS.map((a) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full bg-white border border-border px-4 py-2 text-sm font-semibold text-[var(--navy)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Truck, { className: "h-4 w-4 text-[var(--safety-dark)]" }), a]
						}, a))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+18257604242",
							className: "btn-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " (825) 760-4242"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "btn-outline",
							children: "Request a Quote"
						})]
					})
				]
			})
		})
	] });
}
//#endregion
export { AboutPage as component };
