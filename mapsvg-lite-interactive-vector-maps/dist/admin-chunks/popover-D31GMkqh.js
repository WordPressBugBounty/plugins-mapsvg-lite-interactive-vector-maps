import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { $r as t, Fr as n, Gr as r, Hr as i, Qr as a, Rr as o, Ur as s, Wr as c, Zr as l, ai as u, di as d, ei as f, gi as p, gr as m, hi as h, li as g, ni as _, oi as v, pi as y, si as b, ti as x, vi as S, xi as C } from "./admin-startup-DQljtyXz.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-popover@1.1.21_@types+react-dom@19.2.3_@types+react@19.2.17__@types+rea_8de20cccc6806677ce56ebb2c4924f2c/node_modules/@radix-ui/react-popover/dist/index.mjs
var w = /* @__PURE__ */ e(C(), 1), T = p(), E = Object.defineProperty, D = (e, t) => E(e, "name", {
	value: t,
	configurable: !0
}), O = "Popover", [k, ee] = d(O, [r]), A = r(), [j, M] = k(O), N = /* @__PURE__ */ D((e) => {
	let { __scopePopover: t, children: n, open: r, defaultOpen: a, onOpenChange: o, modal: s = !1 } = e, c = A(t), l = w.useRef(null), [d, f] = w.useState(!1), [p, m] = w.useState(0), [h, g] = w.useState(0), [_, v] = b({
		prop: r,
		defaultProp: a ?? !1,
		onChange: o,
		caller: O
	});
	return /* @__PURE__ */ (0, T.jsx)(i, {
		...c,
		children: /* @__PURE__ */ (0, T.jsx)(j, {
			scope: t,
			contentId: u(),
			titleId: u(),
			descriptionId: u(),
			titlePresent: p > 0,
			descriptionPresent: h > 0,
			setTitleCount: m,
			setDescriptionCount: g,
			triggerRef: l,
			open: _,
			onOpenChange: v,
			onOpenToggle: w.useCallback(() => v((e) => !e), [v]),
			hasCustomAnchor: d,
			onCustomAnchorAdd: w.useCallback(() => f(!0), []),
			onCustomAnchorRemove: w.useCallback(() => f(!1), []),
			modal: s,
			children: n
		})
	});
}, "Popover"), P = "PopoverAnchor", F = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ D(function(e, t) {
	let { __scopePopover: n, ...r } = e, i = M(P, n), a = A(n), { onCustomAnchorAdd: o, onCustomAnchorRemove: c } = i;
	return w.useEffect(() => (o(), () => c()), [o, c]), /* @__PURE__ */ (0, T.jsx)(s, {
		...a,
		...r,
		ref: t
	});
}, "PopoverAnchor")), I = "PopoverTrigger", L = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ D(function(e, t) {
	let { __scopePopover: n, ...r } = e, i = M(I, n), a = A(n), o = S(t, i.triggerRef), c = /* @__PURE__ */ (0, T.jsx)(y.button, {
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.contentId : void 0,
		"data-state": J(i.open),
		...r,
		ref: o,
		onClick: g(e.onClick, i.onOpenToggle)
	});
	return i.hasCustomAnchor ? c : /* @__PURE__ */ (0, T.jsx)(s, {
		asChild: !0,
		...a,
		children: c
	});
}, "PopoverTrigger")), R = "PopoverPortal", [z, B] = k(R, { forceMount: void 0 }), V = /* @__PURE__ */ D((e) => {
	let { __scopePopover: t, forceMount: n, children: r, container: i } = e, a = M(R, t);
	return /* @__PURE__ */ (0, T.jsx)(z, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, T.jsx)(v, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, T.jsx)(f, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
}, "PopoverPortal"), H = "PopoverContent", U = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ D(function(e, t) {
	let n = B(H, e.__scopePopover), { forceMount: r = n.forceMount, ...i } = e, a = M(H, e.__scopePopover);
	return /* @__PURE__ */ (0, T.jsx)(v, {
		present: r || a.open,
		children: a.modal ? /* @__PURE__ */ (0, T.jsx)(G, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, T.jsx)(K, {
			...i,
			ref: t
		})
	});
}, "PopoverContent")), W = h("PopoverContent.RemoveScroll"), G = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ D(function(e, t) {
	let n = M(H, e.__scopePopover), r = w.useRef(null), i = S(t, r), o = w.useRef(!1);
	return w.useEffect(() => {
		let e = r.current;
		if (e) return l(e);
	}, []), /* @__PURE__ */ (0, T.jsx)(a, {
		as: W,
		allowPinchZoom: !0,
		children: /* @__PURE__ */ (0, T.jsx)(q, {
			...e,
			ref: i,
			trapFocus: n.open,
			disableOutsidePointerEvents: !0,
			onCloseAutoFocus: g(e.onCloseAutoFocus, (e) => {
				e.preventDefault(), o.current || n.triggerRef.current?.focus();
			}),
			onPointerDownOutside: g(e.onPointerDownOutside, (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, r = t.button === 2 || n;
				o.current = r;
			}, { checkForDefaultPrevented: !1 }),
			onFocusOutside: g(e.onFocusOutside, (e) => e.preventDefault(), { checkForDefaultPrevented: !1 })
		})
	});
}, "PopoverContentModal")), K = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ D(function(e, t) {
	let n = M(H, e.__scopePopover), r = w.useRef(!1), i = w.useRef(!1);
	return /* @__PURE__ */ (0, T.jsx)(q, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		onCloseAutoFocus: (t) => {
			e.onCloseAutoFocus?.(t), t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()), r.current = !1, i.current = !1;
		},
		onInteractOutside: (t) => {
			e.onInteractOutside?.(t), t.defaultPrevented || (r.current = !0, t.detail.originalEvent.type === "pointerdown" && (i.current = !0));
			let a = t.target;
			n.triggerRef.current?.contains(a) && t.preventDefault(), t.detail.originalEvent.type === "focusin" && i.current && t.preventDefault();
		}
	});
}, "PopoverContentNonModal")), q = /* @__PURE__ */ w.forwardRef(/* @__PURE__ */ D(function(e, n) {
	let { __scopePopover: r, trapFocus: i, onOpenAutoFocus: a, onCloseAutoFocus: o, disableOutsidePointerEvents: s, onEscapeKeyDown: l, onPointerDownOutside: u, onFocusOutside: d, onInteractOutside: f, "aria-describedby": p, ...m } = e, h = M(H, r), g = A(r);
	return t(), /* @__PURE__ */ (0, T.jsx)(x, {
		asChild: !0,
		loop: !0,
		trapped: i,
		onMountAutoFocus: a,
		onUnmountAutoFocus: o,
		children: /* @__PURE__ */ (0, T.jsx)(_, {
			asChild: !0,
			disableOutsidePointerEvents: s,
			onInteractOutside: f,
			onEscapeKeyDown: l,
			onPointerDownOutside: u,
			onFocusOutside: d,
			onDismiss: () => h.onOpenChange(!1),
			deferPointerDownOutside: !0,
			children: /* @__PURE__ */ (0, T.jsx)(c, {
				"data-state": J(h.open),
				role: "dialog",
				id: h.contentId,
				"aria-labelledby": h.titlePresent ? h.titleId : void 0,
				"aria-describedby": h.descriptionPresent ? Y(p, h.descriptionId) : p,
				...g,
				...m,
				ref: n,
				style: {
					...m.style,
					"--radix-popover-content-transform-origin": "var(--radix-popper-transform-origin)",
					"--radix-popover-content-available-width": "var(--radix-popper-available-width)",
					"--radix-popover-content-available-height": "var(--radix-popper-available-height)",
					"--radix-popover-trigger-width": "var(--radix-popper-anchor-width)",
					"--radix-popover-trigger-height": "var(--radix-popper-anchor-height)"
				}
			})
		})
	});
}, "PopoverContentImpl"));
function J(e) {
	return e ? "open" : "closed";
}
D(J, "getState");
function Y(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
D(Y, "concatAriaDescribedby");
var X = n("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]);
//#endregion
//#region src/components/ui/popover.tsx
function Z({ ...e }) {
	return /* @__PURE__ */ (0, T.jsx)(N, {
		"data-slot": "popover",
		...e
	});
}
function Q({ ...e }) {
	return /* @__PURE__ */ (0, T.jsx)(L, {
		"data-slot": "popover-trigger",
		...e
	});
}
function $({ className: e, align: t = "center", sideOffset: n = 4, ...r }) {
	let i = m();
	return /* @__PURE__ */ (0, T.jsx)(V, {
		container: i,
		children: /* @__PURE__ */ (0, T.jsx)(U, {
			"data-slot": "popover-content",
			align: t,
			sideOffset: n,
			className: o("z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", e),
			...r
		})
	});
}
function te({ ...e }) {
	return /* @__PURE__ */ (0, T.jsx)(F, {
		"data-slot": "popover-anchor",
		...e
	});
}
//#endregion
export { X as a, Q as i, te as n, $ as r, Z as t };

//# sourceMappingURL=popover-D31GMkqh.js.map