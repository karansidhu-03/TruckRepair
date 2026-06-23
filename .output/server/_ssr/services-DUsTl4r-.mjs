import { n as require_jsx_runtime } from "../_libs/react+tanstack__react-query.mjs";
import { h as Link } from "../_libs/@tanstack/react-router+[...].mjs";
import { _ as Check, o as Phone } from "../_libs/lucide-react.mjs";
import { t as SERVICES } from "./services-CRJtNVkr.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/services-DUsTl4r-.js
var import_jsx_runtime = require_jsx_runtime();
function ServicesPage() {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-[var(--navy)] text-white",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x py-20 md:py-28",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety)]",
						children: "Services"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
						className: "mt-2 text-4xl md:text-5xl max-w-3xl font-extrabold leading-tight",
						children: "What we fix — and how we get you back on the road."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-4 max-w-2xl text-white/80 text-base md:text-lg leading-relaxed",
						children: "Six core services delivered 100% on-site by an experienced mobile mechanic serving Calgary, Airdrie, Okotoks, Cochrane, Chestermere, and surrounding areas."
					})
				]
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "py-20 md:py-28 bg-[var(--surface-light,oklch(0.98_0_0))]",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "container-x space-y-16 md:space-y-24",
				children: SERVICES.map((s, i) => {
					const Icon = s.icon;
					const isEven = i % 2 === 0;
					return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						id: s.slug,
						className: "grid gap-8 lg:gap-16 lg:grid-cols-2 items-center bg-white p-6 md:p-10 rounded-2xl border border-slate-100 shadow-sm",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
							className: `${!isEven ? "lg:order-2" : ""} space-y-4`,
							children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
								className: "flex items-center gap-4",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
									className: "grid h-14 w-14 place-items-center rounded-xl bg-[var(--navy)] text-white shadow-md shrink-0",
									children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-7 w-7" })
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
									className: "text-xs font-bold uppercase tracking-[0.15em] text-[var(--safety-dark)]",
									children: ["Service ", String(i + 1).padStart(2, "0")]
								}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
									className: "text-2xl md:text-3xl font-extrabold text-[var(--navy)] mt-0.5",
									children: s.title
								})] })]
							})
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: `${!isEven ? "lg:order-1" : ""} flex flex-col items-start justify-between h-full`,
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "text-base text-slate-700 leading-relaxed md:text-lg",
								children: s.description
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+18257604242",
								className: "btn-safety mt-6 inline-flex items-center gap-2 px-5 py-2.5 !text-sm font-bold shadow-sm transition-transform active:scale-95",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Request this service"]
							})]
						})]
					}, s.slug);
				})
			})
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
			className: "bg-[var(--surface)] py-20 border-t border-slate-100",
			children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
				className: "container-x text-center max-w-2xl",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
						className: "text-3xl font-extrabold text-[var(--navy)]",
						children: "Not sure what you need?"
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
						className: "mt-3 text-slate-600 leading-relaxed",
						children: "Call us and describe what's going on. We'll tell you straight whether it's a roadside fix, a tow, or something we can diagnose on-site."
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)("ul", {
						className: "mt-8 grid sm:grid-cols-2 gap-3 text-left",
						children: [
							"Honest assessments",
							"Clear pricing",
							"Compliant CVIP work",
							"Direct mechanic line"
						].map((t) => /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("li", {
							className: "flex items-center gap-3 text-sm bg-white border border-slate-200/60 rounded-xl px-4 py-3.5 shadow-sm",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Check, { className: "h-4 w-4 text-[var(--safety-dark)] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("span", {
								className: "font-semibold text-slate-800",
								children: t
							})]
						}, t))
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "mt-10 flex flex-wrap gap-4 justify-center",
						children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
							href: "tel:+18257604242",
							className: "btn-primary px-6 py-3 font-bold shadow-md",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " (825) 760-4242"]
						}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Link, {
							to: "/contact",
							className: "btn-outline px-6 py-3 font-semibold border-slate-300 hover:bg-slate-50",
							children: "Send a Message"
						})]
					})
				]
			})
		})
	] });
}
//#endregion
export { ServicesPage as component };
