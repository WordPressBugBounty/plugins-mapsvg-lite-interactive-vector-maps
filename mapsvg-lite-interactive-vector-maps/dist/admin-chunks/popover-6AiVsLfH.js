import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { $i as t, Ca as n, Ur as r, _a as i, _i as a, ba as o, bi as s, ca as c, da as l, ea as u, ha as d, ia as f, la as p, na as m, pa as h, pi as g, ra as _, sa as v, ta as y, va as b, vi as x, yi as S } from "./admin-startup-_-9Ux1Go.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-popover@1.1.21_@types+react-dom@19.2.3_@types+react@19.2.17__@types+rea_8de20cccc6806677ce56ebb2c4924f2c/node_modules/@radix-ui/react-popover/dist/index.mjs
var C = /* @__PURE__ */ e(n(), 1), w = b(), T = Object.defineProperty, E = (e, t) => T(e, "name", {
	value: t,
	configurable: !0
}), D = "Popover", [O, k] = h(D, [s]), A = s(), [j, M] = O(D), N = /* @__PURE__ */ E((e) => {
	let { __scopePopover: t, children: n, open: r, defaultOpen: i, onOpenChange: o, modal: s = !1 } = e, c = A(t), l = C.useRef(null), [u, d] = C.useState(!1), [f, m] = C.useState(0), [h, g] = C.useState(0), [_, y] = p({
		prop: r,
		defaultProp: i ?? !1,
		onChange: o,
		caller: D
	});
	return /* @__PURE__ */ (0, w.jsx)(a, {
		...c,
		children: /* @__PURE__ */ (0, w.jsx)(j, {
			scope: t,
			contentId: v(),
			titleId: v(),
			descriptionId: v(),
			titlePresent: f > 0,
			descriptionPresent: h > 0,
			setTitleCount: m,
			setDescriptionCount: g,
			triggerRef: l,
			open: _,
			onOpenChange: y,
			onOpenToggle: C.useCallback(() => y((e) => !e), [y]),
			hasCustomAnchor: u,
			onCustomAnchorAdd: C.useCallback(() => d(!0), []),
			onCustomAnchorRemove: C.useCallback(() => d(!1), []),
			modal: s,
			children: n
		})
	});
}, "Popover"), P = "PopoverAnchor", F = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ E(function(e, t) {
	let { __scopePopover: n, ...r } = e, i = M(P, n), a = A(n), { onCustomAnchorAdd: o, onCustomAnchorRemove: s } = i;
	return C.useEffect(() => (o(), () => s()), [o, s]), /* @__PURE__ */ (0, w.jsx)(x, {
		...a,
		...r,
		ref: t
	});
}, "PopoverAnchor")), I = "PopoverTrigger", L = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ E(function(e, t) {
	let { __scopePopover: n, ...r } = e, i = M(I, n), a = A(n), s = o(t, i.triggerRef), c = /* @__PURE__ */ (0, w.jsx)(d.button, {
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.contentId : void 0,
		"data-state": J(i.open),
		...r,
		ref: s,
		onClick: l(e.onClick, i.onOpenToggle)
	});
	return i.hasCustomAnchor ? c : /* @__PURE__ */ (0, w.jsx)(x, {
		asChild: !0,
		...a,
		children: c
	});
}, "PopoverTrigger")), R = "PopoverPortal", [z, B] = O(R, { forceMount: void 0 }), V = /* @__PURE__ */ E((e) => {
	let { __scopePopover: t, forceMount: n, children: r, container: i } = e, a = M(R, t);
	return /* @__PURE__ */ (0, w.jsx)(z, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, w.jsx)(c, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, w.jsx)(m, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
}, "PopoverPortal"), H = "PopoverContent", U = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ E(function(e, t) {
	let n = B(H, e.__scopePopover), { forceMount: r = n.forceMount, ...i } = e, a = M(H, e.__scopePopover);
	return /* @__PURE__ */ (0, w.jsx)(c, {
		present: r || a.open,
		children: a.modal ? /* @__PURE__ */ (0, w.jsx)(G, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, w.jsx)(K, {
			...i,
			ref: t
		})
	});
}, "PopoverContent")), W = i("PopoverContent.RemoveScroll"), G = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ E(function(e, n) {
	let r = M(H, e.__scopePopover), i = C.useRef(null), a = o(n, i), s = C.useRef(!1);
	return C.useEffect(() => {
		let e = i.current;
		if (e) return t(e);
	}, []), /* @__PURE__ */ (0, w.jsx)(u, {
		as: W,
		allowPinchZoom: !0,
		children: /* @__PURE__ */ (0, w.jsx)(q, {
			...e,
			ref: a,
			trapFocus: r.open,
			disableOutsidePointerEvents: !0,
			onCloseAutoFocus: l(e.onCloseAutoFocus, (e) => {
				e.preventDefault(), s.current || r.triggerRef.current?.focus();
			}),
			onPointerDownOutside: l(e.onPointerDownOutside, (e) => {
				let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, r = t.button === 2 || n;
				s.current = r;
			}, { checkForDefaultPrevented: !1 }),
			onFocusOutside: l(e.onFocusOutside, (e) => e.preventDefault(), { checkForDefaultPrevented: !1 })
		})
	});
}, "PopoverContentModal")), K = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ E(function(e, t) {
	let n = M(H, e.__scopePopover), r = C.useRef(!1), i = C.useRef(!1);
	return /* @__PURE__ */ (0, w.jsx)(q, {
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
}, "PopoverContentNonModal")), q = /* @__PURE__ */ C.forwardRef(/* @__PURE__ */ E(function(e, t) {
	let { __scopePopover: n, trapFocus: r, onOpenAutoFocus: i, onCloseAutoFocus: a, disableOutsidePointerEvents: o, onEscapeKeyDown: s, onPointerDownOutside: c, onFocusOutside: l, onInteractOutside: u, "aria-describedby": d, ...p } = e, m = M(H, n), h = A(n);
	return y(), /* @__PURE__ */ (0, w.jsx)(_, {
		asChild: !0,
		loop: !0,
		trapped: r,
		onMountAutoFocus: i,
		onUnmountAutoFocus: a,
		children: /* @__PURE__ */ (0, w.jsx)(f, {
			asChild: !0,
			disableOutsidePointerEvents: o,
			onInteractOutside: u,
			onEscapeKeyDown: s,
			onPointerDownOutside: c,
			onFocusOutside: l,
			onDismiss: () => m.onOpenChange(!1),
			deferPointerDownOutside: !0,
			children: /* @__PURE__ */ (0, w.jsx)(S, {
				"data-state": J(m.open),
				role: "dialog",
				id: m.contentId,
				"aria-labelledby": m.titlePresent ? m.titleId : void 0,
				"aria-describedby": m.descriptionPresent ? Y(d, m.descriptionId) : d,
				...h,
				...p,
				ref: t,
				style: {
					...p.style,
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
E(J, "getState");
function Y(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
E(Y, "concatAriaDescribedby");
//#endregion
//#region src/components/ui/popover.tsx
function X({ ...e }) {
	return /* @__PURE__ */ (0, w.jsx)(N, {
		"data-slot": "popover",
		...e
	});
}
function Z({ ...e }) {
	return /* @__PURE__ */ (0, w.jsx)(L, {
		"data-slot": "popover-trigger",
		...e
	});
}
function Q({ className: e, align: t = "center", sideOffset: n = 4, ...i }) {
	let a = r();
	return /* @__PURE__ */ (0, w.jsx)(V, {
		container: a,
		children: /* @__PURE__ */ (0, w.jsx)(U, {
			"data-slot": "popover-content",
			align: t,
			sideOffset: n,
			className: g("z-50 w-72 origin-(--radix-popover-content-transform-origin) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", e),
			...i
		})
	});
}
function $({ ...e }) {
	return /* @__PURE__ */ (0, w.jsx)(F, {
		"data-slot": "popover-anchor",
		...e
	});
}
//#endregion
export { Z as i, $ as n, Q as r, X as t };

//# sourceMappingURL=popover-6AiVsLfH.js.map