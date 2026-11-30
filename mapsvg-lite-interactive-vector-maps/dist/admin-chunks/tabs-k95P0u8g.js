import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Br as t, Rr as n, Vr as r, ai as i, bi as a, di as o, gi as s, ii as c, li as l, oi as u, pi as d, si as f, xi as p, zr as m } from "./admin-startup-DQljtyXz.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-tabs@1.1.19_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react@_531d8d66fb0d0af1d046c6792e4fa5f5/node_modules/@radix-ui/react-tabs/dist/index.mjs
var h = /* @__PURE__ */ e(p(), 1), g = s(), _ = Object.defineProperty, v = (e, t) => _(e, "name", {
	value: t,
	configurable: !0
}), y = "Tabs", [b, x] = o(y, [r]), S = r(), [C, w] = b(y), T = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ v(function(e, t) {
	let { __scopeTabs: n, value: r, onValueChange: a, defaultValue: o, orientation: s = "horizontal", dir: l, activationMode: u = "automatic", ...p } = e, m = c(l), [h, _] = f({
		prop: r,
		onChange: a,
		defaultProp: o ?? "",
		caller: y
	});
	return /* @__PURE__ */ (0, g.jsx)(C, {
		scope: n,
		baseId: i(),
		value: h,
		onValueChange: _,
		orientation: s,
		dir: m,
		activationMode: u,
		children: /* @__PURE__ */ (0, g.jsx)(d.div, {
			dir: m,
			"data-orientation": s,
			...p,
			ref: t
		})
	});
}, "Tabs")), E = "TabsList", D = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ v(function(e, t) {
	let { __scopeTabs: n, loop: r = !0, ...i } = e, a = w(E, n), o = S(n);
	return /* @__PURE__ */ (0, g.jsx)(m, {
		asChild: !0,
		...o,
		orientation: a.orientation,
		dir: a.dir,
		loop: r,
		children: /* @__PURE__ */ (0, g.jsx)(d.div, {
			role: "tablist",
			"aria-orientation": a.orientation,
			...i,
			ref: t
		})
	});
}, "TabsList")), O = "TabsTrigger", k = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ v(function(e, n) {
	let { __scopeTabs: r, value: i, disabled: a = !1, ...o } = e, s = w(O, r), c = S(r), u = M(s.baseId, i), f = N(s.baseId, i), p = i === s.value;
	return /* @__PURE__ */ (0, g.jsx)(t, {
		asChild: !0,
		...c,
		focusable: !a,
		active: p,
		children: /* @__PURE__ */ (0, g.jsx)(d.button, {
			type: "button",
			role: "tab",
			"aria-selected": p,
			"aria-controls": f,
			"data-state": p ? "active" : "inactive",
			"data-disabled": a ? "" : void 0,
			disabled: a,
			id: u,
			...o,
			ref: n,
			onMouseDown: l(e.onMouseDown, (e) => {
				!a && e.button === 0 && e.ctrlKey === !1 ? s.onValueChange(i) : e.preventDefault();
			}),
			onKeyDown: l(e.onKeyDown, (e) => {
				a || e.target !== e.currentTarget || [" ", "Enter"].includes(e.key) && s.onValueChange(i);
			}),
			onFocus: l(e.onFocus, () => {
				let e = s.activationMode !== "manual";
				!p && !a && e && s.onValueChange(i);
			})
		})
	});
}, "TabsTrigger")), A = "TabsContent", j = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ v(function(e, t) {
	let { __scopeTabs: n, value: r, forceMount: i, children: a, ...o } = e, s = w(A, n), c = M(s.baseId, r), l = N(s.baseId, r), f = r === s.value, p = h.useRef(f);
	return h.useEffect(() => {
		let e = requestAnimationFrame(() => p.current = !1);
		return () => cancelAnimationFrame(e);
	}, []), /* @__PURE__ */ (0, g.jsx)(u, {
		present: i || f,
		children: ({ present: n }) => /* @__PURE__ */ (0, g.jsx)(d.div, {
			"data-state": f ? "active" : "inactive",
			"data-orientation": s.orientation,
			role: "tabpanel",
			"aria-labelledby": c,
			hidden: !n,
			id: l,
			tabIndex: 0,
			...o,
			ref: t,
			style: {
				...e.style,
				animationDuration: p.current ? "0s" : void 0
			},
			children: n && a
		})
	});
}, "TabsContent"));
function M(e, t) {
	return `${e}-trigger-${t}`;
}
v(M, "makeTriggerId");
function N(e, t) {
	return `${e}-content-${t}`;
}
v(N, "makeContentId");
//#endregion
//#region src/components/ui/tabs.tsx
function P({ className: e, orientation: t = "horizontal", ...r }) {
	return /* @__PURE__ */ (0, g.jsx)(T, {
		"data-slot": "tabs",
		"data-orientation": t,
		orientation: t,
		className: n("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col", e),
		...r
	});
}
var F = a("group/tabs-list inline-flex w-fit items-center justify-center rounded-md p-0.5 text-muted-foreground group-data-[orientation=horizontal]/tabs:h-7 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none", {
	variants: { variant: {
		default: "bg-muted",
		line: "gap-1 bg-transparent"
	} },
	defaultVariants: { variant: "default" }
});
function I({ className: e, variant: t = "default", ...r }) {
	return /* @__PURE__ */ (0, g.jsx)(D, {
		"data-slot": "tabs-list",
		"data-variant": t,
		className: n(F({ variant: t }), e),
		...r
	});
}
function L({ className: e, ...t }) {
	return /* @__PURE__ */ (0, g.jsx)(k, {
		"data-slot": "tabs-trigger",
		className: n("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1 rounded-[5px] border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm group-data-[variant=line]/tabs-list:data-[state=active]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent", "data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100", e),
		...t
	});
}
function R({ className: e, ...t }) {
	return /* @__PURE__ */ (0, g.jsx)(j, {
		"data-slot": "tabs-content",
		className: n("flex-1 outline-none", e),
		...t
	});
}
//#endregion
export { L as i, R as n, I as r, P as t };

//# sourceMappingURL=tabs-k95P0u8g.js.map