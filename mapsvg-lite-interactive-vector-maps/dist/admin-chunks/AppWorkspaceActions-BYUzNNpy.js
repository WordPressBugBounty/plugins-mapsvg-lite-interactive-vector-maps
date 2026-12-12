import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Ar as t, Br as n, Bt as r, Ci as i, Ft as a, Nt as o, Rn as s, Rr as c, Vt as l, _n as u, gn as d, jt as f, vi as p, yn as m } from "./admin-startup-JlPEOh6t.js";
import { a as h, i as g, t as _ } from "./AppVersions-5m76RpDa.js";
import { t as v } from "./external-link-gg9u8KlI.js";
//#region src/components/ui/kbd.tsx
var y = /* @__PURE__ */ e(i(), 1), b = p();
function x({ className: e, ...t }) {
	return /* @__PURE__ */ (0, b.jsx)("kbd", {
		"data-slot": "kbd",
		className: n("pointer-events-none inline-flex h-5 w-fit min-w-5 items-center justify-center gap-1 rounded-sm bg-muted px-1 font-sans text-xs font-medium text-muted-foreground select-none", "[&_svg:not([class*='size-'])]:size-3", "[[data-slot=tooltip-content]_&]:bg-background/20 [[data-slot=tooltip-content]_&]:text-background dark:[[data-slot=tooltip-content]_&]:bg-background/10", e),
		...t
	});
}
//#endregion
//#region src/lib/use-app-preview.ts
function S(e, t) {
	let [n, r] = (0, y.useState)(!1), [i, a] = (0, y.useState)(null);
	async function o() {
		if (!e) return;
		a(null);
		let t = window.open("about:blank", "_blank");
		if (!t) {
			a("Allow popups to open preview.");
			return;
		}
		t.opener = null, r(!0);
		try {
			let n = s();
			n?.id === e.mapId && e.capture(n.getData()), t.location.href = await e.preview();
		} catch (e) {
			t.close(), a(e instanceof Error ? e.message : String(e));
		} finally {
			r(!1);
		}
	}
	return {
		busy: n,
		error: i,
		preview: o,
		disabled: t || n || !e?.ready || !e.active || e.busy || e.transitioning || !!e.active?.conflicted
	};
}
//#endregion
//#region src/components/AppWorkspaceActions.tsx
function C({ session: e, publishing: i, publishDisabled: s, onPublish: p, osShortcut: C, ...w }) {
	let T = (0, y.useRef)(null), E = (0, y.useRef)(null), D = (0, y.useRef)(null), O = (0, y.useRef)(!1), [k, A] = (0, y.useState)(!1), [j, M] = (0, y.useState)(!1), [N, P] = (0, y.useState)(!1), F = S(e, w.disabled || !!e?.offline), I = C === "cmd" ? "⌘S" : "Ctrl S";
	return (0, y.useLayoutEffect)(() => {
		let e = T.current?.closest("[data-slot=\"settings-panel-toolbar\"]"), t = e?.querySelector("[aria-label=\"Editor panels\"]"), n = E.current;
		if (!e || !t || !n) return;
		let r = () => {
			let r = e.getBoundingClientRect().width;
			if (!r) return;
			let i = getComputedStyle(e), a = r - (parseFloat(i.paddingLeft) || 0) - (parseFloat(i.paddingRight) || 0) - t.getBoundingClientRect().width - (parseFloat(i.columnGap) || 0), o = n.getBoundingClientRect().width > a;
			A(o), o || M(!1);
		}, i = new ResizeObserver(r);
		for (let r of [
			e,
			t,
			n
		]) i.observe(r);
		return r(), () => i.disconnect();
	}, []), /* @__PURE__ */ (0, b.jsxs)("div", {
		ref: T,
		className: "relative flex min-w-0 items-center",
		children: [
			/* @__PURE__ */ (0, b.jsxs)("div", {
				ref: E,
				"data-slot": "workspace-actions-expanded",
				"aria-hidden": k || void 0,
				inert: k,
				className: n("flex w-max shrink-0 items-center gap-2", k && "pointer-events-none invisible absolute right-0 top-0"),
				children: [
					e ? /* @__PURE__ */ (0, b.jsx)(_, {
						...w,
						session: e,
						open: N,
						onOpenChange: P,
						overflowAnchor: k ? D : void 0
					}) : null,
					e ? /* @__PURE__ */ (0, b.jsxs)(d, { children: [/* @__PURE__ */ (0, b.jsx)(m, {
						asChild: !0,
						children: /* @__PURE__ */ (0, b.jsxs)(c, {
							type: "button",
							size: "xs",
							variant: "outline",
							disabled: F.disabled,
							onClick: () => void F.preview(),
							children: [/* @__PURE__ */ (0, b.jsx)(v, {}), F.busy ? "Opening…" : "Preview"]
						})
					}), /* @__PURE__ */ (0, b.jsx)(u, {
						side: "bottom",
						children: "Preview current draft"
					})] }) : null,
					/* @__PURE__ */ (0, b.jsxs)(d, { children: [/* @__PURE__ */ (0, b.jsx)(m, {
						asChild: !0,
						children: /* @__PURE__ */ (0, b.jsx)(c, {
							type: "button",
							size: "xs",
							disabled: s,
							onClick: p,
							children: i ? "Publishing..." : "Publish"
						})
					}), /* @__PURE__ */ (0, b.jsxs)(u, {
						side: "bottom",
						className: "flex items-center gap-2",
						children: [/* @__PURE__ */ (0, b.jsx)("span", { children: "Publish changes" }), /* @__PURE__ */ (0, b.jsx)(x, { children: I })]
					})] })
				]
			}),
			k ? /* @__PURE__ */ (0, b.jsxs)(f, {
				open: j,
				onOpenChange: M,
				children: [/* @__PURE__ */ (0, b.jsxs)(d, { children: [/* @__PURE__ */ (0, b.jsx)(m, {
					asChild: !0,
					children: /* @__PURE__ */ (0, b.jsx)(l, {
						asChild: !0,
						children: /* @__PURE__ */ (0, b.jsx)(c, {
							ref: D,
							type: "button",
							size: "icon-xs",
							variant: "ghost",
							"aria-label": "Show more",
							children: /* @__PURE__ */ (0, b.jsx)(t, {})
						})
					})
				}), /* @__PURE__ */ (0, b.jsx)(u, {
					side: "bottom",
					children: "Show more"
				})] }), /* @__PURE__ */ (0, b.jsxs)(o, {
					align: "end",
					onCloseAutoFocus: (e) => {
						(N || O.current) && e.preventDefault(), O.current = !1;
					},
					children: [
						/* @__PURE__ */ (0, b.jsxs)(a, {
							disabled: w.disabled || !e?.ready,
							onSelect: () => P(!0),
							children: [/* @__PURE__ */ (0, b.jsx)(g, {}), "Versions"]
						}),
						/* @__PURE__ */ (0, b.jsxs)(a, {
							disabled: F.disabled,
							onSelect: () => void F.preview(),
							children: [/* @__PURE__ */ (0, b.jsx)(v, {}), F.busy ? "Opening…" : "Preview"]
						}),
						/* @__PURE__ */ (0, b.jsxs)(a, {
							disabled: s,
							onSelect: () => {
								O.current = !0, p();
							},
							children: [
								/* @__PURE__ */ (0, b.jsx)(h, {}),
								i ? "Publishing..." : "Publish",
								/* @__PURE__ */ (0, b.jsx)(r, { children: I })
							]
						})
					]
				})]
			}) : null,
			F.error ? /* @__PURE__ */ (0, b.jsx)("span", {
				role: "alert",
				className: "absolute right-0 top-full z-10 w-64 rounded border bg-background p-2 text-xs text-destructive",
				children: F.error
			}) : null
		]
	});
}
//#endregion
export { C as AppWorkspaceActions };

//# sourceMappingURL=AppWorkspaceActions-BYUzNNpy.js.map