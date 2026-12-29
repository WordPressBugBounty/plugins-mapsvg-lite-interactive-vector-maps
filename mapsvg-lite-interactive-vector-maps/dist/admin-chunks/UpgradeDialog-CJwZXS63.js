import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Bn as t, Br as n, Ca as r, Ir as i, Pr as a, Rr as o, Ur as s, Vn as ee, Wr as te, ci as ne, di as c, dn as re, kr as ie, li as ae, pi as oe, ui as l, va as u, xa as d, zn as se, zr as ce } from "./admin-startup-_-9Ux1Go.js";
import { n as le, r as ue, t as de } from "./collapsible-CGLKPwx4.js";
import { n as fe, t as pe } from "./radio-group-DMn_yefp.js";
import { t as me } from "./chevron-right-bT3cx1eX.js";
import { t as he } from "./external-link-4OUhq_WI.js";
import { t as ge } from "./sparkles-B3-QmbKi.js";
import { t as _e } from "./upload-BVRvnkD1.js";
import { n as ve, t as f } from "./alert-BcaKf7Ls.js";
import { t as ye } from "./SettingsSection-BGuoNE9A.js";
import { t as be } from "./spinner-G1eHZmwY.js";
import { l as xe, r as p, t as Se } from "./LicenseSettingsPage-BdR1j2f_.js";
import { LiteEnrollmentForm as Ce, t as we } from "./UsageDialog-Dfkq8X5L.js";
var Te = l("download", [
	["path", {
		d: "M12 15V3",
		key: "m9g1x1"
	}],
	["path", {
		d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4",
		key: "ih7n3h"
	}],
	["path", {
		d: "m7 10 5 5 5-5",
		key: "brsn70"
	}]
]), Ee = l("globe", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20",
		key: "13o1zl"
	}],
	["path", {
		d: "M2 12h20",
		key: "9i4pu4"
	}]
]), m = /* @__PURE__ */ e(r(), 1), h = u();
function De({ checkoutUrl: e, frame: t, onNavigationStart: n }) {
	return (0, m.useEffect)(() => {
		let r = t.current;
		if (!r) return;
		let i = !1, a = 0, o = Date.now() + 1e4, s = () => {
			if (!(i || t.current !== r)) {
				if (!r.isConnected) {
					Date.now() < o && (a = window.requestAnimationFrame(s));
					return;
				}
				n(), r.src = e;
			}
		};
		return a = window.requestAnimationFrame(s), () => {
			i = !0, window.cancelAnimationFrame(a);
		};
	}, [
		e,
		t,
		n
	]), /* @__PURE__ */ (0, h.jsx)("iframe", {
		ref: t,
		title: "MapSVG upgrade secure checkout",
		allow: "payment",
		loading: "eager",
		referrerPolicy: "no-referrer",
		className: "h-full w-full border-0",
		onLoad: n
	});
}
//#endregion
//#region src/components/global-settings/UpgradeCelebration.tsx
var Oe = /* @__PURE__ */ e(d(), 1), g = [
	"#f59e0b",
	"#ec4899",
	"#8b5cf6",
	"#3b82f6",
	"#22c55e",
	"#ef4444"
];
function ke() {
	let e = (0, m.useRef)(null), t = (0, m.useRef)(null), n = s(), [r, i] = (0, m.useState)(0);
	return (0, m.useEffect)(() => {
		let e = (e) => {
			e.code !== "KeyC" || !e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey || e.repeat || (e.preventDefault(), e.stopPropagation(), i((e) => e + 1));
		};
		return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
	}, []), (0, m.useEffect)(() => {
		let n = t.current, r = e.current;
		if (!n || !r || !Element.prototype.animate) return;
		let i = window.matchMedia?.("(prefers-reduced-motion: reduce)");
		if (i?.matches) return;
		let a = [], o = () => {
			a.forEach((e) => e.cancel()), n.replaceChildren();
		}, s = () => {
			i?.matches && o();
		};
		i?.addEventListener("change", s);
		let ee = window.setTimeout(() => {
			let e = r.getBoundingClientRect(), t = n.getBoundingClientRect(), o = e.left + e.width / 2 - t.left, s = e.top + e.height / 2 - t.top;
			if (!i?.matches) for (let e = 0; e < 64; e++) {
				let r = document.createElement("span"), i = 2800 + Math.random() * 1200, ee = (Math.random() - .5) * t.width * 1.25, te = -t.height * (.4 + Math.random() * .35), ne = Math.random() * 360, c = (Math.random() - .5) * 1440;
				Object.assign(r.style, {
					position: "absolute",
					left: "0",
					top: "0",
					width: "6px",
					height: "10px",
					borderRadius: e % 3 == 0 ? "50%" : "1px",
					backgroundColor: g[e % g.length]
				}), n.appendChild(r);
				let re = Array.from({ length: 25 }, (e, n) => {
					let r = n / 24, a = r * i / 1e3;
					return {
						offset: r,
						transform: `translate3d(${o + ee * a * .55}px, ${s + te * a + .5 * t.height * .85 * a ** 2}px, 0) rotate(${ne + c * r}deg) rotateY(${r * 720}deg)`,
						opacity: r > .8 ? (1 - r) / .2 : 1
					};
				}), ie = r.animate(re, {
					duration: i,
					easing: "linear",
					fill: "both"
				});
				a.push(ie), ie.finished.then(() => r.remove(), () => {});
			}
		}, 220);
		return () => {
			window.clearTimeout(ee), i?.removeEventListener("change", s), o();
		};
	}, [n, r]), /* @__PURE__ */ (0, h.jsxs)(h.Fragment, { children: [/* @__PURE__ */ (0, h.jsx)("span", {
		ref: e,
		"aria-hidden": "true",
		className: "block text-[32px] leading-8",
		children: "🎉"
	}), (0, Oe.createPortal)(/* @__PURE__ */ (0, h.jsx)("div", {
		ref: t,
		"aria-hidden": "true",
		"data-slot": "upgrade-confetti",
		className: "pointer-events-none fixed inset-0 z-[60] overflow-hidden"
	}), n ?? document.body)] });
}
//#endregion
//#region src/lib/license-upgrade-api.ts
async function _(e, n, r = 2e4) {
	let i = t(), a = new AbortController(), o = window.setTimeout(() => a.abort(), r);
	try {
		let t = await se(`${i.apiUrl.replace(/\/?$/, "")}/license-upgrades${e}`, {
			method: n === void 0 ? "GET" : "POST",
			credentials: "same-origin",
			cache: "no-store",
			signal: a.signal,
			headers: {
				Accept: "application/json",
				"X-WP-Nonce": i.nonce,
				...n === void 0 ? {} : { "Content-Type": "application/json" }
			},
			...n === void 0 ? {} : { body: JSON.stringify(n) }
		}), r = await t.json().catch(() => null);
		if (!t.ok) throw new p(r?.error || r?.message || "Could not complete the upgrade. Please try again.", t.status, r);
		if (!r || typeof r != "object") throw Error("MapSVG returned an invalid upgrade response.");
		return r;
	} finally {
		window.clearTimeout(o);
	}
}
var Ae = () => _("/plans"), je = (e, t) => _("/purchases", {
	priceId: e,
	requestId: t
}), Me = (e) => _(`/purchases/${encodeURIComponent(e)}`);
async function Ne(e, n) {
	let r = t(), i = new FormData();
	i.append("purchaseId", e), i.append("pluginZip", n, n.name);
	let a = new AbortController(), o = window.setTimeout(() => a.abort(), 18e4);
	try {
		let e = await se(`${r.apiUrl.replace(/\/?$/, "")}/license-upgrades/install-upload`, {
			method: "POST",
			credentials: "same-origin",
			cache: "no-store",
			body: i,
			signal: a.signal,
			headers: {
				Accept: "application/json",
				"X-WP-Nonce": r.nonce
			}
		}), t = await e.json().catch(() => null);
		if (!e.ok) throw new p(t?.error || t?.message || "Could not install your uploaded ZIP. Try again or upload it from WordPress Plugins.", e.status, t);
		if (!t || typeof t != "object") throw Error("WordPress returned an invalid installation response.");
		return t;
	} finally {
		window.clearTimeout(o);
	}
}
//#endregion
//#region src/components/global-settings/UpgradeDialog.tsx
var Pe = 1e3, Fe = 12e4, v = {
	"mapsvg-personal": "MapSVG Personal",
	"mapsvg-professional": "MapSVG Professional",
	"mapsvg-business": "MapSVG Business"
}, Ie = {
	"mapsvg-personal": "Standard AI usage",
	"mapsvg-professional": "x3 AI usage",
	"mapsvg-business": "x5 AI usage"
}, Le = /* @__PURE__ */ new Set(["upgrade_purchase_superseded", "upgrade_purchase_canceled"]), Re = class extends Error {};
function ze(e) {
	if (!(e instanceof p)) return;
	let t = e.payload?.code ?? e.payload?.data?.code;
	return typeof t == "string" ? t : void 0;
}
function Be(e) {
	let t = new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: e.currency
	}).format(e.amountMinor / 100), n = e.billingCycle;
	return `${t}${n ? ` / ${n.frequency > 1 ? `${n.frequency} ${n.interval}s` : n.interval}` : " one-time"}`;
}
function Ve(e) {
	if (typeof e != "string" || !e) return null;
	try {
		let t = new URL(e, window.location.href);
		return t.origin === window.location.origin && ["http:", "https:"].includes(t.protocol) ? t.href : null;
	} catch {
		return null;
	}
}
function He({ open: e, onOpenChange: r, onReloadEditor: s }) {
	let l = t(), u = we(), d = !!(u?.hasCode && u.ok), [se, Oe] = (0, m.useState)(!1), g = d && !se, [_, He] = (0, m.useState)(null), [y, Ue] = (0, m.useState)(!1), [b, x] = (0, m.useState)(""), [S, C] = (0, m.useState)(null), [We, w] = (0, m.useState)(null), [T, Ge] = (0, m.useState)(""), [E, D] = (0, m.useState)(!1), [Ke, O] = (0, m.useState)(!1), [qe, Je] = (0, m.useState)(Pe), [k, A] = (0, m.useState)("checkout"), [Ye, j] = (0, m.useState)(""), [M, Xe] = (0, m.useState)(null), [Ze, Qe] = (0, m.useState)(""), [$e, et] = (0, m.useState)(""), [N, P] = (0, m.useState)(null), [tt, F] = (0, m.useState)(""), [I, L] = (0, m.useState)("idle"), [nt, R] = (0, m.useState)(!1), rt = (0, m.useRef)(null), z = (0, m.useRef)(!1), it = (0, m.useRef)(!1), at = (0, m.useRef)(null), ot = (0, m.useRef)(s);
	ot.current = s;
	let st = (0, m.useId)(), ct = `mapsvg-upgrade-download-${st.replace(/[^a-zA-Z0-9_-]/g, "")}`, lt = (0, m.useRef)(null), ut = (0, m.useRef)(null), B = (0, m.useRef)(null), dt = (0, m.useRef)(null), V = (0, m.useRef)(0), H = (0, m.useRef)(0), U = (0, m.useRef)(e);
	U.current = e;
	let ft = (0, m.useRef)(!1), pt = (0, m.useRef)(/* @__PURE__ */ new Set()), W = (0, m.useRef)(null), mt = (0, m.useRef)(async () => {}), G = (0, m.useCallback)(() => {
		B.current && (B.current.scrollTop = 0);
	}, []);
	(0, m.useEffect)(() => {
		if (!e || !y && !E) return;
		G();
		let t = window.requestAnimationFrame(G);
		return () => window.cancelAnimationFrame(t);
	}, [
		e,
		y,
		E,
		T,
		S?.purchaseId,
		G
	]);
	let K = (0, m.useCallback)((e) => {
		W.current = null, C(null), w(null), O(!1), D(!1), A("checkout"), x(e);
	}, []), ht = (0, m.useCallback)((e) => {
		ft.current = !0, Qe(e.slug || ""), Xe(Ve(e.manualDownloadUrl)), e.accountEmail && et(e.accountEmail), O(!1), D(!1), j(""), A("complete"), at.current?.purchaseId === e.purchaseId && at.current.slug === e.slug && L("installed"), B.current && (B.current.scrollTop = 0), pt.current.has(e.purchaseId) || (pt.current.add(e.purchaseId), xe().then((e) => {
			window.dispatchEvent(new CustomEvent("mapsvg:ai-usage-updated", { detail: {
				licenses: e.licenses,
				purchaseCompleted: !0
			} }));
		}).catch(() => {}));
	}, []), gt = (0, m.useCallback)(async (e) => {
		if (ft.current) return;
		let t = V.current, n = ++H.current, r = W.current;
		if (Ge(e.priceId), C(null), w(null), x(""), e.updateRequired) {
			D(!1);
			return;
		}
		D(!0), Je(Pe), x(""), W.current?.priceId !== e.priceId && (W.current = {
			priceId: e.priceId,
			requestId: ie()
		});
		let i = W.current.requestId;
		try {
			let r = await je(e.priceId, i);
			U.current && t === V.current && n === H.current && (W.current?.requestId === i && (W.current.purchase = r), C(r));
		} catch (e) {
			if (U.current && t === V.current && n === H.current) {
				let t = ze(e);
				if (t && Le.has(t) && (W.current = null), t === "upgrade_license_changed" || t === "upgrade_lite_update_required") {
					W.current = null, mt.current();
					return;
				}
				if (t === "upgrade_payment_processing") {
					O(!0);
					let t = e instanceof p ? e.payload?.purchaseId : null, n = typeof t == "string" ? t : r?.purchase?.purchaseId;
					if (n) {
						W.current = r, w(n), A("confirming"), D(!1);
						return;
					}
				}
				D(!1), x(e instanceof Error ? e.message : "Could not prepare checkout.");
			}
		}
	}, []), _t = (0, m.useCallback)(async () => {
		let e = ++V.current;
		H.current++, Ue(!0), x("");
		try {
			let t = await Ae();
			if (!U.current || e !== V.current) return;
			He(t), et(t.accountEmail || ""), Oe(!1), t.installation ? A("confirming") : t.plans[0] && gt(t.plans[0]);
		} catch (t) {
			U.current && e === V.current && (t instanceof p && t.payload?.code === "activation_required" && Oe(!0), x(t instanceof Error ? t.message : "Could not load upgrade plans."));
		} finally {
			U.current && e === V.current && Ue(!1);
		}
	}, [gt]);
	mt.current = _t, (0, m.useEffect)(() => (He(null), Oe(!1), C(null), w(null), Ge(""), D(!1), O(!1), Je(Pe), A("checkout"), x(""), j(""), Xe(null), Qe(""), P(null), F(""), L("idle"), R(!1), z.current = !1, it.current = !1, ft.current = !1, et(""), W.current = null, e && d ? _t() : Ue(!1), () => {
		V.current++, H.current++;
	}), [
		e,
		d,
		u,
		_t
	]);
	let q = We ?? S?.purchaseId ?? _?.installation?.purchaseId;
	(0, m.useEffect)(() => {
		if (!e || !g || !q || k === "verification-error" || k === "complete") return;
		let t = V.current, n = H.current, r = !1, i = !1, a = 0, o = async () => {
			if (!(r || i)) {
				i = !0;
				try {
					let e = await Me(q);
					if (r || t !== V.current || n !== H.current) return;
					if (e.purchaseId !== q || e.licenseId !== _?.license.id) throw new Re("This purchase does not match the activated license.");
					if (a = 0, e.status === "fulfilled") ht(e);
					else if (["superseded", "canceled"].includes(e.status)) r = !0, K("This checkout is no longer available. Choose your plan or try again to open a new checkout.");
					else if (e.status === "processing") O(!0);
					else if (!["ready", "creating"].includes(e.status)) throw new Re("This checkout is no longer available. Your paid license, if completed, remains in Dashboard.");
				} catch (e) {
					if (r || t !== V.current || n !== H.current) return;
					let i = ze(e);
					if (i && Le.has(i)) {
						r = !0, K(e instanceof Error ? e.message : "This checkout is no longer available.");
						return;
					}
					a++, (a >= 6 || e instanceof Re || e instanceof p && [
						400,
						401,
						403,
						404,
						410
					].includes(e.status)) && (r = !0, A("verification-error"), D(!1), j(e instanceof Error ? e.message : "Could not check your payment. Retry without starting another purchase."));
				} finally {
					i = !1;
				}
			}
		};
		o();
		let s = window.setInterval(() => void o(), 2500);
		return () => {
			r = !0, window.clearInterval(s);
		};
	}, [
		e,
		g,
		q,
		k,
		_?.license.id,
		ht,
		K
	]), (0, m.useEffect)(() => {
		if (!e || !S) return;
		let t = (e) => {
			e.origin !== new URL(S.checkoutUrl).origin || e.source !== ut.current?.contentWindow || e.data?.purchaseId !== S.purchaseId || (e.data.type === "mapsvg:license-upgrade-checkout-height" && Number.isFinite(e.data.height) && Je(Math.max(300, Math.min(1600, e.data.height))), e.data.type === "mapsvg:license-upgrade-purchase" && k === "checkout" && (e.data.status === "loaded" ? (D(!1), dt.current?.querySelector("[aria-checked=\"true\"]")?.focus({ preventScroll: !0 }), B.current && (B.current.scrollTop = 0)) : [
				"processing",
				"paid",
				"fulfilled"
			].includes(e.data.status) ? (O(!0), (e.data.status === "paid" || e.data.status === "fulfilled") && A("confirming")) : e.data.status === "ready" || e.data.status === "error" ? (O(!1), D(!1)) : ["superseded", "canceled"].includes(e.data.status) && K("This checkout is no longer available. Choose your plan or try again to open a new checkout.")));
		};
		return window.addEventListener("message", t), () => window.removeEventListener("message", t);
	}, [
		e,
		S,
		k,
		K
	]), (0, m.useEffect)(() => {
		if (!e || k !== "confirming") return;
		let t = window.setTimeout(() => {
			A("verification-error"), D(!1), j("Payment confirmation is taking longer than expected. Check its status without starting another purchase.");
		}, Fe);
		return () => window.clearTimeout(t);
	}, [
		e,
		k,
		q
	]);
	let vt = _?.uploadMaxBytes && _.uploadMaxBytes > 0 ? _.uploadMaxBytes : 50 * 1024 * 1024, yt = (e) => {
		if (z.current || I === "installed" || I === "reloading") return;
		if (P(null), F(""), e.length !== 1) {
			F("Choose one plugin ZIP file.");
			return;
		}
		let t = e[0];
		if (!/\.zip$/i.test(t.name)) {
			F("Choose a plugin file in .zip format.");
			return;
		}
		if (!t.size) {
			F("This ZIP file is empty. Choose the downloaded plugin ZIP.");
			return;
		}
		if (t.size > vt) {
			F(`This ZIP is too large. The upload limit is ${Math.round(vt / 1024 / 1024 * 10) / 10} MB.`);
			return;
		}
		P(t);
	}, bt = async () => {
		if (!N || !q || !ft.current || z.current) return;
		let e = V.current;
		z.current = !0, F(""), L("installing");
		try {
			let t = await Ne(q, N);
			if (!U.current || e !== V.current) return;
			if (t.installed !== !0 || t.reloadRequired !== !0 || t.slug !== Ze) throw Error("WordPress did not confirm installation of your purchased plan. Retry or upload the ZIP from WordPress Plugins.");
			at.current = {
				purchaseId: q,
				slug: t.slug
			}, L("installed");
		} catch (t) {
			U.current && e === V.current && (L("idle"), F(t instanceof Error ? t.message : "Could not install the uploaded ZIP. Try again or use WordPress Plugins → Add New Plugin → Upload Plugin."));
		} finally {
			z.current = !1;
		}
	}, xt = async () => {
		if (!ot.current || I !== "installed" || it.current) return;
		it.current = !0;
		let e = V.current;
		F(""), L("reloading");
		try {
			await ot.current(), U.current && e === V.current && L("installed");
		} catch (t) {
			U.current && e === V.current && (L("installed"), F(t instanceof Error ? t.message : "Could not save your workspace before reloading. Save your changes and try again."));
		} finally {
			it.current = !1;
		}
	}, J = I === "installed" || I === "reloading", Y = I === "installing" || I === "reloading";
	(0, m.useEffect)(() => {
		if (!e || k !== "complete") return;
		let t = (e) => {
			Array.from(e.dataTransfer?.types || []).includes("Files") && e.preventDefault();
		};
		return window.addEventListener("dragover", t), window.addEventListener("drop", t), () => {
			window.removeEventListener("dragover", t), window.removeEventListener("drop", t);
		};
	}, [e, k]);
	let X = e && (k === "confirming" || Y);
	(0, m.useLayoutEffect)(() => {
		if (!X) return;
		let e = [], t = lt.current;
		for (; t && t !== document.body;) {
			let n = t.parentNode;
			if (!(n instanceof Element || n instanceof ShadowRoot)) break;
			for (let r of n.children) r === t || r.hasAttribute("inert") || (r.setAttribute("inert", ""), e.push(() => r.removeAttribute("inert")));
			t = n instanceof ShadowRoot ? n.host : n;
		}
		let n = (e) => {
			e.preventDefault(), e.stopImmediatePropagation();
		}, r = [
			"click",
			"auxclick",
			"dblclick",
			"pointerdown",
			"keydown",
			"submit"
		];
		for (let e of r) window.addEventListener(e, n, !0);
		return lt.current?.focus({ preventScroll: !0 }), () => {
			for (let e of r) window.removeEventListener(e, n, !0);
			for (let t of e.reverse()) t();
		};
	}, [X]);
	let St = k !== "checkout" || !!_?.installation, Z = v[Ze] || "MapSVG", Ct = l.dashboardUrl || "https://mapsvg.com/dashboard", Q = g && !St && !y && !b ? _?.paidAddon : void 0, $ = _?.plans.find((e) => e.priceId === T);
	return /* @__PURE__ */ (0, h.jsx)(a, {
		open: e,
		onOpenChange: (e) => {
			X || r(e);
		},
		children: /* @__PURE__ */ (0, h.jsxs)(i, {
			ref: lt,
			"aria-describedby": void 0,
			"aria-busy": X,
			showCloseButton: !X,
			onEscapeKeyDown: (e) => {
				X && e.preventDefault();
			},
			onInteractOutside: (e) => e.preventDefault(),
			className: oe("flex max-h-[85vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl", Q ? "sm:max-w-xl" : g && "h-[85vh]"),
			children: [
				/* @__PURE__ */ (0, h.jsx)(ce, {
					className: "shrink-0 border-b border-border px-6 py-5",
					children: /* @__PURE__ */ (0, h.jsx)(n, { children: k === "complete" ? J ? "Installed" : "Payment confirmed" : Q ? "Your MapSVG add-on" : g ? "Checkout" : "Upgrade MapSVG" })
				}),
				/* @__PURE__ */ (0, h.jsx)("div", {
					ref: B,
					className: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-6",
					"data-slot": "upgrade-body",
					onWheel: (e) => e.stopPropagation(),
					onTouchMove: (e) => e.stopPropagation(),
					onFocusCapture: () => {
						(y || E) && G();
					},
					children: g ? Q ? /* @__PURE__ */ (0, h.jsxs)("div", {
						className: "space-y-3 text-sm",
						children: [/* @__PURE__ */ (0, h.jsx)("p", {
							className: "font-medium",
							children: "You already have a paid MapSVG license."
						}), Q.state === "missing" ? /* @__PURE__ */ (0, h.jsx)("p", {
							className: "text-muted-foreground",
							children: "To use the features included in your plan, download the add-on ZIP from the Licenses table in MapSVG Dashboard. In WordPress, go to Plugins → Add New Plugin → Upload Plugin, upload the ZIP, then activate the add-on. Keep MapSVG Lite active and reload this editor when you’re done."
						}) : Q.state === "inactive" ? /* @__PURE__ */ (0, h.jsxs)("p", {
							className: "text-muted-foreground",
							children: [
								"The add-on for your plan is installed.",
								" ",
								Q.pluginsUrl ? "Activate it in WordPress Plugins, then reload this editor." : "Ask your WordPress administrator to activate it, then reload this editor."
							]
						}) : /* @__PURE__ */ (0, h.jsx)("p", {
							className: "text-muted-foreground",
							children: "The add-on for your plan is active in WordPress. Check the Plugins page for MapSVG notices and review the features included in your plan in MapSVG Dashboard."
						})]
					}) : St ? k === "complete" ? /* @__PURE__ */ (0, h.jsxs)("div", {
						className: "flex min-h-full flex-col justify-center gap-6",
						children: [
							/* @__PURE__ */ (0, h.jsxs)("div", {
								className: "space-y-3 text-center",
								children: [
									J ? /* @__PURE__ */ (0, h.jsx)(ne, {
										"aria-hidden": "true",
										className: "mx-auto size-8"
									}) : /* @__PURE__ */ (0, h.jsx)(ke, {}),
									/* @__PURE__ */ (0, h.jsx)("h2", {
										className: "text-lg font-semibold",
										children: J ? `${Z} is installed and active` : `Your ${Z} upgrade is ready`
									}),
									J ? /* @__PURE__ */ (0, h.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Reload the editor when you are ready to use your new features."
									}) : null
								]
							}),
							/* @__PURE__ */ (0, h.jsxs)("div", {
								className: "my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:grid-rows-[auto_auto_auto]",
								"data-slot": "upgrade-package-actions",
								children: [/* @__PURE__ */ (0, h.jsxs)("div", {
									className: "grid min-w-0 items-center justify-items-center gap-3 rounded-lg border p-4 text-center sm:row-span-3 sm:grid-rows-subgrid",
									children: [
										/* @__PURE__ */ (0, h.jsx)(Te, {
											"aria-hidden": "true",
											className: "size-6 text-muted-foreground"
										}),
										/* @__PURE__ */ (0, h.jsx)("p", {
											className: "flex self-stretch items-center justify-center text-sm font-medium",
											children: "Download your plugin"
										}),
										Y ? /* @__PURE__ */ (0, h.jsxs)(c, {
											disabled: !0,
											children: ["Download ", Z]
										}) : /* @__PURE__ */ (0, h.jsx)(c, {
											asChild: !0,
											children: /* @__PURE__ */ (0, h.jsxs)("a", {
												href: M || Ct,
												target: M ? ct : "_blank",
												rel: M ? void 0 : "noreferrer",
												referrerPolicy: "no-referrer",
												children: [/* @__PURE__ */ (0, h.jsx)(Te, {
													"aria-hidden": "true",
													className: "size-4"
												}), M ? `Download ${Z}` : "Download from Dashboard"]
											})
										}),
										M ? /* @__PURE__ */ (0, h.jsx)("iframe", {
											name: ct,
											title: "Plugin download",
											hidden: !0,
											"aria-hidden": "true",
											referrerPolicy: "no-referrer"
										}) : null
									]
								}), /* @__PURE__ */ (0, h.jsxs)("div", {
									className: oe("grid min-w-0 items-center justify-items-center gap-3 rounded-lg border border-dashed p-4 text-center sm:row-span-3 sm:grid-rows-subgrid", nt && !Y && "bg-accent"),
									role: "group",
									"aria-label": "Upload plugin ZIP",
									"aria-busy": Y,
									onDragOver: (e) => {
										e.preventDefault(), e.stopPropagation(), Y || R(!0);
									},
									onDragLeave: (e) => {
										e.currentTarget.contains(e.relatedTarget) || R(!1);
									},
									onDrop: (e) => {
										e.preventDefault(), e.stopPropagation(), R(!1), Y || yt(Array.from(e.dataTransfer.files));
									},
									children: [/* @__PURE__ */ (0, h.jsx)(re, {
										ref: rt,
										type: "file",
										accept: ".zip,application/zip,application/x-zip-compressed",
										"aria-label": "Choose plugin ZIP",
										className: "sr-only",
										disabled: Y || J,
										onChange: (e) => {
											yt(Array.from(e.target.files || [])), e.target.value = "";
										}
									}), Y ? /* @__PURE__ */ (0, h.jsxs)(h.Fragment, { children: [/* @__PURE__ */ (0, h.jsx)(be, {
										"aria-hidden": "true",
										className: "size-6"
									}), /* @__PURE__ */ (0, h.jsx)("p", {
										role: "status",
										className: "flex self-stretch items-center justify-center text-sm",
										children: I === "reloading" ? "Saving your workspace and reloading…" : `Installing ${Z}…`
									})] }) : J ? /* @__PURE__ */ (0, h.jsxs)(h.Fragment, { children: [
										/* @__PURE__ */ (0, h.jsx)(ne, {
											"aria-hidden": "true",
											className: "size-6"
										}),
										/* @__PURE__ */ (0, h.jsx)("p", {
											className: "flex self-stretch items-center justify-center text-sm font-medium",
											children: "Installed and active"
										}),
										s ? /* @__PURE__ */ (0, h.jsx)(c, {
											onClick: () => void xt(),
											children: "Reload editor"
										}) : /* @__PURE__ */ (0, h.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Reload this page after saving your work."
										})
									] }) : /* @__PURE__ */ (0, h.jsxs)(h.Fragment, { children: [/* @__PURE__ */ (0, h.jsx)(_e, {
										"aria-hidden": "true",
										className: "size-6 text-muted-foreground"
									}), N ? /* @__PURE__ */ (0, h.jsxs)(h.Fragment, { children: [/* @__PURE__ */ (0, h.jsx)("p", {
										className: "flex max-w-full self-stretch items-center justify-center break-all text-sm",
										"aria-live": "polite",
										children: N.name
									}), /* @__PURE__ */ (0, h.jsxs)("div", {
										className: "flex flex-wrap justify-center gap-2",
										children: [/* @__PURE__ */ (0, h.jsx)(c, {
											onClick: () => void bt(),
											children: "Install"
										}), /* @__PURE__ */ (0, h.jsxs)(c, {
											variant: "outline",
											onClick: () => {
												P(null), F("");
											},
											"aria-label": "Remove selected ZIP",
											children: [/* @__PURE__ */ (0, h.jsx)(te, {
												"aria-hidden": "true",
												className: "size-3.5"
											}), "Remove"]
										})]
									})] }) : /* @__PURE__ */ (0, h.jsxs)(h.Fragment, { children: [/* @__PURE__ */ (0, h.jsx)("p", {
										className: "flex self-stretch items-center justify-center text-sm",
										children: "Upload (drag and drop) to install your plugin"
									}), /* @__PURE__ */ (0, h.jsx)(c, {
										variant: "outline",
										onClick: () => rt.current?.click(),
										children: "Browse"
									})] })] })]
								})]
							}),
							tt ? /* @__PURE__ */ (0, h.jsx)(f, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, h.jsx)(ve, { children: tt })
							}) : null,
							/* @__PURE__ */ (0, h.jsxs)("div", {
								className: "flex flex-col gap-2",
								children: [/* @__PURE__ */ (0, h.jsxs)(de, {
									className: "text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, h.jsx)(ue, {
										asChild: !0,
										children: /* @__PURE__ */ (0, h.jsxs)(c, {
											variant: "ghost",
											className: "group justify-start px-0 text-sm text-foreground",
											children: [/* @__PURE__ */ (0, h.jsx)(me, { className: "size-4 group-data-[state=open]:rotate-90" }), "Other ways to download"]
										})
									}), /* @__PURE__ */ (0, h.jsxs)(le, {
										className: "space-y-3 pt-3",
										children: [/* @__PURE__ */ (0, h.jsxs)("p", { children: [
											"You can always download ",
											Z,
											" from your",
											" ",
											/* @__PURE__ */ (0, h.jsx)("a", {
												className: "underline",
												href: Ct,
												target: "_blank",
												rel: "noreferrer",
												children: "MapSVG Dashboard"
											}),
											"."
										] }), $e ? /* @__PURE__ */ (0, h.jsxs)("p", { children: [
											"Sign in with",
											" ",
											/* @__PURE__ */ (0, h.jsx)("strong", {
												className: "break-all font-medium",
												children: $e
											}),
											" — the same email you used to activate Lite."
										] }) : /* @__PURE__ */ (0, h.jsx)("p", { children: "Sign in with the same email you used to activate Lite." })]
									})]
								}), /* @__PURE__ */ (0, h.jsxs)(de, {
									className: "text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, h.jsx)(ue, {
										asChild: !0,
										children: /* @__PURE__ */ (0, h.jsxs)(c, {
											variant: "ghost",
											className: "group justify-start px-0 text-sm text-foreground",
											children: [/* @__PURE__ */ (0, h.jsx)(me, { className: "size-4 group-data-[state=open]:rotate-90" }), "How to install manually"]
										})
									}), /* @__PURE__ */ (0, h.jsx)(le, {
										className: "pt-2",
										children: /* @__PURE__ */ (0, h.jsxs)("ol", {
											className: "list-decimal space-y-2 pl-5",
											children: [
												/* @__PURE__ */ (0, h.jsx)("li", { children: "Download the plugin ZIP, then drop it in the upload zone above or use Browse." }),
												/* @__PURE__ */ (0, h.jsxs)("li", { children: [
													"Click Install to install and activate the ",
													Z,
													" add-on. You can also use Plugins → Add New Plugin → Upload Plugin."
												] }),
												/* @__PURE__ */ (0, h.jsx)("li", { children: "Keep MapSVG Lite active. Your license key stays the same. Reload the editor after installation." })
											]
										})
									})]
								})]
							})
						]
					}) : /* @__PURE__ */ (0, h.jsxs)("div", {
						className: "flex min-h-full flex-col justify-center gap-4 text-center",
						children: [
							k === "confirming" ? /* @__PURE__ */ (0, h.jsx)(be, { className: "mx-auto size-6" }) : null,
							/* @__PURE__ */ (0, h.jsx)("p", {
								role: "status",
								className: "text-sm",
								children: k === "verification-error" ? "Your payment status needs to be checked." : "Confirming your upgrade…"
							}),
							Ye ? /* @__PURE__ */ (0, h.jsx)(f, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, h.jsx)(ve, { children: Ye })
							}) : null,
							k === "verification-error" ? /* @__PURE__ */ (0, h.jsx)(c, {
								className: "mx-auto",
								onClick: () => {
									j(""), S && D(!0), A(S ? "checkout" : "confirming");
								},
								children: "Check payment status"
							}) : null
						]
					}) : /* @__PURE__ */ (0, h.jsxs)("div", {
						className: "space-y-5",
						children: [
							b ? /* @__PURE__ */ (0, h.jsx)(f, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, h.jsxs)(ve, { children: [b, /* @__PURE__ */ (0, h.jsx)(c, {
									variant: "link",
									onClick: () => {
										let e = _?.plans.find((e) => e.priceId === T);
										e ? gt(e) : _t();
									},
									children: "Try again"
								})] })
							}) : null,
							_?.plans.length ? /* @__PURE__ */ (0, h.jsxs)("div", {
								ref: dt,
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, h.jsx)("p", {
										className: "mx-px px-4 text-sm font-medium",
										children: "Choose your plan"
									}),
									/* @__PURE__ */ (0, h.jsx)(pe, {
										value: T,
										"aria-label": "Upgrade plan",
										disabled: Ke || y,
										onValueChange: (e) => {
											let t = _.plans.find((t) => t.priceId === e);
											t && !Ke && gt(t);
										},
										className: "gap-1 rounded-lg border",
										children: _.plans.map((e, t) => /* @__PURE__ */ (0, h.jsxs)("label", {
											htmlFor: `${st}-${t}`,
											className: oe("flex cursor-pointer items-center gap-3 rounded-md px-4 py-3 text-sm ring-1 ring-inset", T === e.priceId ? "ring-foreground" : "ring-transparent"),
											children: [/* @__PURE__ */ (0, h.jsxs)("span", {
												className: "flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, h.jsxs)("span", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, h.jsx)("span", {
														className: "block font-medium",
														children: v[e.slug] || e.title
													}), /* @__PURE__ */ (0, h.jsxs)("span", {
														className: "block space-y-1 text-xs text-muted-foreground",
														children: [
															/* @__PURE__ */ (0, h.jsxs)("span", {
																className: "flex items-center gap-1.5",
																children: [/* @__PURE__ */ (0, h.jsx)(Ee, {
																	"aria-hidden": "true",
																	className: "size-3.5 shrink-0"
																}), e.numDomainsMax === 0 ? "Unlimited sites" : `${e.numDomainsMax} ${e.numDomainsMax === 1 ? "site" : "sites"}`]
															}),
															Ie[e.slug] ? /* @__PURE__ */ (0, h.jsxs)("span", {
																className: "flex items-center gap-1.5",
																children: [/* @__PURE__ */ (0, h.jsx)(ge, {
																	"aria-hidden": "true",
																	className: "size-3.5 shrink-0"
																}), Ie[e.slug]]
															}) : null,
															e.updateRequired ? /* @__PURE__ */ (0, h.jsx)("span", {
																className: "text-amber-700",
																children: "Update Lite to continue"
															}) : null
														]
													})]
												}), /* @__PURE__ */ (0, h.jsx)("strong", {
													className: "font-semibold tabular-nums",
													children: Be(e)
												})]
											}), /* @__PURE__ */ (0, h.jsx)(fe, {
												id: `${st}-${t}`,
												value: e.priceId,
												"aria-label": `${v[e.slug] || e.title} · ${Be(e)}`
											})]
										}, e.priceId))
									}),
									/* @__PURE__ */ (0, h.jsx)("p", {
										className: "mx-px px-4 text-xs text-muted-foreground",
										children: "Your license key, connected sites and purchased AI credits stay with your license."
									})
								]
							}) : _ && !y && !b ? /* @__PURE__ */ (0, h.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No upgrade plans are available for this license."
							}) : null,
							$?.updateRequired ? /* @__PURE__ */ (0, h.jsx)(f, { children: /* @__PURE__ */ (0, h.jsxs)(ve, {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, h.jsxs)("p", { children: [
										v[$.slug] || $.title,
										$.version ? ` ${$.version}` : "",
										" requires MapSVG Lite",
										" ",
										$.requiresLiteVersion,
										" or newer. Update Lite before purchasing."
									] }),
									/* @__PURE__ */ (0, h.jsx)(c, {
										asChild: !0,
										children: /* @__PURE__ */ (0, h.jsxs)("a", {
											href: new URL("update-core.php", window.location.href).href,
											target: "_blank",
											rel: "noreferrer",
											children: ["Open WordPress updates", /* @__PURE__ */ (0, h.jsx)(he, {
												"aria-hidden": "true",
												className: "size-3.5"
											})]
										})
									}),
									/* @__PURE__ */ (0, h.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "After updating Lite, reload this editor to continue."
									})
								]
							}) }) : null,
							y || E || S ? /* @__PURE__ */ (0, h.jsxs)("div", {
								className: "relative",
								style: { height: qe },
								"data-slot": "upgrade-checkout-frame",
								"aria-busy": y || E,
								children: [S ? /* @__PURE__ */ (0, h.jsx)(De, {
									frame: ut,
									checkoutUrl: S.checkoutUrl,
									onNavigationStart: G
								}, S.purchaseId) : null, y || E ? /* @__PURE__ */ (0, h.jsx)("div", {
									className: "absolute inset-0 bg-background",
									children: /* @__PURE__ */ (0, h.jsxs)("div", {
										role: "status",
										className: "sticky top-0 flex h-40 items-center justify-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, h.jsx)(be, { "aria-hidden": "true" }), y ? "Loading upgrade plans…" : S ? "Loading payment form…" : "Preparing checkout…"]
									})
								}) : null]
							}) : null
						]
					}) : /* @__PURE__ */ (0, h.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, h.jsx)(ye, {
							title: "Activate your Lite license",
							help: "Activate your existing key, or verify your email to get a free Lite key before upgrading. Your license ID and key stay the same when you upgrade.",
							hideDivider: !0,
							children: /* @__PURE__ */ (0, h.jsx)(Se, { activationOnly: !0 })
						}), ee(l.licenseProductSlug || l.plan) ? /* @__PURE__ */ (0, h.jsx)(Ce, {}) : null]
					})
				}),
				/* @__PURE__ */ (0, h.jsxs)(o, {
					className: "shrink-0 border-t border-border px-6 py-4",
					children: [
						/* @__PURE__ */ (0, h.jsxs)(c, {
							variant: "outline",
							disabled: X,
							onClick: () => {
								X || r(!1);
							},
							children: [k === "complete" ? null : /* @__PURE__ */ (0, h.jsx)(ae, { className: "size-4" }), k === "complete" ? "Done" : "Go back"]
						}),
						Q?.pluginsUrl ? /* @__PURE__ */ (0, h.jsx)(c, {
							asChild: !0,
							children: /* @__PURE__ */ (0, h.jsxs)("a", {
								href: Q.pluginsUrl,
								target: "_blank",
								rel: "noreferrer",
								children: ["Open WordPress Plugins", /* @__PURE__ */ (0, h.jsx)(he, {
									"aria-hidden": "true",
									className: "size-3.5"
								})]
							})
						}) : null,
						X ? /* @__PURE__ */ (0, h.jsxs)(c, {
							variant: "outline",
							disabled: !0,
							children: ["Open MapSVG Dashboard", /* @__PURE__ */ (0, h.jsx)(he, { className: "size-3.5" })]
						}) : /* @__PURE__ */ (0, h.jsx)(c, {
							asChild: !0,
							variant: Q?.state === "missing" ? "default" : "outline",
							children: /* @__PURE__ */ (0, h.jsxs)("a", {
								href: Ct,
								target: "_blank",
								rel: "noreferrer",
								children: [Q?.state === "missing" ? "Download from MapSVG Dashboard" : "Open MapSVG Dashboard", /* @__PURE__ */ (0, h.jsx)(he, { className: "size-3.5" })]
							})
						})
					]
				})
			]
		})
	});
}
//#endregion
export { He as UpgradeDialog };

//# sourceMappingURL=UpgradeDialog-CJwZXS63.js.map