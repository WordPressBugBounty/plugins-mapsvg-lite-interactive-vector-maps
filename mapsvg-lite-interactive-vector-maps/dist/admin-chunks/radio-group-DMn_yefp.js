import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Ca as t, Ji as n, ba as r, ca as i, da as a, gi as o, ha as s, hi as c, la as l, mi as u, oa as d, pa as f, pi as p, si as m, va as h } from "./admin-startup-_-9Ux1Go.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-radio-group@1.4.5_@types+react-dom@19.2.3_@types+react@19.2.17__@types+_7a1ca473fd53e55e6b70c05b7875acfb/node_modules/@radix-ui/react-radio-group/dist/index.mjs
var g = /* @__PURE__ */ e(t(), 1), _ = h(), v = Object.defineProperty, y = (e, t) => v(e, "name", {
	value: t,
	configurable: !0
}), b = "Radio", [x, S] = f(b), [C, w] = x(b);
function T(e) {
	let { __scopeRadio: t, checked: n = !1, children: r, disabled: i, form: a, name: o, onCheck: s, required: c, value: l = "on", internal_do_not_use_render: u } = e, [d, f] = g.useState(null), [p, m] = g.useState(null), h = g.useRef(!1), [v, b] = g.useReducer((e) => e + 1, 0), x = {
		checked: n,
		disabled: i,
		required: c,
		name: o,
		form: a,
		value: l,
		control: d,
		setControl: f,
		hasConsumerStoppedPropagationRef: h,
		userInteractionCount: v,
		onUserInteraction: b,
		isFormControl: !d || !!a || !!d.closest("form"),
		bubbleInput: p,
		setBubbleInput: m,
		onCheck: /* @__PURE__ */ y(() => s?.(), "onCheck")
	};
	return /* @__PURE__ */ (0, _.jsx)(C, {
		scope: t,
		...x,
		children: M(u) ? u(x) : r
	});
}
y(T, "RadioProvider");
var E = "RadioTrigger", D = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ y(function({ __scopeRadio: e, onClick: t, ...n }, i) {
	let { checked: o, disabled: c, value: l, setControl: u, onCheck: d, hasConsumerStoppedPropagationRef: f, onUserInteraction: p, isFormControl: m, bubbleInput: h } = w(E, e), g = r(i, u);
	return /* @__PURE__ */ (0, _.jsx)(s.button, {
		type: "button",
		role: "radio",
		"aria-checked": o,
		"data-state": N(o),
		"data-disabled": c ? "" : void 0,
		disabled: c,
		value: l,
		...n,
		ref: g,
		onClick: a(t, (e) => {
			o || (p(), d()), h && m && (f.current = e.isPropagationStopped(), f.current || e.stopPropagation());
		})
	});
}, "RadioTrigger")), O = "RadioIndicator", k = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ y(function(e, t) {
	let { __scopeRadio: n, forceMount: r, ...a } = e, o = w(O, n);
	return /* @__PURE__ */ (0, _.jsx)(i, {
		present: r || o.checked,
		children: /* @__PURE__ */ (0, _.jsx)(s.span, {
			"data-state": N(o.checked),
			"data-disabled": o.disabled ? "" : void 0,
			...a,
			ref: t
		})
	});
}, "RadioIndicator")), A = "RadioBubbleInput", j = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ y(function({ __scopeRadio: e, onClick: t, ...i }, o) {
	let { control: c, checked: l, required: u, disabled: d, name: f, value: p, form: m, bubbleInput: h, setBubbleInput: v, hasConsumerStoppedPropagationRef: y, userInteractionCount: b } = w(A, e), x = r(o, v), S = n(c), C = g.useRef(!1), T = g.useRef(l), E = g.useRef(b);
	g.useEffect(() => {
		let e = h;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, "checked").set, r = b !== E.current;
		E.current = b;
		let i = T.current !== l;
		T.current = l;
		let a = !(r && y.current);
		if (i && n) {
			C.current = !r;
			let t = new Event("click", { bubbles: a });
			n.call(e, l), e.dispatchEvent(t), C.current = !1;
		}
	}, [
		h,
		l,
		y,
		b
	]);
	let D = g.useRef(l);
	return /* @__PURE__ */ (0, _.jsx)(s.input, {
		type: "radio",
		"aria-hidden": !0,
		defaultChecked: D.current,
		required: u,
		disabled: d,
		name: f,
		value: p,
		form: m,
		...i,
		tabIndex: -1,
		ref: x,
		onClick: a(t, (e) => {
			C.current && e.stopPropagation();
		}),
		style: {
			...i.style,
			...S,
			position: "absolute",
			pointerEvents: "none",
			opacity: 0,
			margin: 0,
			transform: "translateX(-100%)"
		}
	});
}, "RadioBubbleInput"));
function M(e) {
	return typeof e == "function";
}
y(M, "isFunction");
function N(e) {
	return e ? "checked" : "unchecked";
}
y(N, "getState");
var P = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
], F = "RadioGroup", [I, L] = f(F, [o, S]), R = o(), z = S(), [B, V] = I(F), H = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ y(function(e, t) {
	let { __scopeRadioGroup: n, name: i, form: a, defaultValue: o, value: c, required: f = !1, disabled: p = !1, orientation: m, dir: h, loop: v = !0, onValueChange: b, ...x } = e, S = R(n), C = d(h), [w, T] = l({
		prop: c,
		defaultProp: o ?? null,
		onChange: b,
		caller: F
	}), [E, D] = g.useState(null), O = r(t, D), k = g.useRef(w);
	return g.useEffect(() => {
		let e = a ? E?.ownerDocument.getElementById(a) : E?.closest("form");
		if (e instanceof HTMLFormElement) {
			let t = /* @__PURE__ */ y(() => T(k.current), "reset");
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [
		E,
		a,
		T
	]), /* @__PURE__ */ (0, _.jsx)(B, {
		scope: n,
		name: i,
		form: a,
		required: f,
		disabled: p,
		value: w,
		onValueChange: T,
		children: /* @__PURE__ */ (0, _.jsx)(u, {
			asChild: !0,
			...S,
			orientation: m,
			dir: C,
			loop: v,
			children: /* @__PURE__ */ (0, _.jsx)(s.div, {
				role: "radiogroup",
				"aria-required": f,
				"aria-orientation": m,
				"data-disabled": p ? "" : void 0,
				dir: C,
				...x,
				ref: O
			})
		})
	});
}, "RadioGroup")), U = "RadioGroupItemProvider", W = "RadioGroupItemTrigger";
function G(e) {
	let { __scopeRadioGroup: t, value: n, disabled: r, children: i, internal_do_not_use_render: a } = e, o = V(U, t), s = z(t), c = o.disabled || r;
	return /* @__PURE__ */ (0, _.jsx)(T, {
		...s,
		checked: o.value === n,
		disabled: c,
		required: o.required,
		name: o.name,
		form: o.form,
		value: n,
		onCheck: () => o.onValueChange(n),
		internal_do_not_use_render: a,
		children: i
	});
}
y(G, "RadioGroupItemProvider");
var K = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ y(function(e, t) {
	let { __scopeRadioGroup: n, ...i } = e, o = R(n), s = z(n), { checked: l, disabled: u } = w(W, s.__scopeRadio), d = g.useRef(null), f = r(t, d), p = g.useRef(!1);
	return g.useEffect(() => {
		let e = /* @__PURE__ */ y((e) => {
			P.includes(e.key) && (p.current = !0);
		}, "handleKeyDown"), t = /* @__PURE__ */ y(() => p.current = !1, "handleKeyUp");
		return document.addEventListener("keydown", e), document.addEventListener("keyup", t), () => {
			document.removeEventListener("keydown", e), document.removeEventListener("keyup", t);
		};
	}, []), /* @__PURE__ */ (0, _.jsx)(c, {
		asChild: !0,
		...o,
		focusable: !u,
		active: l,
		children: /* @__PURE__ */ (0, _.jsx)(D, {
			...s,
			...i,
			ref: f,
			onKeyDown: a(i.onKeyDown, (e) => {
				e.key === "Enter" && e.preventDefault();
			}),
			onFocus: a(i.onFocus, () => {
				p.current && d.current?.click();
			})
		})
	});
}, "RadioGroupItemTrigger")), q = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ y(function(e, t) {
	let { __scopeRadioGroup: n, value: r, disabled: i, ...a } = e;
	return /* @__PURE__ */ (0, _.jsx)(G, {
		__scopeRadioGroup: n,
		value: r,
		disabled: i,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ (0, _.jsxs)(_.Fragment, { children: [/* @__PURE__ */ (0, _.jsx)(K, {
			...a,
			ref: t,
			__scopeRadioGroup: n
		}), e && /* @__PURE__ */ (0, _.jsx)(J, { __scopeRadioGroup: n })] })
	});
}, "RadioGroupItem")), J = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ y(function(e, t) {
	let { __scopeRadioGroup: n, ...r } = e;
	return /* @__PURE__ */ (0, _.jsx)(j, {
		...z(n),
		...r,
		ref: t
	});
}, "RadioGroupItemBubbleInput")), Y = /* @__PURE__ */ g.forwardRef(/* @__PURE__ */ y(function(e, t) {
	let { __scopeRadioGroup: n, ...r } = e;
	return /* @__PURE__ */ (0, _.jsx)(k, {
		...z(n),
		...r,
		ref: t
	});
}, "RadioGroupIndicator"));
//#endregion
//#region src/components/ui/radio-group.tsx
function X({ className: e, ...t }) {
	return /* @__PURE__ */ (0, _.jsx)(H, {
		"data-slot": "radio-group",
		className: p("grid gap-3", e),
		...t
	});
}
function Z({ className: e, ...t }) {
	return /* @__PURE__ */ (0, _.jsx)(q, {
		"data-slot": "radio-group-item",
		className: p("aspect-square size-4 shrink-0 rounded-full border border-input text-primary shadow-xs transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40", e),
		...t,
		children: /* @__PURE__ */ (0, _.jsx)(Y, {
			"data-slot": "radio-group-indicator",
			className: "relative flex items-center justify-center",
			children: /* @__PURE__ */ (0, _.jsx)(m, { className: "absolute top-1/2 left-1/2 size-2 -translate-x-1/2 -translate-y-1/2 fill-primary" })
		})
	});
}
//#endregion
export { Z as n, q as r, X as t };

//# sourceMappingURL=radio-group-DMn_yefp.js.map