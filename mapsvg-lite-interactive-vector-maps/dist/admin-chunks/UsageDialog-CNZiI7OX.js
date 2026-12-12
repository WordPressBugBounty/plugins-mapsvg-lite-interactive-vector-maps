import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { At as t, Br as n, Ci as r, Ir as i, Lr as a, Rr as o, cr as s, fr as ee, hn as c, mn as l, mr as u, pr as d, rr as f, ur as p, vi as m } from "./admin-startup-JlPEOh6t.js";
import { l as te, n as h } from "./SettingsControlField-C_xNfXQ0.js";
import { n as ne, t as re } from "./radio-group-B9CSDpnq.js";
import { i as g, n as _, r as v, t as y } from "./tabs-CRqACKTX.js";
import { t as b } from "./chevron-down-D4gtYP-Z.js";
import { t as x } from "./chevron-right-DLGdAkHg.js";
import { t as ie } from "./external-link-gg9u8KlI.js";
import { n as S, t as C } from "./alert-BGxP7SiW.js";
import { t as ae } from "./SettingsSection-DoGiQHFr.js";
import { n as w, t as T } from "./card-CLc9loM9.js";
import { t as oe } from "./spinner-Vw4bULGG.js";
import { a as se, c as ce, f as E, l as le, n as D, r as ue, t as de } from "./LicenseSettingsPage-BtcyLMrd.js";
var O = a("calendar-days", [
	["path", {
		d: "M8 2v4",
		key: "1cmpym"
	}],
	["path", {
		d: "M16 2v4",
		key: "4m81vk"
	}],
	["rect", {
		width: "18",
		height: "18",
		x: "3",
		y: "4",
		rx: "2",
		key: "1hopcy"
	}],
	["path", {
		d: "M3 10h18",
		key: "8toen8"
	}],
	["path", {
		d: "M8 14h.01",
		key: "6423bh"
	}],
	["path", {
		d: "M12 14h.01",
		key: "1etili"
	}],
	["path", {
		d: "M16 14h.01",
		key: "1gbofw"
	}],
	["path", {
		d: "M8 18h.01",
		key: "lrp35t"
	}],
	["path", {
		d: "M12 18h.01",
		key: "mhygvu"
	}],
	["path", {
		d: "M16 18h.01",
		key: "kzsmim"
	}]
]), k = a("earth", [
	["path", {
		d: "M21.54 15H17a2 2 0 0 0-2 2v4.54",
		key: "1djwo0"
	}],
	["path", {
		d: "M7 3.34V5a3 3 0 0 0 3 3a2 2 0 0 1 2 2c0 1.1.9 2 2 2a2 2 0 0 0 2-2c0-1.1.9-2 2-2h3.17",
		key: "1tzkfa"
	}],
	["path", {
		d: "M11 21.95V18a2 2 0 0 0-2-2a2 2 0 0 1-2-2v-1a2 2 0 0 0-2-2H2.05",
		key: "14pb5j"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}]
]), A = /* @__PURE__ */ e(r(), 1);
function j(e) {
	return e.toLocaleString("en-US", { maximumFractionDigits: 4 });
}
var fe = {
	daily: "Daily usage",
	weekly: "Weekly usage",
	monthly: "Monthly usage",
	annual: "Annual usage"
};
function M(e) {
	let t = e?.periodKind, n = e?.allowance;
	if (!t || t === "single" || n == null || !Number.isFinite(n) || n <= 0) return null;
	let r = fe[t];
	return typeof r == "string" ? {
		kind: t,
		title: r,
		allowance: n
	} : null;
}
//#endregion
//#region src/lib/use-license-summary.ts
function N(e) {
	return window.addEventListener(D, e), () => window.removeEventListener(D, e);
}
function pe() {
	return (0, A.useSyncExternalStore)(N, () => window.mapsvgReactAdminParams?.license ?? null);
}
//#endregion
//#region src/components/global-settings/UsageDialog.tsx
var P = m(), F = 1e3, I = (e, t) => Math.min(100, Math.max(0, t > 0 ? e / t * 100 : e > 0 ? 100 : 0)), L = (e) => new Date(e).toLocaleDateString("en-US", {
	month: "short",
	day: "numeric",
	year: "numeric",
	timeZone: "UTC"
});
function me() {
	let e = (0, A.useId)(), [n, r] = (0, A.useState)(""), [i, a] = (0, A.useState)(!1), [s, ee] = (0, A.useState)(!1), [c, l] = (0, A.useState)(""), [u, d] = (0, A.useState)(0), [f, p] = (0, A.useState)(Date.now()), m = Math.max(0, Math.ceil((u - f) / 1e3));
	return (0, A.useEffect)(() => {
		if (!u) return;
		let e = window.setInterval(() => p(Date.now()), 1e3);
		return () => window.clearInterval(e);
	}, [u]), /* @__PURE__ */ (0, P.jsx)(ae, {
		title: "Free AI usage for MapSVG Lite",
		help: "A free Lite license includes a one-time grant of 10 AI credits that never expire. Verify your email to create a MapSVG Dashboard account and receive your license key.",
		children: /* @__PURE__ */ (0, P.jsxs)("form", {
			className: "flex flex-col gap-4",
			onSubmit: async (e) => {
				if (e.preventDefault(), !(i || m)) {
					a(!0), l("");
					try {
						let e = await E(n);
						ee(!0);
						let t = Math.max(1, Math.min(3600, Number(e.retryAfter) || 60));
						d(Date.now() + t * 1e3), p(Date.now());
					} catch (e) {
						if (e instanceof ue && e.status === 429) {
							let t = Number(e.payload?.retryAfter) || 60;
							d(Date.now() + Math.max(1, Math.min(3600, t)) * 1e3), p(Date.now());
						}
						l(e instanceof Error ? e.message : "Could not request your license. Please try again.");
					} finally {
						a(!1);
					}
				}
			},
			children: [
				/* @__PURE__ */ (0, P.jsx)(h, {
					id: e,
					label: "Email",
					help: "We will email a confirmation link. After you confirm, your license key will be available in Dashboard and sent to your email.",
					children: /* @__PURE__ */ (0, P.jsx)(t, {
						id: e,
						type: "email",
						required: !0,
						maxLength: 254,
						autoComplete: "email",
						placeholder: "you@example.com",
						value: n,
						onChange: (e) => r(e.target.value),
						disabled: i
					})
				}),
				s ? /* @__PURE__ */ (0, P.jsx)("p", {
					role: "status",
					className: "text-sm text-muted-foreground",
					children: "Check your email for the confirmation link. If a request can be processed for this address, we will send you an email."
				}) : null,
				c ? /* @__PURE__ */ (0, P.jsx)(C, {
					variant: "destructive",
					children: /* @__PURE__ */ (0, P.jsx)(S, { children: c })
				}) : null,
				/* @__PURE__ */ (0, P.jsx)("div", { children: /* @__PURE__ */ (0, P.jsx)(o, {
					type: "submit",
					variant: "outline",
					disabled: i || m > 0,
					children: i ? "Sending…" : m ? `Send again in ${m}s` : s ? "Send again" : "Send me a free license key"
				}) })
			]
		})
	});
}
function R({ license: e }) {
	return /* @__PURE__ */ (0, P.jsxs)("div", { children: [/* @__PURE__ */ (0, P.jsx)("p", {
		className: "pb-3 text-xs text-muted-foreground",
		children: "Last 3 months · Up to 30 active days · UTC"
	}), e.dailyUsage.length ? /* @__PURE__ */ (0, P.jsx)("ul", {
		className: "divide-y",
		"aria-label": "Daily AI usage",
		children: e.dailyUsage.map((e) => /* @__PURE__ */ (0, P.jsxs)("li", {
			className: "flex items-center justify-between gap-3 py-3 text-sm",
			children: [/* @__PURE__ */ (0, P.jsxs)("div", {
				className: "flex items-start gap-3",
				children: [/* @__PURE__ */ (0, P.jsx)(O, {
					className: "mt-0.5 size-4 text-muted-foreground",
					"aria-hidden": !0
				}), /* @__PURE__ */ (0, P.jsxs)("div", { children: [/* @__PURE__ */ (0, P.jsx)("time", {
					dateTime: e.date,
					children: L(`${e.date}T00:00:00Z`)
				}), /* @__PURE__ */ (0, P.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [
						e.calls.toLocaleString("en-US"),
						" ",
						e.calls === 1 ? "request" : "requests"
					]
				})] })]
			}), /* @__PURE__ */ (0, P.jsxs)("span", {
				className: "shrink-0 tabular-nums",
				children: [j(e.credits), " credits"]
			})]
		}, e.date))
	}) : /* @__PURE__ */ (0, P.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "No AI activity in the last 3 months."
	})] });
}
function z({ license: e }) {
	return /* @__PURE__ */ (0, P.jsx)("div", { children: e.siteUsage.length ? /* @__PURE__ */ (0, P.jsx)("ul", {
		className: "divide-y",
		"aria-label": "AI usage by site",
		children: e.siteUsage.map((e) => /* @__PURE__ */ (0, P.jsxs)("li", {
			className: "flex flex-wrap items-center justify-between gap-3 py-3 text-sm",
			children: [/* @__PURE__ */ (0, P.jsxs)("div", {
				className: "flex min-w-0 flex-1 items-start gap-3",
				children: [/* @__PURE__ */ (0, P.jsx)(k, {
					className: "mt-0.5 size-4 shrink-0 text-muted-foreground",
					"aria-hidden": !0
				}), /* @__PURE__ */ (0, P.jsxs)("div", {
					className: "min-w-0",
					children: [
						/* @__PURE__ */ (0, P.jsx)("p", {
							className: "break-all",
							children: e.siteUrl?.replace(/^https?:\/\//, "") ?? "Earlier or unattributed usage"
						}),
						/* @__PURE__ */ (0, P.jsxs)("p", {
							className: "text-xs text-muted-foreground",
							children: [
								e.calls.toLocaleString("en-US"),
								" ",
								e.calls === 1 ? "request" : "requests"
							]
						}),
						e.siteUrl ? null : /* @__PURE__ */ (0, P.jsx)("p", {
							className: "text-xs text-muted-foreground",
							children: "This usage was recorded without a site breakdown."
						})
					]
				})]
			}), /* @__PURE__ */ (0, P.jsxs)("div", {
				className: "shrink-0 text-right tabular-nums",
				children: [/* @__PURE__ */ (0, P.jsxs)("p", { children: [j(e.credits), " credits"] }), e.pendingCredits > 0 ? /* @__PURE__ */ (0, P.jsxs)("p", {
					className: "text-xs text-muted-foreground",
					children: [j(e.pendingCredits), " credits reserved"]
				}) : null]
			})]
		}, e.siteUrl ?? "unattributed"))
	}) : /* @__PURE__ */ (0, P.jsx)("p", {
		className: "text-sm text-muted-foreground",
		children: "No site activity to show yet."
	}) });
}
function he({ license: e, onBuy: t }) {
	let [n, r] = (0, A.useState)(!1), i = e.numDomainsMax === 0 || e.numDomainsMax > 1, a = M(e), s = a ? I(e.used, a.allowance) : 0, ee = s > 99 && s < 100 ? Math.floor(s * 100) / 100 : Math.round(s), c = a ? "Purchased credits" : "AI credits", l = a ? "Purchased credits used" : "AI credits used", u = Math.max(0, e.purchasedRemaining ?? 0), d = Math.max(0, e.purchasedTotal ?? u), f = Math.max(0, e.purchasedUsed ?? d - u), p = I(f, d);
	return /* @__PURE__ */ (0, P.jsxs)(P.Fragment, { children: [
		a ? /* @__PURE__ */ (0, P.jsx)(T, {
			role: "group",
			"aria-label": a.title,
			className: "shadow-none",
			children: /* @__PURE__ */ (0, P.jsxs)(w, {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, P.jsxs)("div", {
						className: "flex items-center justify-between gap-3 text-sm",
						children: [/* @__PURE__ */ (0, P.jsx)("p", {
							className: "font-medium",
							children: a.title
						}), /* @__PURE__ */ (0, P.jsxs)("span", {
							className: "tabular-nums text-muted-foreground",
							children: [ee, "% used"]
						})]
					}),
					/* @__PURE__ */ (0, P.jsx)("div", {
						role: "progressbar",
						"aria-label": "Plan usage",
						"aria-valuemin": 0,
						"aria-valuemax": 100,
						"aria-valuenow": s,
						className: "h-2 overflow-hidden rounded-full bg-muted",
						children: /* @__PURE__ */ (0, P.jsx)("div", {
							className: "h-full bg-primary transition-[width]",
							style: { width: `${s}%` }
						})
					}),
					e.expiresAt ? /* @__PURE__ */ (0, P.jsxs)("p", {
						className: "text-sm text-muted-foreground",
						children: [
							"Resets at ",
							L(e.expiresAt),
							" (UTC)"
						]
					}) : null
				]
			})
		}) : null,
		e.aiAvailable ? null : /* @__PURE__ */ (0, P.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "AI access is inactive for this license."
		}),
		/* @__PURE__ */ (0, P.jsx)(T, {
			role: "group",
			"aria-label": c,
			className: "shadow-none",
			children: /* @__PURE__ */ (0, P.jsxs)(w, {
				className: "space-y-3",
				children: [
					/* @__PURE__ */ (0, P.jsxs)("div", {
						className: "flex items-center justify-between gap-3 text-sm",
						children: [/* @__PURE__ */ (0, P.jsx)("p", {
							className: "font-medium",
							children: c
						}), /* @__PURE__ */ (0, P.jsxs)("span", {
							className: "tabular-nums text-muted-foreground",
							children: [
								j(f),
								" / ",
								j(d),
								" used"
							]
						})]
					}),
					/* @__PURE__ */ (0, P.jsx)("div", {
						role: "progressbar",
						"aria-label": l,
						"aria-valuemin": 0,
						"aria-valuemax": 100,
						"aria-valuenow": p,
						"aria-valuetext": `${j(f)} of ${j(d)} ${a ? "purchased credits" : "AI credits"} used`,
						className: "h-2 overflow-hidden rounded-full bg-muted",
						children: /* @__PURE__ */ (0, P.jsx)("div", {
							className: "h-full bg-primary transition-[width]",
							style: { width: `${p}%` }
						})
					}),
					/* @__PURE__ */ (0, P.jsxs)("div", {
						className: "flex flex-wrap items-center justify-between gap-3",
						children: [/* @__PURE__ */ (0, P.jsxs)("div", {
							className: "space-y-1",
							children: [/* @__PURE__ */ (0, P.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No expiry"
							}), a ? /* @__PURE__ */ (0, P.jsx)("p", {
								className: "text-xs text-muted-foreground",
								children: "Used after your plan allowance"
							}) : null]
						}), /* @__PURE__ */ (0, P.jsx)(o, {
							type: "button",
							variant: "outline",
							onClick: t,
							children: "Buy AI credits"
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, P.jsxs)(o, {
			type: "button",
			variant: "link",
			className: "h-auto justify-start gap-1.5 p-0 has-[>svg]:px-0",
			onClick: () => r(!n),
			"aria-expanded": n,
			children: ["View usage", n ? /* @__PURE__ */ (0, P.jsx)(b, {
				className: "size-4",
				"aria-hidden": !0
			}) : /* @__PURE__ */ (0, P.jsx)(x, {
				className: "size-4",
				"aria-hidden": !0
			})]
		}),
		n ? /* @__PURE__ */ (0, P.jsx)(T, {
			role: "region",
			"aria-label": "AI usage details",
			children: /* @__PURE__ */ (0, P.jsxs)(w, { children: [a ? /* @__PURE__ */ (0, P.jsx)("p", {
				className: "mb-3 text-xs text-muted-foreground",
				children: "Usage includes credits covered by your plan."
			}) : null, i ? /* @__PURE__ */ (0, P.jsxs)(y, {
				defaultValue: "sites",
				children: [
					/* @__PURE__ */ (0, P.jsxs)(v, {
						className: "mb-3 grid grid-cols-2",
						children: [/* @__PURE__ */ (0, P.jsx)(g, {
							value: "sites",
							children: "Usage by site"
						}), /* @__PURE__ */ (0, P.jsx)(g, {
							value: "daily",
							children: "Recent usage"
						})]
					}),
					/* @__PURE__ */ (0, P.jsx)(_, {
						value: "sites",
						children: /* @__PURE__ */ (0, P.jsx)(z, { license: e })
					}),
					/* @__PURE__ */ (0, P.jsx)(_, {
						value: "daily",
						children: /* @__PURE__ */ (0, P.jsx)(R, { license: e })
					})
				]
			}) : /* @__PURE__ */ (0, P.jsx)(R, { license: e })] })
		}) : null
	] });
}
function B({ open: e, onOpenChange: t, initialScreen: r = "usage" }) {
	let a = l(), m = pe(), h = !!(m?.hasCode && m.ok), [g, _] = (0, A.useState)(!1), v = h && !g, [y, b] = (0, A.useState)(null), [x, w] = (0, A.useState)(""), [T, E] = (0, A.useState)(!1), [D, O] = (0, A.useState)("usage"), [k, fe] = (0, A.useState)([]), [M, N] = (0, A.useState)(null), [I, L] = (0, A.useState)(""), [R, z] = (0, A.useState)(!1), [B, V] = (0, A.useState)(""), [ge, H] = (0, A.useState)(!1), [U, W] = (0, A.useState)(!1), G = (0, A.useId)(), K = (0, A.useRef)(/* @__PURE__ */ new Map()), [_e, q] = (0, A.useState)(F), ve = (0, A.useRef)(null), ye = (0, A.useRef)(null), be = (0, A.useRef)(null), J = (0, A.useRef)(0), Y = (0, A.useRef)(0), X = (0, A.useRef)(null), Z = (0, A.useRef)(!1), Q = (0, A.useCallback)(async () => {
		if (X.current !== null) return;
		let e = Z.current, t = ++Y.current;
		X.current = t, E(!0), w("");
		try {
			let n = await le();
			t === Y.current && (_(!1), b(n.licenses), window.dispatchEvent(new CustomEvent("mapsvg:ai-usage-updated", { detail: {
				licenses: n.licenses,
				...e ? { purchaseCompleted: !0 } : {}
			} })), e && (Z.current = !1));
		} catch (e) {
			t === Y.current && (w(e instanceof Error ? e.message : "Could not load AI usage."), e instanceof ue && e.payload?.code === "activation_required" && (_(!0), b(null), Z.current = !1));
		} finally {
			X.current === t && (X.current = null), t === Y.current && E(!1), t === Y.current && Z.current && !e && Q();
		}
	}, []);
	(0, A.useEffect)(() => (b(null), w(""), _(!1), O("usage"), N(null), fe([]), V(""), L(""), z(!1), H(!1), W(!1), K.current.clear(), Z.current = !1, J.current++, e && h ? Q() : E(!1), () => {
		Y.current += 1, J.current++, X.current = null;
	}), [
		e,
		h,
		m,
		Q
	]), (0, A.useEffect)(() => {
		if (!e || !v) return;
		let t = window.setInterval(() => void Q(), 3e4);
		return () => window.clearInterval(t);
	}, [
		e,
		v,
		Q
	]);
	let xe = (0, A.useCallback)((e = !1) => {
		e && (Z.current = !0), J.current++, O("usage"), N(null), L(""), z(!1), H(!1), W(!1), V(""), K.current.clear(), Q();
	}, [Q]), $ = (0, A.useCallback)((e) => {
		J.current++, N(null), W(!1), L(e);
	}, []);
	(0, A.useEffect)(() => {
		if (!e || !M || !U) return;
		let t = window.setTimeout(() => $("The payment form took too long to load."), 2e4);
		return () => window.clearTimeout(t);
	}, [
		e,
		M,
		U,
		$
	]), (0, A.useEffect)(() => {
		if (!e || !M) return;
		let t = J.current, n = (e) => {
			let n = ve.current?.contentWindow;
			t !== J.current || !n || e.origin !== new URL(M.checkoutUrl).origin || e.source !== n || e.data?.purchaseId !== M.purchaseId || (e.data?.type === "mapsvg:ai-credit-purchase" && (e.data.status === "fulfilled" ? xe(!0) : e.data.status === "processing" ? (W(!1), H(!0)) : e.data.status === "error" && U ? $("The payment form could not load.") : e.data.status === "ready" ? (H(!1), W(!1)) : e.data.status === "loaded" && (W(!1), be.current?.querySelector("[aria-checked=\"true\"]")?.focus({ preventScroll: !0 }), ye.current && (ye.current.scrollTop = 0))), e.data?.type === "mapsvg:ai-credit-checkout-height" && Number.isFinite(e.data.height) && q(Math.max(300, Math.min(1600, e.data.height))));
		};
		return window.addEventListener("message", n), () => window.removeEventListener("message", n);
	}, [
		e,
		M,
		U,
		xe,
		$
	]);
	let Se = async () => {
		let e = ++J.current;
		O("packs"), N(null), V(""), H(!1), W(!1), q(F), z(!0), L("");
		try {
			let t = await ce();
			e === J.current && (fe(t.packs), t.packs[0] && Ce(t.packs[0]));
		} catch (t) {
			e === J.current && L(t instanceof Error ? t.message : "Could not load usage packs");
		} finally {
			e === J.current && z(!1);
		}
	};
	(0, A.useEffect)(() => {
		e && v && r === "packs" && Se();
	}, [
		e,
		v,
		r
	]);
	let Ce = async (e, t = !1) => {
		if (ge) return;
		let n = ++J.current;
		V(e.priceId), N(null), W(!0), q(F), z(!0), L("");
		let r = K.current.get(e.priceId);
		r || (r = { requestId: f() }, K.current.set(e.priceId, r));
		try {
			let i = !t && r.purchase || await se(e.priceId, r.requestId);
			n === J.current && (r.purchase = i, N(i), q(F));
		} catch (t) {
			n === J.current && (t instanceof ue && t.payload?.code === "checkout_restart_required" && K.current.delete(e.priceId), W(!1), L(t instanceof Error ? t.message : "Could not start checkout"));
		} finally {
			n === J.current && z(!1);
		}
	}, we = y?.[0], Te = v && D === "packs", Ee = R || U;
	return /* @__PURE__ */ (0, P.jsx)(s, {
		open: e,
		onOpenChange: t,
		children: /* @__PURE__ */ (0, P.jsxs)(p, {
			className: n("flex max-h-[85vh] flex-col gap-0 overflow-hidden p-0 sm:max-w-2xl", Te && "h-[85vh]"),
			"aria-describedby": void 0,
			children: [
				/* @__PURE__ */ (0, P.jsx)(d, {
					className: "shrink-0 border-b border-border px-6 py-5",
					children: /* @__PURE__ */ (0, P.jsx)(u, { children: D === "usage" ? "Usage" : "Checkout" })
				}),
				/* @__PURE__ */ (0, P.jsx)("div", {
					ref: ye,
					"data-slot": "usage-body",
					className: n("min-h-0 overflow-y-auto overscroll-contain p-6", Te && "flex-1"),
					onWheel: (e) => e.stopPropagation(),
					onTouchMove: (e) => e.stopPropagation(),
					children: v && D === "packs" ? /* @__PURE__ */ (0, P.jsxs)("div", {
						className: "flex flex-col gap-4",
						children: [
							/* @__PURE__ */ (0, P.jsx)("p", {
								id: `${G}-label`,
								className: "text-sm font-medium",
								children: "Amount to add"
							}),
							k.length ? /* @__PURE__ */ (0, P.jsx)(re, {
								ref: be,
								"aria-labelledby": `${G}-label`,
								value: B,
								disabled: R || ge,
								onValueChange: (e) => {
									let t = k.find((t) => t.priceId === e);
									t && Ce(t);
								},
								className: "gap-2 rounded-lg border p-2",
								children: k.map((e, t) => /* @__PURE__ */ (0, P.jsxs)("label", {
									htmlFor: `${G}-${t}`,
									className: `flex cursor-pointer items-center gap-3 rounded-md border p-3 text-sm focus-within:ring-2 focus-within:ring-ring ${B === e.priceId ? "border-primary ring-1 ring-primary" : "border-transparent"}`,
									children: [/* @__PURE__ */ (0, P.jsx)(ne, {
										id: `${G}-${t}`,
										value: e.priceId
									}), /* @__PURE__ */ (0, P.jsxs)("span", {
										className: "flex flex-wrap items-baseline gap-x-2 gap-y-1",
										children: [
											/* @__PURE__ */ (0, P.jsx)("span", {
												className: "font-semibold",
												children: new Intl.NumberFormat("en-US", {
													style: "currency",
													currency: e.currency
												}).format(e.amountMinor / 100)
											}),
											" ",
											/* @__PURE__ */ (0, P.jsxs)("span", {
												className: "text-muted-foreground",
												children: [
													"· ",
													j(e.credits),
													" credits"
												]
											})
										]
									})]
								}, e.priceId))
							}) : null,
							I ? /* @__PURE__ */ (0, P.jsx)(C, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, P.jsxs)(S, { children: [I, /* @__PURE__ */ (0, P.jsx)(o, {
									type: "button",
									variant: "link",
									disabled: R,
									onClick: () => {
										let e = k.find((e) => e.priceId === B);
										e ? Ce(e, !0) : Se();
									},
									children: "Try again"
								})] })
							}) : null,
							Ee || M ? /* @__PURE__ */ (0, P.jsxs)("div", {
								className: "relative",
								"aria-busy": Ee,
								"data-slot": "checkout-frame",
								style: { height: _e },
								children: [M ? /* @__PURE__ */ (0, P.jsx)("iframe", {
									ref: ve,
									title: "AI credits secure checkout",
									src: M.checkoutUrl,
									allow: "payment",
									referrerPolicy: "no-referrer",
									className: "h-full w-full border-0"
								}, J.current) : null, Ee ? /* @__PURE__ */ (0, P.jsx)("div", {
									className: "absolute inset-0 bg-background",
									children: /* @__PURE__ */ (0, P.jsxs)("div", {
										role: "status",
										"aria-live": "polite",
										className: "flex h-40 items-center justify-center gap-2 text-sm text-muted-foreground",
										children: [/* @__PURE__ */ (0, P.jsx)(oe, {
											"aria-hidden": "true",
											role: "presentation"
										}), /* @__PURE__ */ (0, P.jsx)("span", { children: B ? M ? "Loading payment form…" : "Preparing checkout…" : "Loading credit packs…" })]
									})
								}) : null]
							}) : null,
							!R && !k.length && !I ? /* @__PURE__ */ (0, P.jsx)("p", { children: "Usage packs are currently unavailable." }) : null
						]
					}) : v ? /* @__PURE__ */ (0, P.jsxs)(te, {
						role: "region",
						"aria-label": "AI usage",
						className: "gap-6",
						children: [
							x ? /* @__PURE__ */ (0, P.jsx)(C, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, P.jsxs)(S, { children: [/* @__PURE__ */ (0, P.jsx)("span", { children: x }), /* @__PURE__ */ (0, P.jsx)(o, {
									type: "button",
									variant: "link",
									onClick: () => void Q(),
									children: "Try again"
								})] })
							}) : null,
							!y && T ? /* @__PURE__ */ (0, P.jsx)("p", {
								role: "status",
								className: "text-sm text-muted-foreground",
								children: "Loading AI usage…"
							}) : null,
							y && !we ? /* @__PURE__ */ (0, P.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "No AI usage is available for this site."
							}) : null,
							we ? /* @__PURE__ */ (0, P.jsx)(he, {
								license: we,
								onBuy: () => void Se()
							}, we.id) : null
						]
					}) : /* @__PURE__ */ (0, P.jsxs)("div", {
						className: "flex flex-col gap-6",
						children: [
							g && x ? /* @__PURE__ */ (0, P.jsx)(C, {
								variant: "destructive",
								children: /* @__PURE__ */ (0, P.jsx)(S, { children: x })
							}) : null,
							/* @__PURE__ */ (0, P.jsx)(ae, {
								title: "Activate AI features",
								help: "Activate your MapSVG license on this site to access AI features and your included AI usage.",
								hideDivider: !0,
								children: /* @__PURE__ */ (0, P.jsx)(de, { activationOnly: !0 })
							}),
							c(a.licenseProductSlug || a.plan) ? /* @__PURE__ */ (0, P.jsx)(me, {}) : null
						]
					})
				}),
				/* @__PURE__ */ (0, P.jsxs)(ee, {
					className: "shrink-0 border-t border-border px-6 py-4",
					children: [D === "usage" ? null : /* @__PURE__ */ (0, P.jsxs)(o, {
						type: "button",
						variant: "outline",
						onClick: () => xe(),
						children: [/* @__PURE__ */ (0, P.jsx)(i, { className: "size-4" }), "Go back"]
					}), /* @__PURE__ */ (0, P.jsx)(o, {
						asChild: !0,
						variant: "outline",
						children: /* @__PURE__ */ (0, P.jsxs)("a", {
							href: a.dashboardUrl || "https://mapsvg.com/dashboard",
							target: "_blank",
							rel: "noreferrer",
							children: ["Open MapSVG Dashboard", /* @__PURE__ */ (0, P.jsx)(ie, { className: "size-3.5" })]
						})
					})]
				})
			]
		})
	});
}
//#endregion
export { me as LiteEnrollmentForm, B as UsageDialog, pe as t };

//# sourceMappingURL=UsageDialog-CNZiI7OX.js.map