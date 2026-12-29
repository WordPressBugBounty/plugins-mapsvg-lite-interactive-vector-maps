import { n as e, r as t } from "./rolldown-runtime-Dqa2HsxW.js";
import { Ca as n, Gn as r, Gt as i, Hn as a, Ji as o, Jt as s, Kn as c, Or as l, Qt as u, Un as d, Xt as f, Zt as p, ba as m, da as h, di as g, dn as _, fa as v, ha as y, in as b, kn as x, la as ee, lr as te, oa as S, on as C, pa as w, pi as T, qt as E, rn as D, sn as O, tn as ne, ui as k, va as A } from "./admin-startup-_-9Ux1Go.js";
import { a as j, i as M, l as re, n as ie, o as N, s as P, t as ae, u as F } from "./SettingsControlField-DvufAbiA.js";
import { t as oe } from "./label-BvkObKit.js";
import { S as se, h as ce, i as le, n as ue, o as I, s as de, t as fe, u as pe, x as L } from "./select-BJT9avnG.js";
import { a as me, i as he, o as R, t as ge } from "./ResponsiveLayout-DYXH7WH6.js";
import { t as _e } from "./chevron-down-Bxu8_VK0.js";
import { n as ve, r as ye, t as be } from "./MonacoCodeEditor-JSKqS0Xn.js";
import { t as z } from "./code-xml-DOTD3QJc.js";
import { n as xe, r as Se, t as B } from "./alert-BcaKf7Ls.js";
import { t as Ce } from "./ColorInput-XqmWKugs.js";
import { t as V } from "./SettingsSection-BGuoNE9A.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-slider@1.4.5_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react_6ea08df645c860796433f816a8ebb36d/node_modules/@radix-ui/react-slider/dist/index.mjs
var H = /* @__PURE__ */ t(n(), 1), U = A(), we = Object.defineProperty, W = (e, t) => we(e, "name", {
	value: t,
	configurable: !0
}), Te = ["PageUp", "PageDown"], G = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
], Ee = {
	"from-left": [
		"Home",
		"PageDown",
		"ArrowDown",
		"ArrowLeft"
	],
	"from-right": [
		"Home",
		"PageDown",
		"ArrowDown",
		"ArrowRight"
	],
	"from-bottom": [
		"Home",
		"PageDown",
		"ArrowDown",
		"ArrowLeft"
	],
	"from-top": [
		"Home",
		"PageDown",
		"ArrowUp",
		"ArrowLeft"
	]
}, K = "Slider", [q, J, Y] = v(K), [De, X] = w(K, [Y]), [Oe, Z] = De(K), ke = /* @__PURE__ */ H.forwardRef(/* @__PURE__ */ W(function(e, t) {
	let { name: n, min: r = 0, max: i = 100, step: a = 1, orientation: o = "horizontal", disabled: s = !1, minStepsBetweenThumbs: c = 0, preserveThumbOrder: l = !1, defaultValue: u = [r], value: d, onValueChange: f = /* @__PURE__ */ W(() => {}, "onValueChange"), onValueCommit: p = /* @__PURE__ */ W(() => {}, "onValueCommit"), inverted: g = !1, form: _, ...v } = e, y = H.useRef(/* @__PURE__ */ new Set()), b = H.useRef(0), x = H.useRef(!1), te = o === "horizontal" ? Me : Ne, [S, C] = H.useState(null), w = m(t, C), [T = [], E] = ee({
		prop: d,
		defaultProp: u,
		onChange: /* @__PURE__ */ W((e) => {
			[...y.current][b.current]?.focus({
				preventScroll: !0,
				focusVisible: x.current
			}), x.current = !1, f(e);
		}, "onChange")
	}), D = H.useRef(T), O = H.useRef(T);
	H.useEffect(() => {
		let e = _ ? S?.ownerDocument.getElementById(_) : S?.closest("form");
		if (e instanceof HTMLFormElement) {
			let t = /* @__PURE__ */ W(() => E(O.current), "reset");
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [
		S,
		_,
		E
	]);
	function ne(e) {
		j(e, Ze(T, e));
	}
	W(ne, "handleSlideStart");
	function k(e) {
		j(e, b.current);
	}
	W(k, "handleSlideMove");
	function A() {
		String(T) !== String(D.current) && p(T);
	}
	W(A, "handleSlideEnd");
	function j(e, t, { commit: n } = { commit: !1 }) {
		let o = nt(a), s = L(Q(Math.round((e - r) / a) * a + r, o), [r, i]);
		E((e = []) => {
			let o = c * a, u = l ? L(s, [e[t - 1] === void 0 ? r : e[t - 1] + o, e[t + 1] === void 0 ? i : e[t + 1] - o]) : s, d = Je(e, u, t);
			if (et(d, o)) {
				b.current = l ? t : d.indexOf(u);
				let r = String(d) !== String(e);
				return r && n && p(d), r ? d : e;
			} else return e;
		});
	}
	return W(j, "updateValues"), /* @__PURE__ */ (0, U.jsx)(Oe, {
		scope: e.__scopeSlider,
		name: n,
		disabled: s,
		min: r,
		max: i,
		valueIndexToChangeRef: b,
		thumbs: y.current,
		values: T,
		orientation: o,
		form: _,
		children: /* @__PURE__ */ (0, U.jsx)(q.Provider, {
			scope: e.__scopeSlider,
			children: /* @__PURE__ */ (0, U.jsx)(q.Slot, {
				scope: e.__scopeSlider,
				children: /* @__PURE__ */ (0, U.jsx)(te, {
					"aria-disabled": s,
					"data-disabled": s ? "" : void 0,
					...v,
					ref: w,
					onPointerDown: h(v.onPointerDown, () => {
						s || (D.current = T, x.current = !1);
					}),
					min: r,
					max: i,
					inverted: g,
					onSlideStart: s ? void 0 : ne,
					onSlideMove: s ? void 0 : k,
					onSlideEnd: s ? void 0 : A,
					onHomeKeyDown: () => {
						s || (x.current = !0, j(r, 0, { commit: !0 }));
					},
					onEndKeyDown: () => {
						s || (x.current = !0, j(i, T.length - 1, { commit: !0 }));
					},
					onStepKeyDown: ({ event: e, direction: t }) => {
						if (!s) {
							x.current = !0;
							let n = Te.includes(e.key) || e.shiftKey && G.includes(e.key) ? 10 : 1, i = b.current, o = T[i];
							j(rt(o, {
								min: r,
								step: a,
								direction: t,
								multiplier: n
							}), i, { commit: !0 });
						}
					}
				})
			})
		})
	});
}, "Slider")), [Ae, je] = De(K, {
	startEdge: "left",
	endEdge: "right",
	size: "width",
	direction: 1
}), Me = /* @__PURE__ */ H.forwardRef(/* @__PURE__ */ W(function(e, t) {
	let { min: n, max: r, dir: i, inverted: a, onSlideStart: o, onSlideMove: s, onSlideEnd: c, onStepKeyDown: l, ...u } = e, [d, f] = H.useState(null), p = m(t, f), h = H.useRef(void 0), g = S(i), _ = g === "ltr", v = _ && !a || !_ && a;
	function y(e) {
		let t = h.current || d.getBoundingClientRect(), i = tt([0, t.width], v ? [n, r] : [r, n]);
		return h.current = t, i(e - t.left);
	}
	return W(y, "getValueFromPointer"), /* @__PURE__ */ (0, U.jsx)(Ae, {
		scope: e.__scopeSlider,
		startEdge: v ? "left" : "right",
		endEdge: v ? "right" : "left",
		direction: v ? 1 : -1,
		size: "width",
		children: /* @__PURE__ */ (0, U.jsx)(Pe, {
			dir: g,
			"data-orientation": "horizontal",
			...u,
			ref: p,
			style: {
				...u.style,
				"--radix-slider-thumb-transform": "translateX(-50%)"
			},
			onSlideStart: (e) => {
				let t = y(e.clientX);
				o?.(t);
			},
			onSlideMove: (e) => {
				let t = y(e.clientX);
				s?.(t);
			},
			onSlideEnd: () => {
				h.current = void 0, c?.();
			},
			onStepKeyDown: (e) => {
				let t = Ee[v ? "from-left" : "from-right"].includes(e.key);
				l?.({
					event: e,
					direction: t ? -1 : 1
				});
			}
		})
	});
}, "SliderHorizontal")), Ne = /* @__PURE__ */ H.forwardRef(/* @__PURE__ */ W(function(e, t) {
	let { min: n, max: r, inverted: i, onSlideStart: a, onSlideMove: o, onSlideEnd: s, onStepKeyDown: c, ...l } = e, u = H.useRef(null), d = m(t, u), f = H.useRef(void 0), p = !i;
	function h(e) {
		let t = f.current || u.current.getBoundingClientRect(), i = tt([0, t.height], p ? [r, n] : [n, r]);
		return f.current = t, i(e - t.top);
	}
	return W(h, "getValueFromPointer"), /* @__PURE__ */ (0, U.jsx)(Ae, {
		scope: e.__scopeSlider,
		startEdge: p ? "bottom" : "top",
		endEdge: p ? "top" : "bottom",
		size: "height",
		direction: p ? 1 : -1,
		children: /* @__PURE__ */ (0, U.jsx)(Pe, {
			"data-orientation": "vertical",
			...l,
			ref: d,
			style: {
				...l.style,
				"--radix-slider-thumb-transform": "translateY(50%)"
			},
			onSlideStart: (e) => {
				let t = h(e.clientY);
				a?.(t);
			},
			onSlideMove: (e) => {
				let t = h(e.clientY);
				o?.(t);
			},
			onSlideEnd: () => {
				f.current = void 0, s?.();
			},
			onStepKeyDown: (e) => {
				let t = Ee[p ? "from-bottom" : "from-top"].includes(e.key);
				c?.({
					event: e,
					direction: t ? -1 : 1
				});
			}
		})
	});
}, "SliderVertical")), Pe = /* @__PURE__ */ H.forwardRef(/* @__PURE__ */ W(function(e, t) {
	let { __scopeSlider: n, onSlideStart: r, onSlideMove: i, onSlideEnd: a, onHomeKeyDown: o, onEndKeyDown: s, onStepKeyDown: c, ...l } = e, u = Z(K, n);
	return /* @__PURE__ */ (0, U.jsx)(y.span, {
		...l,
		ref: t,
		onKeyDown: h(e.onKeyDown, (e) => {
			e.key === "Home" ? (o(e), e.preventDefault()) : e.key === "End" ? (s(e), e.preventDefault()) : Te.concat(G).includes(e.key) && (c(e), e.preventDefault());
		}),
		onPointerDown: h(e.onPointerDown, (e) => {
			let t = e.target;
			t.setPointerCapture(e.pointerId), e.preventDefault(), u.thumbs.has(t) ? t.focus({
				preventScroll: !0,
				focusVisible: !1
			}) : r(e);
		}),
		onPointerMove: h(e.onPointerMove, (e) => {
			e.target.hasPointerCapture(e.pointerId) && i(e);
		}),
		onPointerUp: h(e.onPointerUp, (e) => {
			let t = e.target;
			t.hasPointerCapture(e.pointerId) && (t.releasePointerCapture(e.pointerId), a(e));
		})
	});
}, "SliderImpl")), Fe = "SliderTrack", Ie = /* @__PURE__ */ H.forwardRef(/* @__PURE__ */ W(function(e, t) {
	let { __scopeSlider: n, ...r } = e, i = Z(Fe, n);
	return /* @__PURE__ */ (0, U.jsx)(y.span, {
		"data-disabled": i.disabled ? "" : void 0,
		"data-orientation": i.orientation,
		...r,
		ref: t
	});
}, "SliderTrack")), Le = "SliderRange", Re = /* @__PURE__ */ H.forwardRef(/* @__PURE__ */ W(function(e, t) {
	let { __scopeSlider: n, ...r } = e, i = Z(Le, n), a = je(Le, n), o = m(t, H.useRef(null)), s = i.values.length, c = i.values.map((e) => Ye(e, i.min, i.max)), l = s > 1 ? Math.min(...c) : 0, u = 100 - Math.max(...c);
	return /* @__PURE__ */ (0, U.jsx)(y.span, {
		"data-orientation": i.orientation,
		"data-disabled": i.disabled ? "" : void 0,
		...r,
		ref: o,
		style: {
			...e.style,
			[a.startEdge]: l + "%",
			[a.endEdge]: u + "%"
		}
	});
}, "SliderRange")), [ze, Be] = De("SliderThumb"), Ve = "SliderThumbProvider";
function He(e) {
	let { __scopeSlider: t, name: n, children: r, internal_do_not_use_render: i } = e, a = Z(Ve, t), s = J(t), [c, l] = H.useState(null), u = H.useMemo(() => c ? s().findIndex((e) => e.ref.current === c) : -1, [s, c]), d = o(c), f = !c || !!a.form || !!c.closest("form"), p = a.values[u], m = n ?? (a.name ? a.name + (a.values.length > 1 ? "[]" : "") : void 0), h = p === void 0 ? 0 : Ye(p, a.min, a.max);
	H.useEffect(() => {
		if (c) return a.thumbs.add(c), () => {
			a.thumbs.delete(c);
		};
	}, [c, a.thumbs]);
	let g = {
		value: p,
		name: m,
		form: a.form,
		isFormControl: f,
		index: u,
		thumb: c,
		onThumbChange: l,
		percent: h,
		size: d
	};
	return /* @__PURE__ */ (0, U.jsx)(ze, {
		scope: t,
		...g,
		children: it(i) ? i(g) : r
	});
}
W(He, "SliderThumbProvider");
var Ue = "SliderThumbTrigger", We = /* @__PURE__ */ H.forwardRef(/* @__PURE__ */ W(function(e, t) {
	let { __scopeSlider: n, ...r } = e, i = Z(Ue, n), a = je(Ue, n), { index: o, value: s, percent: c, size: l, onThumbChange: u } = Be(Ue, n), d = m(t, u), f = Xe(o, i.values.length), p = l?.[a.size], g = p ? Qe(p, c, a.direction) : 0;
	return /* @__PURE__ */ (0, U.jsx)("span", {
		style: {
			transform: "var(--radix-slider-thumb-transform)",
			position: "absolute",
			[a.startEdge]: `calc(${c}% + ${g}px)`
		},
		children: /* @__PURE__ */ (0, U.jsx)(q.ItemSlot, {
			scope: n,
			children: /* @__PURE__ */ (0, U.jsx)(y.span, {
				role: "slider",
				"aria-label": e["aria-label"] || f,
				"aria-valuemin": i.min,
				"aria-valuenow": s,
				"aria-valuemax": i.max,
				"aria-orientation": i.orientation,
				"data-orientation": i.orientation,
				"data-disabled": i.disabled ? "" : void 0,
				tabIndex: i.disabled ? void 0 : 0,
				...r,
				ref: d,
				style: s === void 0 ? { display: "none" } : e.style,
				onFocus: h(e.onFocus, () => {
					i.valueIndexToChangeRef.current = o;
				})
			})
		})
	});
}, "SliderThumbTrigger")), Ge = /* @__PURE__ */ H.forwardRef(/* @__PURE__ */ W(function(e, t) {
	let { __scopeSlider: n, name: r, ...i } = e;
	return /* @__PURE__ */ (0, U.jsx)(He, {
		__scopeSlider: n,
		name: r,
		internal_do_not_use_render: ({ index: e, isFormControl: r }) => /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [/* @__PURE__ */ (0, U.jsx)(We, {
			...i,
			ref: t,
			__scopeSlider: n
		}), r ? /* @__PURE__ */ (0, U.jsx)(qe, { __scopeSlider: n }, e) : null] })
	});
}, "SliderThumb")), Ke = "SliderBubbleInput", qe = /* @__PURE__ */ H.forwardRef(/* @__PURE__ */ W(function({ __scopeSlider: e, ...t }, n) {
	let { value: r, name: i, form: a } = Be(Ke, e), o = H.useRef(null), s = m(o, n), c = se(r);
	return H.useEffect(() => {
		let e = o.current;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, "value").set;
		if (c !== r && n) {
			let t = new Event("input", { bubbles: !0 });
			n.call(e, r), e.dispatchEvent(t);
		}
	}, [c, r]), /* @__PURE__ */ (0, U.jsx)(y.input, {
		style: { display: "none" },
		name: i,
		form: a,
		...t,
		ref: s,
		defaultValue: r
	});
}, "SliderBubbleInput"));
function Je(e = [], t, n) {
	let r = [...e];
	return r[n] = t, r.sort((e, t) => e - t);
}
W(Je, "getNextSortedValues");
function Ye(e, t, n) {
	return L(100 / (n - t) * (e - t), [0, 100]);
}
W(Ye, "convertValueToPercentage");
function Xe(e, t) {
	if (t > 2) return `Value ${e + 1} of ${t}`;
	if (t === 2) return ["Minimum", "Maximum"][e];
}
W(Xe, "getLabel");
function Ze(e, t) {
	if (e.length === 1) return 0;
	let n = e.map((e) => Math.abs(e - t)), r = Math.min(...n);
	return n.indexOf(r);
}
W(Ze, "getClosestValueIndex");
function Qe(e, t, n) {
	let r = e / 2;
	return (r - tt([0, 50], [0, r])(t) * n) * n;
}
W(Qe, "getThumbInBoundsOffset");
function $e(e) {
	return e.slice(0, -1).map((t, n) => e[n + 1] - t);
}
W($e, "getStepsBetweenValues");
function et(e, t) {
	if (t > 0) {
		let n = $e(e);
		return Math.min(...n) >= t;
	}
	return !0;
}
W(et, "hasMinStepsBetweenValues");
function tt(e, t) {
	return (n) => {
		if (e[0] === e[1] || t[0] === t[1]) return t[0];
		let r = (t[1] - t[0]) / (e[1] - e[0]);
		return t[0] + r * (n - e[0]);
	};
}
W(tt, "linearScale");
function nt(e) {
	if (!Number.isFinite(e)) return 0;
	let t = e.toString();
	if (t.includes("e")) {
		let [e, n] = t.split("e"), r = e.split(".")[1] || "", i = Number(n);
		return Math.max(0, r.length - i);
	}
	let n = t.split(".")[1];
	return n ? n.length : 0;
}
W(nt, "getDecimalCount");
function Q(e, t) {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}
W(Q, "roundValue");
function rt(e, { min: t, step: n, direction: r, multiplier: i }) {
	let a = nt(n), o = (e - t) / n, s = Math.round(o), c = Q(s * n + t, a) === Q(e, a), l;
	return l = c ? s + i * r : r > 0 ? Math.ceil(o) : Math.floor(o), Q(l * n + t, a);
}
W(rt, "getNextStepValue");
function it(e) {
	return typeof e == "function";
}
W(it, "isFunction");
var at = k("list", [
	["path", {
		d: "M3 5h.01",
		key: "18ugdj"
	}],
	["path", {
		d: "M3 12h.01",
		key: "nlz23k"
	}],
	["path", {
		d: "M3 19h.01",
		key: "noohij"
	}],
	["path", {
		d: "M8 5h13",
		key: "1pao27"
	}],
	["path", {
		d: "M8 12h13",
		key: "1za7za"
	}],
	["path", {
		d: "M8 19h13",
		key: "m83p4d"
	}]
]), ot = k("paintbrush", [
	["path", {
		d: "m14.622 17.897-10.68-2.913",
		key: "vj2p1u"
	}],
	["path", {
		d: "M18.376 2.622a1 1 0 1 1 3.002 3.002L17.36 9.643a.5.5 0 0 0 0 .707l.944.944a2.41 2.41 0 0 1 0 3.408l-.944.944a.5.5 0 0 1-.707 0L8.354 7.348a.5.5 0 0 1 0-.707l.944-.944a2.41 2.41 0 0 1 3.408 0l.944.944a.5.5 0 0 0 .707 0z",
		key: "18tc5c"
	}],
	["path", {
		d: "M9 8c-1.804 2.71-3.97 3.46-6.583 3.948a.507.507 0 0 0-.302.819l7.32 8.883a1 1 0 0 0 1.185.204C12.735 20.405 16 16.792 16 15",
		key: "ytzfxy"
	}]
]), st = k("settings-2", [
	["path", {
		d: "M14 17H5",
		key: "gfn3mx"
	}],
	["path", {
		d: "M19 7h-9",
		key: "6i9tg"
	}],
	["circle", {
		cx: "17",
		cy: "17",
		r: "3",
		key: "18b49y"
	}],
	["circle", {
		cx: "7",
		cy: "7",
		r: "3",
		key: "dfmy0x"
	}]
]), ct = {
	list: "<div class=\"mapsvg-details-list\">\n            {{#each objects}}\n          <div class=\"mapsvg-details-list-item\">\n                  <div class=\"mapsvg-details-list-item-image\">\n                    <img src=\"{{images.0.thumbnail}}\" />\n                  </div>\n                <div class=\"mapsvg-details-list-item-info\">    m	      \n                    <h6>{{title}}</h6>\n                    <p class=\"mapsvg-details-address\">{{location.address.formatted}}</p>   \n              <p class=\"mapsvg-details-category\">{{category_text}}</p>                                   \n                    <p>{{description}}</p>  \n                <div class=\"mapsvg-details-link\"><a href=\"{{link}}\">{{link}}</a></div>              \n                  </div>	            \n              </div>\n            {{/each}}\n          </div>",
	default: "<div class=\"mapsvg-details-flex\">\n        \n        <div class=\"mapsvg-details-hero\">\n          <img src=\"{{images.0.full}}\" class=\"mapsvg-details-hero-image\"/>\n        </div>\n        <div class=\"mapsvg-details-info\">\n          <h4 class=\"mapsvg-details-header\">{{#if title}} {{title}} {{else}} {{id}} {{/if}}</h4>\n          {{description}}\n        </div>\n      </div>    \n    ",
	post: "{{post}}",
	title: "{{title}}",
	description: "{{{description}}}",
	imageTitle: "<div class=\"mapsvg-imageTitle-content\">\n  <div class=\"mapsvg-imageTitle-image\">\n    <img src=\"{{images.0.thumbnail}}\" />\n  </div>\n  <div class=\"mapsvg-imageTitle-title\">    	      \n    {{title}}                                  \n  </div>	            \n</div>",
	address: "{{#if location.address.formatted}}\n        {{location.address.formatted}}\n      {{else}}\n        {{#if location.geoPoint.lat}}\n          {{location.geoPoint.lat}}, {{location.geoPoint.lng}}\n        {{/if}}\n      {{/if}}"
}, lt = [
	{
		value: "default",
		label: "Default"
	},
	{
		value: "title",
		label: "Title"
	},
	{
		value: "description",
		label: "Description (HTML)"
	},
	{
		value: "imageTitle",
		label: "Image and title"
	},
	{
		value: "address",
		label: "Address"
	},
	{
		value: "post",
		label: "WordPress post"
	},
	{
		value: "list",
		label: "List"
	}
];
//#endregion
//#region src/components/ControllerView.tsx
function ut({ toolbarStart: e, toolbarEnd: t }) {
	return /* @__PURE__ */ (0, U.jsxs)("header", {
		"data-slot": "controller-toolbar",
		className: "flex min-h-8 shrink-0 flex-wrap items-center justify-between gap-1.5 border-b border-border px-2 py-1",
		children: [/* @__PURE__ */ (0, U.jsx)("div", {
			className: "flex min-w-0 max-w-full flex-wrap items-center gap-1 [&_[data-slot=button]]:h-6! [&_[data-slot=button]]:px-2! [&_[data-slot=select-trigger]]:h-6! [&_[data-slot=toggle-group-item]]:h-6!",
			children: e
		}), /* @__PURE__ */ (0, U.jsx)("div", {
			className: "flex min-w-0 max-w-full flex-wrap items-center gap-1 [&_[data-slot=button]]:h-6! [&_[data-slot=button]]:px-2! [&_[data-slot=select-trigger]]:h-6! [&_[data-slot=toggle-group-item]]:h-6!",
			children: t
		})]
	});
}
function dt({ modes: e, value: t, onChange: n, label: i }) {
	return /* @__PURE__ */ (0, U.jsx)(he, {
		type: "single",
		variant: "outline",
		size: "sm",
		spacing: 1,
		"aria-label": i,
		value: t,
		onValueChange: (t) => {
			let r = e.find((e) => e.id === t);
			r && n(r.id);
		},
		className: "min-w-0 max-w-full flex-wrap justify-start",
		children: e.map(({ id: e, label: t, icon: n }) => /* @__PURE__ */ (0, U.jsxs)(a, { children: [/* @__PURE__ */ (0, U.jsx)(r, {
			asChild: !0,
			children: /* @__PURE__ */ (0, U.jsx)("span", {
				className: "inline-flex",
				children: /* @__PURE__ */ (0, U.jsx)(me, {
					value: e,
					"aria-label": t,
					className: "size-6 p-0",
					children: /* @__PURE__ */ (0, U.jsx)(n, {})
				})
			})
		}), /* @__PURE__ */ (0, U.jsx)(d, {
			side: "bottom",
			children: t
		})] }, e))
	});
}
function ft({ toolbarStart: e, toolbarEnd: t, hideToolbarWhenEmpty: n = !0, bodyClassName: r, children: i, className: a, scrollTop: o, onScrollTopChange: s }) {
	let c = e != null || t != null || !n, l = (0, H.useRef)(null), u = (0, H.useRef)(null), d = (0, H.useRef)(s);
	return d.current = s, (0, H.useEffect)(() => {
		if (!l.current || o == null) return;
		let e = window.requestAnimationFrame(() => {
			l.current && (l.current.scrollTop = o);
		});
		return () => window.cancelAnimationFrame(e);
	}, [o]), (0, H.useEffect)(() => {
		let e = l.current;
		return () => {
			u.current != null && window.clearTimeout(u.current), e && d.current && d.current(e.scrollTop);
		};
	}, []), /* @__PURE__ */ (0, U.jsxs)("div", {
		className: T("flex h-full min-h-0 min-w-0 max-w-full flex-col", a),
		children: [c ? /* @__PURE__ */ (0, U.jsx)(ut, {
			toolbarStart: e,
			toolbarEnd: t
		}) : null, /* @__PURE__ */ (0, U.jsx)("div", {
			"data-slot": "controller-body",
			ref: l,
			onScroll: (e) => {
				if (!d.current) return;
				u.current != null && window.clearTimeout(u.current);
				let t = e.currentTarget.scrollTop;
				u.current = window.setTimeout(() => {
					d.current?.(t);
				}, 150);
			},
			className: T("min-h-0 min-w-0 flex-1 overflow-y-auto", r),
			children: i
		})]
	});
}
//#endregion
//#region src/components/settings-form/SettingsPositionGrid.tsx
var pt = {
	"top-left": "left-0 top-0",
	top: "left-1/2 top-0 -translate-x-1/2",
	"top-right": "right-0 top-0",
	left: "left-0 top-1/2 -translate-y-1/2",
	center: "left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2",
	right: "right-0 top-1/2 -translate-y-1/2",
	"bottom-left": "bottom-0 left-0",
	bottom: "bottom-0 left-1/2 -translate-x-1/2",
	"bottom-right": "bottom-0 right-0"
};
function mt({ value: e, options: t, disabled: n, onValueChange: i, "aria-label": o }) {
	let s = new Map(t.map((e) => [e.value, e]));
	return /* @__PURE__ */ (0, U.jsx)("div", {
		"data-slot": "settings-position-grid",
		role: "group",
		"aria-label": o,
		className: "grid w-fit grid-cols-3 gap-0.5",
		children: ge.map((t) => {
			let o = s.get(t);
			return o ? /* @__PURE__ */ (0, U.jsxs)(a, { children: [/* @__PURE__ */ (0, U.jsx)(r, {
				asChild: !0,
				children: /* @__PURE__ */ (0, U.jsx)("button", {
					type: "button",
					"aria-label": typeof o.label == "string" ? o.label : t,
					"aria-pressed": e === t,
					disabled: n,
					className: T("grid size-7 place-items-center rounded-[3px] border border-border bg-background text-muted-foreground transition-colors duration-100 hover:bg-muted hover:text-foreground", e === t && "border-foreground/25 bg-muted text-foreground"),
					onClick: () => i(t),
					children: /* @__PURE__ */ (0, U.jsx)("span", {
						className: "relative block size-3.5 rounded-[2px] border border-current/30",
						children: /* @__PURE__ */ (0, U.jsx)("span", { className: T("absolute size-1.5 rounded-[1px] bg-current", pt[t]) })
					})
				})
			}), /* @__PURE__ */ (0, U.jsx)(d, {
				side: "top",
				children: o.label
			})] }, t) : /* @__PURE__ */ (0, U.jsx)("button", {
				type: "button",
				disabled: !0,
				"aria-label": t === "center" ? "Center unavailable" : t,
				className: "size-7 cursor-default rounded-[3px] border border-border bg-muted/35"
			}, t);
		})
	});
}
//#endregion
//#region src/components/ui/slider.tsx
function ht({ className: e, defaultValue: t, value: n, min: r = 0, max: i = 100, thumbLabels: a, ...o }) {
	let s = H.useMemo(() => Array.isArray(n) ? n : Array.isArray(t) ? t : [r, i], [
		n,
		t,
		r,
		i
	]);
	return /* @__PURE__ */ (0, U.jsxs)(ke, {
		"data-slot": "slider",
		defaultValue: t,
		value: n,
		min: r,
		max: i,
		className: T("relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col", e),
		...o,
		children: [/* @__PURE__ */ (0, U.jsx)(Ie, {
			"data-slot": "slider-track",
			className: T("relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"),
			children: /* @__PURE__ */ (0, U.jsx)(Re, {
				"data-slot": "slider-range",
				className: T("absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full")
			})
		}), Array.from({ length: s.length }, (e, t) => /* @__PURE__ */ (0, U.jsx)(Ge, {
			"data-slot": "slider-thumb",
			"aria-label": a?.[t],
			className: "block size-4 shrink-0 rounded-full border border-primary bg-white shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
		}, t))]
	});
}
//#endregion
//#region src/components/settings-form/SettingsSliderControl.tsx
function gt(e, t, n, r) {
	return Math.min(n, Math.max(t, Number((t + Math.round((e - t) / r) * r).toFixed(8))));
}
function _t(e, t) {
	return e !== "" && e != null && Number.isFinite(Number(e)) ? Number(e) : t;
}
function vt({ id: e, label: t, value: n, min: r, max: i, step: a, disabled: o, prefix: s, onChange: c }) {
	let [l, u] = (0, H.useState)(String(n));
	(0, H.useEffect)(() => u(String(n)), [n]);
	let d = {
		id: e,
		"aria-label": t,
		inputMode: "decimal",
		disabled: o,
		value: l,
		onChange: (e) => {
			let t = e.target.value;
			if (u(t), t.trim() === "" || !Number.isFinite(Number(t))) return;
			let o = gt(Number(t), r, i, a);
			u(String(o)), o !== n && c(o);
		},
		onBlur: () => u(String(n)),
		onKeyDown: (e) => {
			e.key === "Escape" && (u(String(n)), e.stopPropagation()), e.key === "Enter" && e.currentTarget.blur();
		}
	};
	return s ? /* @__PURE__ */ (0, U.jsxs)(D, { children: [/* @__PURE__ */ (0, U.jsx)(b, { children: /* @__PURE__ */ (0, U.jsx)(O, { children: s }) }), /* @__PURE__ */ (0, U.jsx)(C, { ...d })] }) : /* @__PURE__ */ (0, U.jsx)(_, { ...d });
}
function yt({ field: e, value: t, disabled: n, onChange: r }) {
	let i = e.min ?? 0, a = e.max ?? 100, o = e.step ?? 1, s = gt(_t(t, i), i, a, o), c = e.id ?? e.path, l = e.label ?? e.path;
	return /* @__PURE__ */ (0, U.jsx)("div", {
		"data-slot": "settings-number-slider",
		className: "@container/settings-slider min-w-0",
		children: /* @__PURE__ */ (0, U.jsxs)("div", {
			className: "grid min-w-0 grid-cols-1 items-center gap-2 @min-[128px]/settings-slider:grid-cols-[minmax(0,1fr)_3.5rem]",
			children: [/* @__PURE__ */ (0, U.jsx)("div", {
				className: "min-w-0 px-2 py-2",
				children: /* @__PURE__ */ (0, U.jsx)(ht, {
					min: i,
					max: a,
					step: o,
					value: [s],
					disabled: n,
					thumbLabels: [`${l} slider`],
					onValueChange: (e) => {
						e[0] !== s && r(e[0]);
					}
				})
			}), /* @__PURE__ */ (0, U.jsx)(vt, {
				id: c,
				label: l,
				value: s,
				min: i,
				max: a,
				step: o,
				disabled: n,
				onChange: r
			})]
		})
	});
}
function bt({ field: e, value: t, disabled: n, onChange: r }) {
	let { min: i, max: a } = e, o = e.step ?? 1, s = Array.isArray(t) ? t : [], c = gt(_t(s[0], i), i, a - o, o), l = gt(_t(s[1], a), c + o, a, o), u = e.id ?? e.path, d = e.lowerLabel ?? `${e.label ?? e.path} minimum`, f = e.upperLabel ?? `${e.label ?? e.path} maximum`;
	return /* @__PURE__ */ (0, U.jsxs)("div", {
		"data-slot": "settings-range-slider",
		className: "grid min-w-0 gap-2",
		children: [/* @__PURE__ */ (0, U.jsx)("div", {
			className: "min-w-0 px-2 py-2",
			children: /* @__PURE__ */ (0, U.jsx)(ht, {
				id: u,
				min: i,
				max: a,
				step: o,
				minStepsBetweenThumbs: 1,
				value: [c, l],
				disabled: n,
				thumbLabels: [`${d} slider`, `${f} slider`],
				onValueChange: r
			})
		}), /* @__PURE__ */ (0, U.jsxs)("div", {
			className: "grid min-w-0 grid-cols-2 gap-2",
			children: [/* @__PURE__ */ (0, U.jsx)(vt, {
				id: `${u}.minimum`,
				label: d,
				prefix: "Min",
				value: c,
				min: i,
				max: l - o,
				step: o,
				disabled: n,
				onChange: (e) => r([e, l])
			}), /* @__PURE__ */ (0, U.jsx)(vt, {
				id: `${u}.maximum`,
				label: f,
				prefix: "Max",
				value: l,
				min: c + o,
				max: a,
				step: o,
				disabled: n,
				onChange: (e) => r([c, e])
			})]
		})]
	});
}
//#endregion
//#region src/lib/settings-form/path.ts
function $(e, t) {
	if (!t) return e;
	let n = t.split("."), r = e;
	for (let e of n) {
		if (typeof r != "object" || !r) return;
		r = r[e];
	}
	return r;
}
function xt(e, t, n) {
	let r = t.split(".");
	if (r.length === 0) return e;
	let i = { ...e }, a = i;
	for (let e = 0; e < r.length - 1; e++) {
		let t = r[e], n = a[t], i = typeof n == "object" && n && !Array.isArray(n) ? { ...n } : {};
		a[t] = i, a = i;
	}
	return a[r[r.length - 1]] = n, i;
}
//#endregion
//#region src/components/settings-form/SettingsSectionHeader.tsx
function St({ children: e, help: t, className: n, hideDivider: r = !1 }) {
	return /* @__PURE__ */ (0, U.jsx)(V, {
		title: e,
		help: t,
		className: n,
		hideDivider: r
	});
}
//#endregion
//#region src/components/settings-form/SettingsFieldRow.tsx
function Ct(e) {
	return e.type === "custom" || e.type === "section" || e.type === "group" || e.type === "alert" ? e.id : e.id ?? e.path;
}
function wt(e, t) {
	return typeof e.disabled == "function" ? e.disabled(t) : !!e.disabled;
}
function Tt(e, t) {
	if (e === "" && t.allowEmpty) return "";
	if (e === "") return t.allowEmpty ? "" : 0;
	let n = t.integer ? parseInt(e, 10) : parseFloat(e);
	if (Number.isNaN(n)) return e;
	let r = n;
	return t.min != null && (r = Math.max(t.min, r)), t.max != null && (r = Math.min(t.max, r)), r;
}
function Et({ field: e, ctx: t, disabled: n }) {
	let r = $(t.values, e.path), i = r == null ? "" : String(r), a = /* @__PURE__ */ (0, U.jsx)(C, {
		id: Ct(e),
		disabled: n,
		placeholder: e.placeholder,
		value: i,
		onChange: (n) => {
			e.type === "number" ? t.setValue(e.path, Tt(n.target.value, e)) : t.setValue(e.path, n.target.value);
		}
	});
	return e.suffix ? /* @__PURE__ */ (0, U.jsxs)(D, { children: [a, /* @__PURE__ */ (0, U.jsx)(b, {
		align: "inline-end",
		children: /* @__PURE__ */ (0, U.jsx)(O, { children: e.suffix })
	})] }) : /* @__PURE__ */ (0, U.jsx)(_, {
		id: Ct(e),
		disabled: n,
		placeholder: e.placeholder,
		value: i,
		onChange: (n) => {
			e.type === "number" ? t.setValue(e.path, Tt(n.target.value, e)) : t.setValue(e.path, n.target.value);
		}
	});
}
function Dt({ field: e, ctx: t }) {
	let n = wt(e, t.values), r = $(t.values, e.path), i = r == null ? "" : String(r);
	return /* @__PURE__ */ (0, U.jsxs)(D, { children: [
		/* @__PURE__ */ (0, U.jsx)(b, {
			align: "inline-start",
			children: /* @__PURE__ */ (0, U.jsx)(O, {
				className: "min-w-4 justify-center font-medium text-foreground/60",
				children: e.shortLabel
			})
		}),
		/* @__PURE__ */ (0, U.jsx)(C, {
			id: Ct(e),
			"aria-label": e.label ?? e.shortLabel,
			disabled: n,
			placeholder: e.placeholder,
			value: i,
			onChange: (n) => {
				e.type === "number" ? t.setValue(e.path, Tt(n.target.value, e)) : t.setValue(e.path, n.target.value);
			}
		}),
		e.suffix ? /* @__PURE__ */ (0, U.jsx)(b, {
			align: "inline-end",
			children: /* @__PURE__ */ (0, U.jsx)(O, { children: e.suffix })
		}) : null
	] });
}
function Ot({ field: e, ctx: t }) {
	let n = wt(e, t.values), r = String($(t.values, e.path) ?? "");
	return /* @__PURE__ */ (0, U.jsxs)(j, {
		orientation: "vertical",
		"data-disabled": n || void 0,
		children: [e.label ? /* @__PURE__ */ (0, U.jsx)(F, {
			"data-role": "settings-input-label",
			className: "text-[11px] leading-4 font-normal text-foreground/55",
			children: e.label
		}) : null, /* @__PURE__ */ (0, U.jsxs)(N, { children: [/* @__PURE__ */ (0, U.jsx)(mt, {
			value: r,
			options: e.options,
			disabled: n,
			onValueChange: (n) => t.setValue(e.path, n)
		}), e.help ? /* @__PURE__ */ (0, U.jsx)(P, { children: e.help }) : null] })]
	});
}
function kt({ field: e, ctx: t }) {
	let n = e.fields.filter((e) => !e.visible || e.visible(t.values));
	if (n.length === 0) return null;
	let r = Math.max(1, e.columns ?? n.length);
	return /* @__PURE__ */ (0, U.jsxs)(j, {
		orientation: "vertical",
		children: [e.label ? /* @__PURE__ */ (0, U.jsx)(F, {
			"data-role": "settings-input-label",
			className: "text-[11px] leading-4 font-normal text-foreground/55",
			children: e.label
		}) : null, /* @__PURE__ */ (0, U.jsxs)(N, { children: [/* @__PURE__ */ (0, U.jsx)("div", {
			"data-slot": "settings-inline-group",
			className: "grid gap-2",
			style: { gridTemplateColumns: `repeat(${r}, minmax(0, 1fr))` },
			children: n.map((n) => e.inputLabels === "above" ? /* @__PURE__ */ (0, U.jsx)(Nt, {
				field: n,
				ctx: t
			}, n.id ?? n.path) : /* @__PURE__ */ (0, U.jsx)(Dt, {
				field: n,
				ctx: t
			}, n.id ?? n.path))
		}), e.help ? /* @__PURE__ */ (0, U.jsx)(P, { children: e.help }) : null] })]
	});
}
function At({ help: e }) {
	return e ? /* @__PURE__ */ (0, U.jsx)(P, { children: e }) : null;
}
function jt({ options: e, name: t, values: n, disabled: r, onChange: i }) {
	return /* @__PURE__ */ (0, U.jsx)("div", {
		className: "grid gap-3",
		children: e.map((e) => {
			let a = `${t}-${e.value}`;
			return /* @__PURE__ */ (0, U.jsxs)("div", {
				className: "flex gap-3",
				children: [/* @__PURE__ */ (0, U.jsx)(M, {
					id: a,
					checked: n.includes(e.value),
					disabled: r,
					onCheckedChange: (t) => {
						i(t === !0 ? [...n, e.value] : n.filter((t) => t !== e.value));
					}
				}), /* @__PURE__ */ (0, U.jsxs)("div", {
					className: "grid min-w-0 flex-1 gap-1.5 leading-none",
					children: [/* @__PURE__ */ (0, U.jsx)(oe, {
						htmlFor: a,
						className: "font-normal",
						children: e.label
					}), /* @__PURE__ */ (0, U.jsx)(At, { help: e.help })]
				})]
			}, e.value);
		})
	});
}
function Mt({ field: e, values: t }) {
	return e.visible && !e.visible(t) ? null : /* @__PURE__ */ (0, U.jsxs)(B, {
		variant: e.variant ?? "info",
		children: [e.title ? /* @__PURE__ */ (0, U.jsx)(Se, { children: e.title }) : null, /* @__PURE__ */ (0, U.jsx)(xe, { dangerouslySetInnerHTML: { __html: e.html } })]
	});
}
function Nt({ field: e, ctx: t }) {
	if (e.visible && !e.visible(t.values)) return null;
	if (e.type === "alert") return /* @__PURE__ */ (0, U.jsx)(Mt, {
		field: e,
		values: t.values
	});
	if (e.type === "section") return /* @__PURE__ */ (0, U.jsx)(St, {
		help: e.help,
		children: e.label
	});
	if (e.type === "group") return /* @__PURE__ */ (0, U.jsx)(kt, {
		field: e,
		ctx: t
	});
	if (e.type === "position-grid") return /* @__PURE__ */ (0, U.jsx)(Ot, {
		field: e,
		ctx: t
	});
	if (e.type === "custom") return /* @__PURE__ */ (0, U.jsx)(U.Fragment, { children: e.render(t) });
	let n = wt(e, t.values), r = Ct(e), i = e.indent ? "pl-6" : void 0;
	if (e.type === "switch") {
		let a = !!$(t.values, e.path);
		return /* @__PURE__ */ (0, U.jsx)(ae, {
			id: r,
			label: e.label,
			help: e.help,
			disabled: n,
			className: i,
			checked: a,
			onCheckedChange: (n) => t.setValue(e.path, n)
		});
	}
	if (e.type === "checkbox") {
		let a = !!$(t.values, e.path);
		return /* @__PURE__ */ (0, U.jsxs)(j, {
			orientation: "horizontal",
			"data-disabled": n || void 0,
			className: T("items-start", i),
			children: [/* @__PURE__ */ (0, U.jsx)(M, {
				id: r,
				checked: a,
				disabled: n,
				className: "mt-0.5",
				onCheckedChange: (n) => t.setValue(e.path, n === !0)
			}), /* @__PURE__ */ (0, U.jsxs)(N, {
				className: "translate-y-px",
				children: [e.label ? /* @__PURE__ */ (0, U.jsx)(F, {
					htmlFor: r,
					className: "font-normal",
					children: e.label
				}) : null, e.help ? /* @__PURE__ */ (0, U.jsx)(P, { children: e.help }) : null]
			})]
		});
	}
	let a = null;
	if ((e.type === "select" || e.type === "radio") && e.options.length > 0 && e.options.length <= 3) a = /* @__PURE__ */ (0, U.jsx)(ye, {
		id: r,
		"aria-label": e.label,
		options: e.options.map((e) => ({
			...e,
			help: /* @__PURE__ */ (0, U.jsx)(At, { help: e.help })
		})),
		value: String($(t.values, e.path) ?? ""),
		disabled: n,
		onValueChange: (n) => t.setValue(e.path, n)
	});
	else if (e.type === "select" || e.type === "radio") a = /* @__PURE__ */ (0, U.jsxs)(fe, {
		value: String($(t.values, e.path) ?? "") || void 0,
		disabled: n,
		onValueChange: (n) => t.setValue(e.path, n),
		children: [/* @__PURE__ */ (0, U.jsx)(I, {
			id: r,
			className: "w-full",
			children: /* @__PURE__ */ (0, U.jsx)(de, { placeholder: ("placeholder" in e ? e.placeholder : void 0) ?? "Select…" })
		}), /* @__PURE__ */ (0, U.jsx)(ue, { children: e.options.map((e) => /* @__PURE__ */ (0, U.jsx)(le, {
			value: e.value,
			children: e.label
		}, e.value)) })]
	});
	else if (e.type === "checkboxes") {
		let i = $(t.values, e.path), o = Array.isArray(i) ? i : [];
		a = /* @__PURE__ */ (0, U.jsx)(jt, {
			name: r,
			options: e.options,
			values: o,
			disabled: n,
			onChange: (n) => t.setValue(e.path, n)
		});
	} else e.type === "color" ? a = /* @__PURE__ */ (0, U.jsx)(Ce, {
		id: r,
		label: e.label ?? "Color",
		value: String($(t.values, e.path) ?? ""),
		placeholder: e.placeholder,
		disabled: n,
		onChange: (n) => t.setValue(e.path, n)
	}) : e.type === "range" ? a = /* @__PURE__ */ (0, U.jsx)(bt, {
		field: e,
		value: $(t.values, e.path),
		disabled: n,
		onChange: (n) => t.setValue(e.path, n)
	}) : e.type === "number" && e.slider ? a = /* @__PURE__ */ (0, U.jsx)(yt, {
		field: e,
		value: $(t.values, e.path),
		disabled: n,
		onChange: (n) => t.setValue(e.path, n)
	}) : (e.type === "text" || e.type === "number") && (a = /* @__PURE__ */ (0, U.jsx)(Et, {
		field: e,
		ctx: t,
		disabled: n
	}));
	return /* @__PURE__ */ (0, U.jsx)(ie, {
		id: r,
		label: e.label,
		help: e.help,
		disabled: n,
		className: i,
		children: a
	});
}
//#endregion
//#region src/components/settings-form/SettingsForm.tsx
function Pt(e) {
	let t = [], n = {
		kind: "fields",
		fields: []
	};
	t.push(n);
	for (let r of e) r.type === "section" ? (n = {
		kind: "section",
		section: r,
		fields: []
	}, t.push(n)) : n.fields.push(r);
	return t;
}
function Ft(e) {
	return "path" in e ? e.id ?? e.path : e.id;
}
function It({ fields: e, ctx: t }) {
	let n = [];
	for (let t of e) {
		let e = "indent" in t && t.indent === !0, r = n[n.length - 1];
		e && r?.indented ? r.fields.push(t) : n.push({
			indented: e,
			fields: [t]
		});
	}
	return n.map((e) => {
		if (!e.indented) {
			let n = e.fields[0];
			return /* @__PURE__ */ (0, U.jsx)(Nt, {
				field: n,
				ctx: t
			}, Ft(n));
		}
		return e.fields.some((e) => !e.visible || e.visible(t.values)) ? /* @__PURE__ */ (0, U.jsx)("div", {
			"data-slot": "settings-dependent-fields",
			className: "ml-2 flex min-w-0 flex-col gap-4 border-l-2 border-border pl-4 empty:hidden",
			children: e.fields.map((e) => /* @__PURE__ */ (0, U.jsx)(Nt, {
				field: "indent" in e ? {
					...e,
					indent: !1
				} : e,
				ctx: t
			}, Ft(e)))
		}, `dependent:${Ft(e.fields[0])}`) : null;
	});
}
function Lt({ schema: e, values: t, onChange: n, className: r, leading: i, trailing: a }) {
	let o = (0, H.useCallback)((e, r) => {
		n(xt(t, e, r));
	}, [n, t]), s = (0, H.useCallback)((e) => {
		n(e);
	}, [n]), c = (0, H.useMemo)(() => ({
		values: t,
		getValue: (e) => $(t, e),
		setValue: o,
		setValues: s
	}), [
		t,
		o,
		s
	]);
	return /* @__PURE__ */ (0, U.jsx)("form", {
		"data-slot": "settings-form",
		className: T("min-w-0 w-full max-w-full p-3 [overflow-wrap:anywhere] [&_[data-slot=select-trigger]]:min-w-0 [&_[data-slot=select-trigger]]:max-w-full [&_[data-slot=select-value]]:min-w-0 [&_[data-slot=select-value]]:truncate", r),
		onSubmit: (e) => e.preventDefault(),
		children: /* @__PURE__ */ (0, U.jsxs)(re, {
			className: "gap-4",
			children: [
				i,
				Pt(e.fields).map((e) => e.kind === "fields" ? /* @__PURE__ */ (0, U.jsx)(It, {
					fields: e.fields,
					ctx: c
				}, "before-sections") : /* @__PURE__ */ (0, U.jsx)(V, {
					title: e.section.label,
					help: e.section.help,
					headerVisible: !e.section.visible || e.section.visible(t),
					children: /* @__PURE__ */ (0, U.jsx)(It, {
						fields: e.fields,
						ctx: c
					})
				}, e.section.id)),
				a
			]
		})
	});
}
//#endregion
//#region src/components/ComponentController.tsx
var Rt = /* @__PURE__ */ e({ ComponentController: () => Ht }), zt = [
	{
		id: "settings",
		label: "Settings",
		icon: st
	},
	{
		id: "fields",
		label: "Fields",
		icon: at
	},
	{
		id: "interactions",
		label: "Interactions",
		icon: R
	},
	{
		id: "styles",
		label: "Styles",
		icon: ot
	},
	{
		id: "code",
		label: "Code",
		icon: z
	}
];
function Bt(e) {
	let [t, n] = (0, H.useState)(() => e?.defaultValues ?? {}), r = e?.values !== void 0;
	return {
		values: r ? e.values : t,
		setValues: (t) => {
			r || n(t), e?.onChange?.(t);
		}
	};
}
function Vt(e) {
	let [t, n] = (0, H.useState)(() => e?.defaultValue ?? ""), r = e?.value !== void 0;
	return {
		value: r ? e.value : t,
		setValue: (t) => {
			r || n(t), e?.onChange?.(t);
		}
	};
}
function Ht({ settings: e, fields: t, styles: n, template: r, css: a, js: o, templateEntries: d, additionalTemplateEntries: m, onTemplateEntryChange: h, scriptEntries: _, onScriptEntryChange: v, disabled: y, defaultMode: b = "settings", className: ee, toolbarActions: S, settingsEnd: C }) {
	let w = (0, H.useContext)(c), D = te(), O = D?.id ? Number(D.id) : null, k = l((e) => O ? e.mapSessions[String(O)] : void 0), A = l((e) => e.patchMapSession), j = l((e) => e.setMapScroll), M = Bt(e), re = Bt(n), N = Vt(r), P = Vt(a), ae = Vt(o), F = (d?.length ?? 0) > 0, oe = [...d ?? [], ...m ?? []], se = (_?.length ?? 0) > 0, le = k?.componentTemplateKey && d?.some((e) => e.id === k.componentTemplateKey) ? k.componentTemplateKey : d?.[0]?.id ?? "", ue = k?.componentScriptKey && _?.some((e) => e.id === k.componentScriptKey) ? k.componentScriptKey : _?.[0]?.id ?? "", [I, de] = (0, H.useState)(() => {
		let e = {};
		for (let t of oe) e[t.id] = {
			html: t.html ?? "",
			css: t.css ?? "",
			js: t.js ?? ""
		};
		return e;
	}), [fe, L] = (0, H.useState)(() => {
		let e = {};
		for (let t of _ ?? []) e[t.id] = t.defaultValue ?? "";
		return e;
	}), me = (e, t) => {
		let n = oe.find((t) => t.id === e), r = {
			...I[e] ?? {
				html: n?.html ?? "",
				css: n?.css ?? "",
				js: n?.js ?? ""
			},
			...t
		};
		de((t) => ({
			...t,
			[e]: r
		})), h?.(e, r);
	}, he = (e, t) => {
		L((n) => ({
			...n,
			[e]: t
		})), v?.(e, t);
	}, R = [];
	for (let [e, t, n] of [
		[
			"html",
			"Templates",
			"handlebars"
		],
		[
			"js",
			"JS",
			"javascript"
		],
		[
			"css",
			"CSS",
			"css"
		]
	]) if (!y?.[e === "html" ? "template" : e]) {
		if (F) for (let r of d) {
			if (r.parts && !r.parts.includes(e)) continue;
			let i = d.length === 1 ? e === "html" ? "main" : e === "js" ? "afterRender" : "styles" : e === "html" ? r.label : `${r.label} ${e === "js" ? "afterRender" : "styles"}`;
			R.push({
				id: `template:${r.id}:${e}`,
				category: t,
				label: i,
				language: n,
				value: I[r.id]?.[e] ?? r[e] ?? "",
				onChange: (t) => me(r.id, { [e]: t })
			});
		}
		else {
			let i = e === "html" ? r : e === "js" ? o : a, s = e === "html" ? N : e === "js" ? ae : P;
			i && R.push({
				id: `flat:${e}`,
				category: t,
				label: e === "html" ? "main" : e === "js" ? "afterRender" : "styles",
				language: i.language ?? n,
				value: s.value,
				onChange: s.setValue
			});
		}
		for (let r of m ?? []) r.parts && !r.parts.includes(e) || R.push({
			id: `template:${r.id}:${e}`,
			category: t,
			label: e === "html" ? r.label : `${r.label} ${e === "js" ? "afterRender" : "styles"}`,
			language: n,
			value: I[r.id]?.[e] ?? r[e] ?? "",
			onChange: (t) => me(r.id, { [e]: t })
		});
		if (e === "js") for (let e of _ ?? []) R.push({
			id: `script:${e.id}`,
			category: t,
			label: e.label.replace(/ @(event|middleware)$/, ""),
			language: n,
			value: fe[e.id] ?? e.defaultValue ?? "",
			onChange: (t) => he(e.id, t)
		});
	}
	let [ge, ye] = (0, H.useState)(""), z = k?.componentMode ?? b, xe = z === "template" || z === "css" || z === "js" ? F ? `template:${le}:${z === "template" ? "html" : z}` : z === "js" && se ? `script:${ue}` : `flat:${z === "template" ? "html" : z}` : "", Se = k?.componentCodeDocument ?? (ge || xe), B = R.find((e) => e.id === Se) ?? R[0], Ce = {
		settings: e != null,
		fields: t != null,
		interactions: w?.body != null,
		styles: n != null,
		code: R.length > 0
	}, V = zt.filter(({ id: e }) => Ce[e] && !y?.[e]), we = V.find((e) => e.id === ([
		"template",
		"css",
		"js"
	].includes(b) ? "code" : b))?.id ?? V[0]?.id ?? "settings", [W, Te] = (0, H.useState)(we), G = O ? k?.componentMode : W, Ee = G && [
		"template",
		"css",
		"js"
	].includes(G) ? "code" : G, K = V.find((e) => e.id === Ee)?.id ?? we, q = K === "code", J = (e) => e.category === "Templates" ? "templates" : e.category === "JS" ? "javascript" : "css", Y = B && !x(J(B)) ? J(B) : null, De = q && Y === "templates", X = null;
	if (K === "settings" && e ? X = /* @__PURE__ */ (0, U.jsx)(Lt, {
		schema: w?.settingsLead && !e.retainEnable ? {
			...e.schema,
			fields: e.schema.fields.filter((e) => !("path" in e && e.path === "on"))
		} : e.schema,
		values: M.values,
		onChange: M.setValues,
		leading: w?.settingsLead,
		trailing: C ?? w?.settingsEnd
	}) : K === "fields" ? X = t : K === "interactions" && w ? X = w.body : K === "styles" && n ? X = /* @__PURE__ */ (0, U.jsx)(Lt, {
		schema: n.schema,
		values: re.values,
		onChange: re.setValues
	}) : q && B && (X = De ? /* @__PURE__ */ (0, U.jsxs)("div", {
		className: "h-full overflow-auto",
		children: [/* @__PURE__ */ (0, U.jsx)("div", {
			className: "p-3",
			children: /* @__PURE__ */ (0, U.jsx)(ie, {
				label: "Template",
				children: /* @__PURE__ */ (0, U.jsx)(ve, {
					"aria-label": "Template preset",
					value: Object.entries(ct).find(([, e]) => e === B.value)?.[0] ?? "",
					placeholder: "Current template",
					options: lt,
					onValueChange: (e) => {
						let t = ct[e];
						t !== void 0 && B.onChange(t);
					}
				})
			})
		}), /* @__PURE__ */ (0, U.jsx)(ce, {
			feature: "templates",
			compact: !0
		})]
	}) : Y ? /* @__PURE__ */ (0, U.jsx)(ce, { feature: Y }) : /* @__PURE__ */ (0, U.jsx)(be, {
		documentId: B.id,
		language: B.language,
		value: B.value,
		onChange: B.onChange
	})), V.length === 0) return /* @__PURE__ */ (0, U.jsx)("p", {
		className: "p-3 text-sm text-muted-foreground",
		children: "No sections configured for this component."
	});
	let Oe = q && B ? /* @__PURE__ */ (0, U.jsxs)(i, {
		modal: !1,
		children: [/* @__PURE__ */ (0, U.jsx)(ne, {
			asChild: !0,
			children: /* @__PURE__ */ (0, U.jsxs)(g, {
				variant: "outline",
				size: "xs",
				"aria-label": "Code source",
				className: "max-w-full min-w-0 gap-1.5 font-normal",
				children: [
					/* @__PURE__ */ (0, U.jsx)("span", {
						className: "text-muted-foreground",
						children: B.category
					}),
					/* @__PURE__ */ (0, U.jsx)("span", {
						className: "text-muted-foreground",
						children: "·"
					}),
					/* @__PURE__ */ (0, U.jsx)("span", {
						className: "truncate",
						children: B.label
					}),
					/* @__PURE__ */ (0, U.jsx)(_e, { className: "size-3.5 shrink-0 text-muted-foreground" })
				]
			})
		}), /* @__PURE__ */ (0, U.jsx)(E, {
			align: "end",
			className: "max-h-[min(70vh,28rem)] overflow-y-auto",
			children: [
				"Templates",
				"JS",
				"CSS"
			].map((e) => {
				let t = R.filter((t) => t.category === e);
				return t.length ? /* @__PURE__ */ (0, U.jsxs)(s, {
					"aria-label": e,
					children: [/* @__PURE__ */ (0, U.jsx)(f, {
						className: "py-1 text-xs text-muted-foreground",
						children: e
					}), /* @__PURE__ */ (0, U.jsx)(p, {
						value: B.id,
						onValueChange: (e) => {
							ye(e), O && A(O, { componentCodeDocument: e });
						},
						children: t.map((e) => /* @__PURE__ */ (0, U.jsxs)(u, {
							value: e.id,
							className: "py-1 text-xs",
							children: [e.label, x(J(e)) ? null : /* @__PURE__ */ (0, U.jsx)(pe, { className: "ml-3" })]
						}, e.id))
					})]
				}, e) : null;
			})
		})]
	}) : null, Z = K === "interactions" ? w?.toolbarEnd ?? null : Oe, ke = V.length === 1 && V[0].id === "settings";
	return /* @__PURE__ */ (0, U.jsx)(ft, {
		className: T(ee),
		bodyClassName: q ? "overflow-hidden p-0" : void 0,
		toolbarStart: ke ? null : /* @__PURE__ */ (0, U.jsx)(dt, {
			modes: V,
			value: K,
			onChange: (e) => {
				Te(e), O && A(O, { componentMode: e });
			}
		}),
		toolbarEnd: S ? /* @__PURE__ */ (0, U.jsxs)(U.Fragment, { children: [Z, S] }) : Z,
		scrollTop: k?.scrollPositions?.components ?? 0,
		onScrollTopChange: O ? (e) => j(O, "components", e) : void 0,
		children: X
	});
}
//#endregion
export { mt as a, ft as c, at as d, $ as i, lt as l, Rt as n, dt as o, Lt as r, ut as s, Ht as t, st as u };

//# sourceMappingURL=ComponentController-f866intR.js.map