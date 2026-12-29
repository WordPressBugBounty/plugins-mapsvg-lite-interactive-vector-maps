import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Ca as t, gi as n, ha as r, hi as i, la as a, mi as o, oa as s, pa as c, pi as l, ui as u, va as d } from "./admin-startup-_-9Ux1Go.js";
import { b as f, l as p } from "./select-BJT9avnG.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-toggle-group@1.1.17_@types+react-dom@19.2.3_@types+react@19.2.17__@type_fc0c71cbfed76ce65911ff90d3e93a50/node_modules/@radix-ui/react-toggle-group/dist/index.mjs
var m = /* @__PURE__ */ e(t(), 1), h = d(), g = Object.defineProperty, _ = (e, t) => g(e, "name", {
	value: t,
	configurable: !0
}), v = "ToggleGroup", [y, b] = c(v, [n]), x = n(), S = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ _(function(e, t) {
	let { type: n, ...r } = e;
	if (n === "single") return /* @__PURE__ */ (0, h.jsx)(T, {
		role: "radiogroup",
		...r,
		ref: t
	});
	if (n === "multiple") return /* @__PURE__ */ (0, h.jsx)(E, {
		role: "toolbar",
		...r,
		ref: t
	});
	throw Error(`Missing prop \`type\` expected on \`${v}\``);
}, "ToggleGroup")), [C, w] = y(v), T = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ _(function(e, t) {
	let { value: n, defaultValue: r, onValueChange: i = /* @__PURE__ */ _(() => {}, "onValueChange"), ...o } = e, [s, c] = a({
		prop: n,
		defaultProp: r ?? "",
		onChange: i,
		caller: v
	});
	return /* @__PURE__ */ (0, h.jsx)(C, {
		scope: e.__scopeToggleGroup,
		type: "single",
		value: m.useMemo(() => s ? [s] : [], [s]),
		onItemActivate: c,
		onItemDeactivate: m.useCallback(() => c(""), [c]),
		children: /* @__PURE__ */ (0, h.jsx)(k, {
			...o,
			ref: t
		})
	});
}, "ToggleGroupImplSingle")), E = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ _(function(e, t) {
	let { value: n, defaultValue: r, onValueChange: i = /* @__PURE__ */ _(() => {}, "onValueChange"), ...o } = e, [s, c] = a({
		prop: n,
		defaultProp: r ?? [],
		onChange: i,
		caller: v
	}), l = m.useCallback((e) => c((t = []) => [...t, e]), [c]), u = m.useCallback((e) => c((t = []) => t.filter((t) => t !== e)), [c]);
	return /* @__PURE__ */ (0, h.jsx)(C, {
		scope: e.__scopeToggleGroup,
		type: "multiple",
		value: s,
		onItemActivate: l,
		onItemDeactivate: u,
		children: /* @__PURE__ */ (0, h.jsx)(k, {
			...o,
			ref: t
		})
	});
}, "ToggleGroupImplMultiple")), [D, O] = y(v), k = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ _(function(e, t) {
	let { __scopeToggleGroup: n, disabled: i = !1, rovingFocus: a = !0, orientation: c, dir: l, loop: u = !0, ...d } = e, f = x(n), p = s(l), m = {
		dir: p,
		...d
	};
	return /* @__PURE__ */ (0, h.jsx)(D, {
		scope: n,
		rovingFocus: a,
		disabled: i,
		children: a ? /* @__PURE__ */ (0, h.jsx)(o, {
			asChild: !0,
			...f,
			orientation: c,
			dir: p,
			loop: u,
			children: /* @__PURE__ */ (0, h.jsx)(r.div, {
				...m,
				ref: t
			})
		}) : /* @__PURE__ */ (0, h.jsx)(r.div, {
			...m,
			ref: t
		})
	});
}, "ToggleGroupImpl")), A = "ToggleGroupItem", j = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ _(function(e, t) {
	let n = w(A, e.__scopeToggleGroup), r = O(A, e.__scopeToggleGroup), a = x(e.__scopeToggleGroup), o = n.value.includes(e.value), s = r.disabled || e.disabled, c = {
		...e,
		pressed: o,
		disabled: s
	}, l = m.useRef(null);
	return r.rovingFocus ? /* @__PURE__ */ (0, h.jsx)(i, {
		asChild: !0,
		...a,
		focusable: !s,
		active: o,
		ref: l,
		children: /* @__PURE__ */ (0, h.jsx)(M, {
			...c,
			ref: t
		})
	}) : /* @__PURE__ */ (0, h.jsx)(M, {
		...c,
		ref: t
	});
}, "ToggleGroupItem")), M = /* @__PURE__ */ m.forwardRef(/* @__PURE__ */ _(function(e, t) {
	let { __scopeToggleGroup: n, value: r, ...i } = e, a = w(A, n), o = {
		role: "radio",
		"aria-checked": e.pressed,
		"aria-pressed": void 0
	};
	return /* @__PURE__ */ (0, h.jsx)(f, {
		...a.type === "single" ? o : void 0,
		...i,
		ref: t,
		onPressedChange: (e) => {
			e ? a.onItemActivate(r) : a.onItemDeactivate(r);
		}
	});
}, "ToggleGroupItemImpl")), N = u("mouse-pointer-2", [["path", {
	d: "M4.037 4.688a.495.495 0 0 1 .651-.651l16 6.5a.5.5 0 0 1-.063.947l-6.124 1.58a2 2 0 0 0-1.438 1.435l-1.579 6.126a.5.5 0 0 1-.947.063z",
	key: "edeuup"
}]]), P = m.createContext({
	size: "default",
	variant: "default",
	spacing: 0
});
function F({ className: e, variant: t, size: n, spacing: r = 0, children: i, ...a }) {
	return /* @__PURE__ */ (0, h.jsx)(S, {
		"data-slot": "toggle-group",
		"data-variant": t,
		"data-size": n,
		"data-spacing": r,
		style: { "--gap": r },
		className: l("group/toggle-group flex w-fit items-center gap-[--spacing(var(--gap))] rounded-md data-[spacing=default]:data-[variant=outline]:shadow-xs", e),
		...a,
		children: /* @__PURE__ */ (0, h.jsx)(P.Provider, {
			value: {
				variant: t,
				size: n,
				spacing: r
			},
			children: i
		})
	});
}
function I({ className: e, children: t, variant: n, size: r, ...i }) {
	let a = m.useContext(P);
	return /* @__PURE__ */ (0, h.jsx)(j, {
		"data-slot": "toggle-group-item",
		"data-variant": a.variant || n,
		"data-size": a.size || r,
		"data-spacing": a.spacing,
		className: l(p({
			variant: a.variant || n,
			size: a.size || r
		}), "w-auto min-w-0 shrink-0 px-3 focus:z-10 focus-visible:z-10", "data-[spacing=0]:rounded-none data-[spacing=0]:shadow-none data-[spacing=0]:first:rounded-l-md data-[spacing=0]:last:rounded-r-md data-[spacing=0]:data-[variant=outline]:border-l-0 data-[spacing=0]:data-[variant=outline]:first:border-l", e),
		...i,
		children: t
	});
}
//#endregion
//#region ../mapsvg/Layout/ResponsiveLayout.ts
var L = [
	"top-left",
	"top",
	"top-right",
	"left",
	"center",
	"right",
	"bottom-left",
	"bottom",
	"bottom-right"
];
function R(e, t) {
	let n = e?.settings?.responsiveLayout?.[t], r = n && typeof n == "object" ? n : {}, i = {};
	typeof r.hidden == "boolean" && (i.hidden = r.hidden), (r.position === "relative" || r.position === "absolute") && (i.position = r.position), L.includes(r.anchor) && (i.anchor = r.anchor);
	for (let e of ["width", "height"]) {
		let t = r[e];
		t && [
			"auto",
			"fill",
			"fixed"
		].includes(t.mode) && (i[e] = {
			mode: t.mode,
			...Number.isFinite(t.value) && Number(t.value) >= 0 ? { value: Number(t.value) } : {}
		});
	}
	for (let e of [
		"minWidth",
		"maxWidth",
		"minHeight",
		"maxHeight",
		"padding",
		"paddingBottom",
		"gap"
	]) typeof r[e] == "number" && Number.isFinite(r[e]) && r[e] >= 0 && (i[e] = r[e]);
	for (let e of [
		"widthPercent",
		"heightPercent",
		"minWidthPercent",
		"maxWidthPercent",
		"maxHeightPercent"
	]) typeof r[e] == "number" && Number.isFinite(r[e]) && r[e] >= 0 && r[e] <= 100 && (i[e] = r[e]);
	return r.align && [
		"start",
		"center",
		"end",
		"stretch"
	].includes(r.align) && (i.align = r.align), e?.type === "slot" && e.id === "Header" && i.padding === void 0 && i.paddingBottom === void 0 && (i.paddingBottom = 15), i;
}
function z(e, t) {
	let n = {
		...e,
		...t
	};
	for (let e of ["width", "height"]) {
		let r = e === "width" ? "widthPercent" : "heightPercent";
		Object.prototype.hasOwnProperty.call(t, e) && !Object.prototype.hasOwnProperty.call(t, r) && delete n[r];
	}
	Object.prototype.hasOwnProperty.call(t, "width") && (Object.prototype.hasOwnProperty.call(t, "minWidthPercent") || delete n.minWidthPercent, Object.prototype.hasOwnProperty.call(t, "maxWidthPercent") || delete n.maxWidthPercent);
	for (let e of ["minWidth", "maxWidth"]) {
		let r = e === "minWidth" ? "minWidthPercent" : "maxWidthPercent";
		Object.prototype.hasOwnProperty.call(t, e) && !Object.prototype.hasOwnProperty.call(t, r) && delete n[r];
	}
	return (Object.prototype.hasOwnProperty.call(t, "height") || Object.prototype.hasOwnProperty.call(t, "maxHeight")) && !Object.prototype.hasOwnProperty.call(t, "maxHeightPercent") && delete n.maxHeightPercent, n;
}
//#endregion
export { I as a, F as i, R as n, N as o, z as r, L as t };

//# sourceMappingURL=ResponsiveLayout-DYXH7WH6.js.map