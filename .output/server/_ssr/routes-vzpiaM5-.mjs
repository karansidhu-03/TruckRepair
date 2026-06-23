import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { c as MapPin, d as FileText, i as ShieldCheck, m as Clock, o as Phone, v as ArrowRight } from "../_libs/lucide-react.mjs";
import { t as SERVICES } from "./services-CRJtNVkr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/routes-vzpiaM5-.js
var import_jsx_runtime = require_jsx_runtime();
var hero_truck_default = "/assets/hero-truck-CJmuur8c.jpg";
var mobile_service_default = "/assets/mobile-service-BCk0qPX0.jpg";
function ServiceCard({ icon: Icon, title, description }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "group relative rounded-xl bg-card border border-border p-7 transition-all hover:border-[var(--navy)] hover:shadow-[0_18px_40px_-20px_rgba(15,23,42,0.25)]",
		children: [
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "grid h-12 w-12 place-items-center rounded-lg bg-[var(--navy)] text-white mb-5 group-hover:bg-[var(--safety)] group-hover:text-[oklch(0.15_0.04_260)] transition-colors",
				children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h3", {
				className: "text-lg font-extrabold text-[var(--navy)] mb-2",
				children: title
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
				className: "text-sm text-muted-foreground leading-relaxed",
				children: description
			}),
			/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute left-0 top-0 h-1 w-12 rounded-tl-xl bg-[var(--safety)] opacity-0 group-hover:opacity-100 transition-opacity" })
		]
	});
}
function Index() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("section", {
			className: "relative isolate overflow-hidden",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
					src: hero_truck_default,
					alt: "Heavy-duty semi truck on the highway being serviced by a mobile mechanic",
					width: 1920,
					height: 1080,
					className: "absolute inset-0 -z-10 h-full w-full object-cover"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", { className: "absolute inset-0 -z-10 bg-gradient-to-r from-[oklch(0.15_0.06_260/0.92)] via-[oklch(0.18_0.06_260/0.75)] to-[oklch(0.18_0.06_260/0.35)]" }),
				/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "container-x py-24 md:py-36 text-white",
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "inline-flex items-center gap-2 rounded-full bg-[var(--safety)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[oklch(0.15_0.04_260)]",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "h-2 w-2 rounded-full bg-[oklch(0.15_0.04_260)] animate-pulse" }), "Dispatching Now · Calgary & Area"]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("h1", {
							className: "mt-5 max-w-3xl text-4xl md:text-6xl font-extrabold leading-[1.05]",
							children: ["On-Site Truck & Trailer Repair —", /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-[var(--safety)]",
								children: " Wherever You Need Us."
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
							className: "mt-5 max-w-2xl text-base md:text-lg text-white/85 leading-relaxed",
							children: "We bring the shop to you. Yard, job site, or the shoulder of the highway — we get your rig back to work faster."
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+18257604242",
								className: "btn-safety text-base",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-5 w-5" }), " Call Now · (825) 760-4242"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
								to: "/contact",
								className: "inline-flex items-center justify-center gap-2 rounded-lg bg-white/95 px-5 py-2.5 text-base font-semibold text-[var(--navy)] shadow-md backdrop-blur-sm transition-all duration-200 hover:bg-[var(--safety)] hover:text-[oklch(0.15_0.04_260)] hover:scale-[1.02] hover:shadow-lg",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(FileText, { className: "h-5 w-5" }), " Request a Quote"]
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-12 grid grid-cols-2 sm:grid-cols-4 gap-6 max-w-3xl",
							children: [
								{
									icon: Clock,
									label: "Fast Dispatch"
								},
								{
									icon: ShieldCheck,
									label: "CVIP Certified"
								},
								{
									icon: MapPin,
									label: "Mobile to You"
								},
								{
									icon: Phone,
									label: "Direct Mechanic"
								}
							].map(({ icon: Icon, label }) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-2 text-sm text-white/85",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5 text-[var(--safety)] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
									className: "font-semibold",
									children: label
								})]
							}, label))
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-[var(--safety)] text-[oklch(0.15_0.04_260)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x py-5 flex flex-col md:flex-row items-center justify-center gap-3 text-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(ShieldCheck, { className: "h-6 w-6 shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "font-display font-extrabold text-base md:text-lg tracking-tight",
					children: "Every job is done 100% on-site — yard, job site, or the shoulder of the highway."
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			id: "services",
			className: "py-20 md:py-28 bg-[var(--surface)]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "max-w-2xl",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety-dark)]",
								children: "What We Fix"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
								className: "mt-2 text-3xl md:text-4xl text-[var(--navy)]",
								children: "Heavy-duty repair, delivered to your location."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-3 text-muted-foreground",
								children: "Six core services that keep commercial fleets moving across Calgary and the surrounding region."
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3",
						children: SERVICES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ServiceCard, {
							icon: s.icon,
							title: s.title,
							description: s.description
						}, s.slug))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "mt-10",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(Link, {
							to: "/services",
							className: "inline-flex items-center gap-2 font-bold text-[var(--navy)] hover:text-[var(--safety-dark)]",
							children: ["View full service details ", /* @__PURE__ */ (0, import_jsx_runtime.jsx)(ArrowRight, { className: "h-4 w-4" })]
						})
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-20 md:py-28",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x grid gap-10 lg:grid-cols-2 items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety-dark)]",
						children: "Why A&R"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "mt-2 text-3xl md:text-4xl text-[var(--navy)]",
						children: "A tow and a wait costs more than a repair."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 text-muted-foreground leading-relaxed",
						children: "Our mobile units are equipped to handle the majority of mechanical repairs right where your truck sits. That means no tow bills, no shop queues, and your driver back on the road in hours — not days."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-6 space-y-3",
						children: [
							"Direct line to a working mechanic — not a dispatcher.",
							"Honest diagnostics, clear quotes before we turn a wrench.",
							"Compliant CVIP work that keeps you legally on the road."
						].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex gap-3 text-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", { className: "mt-1 h-2 w-2 rounded-full bg-[var(--safety)] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "text-foreground/90",
								children: t
							})]
						}, t))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+18257604242",
							className: "btn-primary",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Speak to a Mechanic"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/about",
							className: "btn-outline",
							children: "Learn More"
						})]
					})
				] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "relative",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("img", {
						src: mobile_service_default,
						alt: "A&R mobile service truck assisting a commercial vehicle on the highway",
						width: 1600,
						height: 1e3,
						loading: "lazy",
						className: "rounded-xl shadow-2xl w-full h-auto object-cover"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "hidden md:block absolute -bottom-6 -left-6 bg-[var(--safety)] text-[oklch(0.15_0.04_260)] rounded-xl p-5 shadow-xl max-w-xs",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "font-display text-3xl font-extrabold leading-none",
							children: "24/7"
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: "mt-1 text-sm font-semibold",
							children: "Roadside dispatch across Calgary & Area"
						})]
					})]
				})]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-[var(--navy)] text-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x py-14 grid gap-6 md:grid-cols-[1fr_auto] items-center",
				children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl md:text-3xl",
					children: "Down on the side of the highway right now?"
				}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-white/75",
					children: "We'll head your way and get you moving again safely."
				})] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
						href: "tel:+18257604242",
						className: "btn-safety",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-5 w-5" }), " Call (825) 760-4242"]
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
						to: "/contact",
						className: "btn-outline border-white text-white hover:bg-white hover:text-[var(--navy)]",
						children: "Request Help"
					})]
				})]
			})
		})
	] });
}
//#endregion
export { Index as component };
