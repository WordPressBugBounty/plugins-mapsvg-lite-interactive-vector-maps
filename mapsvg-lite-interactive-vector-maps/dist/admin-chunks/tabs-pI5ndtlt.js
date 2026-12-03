import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Br as t, Ci as n, Hr as r, Si as i, Ur as a, Vr as o, ci as s, di as c, hi as l, li as u, oi as d, pi as f, si as p, vi as m } from "./admin-startup-B1lSQr_b.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-tabs@1.1.19_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react@_531d8d66fb0d0af1d046c6792e4fa5f5/node_modules/@radix-ui/react-tabs/dist/index.mjs
var h = /* @__PURE__ */ e(n(), 1), g = m(), _ = Object.defineProperty, v = (e, t) => _(e, "name", {
	value: t,
	configurable: !0
}), y = "Tabs", [b, x] = f(y, [a]), S = a(), [C, w] = b(y), T = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ v(function(e, t) {
	let { __scopeTabs: n, value: r, onValueChange: i, defaultValue: a, orientation: o = "horizontal", dir: s, activationMode: c = "automatic", ...f } = e, m = d(s), [h, _] = u({
		prop: r,
		onChange: i,
		defaultProp: a ?? "",
		caller: y
	});
	return /* @__PURE__ */ (0, g.jsx)(C, {
		scope: n,
		baseId: p(),
		value: h,
		onValueChange: _,
		orientation: o,
		dir: m,
		activationMode: c,
		children: /* @__PURE__ */ (0, g.jsx)(l.div, {
			dir: m,
			"data-orientation": o,
			...f,
			ref: t
		})
	});
}, "Tabs")), E = "TabsList", D = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ v(function(e, t) {
	let { __scopeTabs: n, loop: r = !0, ...i } = e, a = w(E, n), s = S(n);
	return /* @__PURE__ */ (0, g.jsx)(o, {
		asChild: !0,
		...s,
		orientation: a.orientation,
		dir: a.dir,
		loop: r,
		children: /* @__PURE__ */ (0, g.jsx)(l.div, {
			role: "tablist",
			"aria-orientation": a.orientation,
			...i,
			ref: t
		})
	});
}, "TabsList")), O = "TabsTrigger", k = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ v(function(e, t) {
	let { __scopeTabs: n, value: i, disabled: a = !1, ...o } = e, s = w(O, n), u = S(n), d = M(s.baseId, i), f = N(s.baseId, i), p = i === s.value;
	return /* @__PURE__ */ (0, g.jsx)(r, {
		asChild: !0,
		...u,
		focusable: !a,
		active: p,
		children: /* @__PURE__ */ (0, g.jsx)(l.button, {
			type: "button",
			role: "tab",
			"aria-selected": p,
			"aria-controls": f,
			"data-state": p ? "active" : "inactive",
			"data-disabled": a ? "" : void 0,
			disabled: a,
			id: d,
			...o,
			ref: t,
			onMouseDown: c(e.onMouseDown, (e) => {
				!a && e.button === 0 && e.ctrlKey === !1 ? s.onValueChange(i) : e.preventDefault();
			}),
			onKeyDown: c(e.onKeyDown, (e) => {
				a || e.target !== e.currentTarget || [" ", "Enter"].includes(e.key) && s.onValueChange(i);
			}),
			onFocus: c(e.onFocus, () => {
				let e = s.activationMode !== "manual";
				!p && !a && e && s.onValueChange(i);
			})
		})
	});
}, "TabsTrigger")), A = "TabsContent", j = /* @__PURE__ */ h.forwardRef(/* @__PURE__ */ v(function(e, t) {
	let { __scopeTabs: n, value: r, forceMount: i, children: a, ...o } = e, c = w(A, n), u = M(c.baseId, r), d = N(c.baseId, r), f = r === c.value, p = h.useRef(f);
	return h.useEffect(() => {
		let e = requestAnimationFrame(() => p.current = !1);
		return () => cancelAnimationFrame(e);
	}, []), /* @__PURE__ */ (0, g.jsx)(s, {
		present: i || f,
		children: ({ present: n }) => /* @__PURE__ */ (0, g.jsx)(l.div, {
			"data-state": f ? "active" : "inactive",
			"data-orientation": c.orientation,
			role: "tabpanel",
			"aria-labelledby": u,
			hidden: !n,
			id: d,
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
function P({ className: e, orientation: n = "horizontal", ...r }) {
	return /* @__PURE__ */ (0, g.jsx)(T, {
		"data-slot": "tabs",
		"data-orientation": n,
		orientation: n,
		className: t("group/tabs flex gap-2 data-[orientation=horizontal]:flex-col", e),
		...r
	});
}
var F = i("group/tabs-list inline-flex w-fit items-center justify-center rounded-md p-0.5 text-muted-foreground group-data-[orientation=horizontal]/tabs:h-7 group-data-[orientation=vertical]/tabs:h-fit group-data-[orientation=vertical]/tabs:flex-col data-[variant=line]:rounded-none", {
	variants: { variant: {
		default: "bg-muted",
		line: "gap-1 bg-transparent"
	} },
	defaultVariants: { variant: "default" }
});
function I({ className: e, variant: n = "default", ...r }) {
	return /* @__PURE__ */ (0, g.jsx)(D, {
		"data-slot": "tabs-list",
		"data-variant": n,
		className: t(F({ variant: n }), e),
		...r
	});
}
function L({ className: e, ...n }) {
	return /* @__PURE__ */ (0, g.jsx)(k, {
		"data-slot": "tabs-trigger",
		className: t("relative inline-flex h-[calc(100%-1px)] flex-1 items-center justify-center gap-1 rounded-[5px] border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap text-foreground/60 transition-all group-data-[orientation=vertical]/tabs:w-full group-data-[orientation=vertical]/tabs:justify-start hover:text-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-1 focus-visible:outline-ring disabled:pointer-events-none disabled:opacity-50 group-data-[variant=default]/tabs-list:data-[state=active]:shadow-sm group-data-[variant=line]/tabs-list:data-[state=active]:shadow-none dark:text-muted-foreground dark:hover:text-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", "group-data-[variant=line]/tabs-list:bg-transparent group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:border-transparent dark:group-data-[variant=line]/tabs-list:data-[state=active]:bg-transparent", "data-[state=active]:bg-background data-[state=active]:text-foreground dark:data-[state=active]:border-input dark:data-[state=active]:bg-input/30 dark:data-[state=active]:text-foreground", "after:absolute after:bg-foreground after:opacity-0 after:transition-opacity group-data-[orientation=horizontal]/tabs:after:inset-x-0 group-data-[orientation=horizontal]/tabs:after:bottom-[-5px] group-data-[orientation=horizontal]/tabs:after:h-0.5 group-data-[orientation=vertical]/tabs:after:inset-y-0 group-data-[orientation=vertical]/tabs:after:-right-1 group-data-[orientation=vertical]/tabs:after:w-0.5 group-data-[variant=line]/tabs-list:data-[state=active]:after:opacity-100", e),
		...n
	});
}
function R({ className: e, ...n }) {
	return /* @__PURE__ */ (0, g.jsx)(j, {
		"data-slot": "tabs-content",
		className: t("flex-1 outline-none", e),
		...n
	});
}
//#endregion
export { L as i, R as n, I as r, P as t };

//# sourceMappingURL=tabs-pI5ndtlt.js.map