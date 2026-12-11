import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { At as t, Ci as n, Rr as r, mn as i, pn as a, vi as o } from "./admin-startup-DR7ZXM3e.js";
import { n as s } from "./SettingsControlField-CL0IeLpX.js";
import { t as c } from "./external-link-CtRkXIsR.js";
import { n as l, t as u } from "./alert-BelJghOW.js";
import { a as d, n as f, o as p, r as m, t as h } from "./card-5DcDrWND.js";
//#region src/lib/global-settings-api.ts
var g = /* @__PURE__ */ e(n(), 1), _ = "mapsvg:license-changed";
function v(e, t) {
	let n = window.mapsvgReactAdminParams;
	n && (n.license = {
		hasCode: !!e,
		maskedKey: e,
		currentDomain: n.license?.currentDomain ?? "",
		ok: !!e,
		message: "",
		code: "",
		warning: t?.warning ?? "",
		warningCode: t?.warningCode ?? "",
		domainsUsed: t?.domainsUsed ?? null,
		domainsMax: t?.domainsMax ?? null
	}, n.ai = {
		...n.ai,
		configured: !!e,
		openaiConfigured: !!e
	}, window.dispatchEvent?.(new Event(_)));
}
var y = class extends Error {
	status;
	payload;
	constructor(e, t, n) {
		super(e), this.name = "MapSVGApiError", this.status = t, this.payload = n;
	}
};
function b() {
	let e = i();
	return {
		base: e.apiUrl.replace(/\/?$/, ""),
		nonce: e.nonce
	};
}
function x(e, t) {
	if (!e) return t;
	if (typeof e.error == "string" && e.error) return e.error;
	if (typeof e.message == "string" && e.message) return e.message;
	let n = e.data;
	if (n && typeof n == "object") {
		let e = n;
		if (typeof e.error == "string" && e.error) return e.error;
		if (typeof e.message == "string" && e.message) return e.message;
	}
	return t;
}
async function S(e, t = {}) {
	let { base: n, nonce: r } = b(), i = e.startsWith("/") ? e : `/${e}`, o = new Headers(t.headers);
	o.set("Accept", "application/json"), o.set("X-WP-Nonce", r), t.body != null && !o.has("Content-Type") && o.set("Content-Type", "application/json");
	let s = await a(`${n}${i}`, {
		...t,
		headers: o,
		credentials: "same-origin"
	}), c = await s.json().catch(() => null);
	if (!s.ok) throw new y(x(c, `API ${s.status}: ${e}`), s.status, c);
	return c;
}
function C(e) {
	let t = Array.isArray(e) ? e.map((e) => String(e)) : typeof e == "string" ? e.split(",") : [];
	return [...new Set(t.map((e) => e.trim()).filter(Boolean))];
}
function w(e) {
	let t = e.trim();
	if (!t) return "";
	let n = t.match(/^(?:[^-]+-){3}([^-]+)$/);
	return n ? `****-****-****-${n[1]}` : t.length <= 4 ? "*".repeat(t.length) : `${"*".repeat(t.length - 4)}${t.slice(-4)}`;
}
function T(e, t) {
	let n = t.token?.trim();
	if (!n) return "";
	let r = e.replace(/\/$/, "");
	return t.accessRights.wp ? `${r}/_mapsvg/login?key=${encodeURIComponent(n)}` : t.accessRights.logs ? `${r}/_mapsvg/logs?key=${encodeURIComponent(n)}` : "";
}
async function E(e) {
	let t = { ...e }, n = await S("/options/", {
		method: "POST",
		body: JSON.stringify({ options: JSON.stringify(t) })
	}), r = window.mapsvgReactAdminParams;
	if (r) {
		let e = {};
		for (let n of ["google_api_key", "google_geocoding_api_key"]) Object.prototype.hasOwnProperty.call(t, n) && (e[n] = t[n]);
		if (Object.keys(e).length > 0) {
			let t = r.options;
			r.options = {
				...t && typeof t == "object" && !Array.isArray(t) ? t : {},
				...e
			};
		}
	}
	return n;
}
async function D() {
	let e = await S("/tokens");
	return Array.isArray(e) ? e : Array.isArray(e.items) ? e.items : [];
}
async function O(e) {
	let t = await S("/tokens", {
		method: "POST",
		body: JSON.stringify({ token: { accessRights: e } })
	});
	if (!t.token) throw Error("MapSVG did not return the created access token.");
	return t.token;
}
async function k(e) {
	await S(`/tokens/${e}`, { method: "DELETE" });
}
async function A(e) {
	let t = await S("/purchasecode", {
		method: "PUT",
		body: JSON.stringify({ purchase_code: e })
	});
	return v(t.maskedKey || w(e), t), t;
}
async function j() {
	let e = await S("/purchasecode/recheck", { method: "POST" });
	return v(e.maskedKey || i().license?.maskedKey || "", e), e;
}
async function M() {
	await S("/purchasecode", { method: "DELETE" }), v("");
}
function N() {
	return S("/ai/usage");
}
function P(e) {
	return S("/ai/lite-enrollment", {
		method: "POST",
		body: JSON.stringify({ email: e.trim() })
	});
}
function F() {
	return S("/ai/credit-packs");
}
function I(e, t) {
	return S("/ai/credit-purchases", {
		method: "POST",
		body: JSON.stringify({
			priceId: e,
			requestId: t
		})
	});
}
//#endregion
//#region src/components/global-settings/LicenseSettingsPage.tsx
var L = o();
function R(e) {
	return !(e instanceof y) || !e.payload ? "" : typeof e.payload.code == "string" ? e.payload.code : "";
}
function z(e, t) {
	return e instanceof Error && e.message ? e.message : t;
}
function B(e) {
	return [
		"domain_blocked",
		"domain_limit",
		"domain_mismatch",
		"domain_not_registered",
		"localhost_pending",
		"localhost_limit"
	].includes(e);
}
function V(e) {
	return e.warningCode === "domain_limit" ? e.domainsUsed != null && e.domainsMax != null ? "Domain limit reached (" + e.domainsUsed + "/" + e.domainsMax + "). Review your registered domains in MapSVG Dashboard." : e.warning || "Domain limit reached. Review your registered domains in MapSVG Dashboard." : e.warning;
}
function H({ activationOnly: e = !1 }) {
	let n = (0, g.useId)(), a = (0, g.useMemo)(() => i(), []), [o, _] = (0, g.useState)(a.license?.maskedKey ?? ""), [v, y] = (0, g.useState)(a.license?.hasCode ?? !1), [b, x] = (0, g.useState)({
		ok: a.license?.ok ?? !1,
		message: a.license?.message ?? "",
		code: a.license?.code ?? "",
		warning: a.license?.warning ?? "",
		warningCode: a.license?.warningCode ?? "",
		domainsUsed: a.license?.domainsUsed ?? null,
		domainsMax: a.license?.domainsMax ?? null
	}), [S, C] = (0, g.useState)(!v), [T, E] = (0, g.useState)(""), [D, O] = (0, g.useState)(!1), [k, N] = (0, g.useState)(""), [P, F] = (0, g.useState)(""), I = (e, t, n) => {
		_(t.maskedKey || e), y(!0), C(!1), E(""), N(""), x({
			ok: !0,
			message: "",
			code: "",
			warning: t.warning ?? "",
			warningCode: t.warningCode ?? "",
			domainsUsed: t.domainsUsed ?? null,
			domainsMax: t.domainsMax ?? null
		}), F(n ? "License is valid. Domain settings are up to date." : "MapSVG is activated. Automatic updates are enabled on the WordPress Plugins page.");
	}, H = async (e, t = !1) => {
		let n = e.trim();
		if (!t && !n) {
			N("Enter a license key.");
			return;
		}
		O(!0), N(""), F("");
		try {
			let e = t ? await j() : await A(n);
			I(t ? o : w(n), e, t);
		} catch (e) {
			let r = R(e), i = z(e, "Could not connect to MapSVG Dashboard. Please try again.");
			t ? x((e) => ({
				...e,
				ok: !1,
				message: i,
				code: r
			})) : r === "localhost_pending" || r === "localhost_limit" ? (_(w(n)), y(!0), C(!1), E(""), x({
				ok: !1,
				message: i,
				code: r,
				warning: "",
				warningCode: "",
				domainsUsed: null,
				domainsMax: null
			})) : N(i);
		} finally {
			O(!1);
		}
	}, U = async () => {
		if (window.confirm("Deactivate MapSVG license on this site? Automatic updates will stop until you activate again. This does not remove the domain from MapSVG Dashboard.")) {
			O(!0), N(""), F("");
			try {
				await M(), _(""), y(!1), C(!0), E(""), x({
					ok: !1,
					message: "",
					code: "",
					warning: "",
					warningCode: "",
					domainsUsed: null,
					domainsMax: null
				}), F("License deactivated on this site.");
			} catch (e) {
				N(z(e, "Could not deactivate the license."));
			} finally {
				O(!1);
			}
		}
	}, W = /* @__PURE__ */ (0, L.jsxs)("a", {
		href: a.dashboardUrl || "https://mapsvg.com/dashboard",
		target: "_blank",
		rel: "noreferrer",
		className: "inline-flex items-center gap-1 font-medium text-primary underline underline-offset-4",
		children: ["MapSVG Dashboard ", /* @__PURE__ */ (0, L.jsx)(c, { className: "size-3.5" })]
	}), G = /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
		/* @__PURE__ */ (0, L.jsxs)("p", {
			className: "text-sm leading-6 text-muted-foreground",
			children: [
				v ? "Enter a new license key to replace the current one. " : "Enter your license key to activate MapSVG. ",
				"Get your license key from ",
				W,
				"."
			]
		}),
		/* @__PURE__ */ (0, L.jsx)(s, {
			id: n,
			label: "License key",
			children: /* @__PURE__ */ (0, L.jsx)(t, {
				id: n,
				value: T,
				onChange: (e) => E(e.target.value),
				onKeyDown: (e) => {
					e.key === "Enter" && !D && (e.preventDefault(), H(T));
				},
				placeholder: "XXXX-XXXX-XXXX-XXXX",
				autoComplete: "off",
				autoFocus: !0
			})
		}),
		k ? /* @__PURE__ */ (0, L.jsx)(u, {
			variant: "destructive",
			children: /* @__PURE__ */ (0, L.jsx)(l, { children: k })
		}) : null,
		/* @__PURE__ */ (0, L.jsxs)("div", {
			className: "flex flex-wrap gap-2",
			children: [/* @__PURE__ */ (0, L.jsx)(r, {
				type: "button",
				onClick: () => void H(T),
				disabled: D,
				children: D ? "Activating..." : "Activate"
			}), v && !e ? /* @__PURE__ */ (0, L.jsx)(r, {
				type: "button",
				variant: "outline",
				onClick: () => {
					C(!1), E(""), N("");
				},
				disabled: D,
				children: "Cancel"
			}) : null]
		})
	] });
	return e ? /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "flex flex-col gap-4",
		children: [b.message && !b.ok && (v || B(b.code)) ? /* @__PURE__ */ (0, L.jsx)(u, {
			variant: "destructive",
			children: /* @__PURE__ */ (0, L.jsxs)(l, { children: [b.message, B(b.code) ? /* @__PURE__ */ (0, L.jsxs)("span", {
				className: "mt-1 block",
				children: [
					"Review the domain settings in ",
					W,
					"."
				]
			}) : null] })
		}) : null, G]
	}) : /* @__PURE__ */ (0, L.jsxs)("div", {
		className: "flex flex-col gap-6",
		children: [/* @__PURE__ */ (0, L.jsxs)("div", { children: [/* @__PURE__ */ (0, L.jsx)("h1", {
			className: "text-2xl font-semibold tracking-tight",
			children: "License"
		}), /* @__PURE__ */ (0, L.jsx)("p", {
			className: "mt-1 text-sm text-muted-foreground",
			children: "Activate MapSVG on this WordPress installation to enable automatic updates."
		})] }), /* @__PURE__ */ (0, L.jsxs)(h, { children: [/* @__PURE__ */ (0, L.jsxs)(d, { children: [/* @__PURE__ */ (0, L.jsx)(p, { children: v && !S ? "License status" : "Activate MapSVG" }), /* @__PURE__ */ (0, L.jsx)(m, { children: v && !S ? "Manage the license currently used by this site." : "Enter your license key to enable automatic updates." })] }), /* @__PURE__ */ (0, L.jsxs)(f, {
			className: "space-y-5",
			children: [
				P ? /* @__PURE__ */ (0, L.jsx)(u, {
					variant: "success",
					children: /* @__PURE__ */ (0, L.jsx)(l, { children: P })
				}) : null,
				v && !S ? /* @__PURE__ */ (0, L.jsxs)(L.Fragment, { children: [
					b.message && !b.ok ? /* @__PURE__ */ (0, L.jsx)(u, {
						variant: "destructive",
						children: /* @__PURE__ */ (0, L.jsxs)(l, { children: [/* @__PURE__ */ (0, L.jsx)("span", { children: b.message }), B(b.code) ? /* @__PURE__ */ (0, L.jsxs)("span", {
							className: "mt-1 block",
							children: [
								"Review the domain settings in ",
								W,
								"."
							]
						}) : null] })
					}) : null,
					b.warning || b.warningCode === "domain_limit" ? /* @__PURE__ */ (0, L.jsx)(u, {
						variant: "warning",
						children: /* @__PURE__ */ (0, L.jsx)(l, { children: V(b) })
					}) : null,
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "grid gap-4 rounded-lg border p-4",
						children: [/* @__PURE__ */ (0, L.jsxs)("div", {
							className: "grid gap-1",
							children: [/* @__PURE__ */ (0, L.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: "License key"
							}), /* @__PURE__ */ (0, L.jsx)("code", {
								className: "text-sm font-medium",
								children: o || "Active"
							})]
						}), a.license?.currentDomain ? /* @__PURE__ */ (0, L.jsxs)("div", {
							className: "grid gap-1",
							children: [/* @__PURE__ */ (0, L.jsx)("span", {
								className: "text-sm text-muted-foreground",
								children: "Registered domain"
							}), /* @__PURE__ */ (0, L.jsx)("code", {
								className: "text-sm font-medium",
								children: a.license.currentDomain
							})]
						}) : null]
					}),
					/* @__PURE__ */ (0, L.jsxs)("div", {
						className: "flex flex-wrap gap-2",
						children: [
							/* @__PURE__ */ (0, L.jsx)(r, {
								type: "button",
								variant: "outline",
								onClick: () => {
									C(!0), N(""), F("");
								},
								disabled: D,
								children: "Change license key"
							}),
							/* @__PURE__ */ (0, L.jsx)(r, {
								type: "button",
								variant: "outline",
								onClick: () => void H("", !0),
								disabled: D,
								children: D ? "Checking..." : "Recheck license"
							}),
							/* @__PURE__ */ (0, L.jsx)(r, {
								type: "button",
								variant: "destructive",
								onClick: () => void U(),
								disabled: D,
								children: "Deactivate"
							})
						]
					})
				] }) : /* @__PURE__ */ (0, L.jsx)(L.Fragment, { children: G }),
				!v && P ? /* @__PURE__ */ (0, L.jsx)("p", {
					className: "text-sm text-muted-foreground",
					children: "You can enter another license key above at any time."
				}) : null
			]
		})] })]
	});
}
//#endregion
export { I as a, F as c, C as d, P as f, T as i, N as l, _ as n, O as o, E as p, y as r, k as s, H as t, D as u };

//# sourceMappingURL=LicenseSettingsPage-BO5V2jF6.js.map