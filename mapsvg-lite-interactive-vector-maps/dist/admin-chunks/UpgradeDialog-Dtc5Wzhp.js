import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { At as t, Br as n, Ci as r, Fr as i, Ir as a, Lr as o, Rr as s, _r as c, cr as ee, fr as te, hn as ne, mn as re, mr as ie, pn as l, pr as ae, rr as oe, ur as se, vi as u, vr as ce, xi as le } from "./admin-startup-B1lSQr_b.js";
import { n as ue, r as de, t as fe } from "./collapsible-NsKwVMUP.js";
import { n as pe, t as me } from "./radio-group-DFBt0Xdl.js";
import { t as he } from "./chevron-right-CF0ziDeZ.js";
import { t as ge } from "./external-link-BQFw6I4f.js";
import { t as _e } from "./upload-lm7EhByD.js";
import { n as ve, t as ye } from "./alert-ByjYF7v9.js";
import { t as be } from "./SettingsSection-BMDbZUWT.js";
import { t as xe } from "./spinner-DSWjqdz-.js";
import { l as Se, r as d, t as Ce } from "./LicenseSettingsPage-Ciq0rCYT.js";
import { LiteEnrollmentForm as we, t as Te } from "./UsageDialog-Cr4nceJI.js";
var Ee = o("download", [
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
]), De = o("globe", [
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
]), Oe = o("sparkles", [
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
]), f = /* @__PURE__ */ e(r(), 1), p = u();
function ke({ checkoutUrl: e, frame: t, onNavigationStart: n }) {
	return (0, f.useEffect)(() => {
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
	]), /* @__PURE__ */ (0, p.jsx)("iframe", {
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
var m = /* @__PURE__ */ e(le(), 1), h = [
	"#f59e0b",
	"#ec4899",
	"#8b5cf6",
	"#3b82f6",
	"#22c55e",
	"#ef4444"
];
function Ae() {
	let e = (0, f.useRef)(null), t = (0, f.useRef)(null), n = c(), [r, i] = (0, f.useState)(0);
	return (0, f.useEffect)(() => {
		let e = (e) => {
			e.code !== "KeyC" || !e.altKey || !e.shiftKey || e.ctrlKey || e.metaKey || e.repeat || (e.preventDefault(), e.stopPropagation(), i((e) => e + 1));
		};
		return window.addEventListener("keydown", e, !0), () => window.removeEventListener("keydown", e, !0);
	}, []), (0, f.useEffect)(() => {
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
				let r = document.createElement("span"), i = 2800 + Math.random() * 1200, c = (Math.random() - .5) * t.width * 1.25, ee = -t.height * (.4 + Math.random() * .35), te = Math.random() * 360, ne = (Math.random() - .5) * 1440;
				Object.assign(r.style, {
					position: "absolute",
					left: "0",
					top: "0",
					width: "6px",
					height: "10px",
					borderRadius: e % 3 == 0 ? "50%" : "1px",
					backgroundColor: h[e % h.length]
				}), n.appendChild(r);
				let re = Array.from({ length: 25 }, (e, n) => {
					let r = n / 24, a = r * i / 1e3;
					return {
						offset: r,
						transform: `translate3d(${o + c * a * .55}px, ${s + ee * a + .5 * t.height * .85 * a ** 2}px, 0) rotate(${te + ne * r}deg) rotateY(${r * 720}deg)`,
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
			window.clearTimeout(c), i?.removeEventListener("change", s), o();
		};
	}, [n, r]), /* @__PURE__ */ (0, p.jsxs)(p.Fragment, { children: [/* @__PURE__ */ (0, p.jsx)("span", {
		ref: e,
		"aria-hidden": "true",
		className: "block text-[32px] leading-8",
		children: "🎉"
	}), (0, m.createPortal)(/* @__PURE__ */ (0, p.jsx)("div", {
		ref: t,
		"aria-hidden": "true",
		"data-slot": "upgrade-confetti",
		className: "pointer-events-none fixed inset-0 z-[60] overflow-hidden"
	}), n ?? document.body)] });
}
//#endregion
//#region src/lib/license-upgrade-api.ts
async function g(e, t, n = 2e4) {
	let r = re(), i = new AbortController(), a = window.setTimeout(() => i.abort(), n);
	try {
		let n = await l(`${r.apiUrl.replace(/\/?$/, "")}/license-upgrades${e}`, {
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
		if (!n.ok) throw new d(a?.error || a?.message || "Could not complete the upgrade. Please try again.", n.status, a);
		if (!a || typeof a != "object") throw Error("MapSVG returned an invalid upgrade response.");
		return a;
	} finally {
		window.clearTimeout(a);
	}
}
var je = () => g("/plans"), Me = (e, t) => g("/purchases", {
	priceId: e,
	requestId: t
}), Ne = (e) => g(`/purchases/${encodeURIComponent(e)}`);
async function Pe(e, t) {
	let n = re(), r = new FormData();
	r.append("purchaseId", e), r.append("pluginZip", t, t.name);
	let i = new AbortController(), a = window.setTimeout(() => i.abort(), 18e4);
	try {
		let e = await l(`${n.apiUrl.replace(/\/?$/, "")}/license-upgrades/install-upload`, {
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
		if (!e.ok) throw new d(t?.error || t?.message || "Could not install your uploaded ZIP. Try again or upload it from WordPress Plugins.", e.status, t);
		if (!t || typeof t != "object") throw Error("WordPress returned an invalid installation response.");
		return t;
	} finally {
		window.clearTimeout(a);
	}
}
//#endregion
//#region src/components/global-settings/UpgradeDialog.tsx
var Fe = 1e3, Ie = 12e4, _ = {
	"mapsvg-personal": "MapSVG Personal",
	"mapsvg-professional": "MapSVG Professional",
	"mapsvg-business": "MapSVG Business"
}, Le = {
	"mapsvg-personal": "Standard AI usage",
	"mapsvg-professional": "x3 AI usage",
	"mapsvg-business": "x5 AI usage"
}, Re = /* @__PURE__ */ new Set(["upgrade_purchase_superseded", "upgrade_purchase_canceled"]), ze = class extends Error {};
function Be(e) {
	if (!(e instanceof d)) return;
	let t = e.payload?.code ?? e.payload?.data?.code;
	return typeof t == "string" ? t : void 0;
}
function Ve(e) {
	let t = new Intl.NumberFormat("en-US", {
		style: "currency",
		currency: e.currency
	}).format(e.amountMinor / 100), n = e.billingCycle;
	return `${t}${n ? ` / ${n.frequency > 1 ? `${n.frequency} ${n.interval}s` : n.interval}` : " one-time"}`;
}
function He(e) {
	if (typeof e != "string" || !e) return null;
	try {
		let t = new URL(e, window.location.href);
		return t.origin === window.location.origin && ["http:", "https:"].includes(t.protocol) ? t.href : null;
	} catch {
		return null;
	}
}
function Ue({ open: e, onOpenChange: r, onReloadEditor: o }) {
	let c = re(), l = Te(), u = !!(l?.hasCode && l.ok), [le, m] = (0, f.useState)(!1), h = u && !le, [g, Ue] = (0, f.useState)(null), [v, We] = (0, f.useState)(!1), [Ge, y] = (0, f.useState)(""), [b, x] = (0, f.useState)(null), [Ke, S] = (0, f.useState)(null), [C, qe] = (0, f.useState)(""), [w, T] = (0, f.useState)(!1), [Je, E] = (0, f.useState)(!1), [Ye, Xe] = (0, f.useState)(Fe), [D, O] = (0, f.useState)("checkout"), [Ze, k] = (0, f.useState)(""), [A, Qe] = (0, f.useState)(null), [$e, et] = (0, f.useState)(""), [tt, nt] = (0, f.useState)(""), [j, M] = (0, f.useState)(null), [rt, N] = (0, f.useState)(""), [P, F] = (0, f.useState)("idle"), [it, I] = (0, f.useState)(!1), at = (0, f.useRef)(null), L = (0, f.useRef)(!1), R = (0, f.useRef)(!1), ot = (0, f.useRef)(null), st = (0, f.useRef)(o);
	st.current = o;
	let ct = (0, f.useId)(), lt = `mapsvg-upgrade-download-${ct.replace(/[^a-zA-Z0-9_-]/g, "")}`, ut = (0, f.useRef)(null), dt = (0, f.useRef)(null), z = (0, f.useRef)(null), ft = (0, f.useRef)(null), B = (0, f.useRef)(0), V = (0, f.useRef)(0), H = (0, f.useRef)(e);
	H.current = e;
	let U = (0, f.useRef)(!1), pt = (0, f.useRef)(/* @__PURE__ */ new Set()), W = (0, f.useRef)(null), mt = (0, f.useRef)(async () => {}), G = (0, f.useCallback)(() => {
		z.current && (z.current.scrollTop = 0);
	}, []);
	(0, f.useEffect)(() => {
		if (!e || !v && !w) return;
		G();
		let t = window.requestAnimationFrame(G);
		return () => window.cancelAnimationFrame(t);
	}, [
		e,
		v,
		w,
		C,
		b?.purchaseId,
		G
	]);
	let K = (0, f.useCallback)((e) => {
		W.current = null, x(null), S(null), E(!1), T(!1), O("checkout"), y(e);
	}, []), ht = (0, f.useCallback)((e) => {
		U.current = !0, et(e.slug || ""), Qe(He(e.manualDownloadUrl)), e.accountEmail && nt(e.accountEmail), E(!1), T(!1), k(""), O("complete"), ot.current?.purchaseId === e.purchaseId && ot.current.slug === e.slug && F("installed"), z.current && (z.current.scrollTop = 0), pt.current.has(e.purchaseId) || (pt.current.add(e.purchaseId), Se().then((e) => {
			window.dispatchEvent(new CustomEvent("mapsvg:ai-usage-updated", { detail: {
				licenses: e.licenses,
				purchaseCompleted: !0
			} }));
		}).catch(() => {}));
	}, []), q = (0, f.useCallback)(async (e) => {
		if (U.current) return;
		let t = B.current, n = ++V.current, r = W.current;
		if (qe(e.priceId), x(null), S(null), y(""), e.updateRequired) {
			T(!1);
			return;
		}
		T(!0), Xe(Fe), y(""), W.current?.priceId !== e.priceId && (W.current = {
			priceId: e.priceId,
			requestId: oe()
		});
		let i = W.current.requestId;
		try {
			let r = await Me(e.priceId, i);
			H.current && t === B.current && n === V.current && (W.current?.requestId === i && (W.current.purchase = r), x(r));
		} catch (e) {
			if (H.current && t === B.current && n === V.current) {
				let t = Be(e);
				if (t && Re.has(t) && (W.current = null), t === "upgrade_license_changed" || t === "upgrade_lite_update_required") {
					W.current = null, mt.current();
					return;
				}
				if (t === "upgrade_payment_processing") {
					E(!0);
					let t = e instanceof d ? e.payload?.purchaseId : null, n = typeof t == "string" ? t : r?.purchase?.purchaseId;
					if (n) {
						W.current = r, S(n), O("confirming"), T(!1);
						return;
					}
				}
				T(!1), y(e instanceof Error ? e.message : "Could not prepare checkout.");
			}
		}
	}, []), gt = (0, f.useCallback)(async () => {
		let e = ++B.current;
		V.current++, We(!0), y("");
		try {
			let t = await je();
			if (!H.current || e !== B.current) return;
			Ue(t), nt(t.accountEmail || ""), m(!1), t.installation ? O("confirming") : t.plans[0] && q(t.plans[0]);
		} catch (t) {
			H.current && e === B.current && (t instanceof d && t.payload?.code === "activation_required" && m(!0), y(t instanceof Error ? t.message : "Could not load upgrade plans."));
		} finally {
			H.current && e === B.current && We(!1);
		}
	}, [q]);
	mt.current = gt, (0, f.useEffect)(() => (Ue(null), m(!1), x(null), S(null), qe(""), T(!1), E(!1), Xe(Fe), O("checkout"), y(""), k(""), Qe(null), et(""), M(null), N(""), F("idle"), I(!1), L.current = !1, R.current = !1, U.current = !1, nt(""), W.current = null, e && u ? gt() : We(!1), () => {
		B.current++, V.current++;
	}), [
		e,
		u,
		l,
		gt
	]);
	let J = Ke ?? b?.purchaseId ?? g?.installation?.purchaseId;
	(0, f.useEffect)(() => {
		if (!e || !h || !J || D === "verification-error" || D === "complete") return;
		let t = B.current, n = V.current, r = !1, i = !1, a = 0, o = async () => {
			if (!(r || i)) {
				i = !0;
				try {
					let e = await Ne(J);
					if (r || t !== B.current || n !== V.current) return;
					if (e.purchaseId !== J || e.licenseId !== g?.license.id) throw new ze("This purchase does not match the activated license.");
					if (a = 0, e.status === "fulfilled") ht(e);
					else if (["superseded", "canceled"].includes(e.status)) r = !0, K("This checkout is no longer available. Choose your plan or try again to open a new checkout.");
					else if (e.status === "processing") E(!0);
					else if (!["ready", "creating"].includes(e.status)) throw new ze("This checkout is no longer available. Your paid license, if completed, remains in Dashboard.");
				} catch (e) {
					if (r || t !== B.current || n !== V.current) return;
					let i = Be(e);
					if (i && Re.has(i)) {
						r = !0, K(e instanceof Error ? e.message : "This checkout is no longer available.");
						return;
					}
					a++, (a >= 6 || e instanceof ze || e instanceof d && [
						400,
						401,
						403,
						404,
						410
					].includes(e.status)) && (r = !0, O("verification-error"), T(!1), k(e instanceof Error ? e.message : "Could not check your payment. Retry without starting another purchase."));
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
		h,
		J,
		D,
		g?.license.id,
		ht,
		K
	]), (0, f.useEffect)(() => {
		if (!e || !b) return;
		let t = (e) => {
			e.origin !== new URL(b.checkoutUrl).origin || e.source !== dt.current?.contentWindow || e.data?.purchaseId !== b.purchaseId || (e.data.type === "mapsvg:license-upgrade-checkout-height" && Number.isFinite(e.data.height) && Xe(Math.max(300, Math.min(1600, e.data.height))), e.data.type === "mapsvg:license-upgrade-purchase" && D === "checkout" && (e.data.status === "loaded" ? (T(!1), ft.current?.querySelector("[aria-checked=\"true\"]")?.focus({ preventScroll: !0 }), z.current && (z.current.scrollTop = 0)) : [
				"processing",
				"paid",
				"fulfilled"
			].includes(e.data.status) ? (E(!0), (e.data.status === "paid" || e.data.status === "fulfilled") && O("confirming")) : e.data.status === "ready" || e.data.status === "error" ? (E(!1), T(!1)) : ["superseded", "canceled"].includes(e.data.status) && K("This checkout is no longer available. Choose your plan or try again to open a new checkout.")));
		};
		return window.addEventListener("message", t), () => window.removeEventListener("message", t);
	}, [
		e,
		b,
		D,
		K
	]), (0, f.useEffect)(() => {
		if (!e || D !== "confirming") return;
		let t = window.setTimeout(() => {
			O("verification-error"), T(!1), k("Payment confirmation is taking longer than expected. Check its status without starting another purchase.");
		}, Ie);
		return () => window.clearTimeout(t);
	}, [
		e,
		D,
		J
	]);
	let _t = g?.uploadMaxBytes && g.uploadMaxBytes > 0 ? g.uploadMaxBytes : 50 * 1024 * 1024, vt = (e) => {
		if (L.current || P === "installed" || P === "reloading") return;
		if (M(null), N(""), e.length !== 1) {
			N("Choose one plugin ZIP file.");
			return;
		}
		let t = e[0];
		if (!/\.zip$/i.test(t.name)) {
			N("Choose a plugin file in .zip format.");
			return;
		}
		if (!t.size) {
			N("This ZIP file is empty. Choose the downloaded plugin ZIP.");
			return;
		}
		if (t.size > _t) {
			N(`This ZIP is too large. The upload limit is ${Math.round(_t / 1024 / 1024 * 10) / 10} MB.`);
			return;
		}
		M(t);
	}, yt = async () => {
		if (!j || !J || !U.current || L.current) return;
		let e = B.current;
		L.current = !0, N(""), F("installing");
		try {
			let t = await Pe(J, j);
			if (!H.current || e !== B.current) return;
			if (t.installed !== !0 || t.reloadRequired !== !0 || t.slug !== $e) throw Error("WordPress did not confirm installation of your purchased plan. Retry or upload the ZIP from WordPress Plugins.");
			ot.current = {
				purchaseId: J,
				slug: t.slug
			}, F("installed");
		} catch (t) {
			H.current && e === B.current && (F("idle"), N(t instanceof Error ? t.message : "Could not install the uploaded ZIP. Try again or use WordPress Plugins → Add New Plugin → Upload Plugin."));
		} finally {
			L.current = !1;
		}
	}, bt = async () => {
		if (!st.current || P !== "installed" || R.current) return;
		R.current = !0;
		let e = B.current;
		N(""), F("reloading");
		try {
			await st.current(), H.current && e === B.current && F("installed");
		} catch (t) {
			H.current && e === B.current && (F("installed"), N(t instanceof Error ? t.message : "Could not save your workspace before reloading. Save your changes and try again."));
		} finally {
			R.current = !1;
		}
	}, Y = P === "installed" || P === "reloading", X = P === "installing" || P === "reloading";
	(0, f.useEffect)(() => {
		if (!e || D !== "complete") return;
		let t = (e) => {
			Array.from(e.dataTransfer?.types || []).includes("Files") && e.preventDefault();
		};
		return window.addEventListener("dragover", t), window.addEventListener("drop", t), () => {
			window.removeEventListener("dragover", t), window.removeEventListener("drop", t);
		};
	}, [e, D]);
	let Z = e && (D === "confirming" || X);
	(0, f.useLayoutEffect)(() => {
		if (!Z) return;
		let e = [], t = ut.current;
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
		return ut.current?.focus({ preventScroll: !0 }), () => {
			for (let e of r) window.removeEventListener(e, n, !0);
			for (let t of e.reverse()) t();
		};
	}, [Z]);
	let xt = D !== "checkout" || !!g?.installation, Q = _[$e] || "MapSVG", St = c.dashboardUrl || "https://mapsvg.com/dashboard", $ = g?.plans.find((e) => e.priceId === C);
	return /* @__PURE__ */ (0, p.jsx)(ee, {
		open: e,
		onOpenChange: (e) => {
			Z || r(e);
		},
		children: /* @__PURE__ */ (0, p.jsxs)(se, {
			ref: ut,
			"aria-describedby": void 0,
			"aria-busy": Z,
			showCloseButton: !Z,
			onEscapeKeyDown: (e) => {
				Z && e.preventDefault();
			},
			onInteractOutside: (e) => e.preventDefault(),
			className: n("flex max-h-[85vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-3xl", h && "h-[85vh]"),
			children: [
				/* @__PURE__ */ (0, p.jsx)(ae, {
					className: "shrink-0 border-b border-border px-6 py-5",
					children: /* @__PURE__ */ (0, p.jsx)(ie, { children: D === "complete" ? Y ? "Installed" : "Payment confirmed" : h ? "Checkout" : "Upgrade MapSVG" })
				}),
				/* @__PURE__ */ (0, p.jsx)("div", {
					ref: z,
					className: "min-h-0 flex-1 overflow-y-auto overscroll-contain p-6",
					"data-slot": "upgrade-body",
					onWheel: (e) => e.stopPropagation(),
					onTouchMove: (e) => e.stopPropagation(),
					onFocusCapture: () => {
						(v || w) && G();
					},
					children: h ? xt ? D === "complete" ? /* @__PURE__ */ (0, p.jsxs)("div", {
						className: "flex min-h-full flex-col justify-center gap-6",
						children: [
							/* @__PURE__ */ (0, p.jsxs)("div", {
								className: "space-y-3 text-center",
								children: [
									Y ? /* @__PURE__ */ (0, p.jsx)(i, {
										"aria-hidden": "true",
										className: "mx-auto size-8"
									}) : /* @__PURE__ */ (0, p.jsx)(Ae, {}),
									/* @__PURE__ */ (0, p.jsx)("h2", {
										className: "text-lg font-semibold",
										children: Y ? `${Q} is installed and active` : `Your ${Q} upgrade is ready`
									}),
									Y ? /* @__PURE__ */ (0, p.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Reload the editor when you are ready to use your new features."
									}) : null
								]
							}),
							/* @__PURE__ */ (0, p.jsxs)("div", {
								className: "my-6 grid grid-cols-1 gap-4 sm:grid-cols-2 sm:grid-rows-[auto_auto_auto]",
								"data-slot": "upgrade-package-actions",
								children: [/* @__PURE__ */ (0, p.jsxs)("div", {
									className: "grid min-w-0 items-center justify-items-center gap-3 rounded-lg border p-4 text-center sm:row-span-3 sm:grid-rows-subgrid",
									children: [
										/* @__PURE__ */ (0, p.jsx)(Ee, {
											"aria-hidden": "true",
											className: "size-6 text-muted-foreground"
										}),
										/* @__PURE__ */ (0, p.jsx)("p", {
											className: "flex self-stretch items-center justify-center text-sm font-medium",
											children: "Download your plugin"
										}),
										X ? /* @__PURE__ */ (0, p.jsxs)(s, {
											disabled: !0,
											children: ["Download ", Q]
										}) : /* @__PURE__ */ (0, p.jsx)(s, {
											asChild: !0,
											children: /* @__PURE__ */ (0, p.jsxs)("a", {
												href: A || St,
												target: A ? lt : "_blank",
												rel: A ? void 0 : "noreferrer",
												referrerPolicy: "no-referrer",
												children: [/* @__PURE__ */ (0, p.jsx)(Ee, {
													"aria-hidden": "true",
													className: "size-4"
												}), A ? `Download ${Q}` : "Download from Dashboard"]
											})
										}),
										A ? /* @__PURE__ */ (0, p.jsx)("iframe", {
											name: lt,
											title: "Plugin download",
											hidden: !0,
											"aria-hidden": "true",
											referrerPolicy: "no-referrer"
										}) : null
									]
								}), /* @__PURE__ */ (0, p.jsxs)("div", {
									className: n("grid min-w-0 items-center justify-items-center gap-3 rounded-lg border border-dashed p-4 text-center sm:row-span-3 sm:grid-rows-subgrid", it && !X && "bg-accent"),
									role: "group",
									"aria-label": "Upload plugin ZIP",
									"aria-busy": X,
									onDragOver: (e) => {
										e.preventDefault(), e.stopPropagation(), X || I(!0);
									},
									onDragLeave: (e) => {
										e.currentTarget.contains(e.relatedTarget) || I(!1);
									},
									onDrop: (e) => {
										e.preventDefault(), e.stopPropagation(), I(!1), X || vt(Array.from(e.dataTransfer.files));
									},
									children: [/* @__PURE__ */ (0, p.jsx)(t, {
										ref: at,
										type: "file",
										accept: ".zip,application/zip,application/x-zip-compressed",
										"aria-label": "Choose plugin ZIP",
										className: "sr-only",
										disabled: X || Y,
										onChange: (e) => {
											vt(Array.from(e.target.files || [])), e.target.value = "";
										}
									}), X ? /* @__PURE__ */ (0, p.jsxs)(p.Fragment, { children: [/* @__PURE__ */ (0, p.jsx)(xe, {
										"aria-hidden": "true",
										className: "size-6"
									}), /* @__PURE__ */ (0, p.jsx)("p", {
										role: "status",
										className: "flex self-stretch items-center justify-center text-sm",
										children: P === "reloading" ? "Saving your workspace and reloading…" : `Installing ${Q}…`
									})] }) : Y ? /* @__PURE__ */ (0, p.jsxs)(p.Fragment, { children: [
										/* @__PURE__ */ (0, p.jsx)(i, {
											"aria-hidden": "true",
											className: "size-6"
										}),
										/* @__PURE__ */ (0, p.jsx)("p", {
											className: "flex self-stretch items-center justify-center text-sm font-medium",
											children: "Installed and active"
										}),
										o ? /* @__PURE__ */ (0, p.jsx)(s, {
											onClick: () => void bt(),
											children: "Reload editor"
										}) : /* @__PURE__ */ (0, p.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Reload this page after saving your work."
										})
									] }) : /* @__PURE__ */ (0, p.jsxs)(p.Fragment, { children: [/* @__PURE__ */ (0, p.jsx)(_e, {
										"aria-hidden": "true",
										className: "size-6 text-muted-foreground"
									}), j ? /* @__PURE__ */ (0, p.jsxs)(p.Fragment, { children: [/* @__PURE__ */ (0, p.jsx)("p", {
										className: "flex max-w-full self-stretch items-center justify-center break-all text-sm",
										"aria-live": "polite",
										children: j.name
									}), /* @__PURE__ */ (0, p.jsxs)("div", {
										className: "flex flex-wrap justify-center gap-2",
										children: [/* @__PURE__ */ (0, p.jsx)(s, {
											onClick: () => void yt(),
											children: "Install"
										}), /* @__PURE__ */ (0, p.jsxs)(s, {
											variant: "outline",
											onClick: () => {
												M(null), N("");
											},
											"aria-label": "Remove selected ZIP",
											children: [/* @__PURE__ */ (0, p.jsx)(ce, {
												"aria-hidden": "true",
												className: "size-3.5"
											}), "Remove"]
										})]
									})] }) : /* @__PURE__ */ (0, p.jsxs)(p.Fragment, { children: [/* @__PURE__ */ (0, p.jsx)("p", {
										className: "flex self-stretch items-center justify-center text-sm",
										children: "Upload (drag and drop) to install your plugin"
									}), /* @__PURE__ */ (0, p.jsx)(s, {
										variant: "outline",
										onClick: () => at.current?.click(),
										children: "Browse"
									})] })] })]
								})]
							}),
							rt ? /* @__PURE__ */ (0, p.jsx)(ye, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, p.jsx)(ve, { children: rt })
							}) : null,
							/* @__PURE__ */ (0, p.jsxs)("div", {
								className: "flex flex-col gap-2",
								children: [/* @__PURE__ */ (0, p.jsxs)(fe, {
									className: "text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, p.jsx)(de, {
										asChild: !0,
										children: /* @__PURE__ */ (0, p.jsxs)(s, {
											variant: "ghost",
											className: "group justify-start px-0 text-sm text-foreground",
											children: [/* @__PURE__ */ (0, p.jsx)(he, { className: "size-4 group-data-[state=open]:rotate-90" }), "Other ways to download"]
										})
									}), /* @__PURE__ */ (0, p.jsxs)(ue, {
										className: "space-y-3 pt-3",
										children: [/* @__PURE__ */ (0, p.jsxs)("p", { children: [
											"You can always download ",
											Q,
											" from your",
											" ",
											/* @__PURE__ */ (0, p.jsx)("a", {
												className: "underline",
												href: St,
												target: "_blank",
												rel: "noreferrer",
												children: "MapSVG Dashboard"
											}),
											"."
										] }), tt ? /* @__PURE__ */ (0, p.jsxs)("p", { children: [
											"Sign in with",
											" ",
											/* @__PURE__ */ (0, p.jsx)("strong", {
												className: "break-all font-medium",
												children: tt
											}),
											" — the same email you used to activate Lite."
										] }) : /* @__PURE__ */ (0, p.jsx)("p", { children: "Sign in with the same email you used to activate Lite." })]
									})]
								}), /* @__PURE__ */ (0, p.jsxs)(fe, {
									className: "text-sm text-muted-foreground",
									children: [/* @__PURE__ */ (0, p.jsx)(de, {
										asChild: !0,
										children: /* @__PURE__ */ (0, p.jsxs)(s, {
											variant: "ghost",
											className: "group justify-start px-0 text-sm text-foreground",
											children: [/* @__PURE__ */ (0, p.jsx)(he, { className: "size-4 group-data-[state=open]:rotate-90" }), "How to install manually"]
										})
									}), /* @__PURE__ */ (0, p.jsx)(ue, {
										className: "pt-2",
										children: /* @__PURE__ */ (0, p.jsxs)("ol", {
											className: "list-decimal space-y-2 pl-5",
											children: [
												/* @__PURE__ */ (0, p.jsx)("li", { children: "Download the plugin ZIP, then drop it in the upload zone above or use Browse." }),
												/* @__PURE__ */ (0, p.jsxs)("li", { children: [
													"Click Install to install and activate the ",
													Q,
													" add-on. You can also use Plugins → Add New Plugin → Upload Plugin."
												] }),
												/* @__PURE__ */ (0, p.jsx)("li", { children: "Keep MapSVG Lite active. Your license key stays the same. Reload the editor after installation." })
											]
										})
									})]
								})]
							})
						]
					}) : /* @__PURE__ */ (0, p.jsxs)("div", {
						className: "flex min-h-full flex-col justify-center gap-4 text-center",
						children: [
							D === "confirming" ? /* @__PURE__ */ (0, p.jsx)(xe, { className: "mx-auto size-6" }) : null,
							/* @__PURE__ */ (0, p.jsx)("p", {
								role: "status",
								className: "text-sm",
								children: D === "verification-error" ? "Your payment status needs to be checked." : "Confirming your upgrade…"
							}),
							Ze ? /* @__PURE__ */ (0, p.jsx)(ye, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, p.jsx)(ve, { children: Ze })
							}) : null,
							D === "verification-error" ? /* @__PURE__ */ (0, p.jsx)(s, {
								className: "mx-auto",
								onClick: () => {
									k(""), b && T(!0), O(b ? "checkout" : "confirming");
								},
								children: "Check payment status"
							}) : null
						]
					}) : /* @__PURE__ */ (0, p.jsxs)("div", {
						className: "space-y-5",
						children: [
							Ge ? /* @__PURE__ */ (0, p.jsx)(ye, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, p.jsxs)(ve, { children: [Ge, /* @__PURE__ */ (0, p.jsx)(s, {
									variant: "link",
									onClick: () => {
										let e = g?.plans.find((e) => e.priceId === C);
										e ? q(e) : gt();
									},
									children: "Try again"
								})] })
							}) : null,
							g?.plans.length ? /* @__PURE__ */ (0, p.jsxs)("div", {
								ref: ft,
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, p.jsx)("p", {
										className: "mx-px px-4 text-sm font-medium",
										children: "Choose your plan"
									}),
									/* @__PURE__ */ (0, p.jsx)(me, {
										value: C,
										"aria-label": "Upgrade plan",
										disabled: Je || v,
										onValueChange: (e) => {
											let t = g.plans.find((t) => t.priceId === e);
											t && !Je && q(t);
										},
										className: "gap-1 rounded-lg border",
										children: g.plans.map((e, t) => /* @__PURE__ */ (0, p.jsxs)("label", {
											htmlFor: `${ct}-${t}`,
											className: n("flex cursor-pointer items-center gap-3 rounded-md px-4 py-3 text-sm ring-1 ring-inset", C === e.priceId ? "ring-foreground" : "ring-transparent"),
											children: [/* @__PURE__ */ (0, p.jsxs)("span", {
												className: "flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2",
												children: [/* @__PURE__ */ (0, p.jsxs)("span", {
													className: "space-y-1",
													children: [/* @__PURE__ */ (0, p.jsx)("span", {
														className: "block font-medium",
														children: _[e.slug] || e.title
													}), /* @__PURE__ */ (0, p.jsxs)("span", {
														className: "block space-y-1 text-xs text-muted-foreground",
														children: [
															/* @__PURE__ */ (0, p.jsxs)("span", {
																className: "flex items-center gap-1.5",
																children: [/* @__PURE__ */ (0, p.jsx)(De, {
																	"aria-hidden": "true",
																	className: "size-3.5 shrink-0"
																}), e.numDomainsMax === 0 ? "Unlimited sites" : `${e.numDomainsMax} ${e.numDomainsMax === 1 ? "site" : "sites"}`]
															}),
															Le[e.slug] ? /* @__PURE__ */ (0, p.jsxs)("span", {
																className: "flex items-center gap-1.5",
																children: [/* @__PURE__ */ (0, p.jsx)(Oe, {
																	"aria-hidden": "true",
																	className: "size-3.5 shrink-0"
																}), Le[e.slug]]
															}) : null,
															e.updateRequired ? /* @__PURE__ */ (0, p.jsx)("span", {
																className: "text-amber-700",
																children: "Update Lite to continue"
															}) : null
														]
													})]
												}), /* @__PURE__ */ (0, p.jsx)("strong", {
													className: "font-semibold tabular-nums",
													children: Ve(e)
												})]
											}), /* @__PURE__ */ (0, p.jsx)(pe, {
												id: `${ct}-${t}`,
												value: e.priceId,
												"aria-label": `${_[e.slug] || e.title} · ${Ve(e)}`
											})]
										}, e.priceId))
									}),
									/* @__PURE__ */ (0, p.jsx)("p", {
										className: "mx-px px-4 text-xs text-muted-foreground",
										children: "Your license key, connected sites and purchased AI credits stay with your license."
									})
								]
							}) : !v && !Ge ? /* @__PURE__ */ (0, p.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No upgrade plans are available for this license."
							}) : null,
							$?.updateRequired ? /* @__PURE__ */ (0, p.jsx)(ye, { children: /* @__PURE__ */ (0, p.jsxs)(ve, {
								className: "space-y-3",
								children: [
									/* @__PURE__ */ (0, p.jsxs)("p", { children: [
										_[$.slug] || $.title,
										$.version ? ` ${$.version}` : "",
										" requires MapSVG Lite",
										" ",
										$.requiresLiteVersion,
										" or newer. Update Lite before purchasing."
									] }),
									/* @__PURE__ */ (0, p.jsx)(s, {
										asChild: !0,
										children: /* @__PURE__ */ (0, p.jsxs)("a", {
											href: new URL("update-core.php", window.location.href).href,
											target: "_blank",
											rel: "noreferrer",
											children: ["Open WordPress updates", /* @__PURE__ */ (0, p.jsx)(ge, {
												"aria-hidden": "true",
												className: "size-3.5"
											})]
										})
									}),
									/* @__PURE__ */ (0, p.jsx)("p", {
										className: "text-xs text-muted-foreground",
										children: "After updating Lite, reload this editor to continue."
									})
								]
							}) }) : null,
							v || w || b ? /* @__PURE__ */ (0, p.jsxs)("div", {
								className: "relative",
								style: { height: Ye },
								"data-slot": "upgrade-checkout-frame",
								"aria-busy": v || w,
								children: [b ? /* @__PURE__ */ (0, p.jsx)(ke, {
									frame: dt,
									checkoutUrl: b.checkoutUrl,
									onNavigationStart: G
								}, b.purchaseId) : null, v || w ? /* @__PURE__ */ (0, p.jsx)("div", {
									className: "absolute inset-0 bg-background",
									children: /* @__PURE__ */ (0, p.jsxs)("div", {
										role: "status",
										className: "sticky top-0 flex h-40 items-center justify-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, p.jsx)(xe, { "aria-hidden": "true" }), v ? "Loading upgrade plans…" : b ? "Loading payment form…" : "Preparing checkout…"]
									})
								}) : null]
							}) : null
						]
					}) : /* @__PURE__ */ (0, p.jsxs)("div", {
						className: "space-y-6",
						children: [/* @__PURE__ */ (0, p.jsx)(be, {
							title: "Activate your Lite license",
							help: "Activate your existing key, or verify your email to get a free Lite key before upgrading. Your license ID and key stay the same when you upgrade.",
							hideDivider: !0,
							children: /* @__PURE__ */ (0, p.jsx)(Ce, { activationOnly: !0 })
						}), ne(c.licenseProductSlug || c.plan) ? /* @__PURE__ */ (0, p.jsx)(we, {}) : null]
					})
				}),
				/* @__PURE__ */ (0, p.jsxs)(te, {
					className: "shrink-0 border-t border-border px-6 py-4",
					children: [/* @__PURE__ */ (0, p.jsxs)(s, {
						variant: "outline",
						disabled: Z,
						onClick: () => {
							Z || r(!1);
						},
						children: [D === "complete" ? null : /* @__PURE__ */ (0, p.jsx)(a, { className: "size-4" }), D === "complete" ? "Done" : "Go back"]
					}), Z ? /* @__PURE__ */ (0, p.jsxs)(s, {
						variant: "outline",
						disabled: !0,
						children: ["Open MapSVG Dashboard", /* @__PURE__ */ (0, p.jsx)(ge, { className: "size-3.5" })]
					}) : /* @__PURE__ */ (0, p.jsx)(s, {
						asChild: !0,
						variant: "outline",
						children: /* @__PURE__ */ (0, p.jsxs)("a", {
							href: St,
							target: "_blank",
							rel: "noreferrer",
							children: ["Open MapSVG Dashboard", /* @__PURE__ */ (0, p.jsx)(ge, { className: "size-3.5" })]
						})
					})]
				})
			]
		})
	});
}
//#endregion
export { Ue as UpgradeDialog };

//# sourceMappingURL=UpgradeDialog-Dtc5Wzhp.js.map