import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Fr as t, Ir as n, Nr as r, Pr as i, Rr as a, _r as o, dr as s, fn as c, fr as ee, gi as l, gr as u, kt as te, lr as ne, mn as re, nr as ie, pn as ae, pr as oe, sr as se, xi as d, yi as ce } from "./admin-startup-DQljtyXz.js";
import { n as le, r as ue, t as de } from "./collapsible-DcpuJduW.js";
import { n as fe, t as pe } from "./radio-group-CKaWpzkA.js";
import { t as me } from "./chevron-right-BW_l-JRX.js";
import { t as he } from "./external-link-iZNtXTxa.js";
import { t as ge } from "./upload-SZBr-lti.js";
import { n as f, t as p } from "./alert-D9Bo1rRQ.js";
import { t as _e } from "./SettingsSection-BrRDzGBu.js";
import { t as ve } from "./spinner-DIQEcApd.js";
import { l as ye, r as m, t as be } from "./LicenseSettingsPage-XR0THw5W.js";
import { LiteEnrollmentForm as xe, t as Se } from "./UsageDialog-Bnz8r6cM.js";
var Ce = t("download", [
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
]), we = t("globe", [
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
]), Te = t("sparkles", [
	["path", {
		d: "M11.017 2.814a1 1 0 0 1 1.966 0l1.051 5.558a2 2 0 0 0 1.594 1.594l5.558 1.051a1 1 0 0 1 0 1.966l-5.558 1.051a2 2 0 0 0-1.594 1.594l-1.051 5.558a1 1 0 0 1-1.966 0l-1.051-5.558a2 2 0 0 0-1.594-1.594l-5.558-1.051a1 1 0 0 1 0-1.966l5.558-1.051a2 2 0 0 0 1.594-1.594z",
		key: "1s2grr"
	}],
	["path", {
		d: "M20 2v4",
		key: "1rf3ol"
	}],
	["path", {
		d: "M22 4h-4",
		key: "gwowj6"
	}],
	["circle", {
		cx: "4",
		cy: "20",
		r: "2",
		key: "6kqj1y"
	}]
]), h = /* @__PURE__ */ e(d(), 1), g = l();
function Ee({ checkoutUrl: e, frame: t, onNavigationStart: n }) {
	return (0, h.useEffect)(() => {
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
	]), /* @__PURE__ */ (0, g.jsx)("iframe", {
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
var _ = /* @__PURE__ */ e(ce(), 1), v = [
	"#f59e0b",
	"#ec4899",
	"#8b5cf6",
	"#3b82f6",
	"#22c55e",
	"#ef4444"
];
function De() {
	let e = (0, h.useRef)(null), t = (0, h.useRef)(null), n = u(), [r, i] = (0, h.useState)(0);
	return (0, h.useEffect)(() => {
		let e = (e) => {
			e.code !== "KeyC" || !e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey || e.repeat || (e.preventDefault(), e.stopPropagation(), i((e) => e + 1));
		};
		return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
	}, []), (0, h.useEffect)(() => {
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
		let c = window.setTimeout(() => {
			let e = r.getBoundingClientRect(), t = n.getBoundingClientRect(), o = e.left + e.width / 2 - t.left, s = e.top + e.height / 2 - t.top;
			if (!i?.matches) for (let e = 0; e < 64; e++) {
				let r = document.createElement("span"), i = 2800 + Math.random() * 1200, c = (Math.random() - .5) * t.width * 1.25, ee = -t.height * (.4 + Math.random() * .35), l = Math.random() * 360, u = (Math.random() - .5) * 1440;
				Object.assign(r.style, {
					position: "absolute",
					left: "0",
					top: "0",
					width: "6px",
					height: "10px",
					borderRadius: e % 3 == 0 ? "50%" : "1px",
					backgroundColor: v[e % v.length]
				}), n.appendChild(r);
				let te = Array.from({ length: 25 }, (e, n) => {
					let r = n / 24, a = r * i / 1e3;
					return {
						offset: r,
						transform: `translate3d(${o + c * a * .55}px, ${s + ee * a + .5 * t.height * .85 * a ** 2}px, 0) rotate(${l + u * r}deg) rotateY(${r * 720}deg)`,
						opacity: r > .8 ? (1 - r) / .2 : 1
					};
				}), ne = r.animate(te, {
					duration: i,
					easing: "linear",
					fill: "both"
				});
				a.push(ne), ne.finished.then(() => r.remove(), () => {});
			}
		}, 220);
		return () => {
			window.clearTimeout(c), i?.removeEventListener("change", s), o();
		};
	}, [n, r]), /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [/* @__PURE__ */ (0, g.jsx)("span", {
		ref: e,
		"aria-hidden": "true",
		className: "block text-[32px] leading-8",
		children: "🎉"
	}), (0, _.createPortal)(/* @__PURE__ */ (0, g.jsx)("div", {
		ref: t,
		"aria-hidden": "true",
		"data-slot": "upgrade-confetti",
		className: "pointer-events-none fixed inset-0 z-[60] overflow-hidden"
	}), n ?? document.body)] });
}
//#endregion
//#region src/lib/license-upgrade-api.ts
async function y(e, t, n = 2e4) {
	let r = ae(), i = new AbortController(), a = window.setTimeout(() => i.abort(), n);
	try {
		let n = await c(`${r.apiUrl.replace(/\/?$/, "")}/license-upgrades${e}`, {
			method: t === void 0 ? "GET" : "POST",
			credentials: "same-origin",
			cache: "no-store",
			signal: i.signal,
			headers: {
				Accept: "application/json",
				"X-WP-Nonce": r.nonce,
				...t === void 0 ? {} : { "Content-Type": "application/json" }
			},
			...t === void 0 ? {} : { body: JSON.stringify(t) }
		}), a = await n.json().catch(() => null);
		if (!n.ok) throw new m(a?.error || a?.message || "Could not complete the upgrade. Please try again.", n.status, a);
		if (!a || typeof a != "object") throw Error("MapSVG returned an invalid upgrade response.");
		return a;
	} finally {
		window.clearTimeout(a);
	}
}
var Oe = () => y("/plans"), ke = (e, t) => y("/purchases", {
	priceId: e,
	requestId: t
}), Ae = (e) => y(`/purchases/${encodeURIComponent(e)}`);
async function je(e, t) {
	let n = ae(), r = new FormData();
	r.append("purchaseId", e), r.append("pluginZip", t, t.name);
	let i = new AbortController(), a = window.setTimeout(() => i.abort(), 18e4);
	try {
		let e = await c(`${n.apiUrl.replace(/\/?$/, "")}/license-upgrades/install-upload`, {
			method: "POST",
			credentials: "same-origin",
			cache: "no-store",
			body: r,
			signal: i.signal,
			headers: {
				Accept: "application/json",
				"X-WP-Nonce": n.nonce
			}
		}), t = await e.json().catch(() => null);
		if (!e.ok) throw new m(t?.error || t?.message || "Could not install your uploaded ZIP. Try again or upload it from WordPress Plugins.", e.status, t);
		if (!t || typeof t != "object") throw Error("WordPress returned an invalid installation response.");
		return t;
	} finally {
		window.clearTimeout(a);
	}
}
//#endregion
//#region src/components/global-settings/UpgradeDialog.tsx
var Me = 1e3, Ne = 12e4, Pe = {
	"mapsvg-personal": "MapSVG Personal",
	"mapsvg-professional": "MapSVG Professional",
	"mapsvg-business": "MapSVG Business"
}, Fe = {
	"mapsvg-personal": "Standard AI usage",
	"mapsvg-professional": "x3 AI usage",
	"mapsvg-business": "x5 AI usage"
}, Ie = /* @__PURE__ */ new Set(["upgrade_purchase_superseded", "upgrade_purchase_canceled"]), Le = class extends Error {};
function Re(e) {
	if (!(e instanceof m)) return;
	let t = e.payload?.code ?? e.payload?.data?.code;
	return typeof t == "string" ? t : void 0;
}
function ze(e) {
	let t = new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: e.currency
	}).format(e.amountMinor / 100), n = e.billingCycle;
	return `${t}${n ? ` / ${n.frequency > 1 ? `${n.frequency} ${n.interval}s` : n.interval}` : " one-time"}`;
}
function Be(e) {
	if (typeof e != "string" || !e) return null;
	try {
		let t = new URL(e, window.location.href);
		return t.origin === window.location.origin && ["http:", "https:"].includes(t.protocol) ? t.href : null;
	} catch {
		return null;
	}
}
function Ve({ open: e, onOpenChange: t, onReloadEditor: c }) {
	let l = ae(), u = Se(), d = !!(u?.hasCode && u.ok), [ce, _] = (0, h.useState)(!1), v = d && !ce, [y, Ve] = (0, h.useState)(null), [b, He] = (0, h.useState)(!1), [Ue, x] = (0, h.useState)(""), [S, C] = (0, h.useState)(null), [We, w] = (0, h.useState)(null), [T, Ge] = (0, h.useState)(""), [E, D] = (0, h.useState)(!1), [Ke, O] = (0, h.useState)(!1), [qe, Je] = (0, h.useState)(Me), [k, A] = (0, h.useState)("checkout"), [Ye, j] = (0, h.useState)(""), [M, Xe] = (0, h.useState)(null), [Ze, Qe] = (0, h.useState)(""), [$e, et] = (0, h.useState)(""), [N, P] = (0, h.useState)(null), [tt, F] = (0, h.useState)(""), [I, L] = (0, h.useState)("idle"), [nt, R] = (0, h.useState)(!1), rt = (0, h.useRef)(null), z = (0, h.useRef)(!1), B = (0, h.useRef)(!1), it = (0, h.useRef)(null), at = (0, h.useRef)(c);
	at.current = c;
	let ot = (0, h.useId)(), st = `mapsvg-upgrade-download-${ot.replace(/[^a-zA-Z0-9_-]/g, "")}`, ct = (0, h.useRef)(null), lt = (0, h.useRef)(null), V = (0, h.useRef)(null), ut = (0, h.useRef)(null), H = (0, h.useRef)(0), U = (0, h.useRef)(0), W = (0, h.useRef)(e);
	W.current = e;
	let dt = (0, h.useRef)(!1), ft = (0, h.useRef)(/* @__PURE__ */ new Set()), G = (0, h.useRef)(null), pt = (0, h.useRef)(async () => {}), K = (0, h.useCallback)(() => {
		V.current && (V.current.scrollTop = 0);
	}, []);
	(0, h.useEffect)(() => {
		if (!e || !b && !E) return;
		K();
		let t = window.requestAnimationFrame(K);
		return () => window.cancelAnimationFrame(t);
	}, [
		e,
		b,
		E,
		T,
		S?.purchaseId,
		K
	]);
	let q = (0, h.useCallback)((e) => {
		G.current = null, C(null), w(null), O(!1), D(!1), A("checkout"), x(e);
	}, []), mt = (0, h.useCallback)((e) => {
		dt.current = !0, Qe(e.slug || ""), Xe(Be(e.manualDownloadUrl)), e.accountEmail && et(e.accountEmail), O(!1), D(!1), j(""), A("complete"), it.current?.purchaseId === e.purchaseId && it.current.slug === e.slug && L("installed"), V.current && (V.current.scrollTop = 0), ft.current.has(e.purchaseId) || (ft.current.add(e.purchaseId), ye().then((e) => {
			window.dispatchEvent(new CustomEvent("mapsvg:ai-usage-updated", { detail: {
				licenses: e.licenses,
				purchaseCompleted: !0
			} }));
		}).catch(() => {}));
	}, []), ht = (0, h.useCallback)(async (e) => {
		if (dt.current) return;
		let t = H.current, n = ++U.current, r = G.current;
		if (Ge(e.priceId), C(null), w(null), x(""), e.updateRequired) {
			D(!1);
			return;
		}
		D(!0), Je(Me), x(""), G.current?.priceId !== e.priceId && (G.current = {
			priceId: e.priceId,
			requestId: ie()
		});
		let i = G.current.requestId;
		try {
			let r = await ke(e.priceId, i);
			W.current && t === H.current && n === U.current && (G.current?.requestId === i && (G.current.purchase = r), C(r));
		} catch (e) {
			if (W.current && t === H.current && n === U.current) {
				let t = Re(e);
				if (t && Ie.has(t) && (G.current = null), t === "upgrade_license_changed" || t === "upgrade_lite_update_required") {
					G.current = null, pt.current();
					return;
				}
				if (t === "upgrade_payment_processing") {
					O(!0);
					let t = e instanceof m ? e.payload?.purchaseId : null, n = typeof t == "string" ? t : r?.purchase?.purchaseId;
					if (n) {
						G.current = r, w(n), A("confirming"), D(!1);
						return;
					}
				}
				D(!1), x(e instanceof Error ? e.message : "Could not prepare checkout.");
			}
		}
	}, []), gt = (0, h.useCallback)(async () => {
		let e = ++H.current;
		U.current++, He(!0), x("");
		try {
			let t = await Oe();
			if (!W.current || e !== H.current) return;
			Ve(t), et(t.accountEmail || ""), _(!1), t.installation ? A("confirming") : t.plans[0] && ht(t.plans[0]);
		} catch (t) {
			W.current && e === H.current && (t instanceof m && t.payload?.code === "activation_required" && _(!0), x(t instanceof Error ? t.message : "Could not load upgrade plans."));
		} finally {
			W.current && e === H.current && He(!1);
		}
	}, [ht]);
	pt.current = gt, (0, h.useEffect)(() => (Ve(null), _(!1), C(null), w(null), Ge(""), D(!1), O(!1), Je(Me), A("checkout"), x(""), j(""), Xe(null), Qe(""), P(null), F(""), L("idle"), R(!1), z.current = !1, B.current = !1, dt.current = !1, et(""), G.current = null, e && d ? gt() : He(!1), () => {
		H.current++, U.current++;
	}), [
		e,
		d,
		u,
		gt
	]);
	let J = We ?? S?.purchaseId ?? y?.installation?.purchaseId;
	(0, h.useEffect)(() => {
		if (!e || !v || !J || k === "verification-error" || k === "complete") return;
		let t = H.current, n = U.current, r = !1, i = !1, a = 0, o = async () => {
			if (!(r || i)) {
				i = !0;
				try {
					let e = await Ae(J);
					if (r || t !== H.current || n !== U.current) return;
					if (e.purchaseId !== J || e.licenseId !== y?.license.id) throw new Le("This purchase does not match the activated license.");
					if (a = 0, e.status === "fulfilled") mt(e);
					else if (["superseded", "canceled"].includes(e.status)) r = !0, q("This checkout is no longer available. Choose your plan or try again to open a new checkout.");
					else if (e.status === "processing") O(!0);
					else if (!["ready", "creating"].includes(e.status)) throw new Le("This checkout is no longer available. Your paid license, if completed, remains in Dashboard.");
				} catch (e) {
					if (r || t !== H.current || n !== U.current) return;
					let i = Re(e);
					if (i && Ie.has(i)) {
						r = !0, q(e instanceof Error ? e.message : "This checkout is no longer available.");
						return;
					}
					a++, (a >= 6 || e instanceof Le || e instanceof m && [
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
		v,
		J,
		k,
		y?.license.id,
		mt,
		q
	]), (0, h.useEffect)(() => {
		if (!e || !S) return;
		let t = (e) => {
			e.origin !== new URL(S.checkoutUrl).origin || e.source !== lt.current?.contentWindow || e.data?.purchaseId !== S.purchaseId || (e.data.type === "mapsvg:license-upgrade-checkout-height" && Number.isFinite(e.data.height) && Je(Math.max(300, Math.min(1600, e.data.height))), e.data.type === "mapsvg:license-upgrade-purchase" && k === "checkout" && (e.data.status === "loaded" ? (D(!1), ut.current?.querySelector("[aria-checked=\"true\"]")?.focus({ preventScroll: !0 }), V.current && (V.current.scrollTop = 0)) : [
				"processing",
				"paid",
				"fulfilled"
			].includes(e.data.status) ? (O(!0), (e.data.status === "paid" || e.data.status === "fulfilled") && A("confirming")) : e.data.status === "ready" || e.data.status === "error" ? (O(!1), D(!1)) : ["superseded", "canceled"].includes(e.data.status) && q("This checkout is no longer available. Choose your plan or try again to open a new checkout.")));
		};
		return window.addEventListener("message", t), () => window.removeEventListener("message", t);
	}, [
		e,
		S,
		k,
		q
	]), (0, h.useEffect)(() => {
		if (!e || k !== "confirming") return;
		let t = window.setTimeout(() => {
			A("verification-error"), D(!1), j("Payment confirmation is taking longer than expected. Check its status without starting another purchase.");
		}, Ne);
		return () => window.clearTimeout(t);
	}, [
		e,
		k,
		J
	]);
	let _t = y?.uploadMaxBytes && y.uploadMaxBytes > 0 ? y.uploadMaxBytes : 50 * 1024 * 1024, vt = (e) => {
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
		if (t.size > _t) {
			F(`This ZIP is too large. The upload limit is ${Math.round(_t / 1024 / 1024 * 10) / 10} MB.`);
			return;
		}
		P(t);
	}, yt = async () => {
		if (!N || !J || !dt.current || z.current) return;
		let e = H.current;
		z.current = !0, F(""), L("installing");
		try {
			let t = await je(J, N);
			if (!W.current || e !== H.current) return;
			if (t.installed !== !0 || t.reloadRequired !== !0 || t.slug !== Ze) throw Error("WordPress did not confirm installation of your purchased plan. Retry or upload the ZIP from WordPress Plugins.");
			it.current = {
				purchaseId: J,
				slug: t.slug
			}, L("installed");
		} catch (t) {
			W.current && e === H.current && (L("idle"), F(t instanceof Error ? t.message : "Could not install the uploaded ZIP. Try again or use WordPress Plugins → Add New Plugin → Upload Plugin."));
		} finally {
			z.current = !1;
		}
	}, bt = async () => {
		if (!at.current || I !== "installed" || B.current) return;
		B.current = !0;
		let e = H.current;
		F(""), L("reloading");
		try {
			await at.current(), W.current && e === H.current && L("installed");
		} catch (t) {
			W.current && e === H.current && (L("installed"), F(t instanceof Error ? t.message : "Could not save your workspace before reloading. Save your changes and try again."));
		} finally {
			B.current = !1;
		}
	}, Y = I === "installed" || I === "reloading", X = I === "installing" || I === "reloading";
	(0, h.useEffect)(() => {
		if (!e || k !== "complete") return;
		let t = (e) => {
			Array.from(e.dataTransfer?.types || []).includes("Files") && e.preventDefault();
		};
		return window.addEventListener("dragover", t), window.addEventListener("drop", t), () => {
			window.removeEventListener("dragover", t), window.removeEventListener("drop", t);
		};
	}, [e, k]);
	let Z = e && (k === "confirming" || X);
	(0, h.useLayoutEffect)(() => {
		if (!Z) return;
		let e = [], t = ct.current;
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
		return ct.current?.focus({ preventScroll: !0 }), () => {
			for (let e of r) window.removeEventListener(e, n, !0);
			for (let t of e.reverse()) t();
		};
	}, [Z]);
	let xt = k !== "checkout" || !!y?.installation, Q = Pe[Ze] || "MapSVG", St = l.dashboardUrl || "https://mapsvg.com/dashboard", $ = y?.plans.find((e) => e.priceId === T);
	return /* @__PURE__ */ (0, g.jsx)(se, {
		open: e,
		onOpenChange: (e) => {
			Z || t(e);
		},
		children: /* @__PURE__ */ (0, g.jsxs)(ne, {
			ref: ct,
			"aria-describedby": void 0,
			"aria-busy": Z,
			showCloseButton: !Z,
			onEscapeKeyDown: (e) => {
				Z && e.preventDefault();
			},
			onInteractOutside: (e) => e.preventDefault(),
			className: a("flex max-h-[85vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl", v && "h-[85vh]"),
			children: [
				/* @__PURE__ */ (0, g.jsx)(ee, {
					className: "shrink-0 border-b border-border px-6 py-5",
					children: /* @__PURE__ */ (0, g.jsx)(oe, { children: k === "complete" ? Y ? "Installed" : "Payment confirmed" : v ? "Checkout" : "Upgrade MapSVG" })
				}),
				/* @__PURE__ */ (0, g.jsx)("div", {
					ref: V,
					className: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-6",
					"data-slot": "upgrade-body",
					onWheel: (e) => e.stopPropagation(),
					onTouchMove: (e) => e.stopPropagation(),
					onFocusCapture: () => {
						(b || E) && K();
					},
					children: v ? xt ? k === "complete" ? /* @__PURE__ */ (0, g.jsxs)("div", {
						className: "flex min-h-full flex-col justify-center gap-6",
						children: [
							/* @__PURE__ */ (0, g.jsxs)("div", {
								className: "space-y-3 text-center",
								children: [
									Y ? /* @__PURE__ */ (0, g.jsx)(r, {
										"aria-hidden": "true",
										className: "mx-auto size-8"
									}) : /* @__PURE__ */ (0, g.jsx)(De, {}),
									/* @__PURE__ */ (0, g.jsx)("h2", {
										className: "text-lg font-semibold",
										children: Y ? `${Q} is installed and active` : `Your ${Q} upgrade is ready`
									}),
									Y ? /* @__PURE__ */ (0, g.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Reload the editor when you are ready to use your new features."
									}) : null
								]
							}),
							/* @__PURE__ */ (0, g.jsxs)("div", {
								className: "my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:grid-rows-[auto_auto_auto]",
								"data-slot": "upgrade-package-actions",
								children: [/* @__PURE__ */ (0, g.jsxs)("div", {
									className: "grid min-w-0 items-center justify-items-center gap-3 rounded-lg border p-4 text-center sm:row-span-3 sm:grid-rows-subgrid",
									children: [
										/* @__PURE__ */ (0, g.jsx)(Ce, {
											"aria-hidden": "true",
											className: "size-6 text-muted-foreground"
										}),
										/* @__PURE__ */ (0, g.jsx)("p", {
											className: "flex self-stretch items-center justify-center text-sm font-medium",
											children: "Download your plugin"
										}),
										X ? /* @__PURE__ */ (0, g.jsxs)(n, {
											disabled: !0,
											children: ["Download ", Q]
										}) : /* @__PURE__ */ (0, g.jsx)(n, {
											asChild: !0,
											children: /* @__PURE__ */ (0, g.jsxs)("a", {
												href: M || St,
												target: M ? st : "_blank",
												rel: M ? void 0 : "noreferrer",
												referrerPolicy: "no-referrer",
												children: [/* @__PURE__ */ (0, g.jsx)(Ce, {
													"aria-hidden": "true",
													className: "size-4"
												}), M ? `Download ${Q}` : "Download from Dashboard"]
											})
										}),
										M ? /* @__PURE__ */ (0, g.jsx)("iframe", {
											name: st,
											title: "Plugin download",
											hidden: !0,
											"aria-hidden": "true",
											referrerPolicy: "no-referrer"
										}) : null
									]
								}), /* @__PURE__ */ (0, g.jsxs)("div", {
									className: a("grid min-w-0 items-center justify-items-center gap-3 rounded-lg border border-dashed p-4 text-center sm:row-span-3 sm:grid-rows-subgrid", nt && !X && "bg-accent"),
									role: "group",
									"aria-label": "Upload plugin ZIP",
									"aria-busy": X,
									onDragOver: (e) => {
										e.preventDefault(), e.stopPropagation(), X || R(!0);
									},
									onDragLeave: (e) => {
										e.currentTarget.contains(e.relatedTarget) || R(!1);
									},
									onDrop: (e) => {
										e.preventDefault(), e.stopPropagation(), R(!1), X || vt(Array.from(e.dataTransfer.files));
									},
									children: [/* @__PURE__ */ (0, g.jsx)(te, {
										ref: rt,
										type: "file",
										accept: ".zip,application/zip,application/x-zip-compressed",
										"aria-label": "Choose plugin ZIP",
										className: "sr-only",
										disabled: X || Y,
										onChange: (e) => {
											vt(Array.from(e.target.files || [])), e.target.value = "";
										}
									}), X ? /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [/* @__PURE__ */ (0, g.jsx)(ve, {
										"aria-hidden": "true",
										className: "size-6"
									}), /* @__PURE__ */ (0, g.jsx)("p", {
										role: "status",
										className: "flex self-stretch items-center justify-center text-sm",
										children: I === "reloading" ? "Saving your workspace and reloading…" : `Installing ${Q}…`
									})] }) : Y ? /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [
										/* @__PURE__ */ (0, g.jsx)(r, {
											"aria-hidden": "true",
											className: "size-6"
										}),
										/* @__PURE__ */ (0, g.jsx)("p", {
											className: "flex self-stretch items-center justify-center text-sm font-medium",
											children: "Installed and active"
										}),
										c ? /* @__PURE__ */ (0, g.jsx)(n, {
											onClick: () => void bt(),
											children: "Reload editor"
										}) : /* @__PURE__ */ (0, g.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Reload this page after saving your work."
										})
									] }) : /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [/* @__PURE__ */ (0, g.jsx)(ge, {
										"aria-hidden": "true",
										className: "size-6 text-muted-foreground"
									}), N ? /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [/* @__PURE__ */ (0, g.jsx)("p", {
										className: "flex max-w-full self-stretch items-center justify-center break-all text-sm",
										"aria-live": "polite",
										children: N.name
									}), /* @__PURE__ */ (0, g.jsxs)("div", {
										className: "flex flex-wrap justify-center gap-2",
										children: [/* @__PURE__ */ (0, g.jsx)(n, {
											onClick: () => void yt(),
											children: "Install"
										}), /* @__PURE__ */ (0, g.jsxs)(n, {
											variant: "outline",
											onClick: () => {
												P(null), F("");
											},
											"aria-label": "Remove selected ZIP",
											children: [/* @__PURE__ */ (0, g.jsx)(o, {
												"aria-hidden": "true",
												className: "size-3.5"
											}), "Remove"]
										})]
									})] }) : /* @__PURE__ */ (0, g.jsxs)(g.Fragment, { children: [/* @__PURE__ */ (0, g.jsx)("p", {
										className: "flex self-stretch items-center justify-center text-sm",
										children: "Upload (drag and drop) to install your plugin"
									}), /* @__PURE__ */ (0, g.jsx)(n, {
										variant: "outline",
										onClick: () => rt.current?.click(),
										children: "Browse"
									})] })] })]
								})]
							}),
							tt ? /* @__PURE__ */ (0, g.jsx)(p, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, g.jsx)(f, { children: tt })
							}) : null,
							/* @__PURE__ */ (0, g.jsxs)("div", {
								className: "flex flex-col gap-2",
								children: [/* @__PURE__ */ (0, g.jsxs)(de, {
									className: "text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, g.jsx)(ue, {
										asChild: !0,
										children: /* @__PURE__ */ (0, g.jsxs)(n, {
											variant: "ghost",
											className: "group justify-start px-0 text-sm text-foreground",
											children: [/* @__PURE__ */ (0, g.jsx)(me, { className: "size-4 group-data-[state=open]:rotate-90" }), "Other ways to download"]
										})
									}), /* @__PURE__ */ (0, g.jsxs)(le, {
										className: "space-y-3 pt-3",
										children: [/* @__PURE__ */ (0, g.jsxs)("p", { children: [
											"You can always download ",
											Q,
											" from your",
											" ",
											/* @__PURE__ */ (0, g.jsx)("a", {
												className: "underline",
												href: St,
												target: "_blank",
												rel: "noreferrer",
												children: "MapSVG Dashboard"
											}),
											"."
										] }), $e ? /* @__PURE__ */ (0, g.jsxs)("p", { children: [
											"Sign in with",
											" ",
											/* @__PURE__ */ (0, g.jsx)("strong", {
												className: "break-all font-medium",
												children: $e
											}),
											" — the same email you used to activate Lite."
										] }) : /* @__PURE__ */ (0, g.jsx)("p", { children: "Sign in with the same email you used to activate Lite." })]
									})]
								}), /* @__PURE__ */ (0, g.jsxs)(de, {
									className: "text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, g.jsx)(ue, {
										asChild: !0,
										children: /* @__PURE__ */ (0, g.jsxs)(n, {
											variant: "ghost",
											className: "group justify-start px-0 text-sm text-foreground",
											children: [/* @__PURE__ */ (0, g.jsx)(me, { className: "size-4 group-data-[state=open]:rotate-90" }), "How to install manually"]
										})
									}), /* @__PURE__ */ (0, g.jsx)(le, {
										className: "pt-2",
										children: /* @__PURE__ */ (0, g.jsxs)("ol", {
											className: "list-decimal space-y-2 pl-5",
											children: [
												/* @__PURE__ */ (0, g.jsx)("li", { children: "Download the plugin ZIP, then drop it in the upload zone above or use Browse." }),
												/* @__PURE__ */ (0, g.jsxs)("li", { children: [
													"Click Install to install and activate the ",
													Q,
													" add-on. You can also use Plugins → Add New Plugin → Upload Plugin."
												] }),
												/* @__PURE__ */ (0, g.jsx)("li", { children: "Keep MapSVG Lite active. Your license key stays the same. Reload the editor after installation." })
											]
										})
									})]
								})]
							})
						]
					}) : /* @__PURE__ */ (0, g.jsxs)("div", {
						className: "flex min-h-full flex-col justify-center gap-4 text-center",
						children: [
							k === "confirming" ? /* @__PURE__ */ (0, g.jsx)(ve, { className: "mx-auto size-6" }) : null,
							/* @__PURE__ */ (0, g.jsx)("p", {
								role: "status",
								className: "text-sm",
								children: k === "verification-error" ? "Your payment status needs to be checked." : "Confirming your upgrade…"
							}),
							Ye ? /* @__PURE__ */ (0, g.jsx)(p, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, g.jsx)(f, { children: Ye })
							}) : null,
							k === "verification-error" ? /* @__PURE__ */ (0, g.jsx)(n, {
								className: "mx-auto",
								onClick: () => {
									j(""), S && D(!0), A(S ? "checkout" : "confirming");
								},
								children: "Check payment status"
							}) : null
						]
					}) : /* @__PURE__ */ (0, g.jsxs)("div", {
						className: "space-y-5",
						children: [
							Ue ? /* @__PURE__ */ (0, g.jsx)(p, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, g.jsxs)(f, { children: [Ue, /* @__PURE__ */ (0, g.jsx)(n, {
									variant: "link",
									onClick: () => {
										let e = y?.plans.find((e) => e.priceId === T);
										e ? ht(e) : gt();
									},
									children: "Try again"
								})] })
							}) : null,
							y?.plans.length ? /* @__PURE__ */ (0, g.jsxs)("div", {
								ref: ut,
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, g.jsx)("p", {
										className: "mx-px px-4 text-sm font-medium",
										children: "Choose your plan"
									}),
									/* @__PURE__ */ (0, g.jsx)(pe, {
										value: T,
										"aria-label": "Upgrade plan",
										disabled: Ke || b,
										onValueChange: (e) => {
											let t = y.plans.find((t) => t.priceId === e);
											t && !Ke && ht(t);
										},
										className: "gap-1 rounded-lg border",
										children: y.plans.map((e, t) => /* @__PURE__ */ (0, g.jsxs)("label", {
											htmlFor: `${ot}-${t}`,
											className: a("flex cursor-pointer items-center gap-3 rounded-md px-4 py-3 text-sm ring-1 ring-inset", T === e.priceId ? "ring-foreground" : "ring-transparent"),
											children: [/* @__PURE__ */ (0, g.jsxs)("span", {
												className: "flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, g.jsxs)("span", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, g.jsx)("span", {
														className: "block font-medium",
														children: Pe[e.slug] || e.title
													}), /* @__PURE__ */ (0, g.jsxs)("span", {
														className: "block space-y-1 text-xs text-muted-foreground",
														children: [
															/* @__PURE__ */ (0, g.jsxs)("span", {
																className: "flex items-center gap-1.5",
																children: [/* @__PURE__ */ (0, g.jsx)(we, {
																	"aria-hidden": "true",
																	className: "size-3.5 shrink-0"
																}), e.numDomainsMax === 0 ? "Unlimited sites" : `${e.numDomainsMax} ${e.numDomainsMax === 1 ? "site" : "sites"}`]
															}),
															Fe[e.slug] ? /* @__PURE__ */ (0, g.jsxs)("span", {
																className: "flex items-center gap-1.5",
																children: [/* @__PURE__ */ (0, g.jsx)(Te, {
																	"aria-hidden": "true",
																	className: "size-3.5 shrink-0"
																}), Fe[e.slug]]
															}) : null,
															e.updateRequired ? /* @__PURE__ */ (0, g.jsx)("span", {
																className: "text-amber-700",
																children: "Update Lite to continue"
															}) : null
														]
													})]
												}), /* @__PURE__ */ (0, g.jsx)("strong", {
													className: "font-semibold tabular-nums",
													children: ze(e)
												})]
											}), /* @__PURE__ */ (0, g.jsx)(fe, {
												id: `${ot}-${t}`,
												value: e.priceId,
												"aria-label": `${Pe[e.slug] || e.title} · ${ze(e)}`
											})]
										}, e.priceId))
									}),
									/* @__PURE__ */ (0, g.jsx)("p", {
										className: "mx-px px-4 text-xs text-muted-foreground",
										children: "Your license key, connected sites and purchased AI credits stay with your license."
									})
								]
							}) : !b && !Ue ? /* @__PURE__ */ (0, g.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No upgrade plans are available for this license."
							}) : null,
							$?.updateRequired ? /* @__PURE__ */ (0, g.jsx)(p, { children: /* @__PURE__ */ (0, g.jsxs)(f, {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, g.jsxs)("p", { children: [
										Pe[$.slug] || $.title,
										$.version ? ` ${$.version}` : "",
										" requires MapSVG Lite",
										" ",
										$.requiresLiteVersion,
										" or newer. Update Lite before purchasing."
									] }),
									/* @__PURE__ */ (0, g.jsx)(n, {
										asChild: !0,
										children: /* @__PURE__ */ (0, g.jsxs)("a", {
											href: new URL("update-core.php", window.location.href).href,
											target: "_blank",
											rel: "noreferrer",
											children: ["Open WordPress updates", /* @__PURE__ */ (0, g.jsx)(he, {
												"aria-hidden": "true",
												className: "size-3.5"
											})]
										})
									}),
									/* @__PURE__ */ (0, g.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "After updating Lite, reload this editor to continue."
									})
								]
							}) }) : null,
							b || E || S ? /* @__PURE__ */ (0, g.jsxs)("div", {
								className: "relative",
								style: { height: qe },
								"data-slot": "upgrade-checkout-frame",
								"aria-busy": b || E,
								children: [S ? /* @__PURE__ */ (0, g.jsx)(Ee, {
									frame: lt,
									checkoutUrl: S.checkoutUrl,
									onNavigationStart: K
								}, S.purchaseId) : null, b || E ? /* @__PURE__ */ (0, g.jsx)("div", {
									className: "absolute inset-0 bg-background",
									children: /* @__PURE__ */ (0, g.jsxs)("div", {
										role: "status",
										className: "sticky top-0 flex h-40 items-center justify-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, g.jsx)(ve, { "aria-hidden": "true" }), b ? "Loading upgrade plans…" : S ? "Loading payment form…" : "Preparing checkout…"]
									})
								}) : null]
							}) : null
						]
					}) : /* @__PURE__ */ (0, g.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, g.jsx)(_e, {
							title: "Activate your Lite license",
							help: "Activate your existing key, or verify your email to get a free Lite key before upgrading. Your license ID and key stay the same when you upgrade.",
							hideDivider: !0,
							children: /* @__PURE__ */ (0, g.jsx)(be, { activationOnly: !0 })
						}), re(l.licenseProductSlug || l.plan) ? /* @__PURE__ */ (0, g.jsx)(xe, {}) : null]
					})
				}),
				/* @__PURE__ */ (0, g.jsxs)(s, {
					className: "shrink-0 border-t border-border px-6 py-4",
					children: [/* @__PURE__ */ (0, g.jsxs)(n, {
						variant: "outline",
						disabled: Z,
						onClick: () => {
							Z || t(!1);
						},
						children: [k === "complete" ? null : /* @__PURE__ */ (0, g.jsx)(i, { className: "size-4" }), k === "complete" ? "Done" : "Go back"]
					}), Z ? /* @__PURE__ */ (0, g.jsxs)(n, {
						variant: "outline",
						disabled: !0,
						children: ["Open MapSVG Dashboard", /* @__PURE__ */ (0, g.jsx)(he, { className: "size-3.5" })]
					}) : /* @__PURE__ */ (0, g.jsx)(n, {
						asChild: !0,
						variant: "outline",
						children: /* @__PURE__ */ (0, g.jsxs)("a", {
							href: St,
							target: "_blank",
							rel: "noreferrer",
							children: ["Open MapSVG Dashboard", /* @__PURE__ */ (0, g.jsx)(he, { className: "size-3.5" })]
						})
					})]
				})
			]
		})
	});
}
//#endregion
export { Ve as UpgradeDialog };

//# sourceMappingURL=UpgradeDialog-C31Vt0hm.js.map