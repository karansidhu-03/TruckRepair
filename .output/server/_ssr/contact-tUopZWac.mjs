import { r as __toESM } from "../_runtime.mjs";
import { n as require_jsx_runtime, r as require_react } from "../_libs/react+tanstack__react-query.mjs";
import { a as Send, c as MapPin, g as CircleCheck, l as Mail, o as Phone } from "../_libs/lucide-react.mjs";
import { t as SERVICES } from "./services-CRJtNVkr.mjs";
import { n as objectType, r as stringType, t as literalType } from "../_libs/zod.mjs";
//#region node_modules/.nitro/vite/services/ssr/assets/contact-tUopZWac.js
var import_react = /* @__PURE__ */ __toESM(require_react());
var import_jsx_runtime = require_jsx_runtime();
var schema = objectType({
	name: stringType().trim().min(1, "Name is required").max(100),
	phone: stringType().trim().min(7, "Valid phone required").max(30),
	email: stringType().trim().email("Valid email required").max(255).optional().or(literalType("")),
	service: stringType().min(1, "Select a service"),
	location: stringType().trim().min(1, "Location is required").max(200),
	message: stringType().trim().max(1e3).optional().or(literalType(""))
});
function ContactPage() {
	const [submitted, setSubmitted] = (0, import_react.useState)(false);
	const [errors, setErrors] = (0, import_react.useState)({});
	const onSubmit = (e) => {
		e.preventDefault();
		const fd = new FormData(e.currentTarget);
		const data = Object.fromEntries(fd.entries());
		const result = schema.safeParse(data);
		if (!result.success) {
			const errs = {};
			for (const issue of result.error.issues) errs[String(issue.path[0])] = issue.message;
			setErrors(errs);
			return;
		}
		setErrors({});
		const { name, phone, email, service, location, message } = result.data;
		const subject = `Service Request: ${service} — ${name}`;
		const body = [
			`Name: ${name}`,
			`Phone: ${phone}`,
			`Email: ${email || "—"}`,
			`Service: ${service}`,
			`Location: ${location}`,
			"",
			`Details:`,
			message || "—"
		].join("\n");
		window.location.href = `mailto:arrepairsalberta@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
		setSubmitted(true);
	};
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)(import_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "bg-[var(--navy)] text-white",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x py-20 md:py-24",
			children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
					className: "text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety)]",
					children: "Contact"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h1", {
					className: "mt-2 text-4xl md:text-5xl max-w-3xl",
					children: "Need help now? Tell us where you are."
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-4 max-w-2xl text-white/80",
					children: "For urgent roadside assistance, call directly. For quotes or scheduled work, send a request and we'll be in touch fast."
				})
			]
		})
	}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("section", {
		className: "py-20",
		children: /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "container-x grid gap-12 lg:grid-cols-[2fr_1fr]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("h2", {
					className: "text-2xl text-[var(--navy)]",
					children: "Request Service"
				}),
				/* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
					className: "mt-2 text-sm text-muted-foreground",
					children: "Select what you need, tell us where you are, and we'll respond quickly."
				}),
				submitted ? /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
					className: "mt-8 rounded-xl border border-[var(--safety)] bg-[var(--safety)]/10 p-6 flex gap-3",
					children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(CircleCheck, { className: "h-6 w-6 text-[var(--safety-dark)] shrink-0" }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
						className: "font-bold text-[var(--navy)]",
						children: "Request prepared"
					}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("p", {
						className: "text-sm text-muted-foreground mt-1",
						children: [
							"Your email client should open with the request ready to send. For urgent issues, please call ",
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
								href: "tel:+18257604242",
								className: "font-bold text-[var(--navy)]",
								children: "(825) 760-4242"
							}),
							"."
						]
					})] })]
				}) : /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("form", {
					onSubmit,
					className: "mt-8 grid gap-5",
					noValidate: true,
					children: [
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Full Name",
							name: "name",
							error: errors.name
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "grid gap-5 sm:grid-cols-2",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Phone Number",
								name: "phone",
								type: "tel",
								error: errors.phone
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
								label: "Email (optional)",
								name: "email",
								type: "email",
								error: errors.email
							})]
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "service",
								className: "block text-sm font-semibold text-foreground mb-1.5",
								children: "Service Needed"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("select", {
								id: "service",
								name: "service",
								defaultValue: "",
								className: "w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--navy)]",
								children: [
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "",
										disabled: true,
										children: "Select a service…"
									}),
									SERVICES.map((s) => /* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: s.title,
										children: s.title
									}, s.slug)),
									/* @__PURE__ */ (0, import_jsx_runtime.jsx)("option", {
										value: "Other / Not sure",
										children: "Other / Not sure"
									})
								]
							}),
							errors.service && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-destructive",
								children: errors.service
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Field, {
							label: "Current Location",
							name: "location",
							placeholder: "e.g. Hwy 2 southbound near Airdrie, or 123 Industrial Way SE Calgary",
							error: errors.location
						}),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
								htmlFor: "message",
								className: "block text-sm font-semibold text-foreground mb-1.5",
								children: "What's going on? (optional)"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("textarea", {
								id: "message",
								name: "message",
								rows: 4,
								maxLength: 1e3,
								className: "w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--navy)]",
								placeholder: "Symptoms, truck/trailer make and year, anything we should know."
							}),
							errors.message && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
								className: "mt-1 text-xs text-destructive",
								children: errors.message
							})
						] }),
						/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
							className: "flex flex-wrap gap-3",
							children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("button", {
								type: "submit",
								className: "btn-safety",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Send, { className: "h-4 w-4" }), " Submit Request"]
							}), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+18257604242",
								className: "btn-primary",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-4 w-4" }), " Call Instead"]
							})]
						})
					]
				})
			] }), /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("aside", {
				className: "space-y-6",
				children: [
					/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
						className: "rounded-xl bg-[var(--navy)] text-white p-6",
						children: [
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "text-xs font-bold uppercase tracking-[0.2em] text-[var(--safety)]",
								children: "Urgent?"
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
								className: "mt-2 text-2xl font-extrabold",
								children: "Call us directly."
							}),
							/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("a", {
								href: "tel:+18257604242",
								className: "mt-4 btn-safety w-full",
								children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Phone, { className: "h-5 w-5" }), " (825) 760-4242"]
							})
						]
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoCard, {
						icon: Mail,
						title: "Email",
						children: /* @__PURE__ */ (0, import_jsx_runtime.jsx)("a", {
							href: "mailto:arrepairsalberta@gmail.com",
							className: "hover:text-[var(--safety-dark)] break-all",
							children: "arrepairsalberta@gmail.com"
						})
					}),
					/* @__PURE__ */ (0, import_jsx_runtime.jsx)(InfoCard, {
						icon: MapPin,
						title: "Service Area",
						children: "Calgary, Airdrie, Okotoks, Cochrane, Chestermere & Surrounding Areas."
					})
				]
			})]
		})
	})] });
}
function Field({ label, name, type = "text", placeholder, error }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", { children: [
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("label", {
			htmlFor: name,
			className: "block text-sm font-semibold text-foreground mb-1.5",
			children: label
		}),
		/* @__PURE__ */ (0, import_jsx_runtime.jsx)("input", {
			id: name,
			name,
			type,
			placeholder,
			maxLength: 255,
			className: "w-full rounded-md border border-input bg-white px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-[var(--navy)]"
		}),
		error && /* @__PURE__ */ (0, import_jsx_runtime.jsx)("p", {
			className: "mt-1 text-xs text-destructive",
			children: error
		})
	] });
}
function InfoCard({ icon: Icon, title, children }) {
	return /* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
		className: "rounded-xl border border-border bg-card p-6",
		children: [/* @__PURE__ */ (0, import_jsx_runtime.jsxs)("div", {
			className: "flex items-center gap-2 text-[var(--safety-dark)]",
			children: [/* @__PURE__ */ (0, import_jsx_runtime.jsx)(Icon, { className: "h-5 w-5" }), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
				className: "text-xs font-bold uppercase tracking-[0.2em]",
				children: title
			})]
		}), /* @__PURE__ */ (0, import_jsx_runtime.jsx)("div", {
			className: "mt-2 text-sm text-foreground/85",
			children
		})]
	});
}
//#endregion
export { ContactPage as component };
