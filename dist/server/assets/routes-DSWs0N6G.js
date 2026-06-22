import { t as SERVICES } from "./services-CRJtNVkr.js";
import { Link } from "@tanstack/react-router";
import { Fragment, jsx, jsxs } from "react/jsx-runtime";
import { ArrowRight, Clock, FileText, MapPin, Phone, ShieldCheck } from "lucide-react";
//#region src/assets/hero-truck.jpg
var hero_truck_default = "/assets/hero-truck-CJmuur8c.jpg";
//#endregion
//#region src/assets/mobile-service.jpg
var mobile_service_default = "/assets/mobile-service-BCk0qPX0.jpg";
//#endregion
//#region src/components/ServiceCard.tsx
function ServiceCard({ icon: Icon, title, description }) {
	return /* @__PURE__ */ jsxs("div", {
		className: "group relative rounded-xl bg-card border border-border p-7 transition-all hover:border-[var(--navy)] hover:shadow-[0_18px_40px_-20px_rgba(15,23,42,0.25)]",
		children: [
			/* @__PURE__ */ jsx("div", {
				className: "grid h-12 w-12 place-items-center rounded-lg bg-[var(--navy)] text-white mb-5 group-hover:bg-[var(--safety)] group-hover:text-[oklch(0.15_0.04_260)] transition-colors",
				children: /* @__PURE__ */ jsx(Icon, { className: "h-6 w-6" })
			}),
			/* @__PURE__ */ jsx("h3", {
				className: "text-lg font-extrabold text-[var(--navy)] mb-2",
				children: title
			}),
			/* @__PURE__ */ jsx("p", {
				className: "text-sm text-muted-foreground leading-relaxed",
				children: description
			}),
			/* @__PURE__ */ jsx("div", { className: "absolute left-0 top-0 h-1 w-12 rounded-tl-xl bg-[var(--safety)] opacity-0 group-hover:opacity-100 transition-opacity" })
		]
	});
}
//#endregion
//#region src/routes/index.tsx?tsr-split=component
function Index() {
	return /* @__PURE__ */ jsxs(Fragment, { children: [
		/* @__PURE__ */ jsxs("section", {
			className: "relative isolate overflow-hidden",
			children: [
				/* @__PURE__ */ jsx("img", {
					src: hero_truck_default,
					alt: "Heavy-duty semi truck on the highway being serviced by a mobile mechanic",
					width: 1920,
					height: 1080,
					className: "absolute inset-0 -z-10 h-full w-full object-cover"
				}),
				/* @__PURE__ */ jsx("div", { className: "absolute inset-0 -z-10 bg-gradient-to-r from-[oklch(0.15_0.06_260/0.92)] via-[oklch(0.18_0.06_260/0.75)] to-[oklch(0.18_0.06_260/0.35)]" }),
				/* @__PURE__ */ jsxs("div", {
					className: "container-x py-24 md:py-36 text-white",
					children: [
						/* @__PURE__ */ jsxs("div", {
							className: "inline-flex items-center gap-2 rounded-full bg-[var(--safety)] px-4 py-1.5 text-xs font-bold uppercase tracking-wider text-[oklch(0.15_0.04_260)]",
							children: [/* @__PURE__ */ jsx("span", { className: "h-2 w-2 rounded-full bg-[oklch(0.15_0.04_260)] animate-pulse" }), "Dispatching Now · Calgary & Area"]
						}),
						/* @__PURE__ */ jsxs("h1", {
							className: "mt-5 max-w-3xl text-4xl md:text-6xl font-extrabold leading-[1.05]",
							children: ["On-Site Truck & Trailer Repair —", /* @__PURE__ */ jsx("span", {
								className: "text-[var(--safety)]",
								children: " Wherever You Need Us."
							})]
						}),
						/* @__PURE__ */ jsx("p", {
							className: "mt-5 max-w-2xl text-base md:text-lg text-white/85 leading-relaxed",
							children: "We bring the shop to you. Yard, job site, or the shoulder of the highway — we get your rig back to work faster."
						}),
						/* @__PURE__ */ jsxs("div", {
							className: "mt-8 flex flex-wrap gap-3",
							children: [/* @__PURE__ */ jsxs("a", {
								href: "tel:+18257604242",
								className: "btn-safety text-base",
								children: [/* @__PURE__ */ jsx(Phone, { className: "h-5 w-5" }), " Call Now · (825) 760-4242"]
							}), /* @__PURE__ */ jsxs(Link, {
								to: "/contact",
								className: "btn-outline border-white text-white hover:bg-white hover:text-[var(--navy)]",
								children: [/* @__PURE__ */ jsx(FileText, { className: "h-5 w-5" }), " Request a Quote"]
							})]
						}),
						/* @__PURE__ */ jsx("div", {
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
							].map(({ icon: Icon, label }) => /* @__PURE__ */ jsxs("div", {
								className: "flex items-center gap-2 text-sm text-white/85",
								children: [/* @__PURE__ */ jsx(Icon, { className: "h-5 w-5 text-[var(--safety)] shrink-0" }), /* @__PURE__ */ jsx("span", {
									className: "font-semibold",
									children: label
								})]
							}, label))
						})
					]
				})
			]
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-[var(--safety)] text-[oklch(0.15_0.04_260)]",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x py-5 flex flex-col md:flex-row items-center justify-center gap-3 text-center",
				children: [/* @__PURE__ */ jsx(ShieldCheck, { className: "h-6 w-6 shrink-0" }), /* @__PURE__ */ jsx("p", {
					className: "font-display font-extrabold text-base md:text-lg tracking-tight",
					children: "Every job is done 100% on-site — yard, job site, or the shoulder of the highway."
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			id: "services",
			className: "py-20 md:py-28 bg-[var(--surface)]",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x",
				children: [
					/* @__PURE__ */ jsxs("div", {
						className: "max-w-2xl",
						children: [
							/* @__PURE__ */ jsx("div", {
								className: "text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety-dark)]",
								children: "What We Fix"
							}),
							/* @__PURE__ */ jsx("h2", {
								className: "mt-2 text-3xl md:text-4xl text-[var(--navy)]",
								children: "Heavy-duty repair, delivered to your location."
							}),
							/* @__PURE__ */ jsx("p", {
								className: "mt-3 text-muted-foreground",
								children: "Six core services that keep commercial fleets moving across Calgary and the surrounding region."
							})
						]
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3",
						children: SERVICES.map((s) => /* @__PURE__ */ jsx(ServiceCard, {
							icon: s.icon,
							title: s.title,
							description: s.description
						}, s.slug))
					}),
					/* @__PURE__ */ jsx("div", {
						className: "mt-10",
						children: /* @__PURE__ */ jsxs(Link, {
							to: "/services",
							className: "inline-flex items-center gap-2 font-bold text-[var(--navy)] hover:text-[var(--safety-dark)]",
							children: ["View full service details ", /* @__PURE__ */ jsx(ArrowRight, { className: "h-4 w-4" })]
						})
					})
				]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "py-20 md:py-28",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x grid gap-10 lg:grid-cols-2 items-center",
				children: [/* @__PURE__ */ jsxs("div", { children: [
					/* @__PURE__ */ jsx("div", {
						className: "text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety-dark)]",
						children: "Why A&R"
					}),
					/* @__PURE__ */ jsx("h2", {
						className: "mt-2 text-3xl md:text-4xl text-[var(--navy)]",
						children: "A tow and a wait costs more than a repair."
					}),
					/* @__PURE__ */ jsx("p", {
						className: "mt-4 text-muted-foreground leading-relaxed",
						children: "Our mobile units are equipped to handle the majority of mechanical repairs right where your truck sits. That means no tow bills, no shop queues, and your driver back on the road in hours — not days."
					}),
					/* @__PURE__ */ jsx("ul", {
						className: "mt-6 space-y-3",
						children: [
							"Direct line to a working mechanic — not a dispatcher.",
							"Honest diagnostics, clear quotes before we turn a wrench.",
							"Compliant CVIP work that keeps you legally on the road."
						].map((t) => /* @__PURE__ */ jsxs("li", {
							className: "flex gap-3 text-sm",
							children: [/* @__PURE__ */ jsx("span", { className: "mt-1 h-2 w-2 rounded-full bg-[var(--safety)] shrink-0" }), /* @__PURE__ */ jsx("span", {
								className: "text-foreground/90",
								children: t
							})]
						}, t))
					}),
					/* @__PURE__ */ jsxs("div", {
						className: "mt-8 flex flex-wrap gap-3",
						children: [/* @__PURE__ */ jsxs("a", {
							href: "tel:+18257604242",
							className: "btn-primary",
							children: [/* @__PURE__ */ jsx(Phone, { className: "h-4 w-4" }), " Speak to a Mechanic"]
						}), /* @__PURE__ */ jsx(Link, {
							to: "/about",
							className: "btn-outline",
							children: "Learn More"
						})]
					})
				] }), /* @__PURE__ */ jsxs("div", {
					className: "relative",
					children: [/* @__PURE__ */ jsx("img", {
						src: mobile_service_default,
						alt: "A&R mobile service truck assisting a commercial vehicle on the highway",
						width: 1600,
						height: 1e3,
						loading: "lazy",
						className: "rounded-xl shadow-2xl w-full h-auto object-cover"
					}), /* @__PURE__ */ jsxs("div", {
						className: "hidden md:block absolute -bottom-6 -left-6 bg-[var(--safety)] text-[oklch(0.15_0.04_260)] rounded-xl p-5 shadow-xl max-w-xs",
						children: [/* @__PURE__ */ jsx("div", {
							className: "font-display text-3xl font-extrabold leading-none",
							children: "24/7"
						}), /* @__PURE__ */ jsx("div", {
							className: "mt-1 text-sm font-semibold",
							children: "Roadside dispatch across Calgary & Area"
						})]
					})]
				})]
			})
		}),
		/* @__PURE__ */ jsx("section", {
			className: "bg-[var(--navy)] text-white",
			children: /* @__PURE__ */ jsxs("div", {
				className: "container-x py-14 grid gap-6 md:grid-cols-[1fr_auto] items-center",
				children: [/* @__PURE__ */ jsxs("div", { children: [/* @__PURE__ */ jsx("h2", {
					className: "text-2xl md:text-3xl",
					children: "Down on the side of the highway right now?"
				}), /* @__PURE__ */ jsx("p", {
					className: "mt-2 text-white/75",
					children: "We'll head your way and get you moving again safely."
				})] }), /* @__PURE__ */ jsxs("div", {
					className: "flex flex-wrap gap-3",
					children: [/* @__PURE__ */ jsxs("a", {
						href: "tel:+18257604242",
						className: "btn-safety",
						children: [/* @__PURE__ */ jsx(Phone, { className: "h-5 w-5" }), " Call (825) 760-4242"]
					}), /* @__PURE__ */ jsx(Link, {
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
