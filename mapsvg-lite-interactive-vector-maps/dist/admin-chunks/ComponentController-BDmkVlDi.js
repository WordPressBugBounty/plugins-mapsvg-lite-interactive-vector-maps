import { n as e, r as t } from "./rolldown-runtime-Dqa2HsxW.js";
import { At as n, Br as r, Ci as i, It as a, Jr as o, Ln as s, Lr as c, Lt as l, Nt as u, Pt as d, Rr as f, Rt as p, Vt as m, _n as h, an as g, bi as _, bn as v, di as y, fi as b, gn as x, hi as S, jt as C, li as ee, nr as te, oi as ne, pi as w, vi as T, yn as re } from "./admin-startup-B1lSQr_b.js";
import { a as E, i as D, l as O, n as ie, o as k, s as A, t as j, u as M } from "./SettingsControlField-DOE8zLbf.js";
import { t as ae } from "./label-3zt22Lhm.js";
import { c as oe, i as se, n as ce, o as le, p as ue, s as de, t as fe, v as N, y as pe } from "./select-BgZn72BI.js";
import { n as me, o as he, r as ge, t as _e } from "./toggle-group-DuAp7Vey.js";
import { t as ve } from "./chevron-down-Ddssv6eq.js";
import { n as ye, r as be, t as xe } from "./MonacoCodeEditor-BMAR6b7y.js";
import { t as Se } from "./code-xml-D0M_MyJ5.js";
import { a as P, i as Ce, n as F, t as I } from "./input-group-B3jCJzXp.js";
import { n as we, r as L, t as Te } from "./alert-ByjYF7v9.js";
import { t as Ee } from "./ColorInput-BtI2TIa0.js";
import { t as R } from "./SettingsSection-BMDbZUWT.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-slider@1.4.5_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react_6ea08df645c860796433f816a8ebb36d/node_modules/@radix-ui/react-slider/dist/index.mjs
var z = /* @__PURE__ */ t(i(), 1), B = T(), De = Object.defineProperty, V = (e, t) => De(e, "name", {
	value: t,
	configurable: !0
}), H = ["PageUp", "PageDown"], Oe = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
], U = {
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
}, W = "Slider", [G, ke, K] = b(W), [q, J] = w(W, [K]), [Y, X] = q(W), Ae = /* @__PURE__ */ z.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { name: n, min: r = 0, max: i = 100, step: a = 1, orientation: o = "horizontal", disabled: s = !1, minStepsBetweenThumbs: c = 0, preserveThumbOrder: l = !1, defaultValue: u = [r], value: d, onValueChange: f = /* @__PURE__ */ V(() => {}, "onValueChange"), onValueCommit: p = /* @__PURE__ */ V(() => {}, "onValueCommit"), inverted: m = !1, form: h, ...g } = e, v = z.useRef(/* @__PURE__ */ new Set()), b = z.useRef(0), x = z.useRef(!1), S = o === "horizontal" ? Me : Ne, [C, te] = z.useState(null), ne = _(t, te), [w = [], T] = ee({
		prop: d,
		defaultProp: u,
		onChange: /* @__PURE__ */ V((e) => {
			[...v.current][b.current]?.focus({
				preventScroll: !0,
				focusVisible: x.current
			}), x.current = !1, f(e);
		}, "onChange")
	}), re = z.useRef(w), E = z.useRef(w);
	z.useEffect(() => {
		let e = h ? C?.ownerDocument.getElementById(h) : C?.closest("form");
		if (e instanceof HTMLFormElement) {
			let t = /* @__PURE__ */ V(() => T(E.current), "reset");
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [
		C,
		h,
		T
	]);
	function D(e) {
		k(e, Ze(w, e));
	}
	V(D, "handleSlideStart");
	function O(e) {
		k(e, b.current);
	}
	V(O, "handleSlideMove");
	function ie() {
		String(w) !== String(re.current) && p(w);
	}
	V(ie, "handleSlideEnd");
	function k(e, t, { commit: n } = { commit: !1 }) {
		let o = nt(a), s = N(Q(Math.round((e - r) / a) * a + r, o), [r, i]);
		T((e = []) => {
			let o = c * a, u = l ? N(s, [e[t - 1] === void 0 ? r : e[t - 1] + o, e[t + 1] === void 0 ? i : e[t + 1] - o]) : s, d = Je(e, u, t);
			if (et(d, o)) {
				b.current = l ? t : d.indexOf(u);
				let r = String(d) !== String(e);
				return r && n && p(d), r ? d : e;
			} else return e;
		});
	}
	return V(k, "updateValues"), /* @__PURE__ */ (0, B.jsx)(Y, {
		scope: e.__scopeSlider,
		name: n,
		disabled: s,
		min: r,
		max: i,
		valueIndexToChangeRef: b,
		thumbs: v.current,
		values: w,
		orientation: o,
		form: h,
		children: /* @__PURE__ */ (0, B.jsx)(G.Provider, {
			scope: e.__scopeSlider,
			children: /* @__PURE__ */ (0, B.jsx)(G.Slot, {
				scope: e.__scopeSlider,
				children: /* @__PURE__ */ (0, B.jsx)(S, {
					"aria-disabled": s,
					"data-disabled": s ? "" : void 0,
					...g,
					ref: ne,
					onPointerDown: y(g.onPointerDown, () => {
						s || (re.current = w, x.current = !1);
					}),
					min: r,
					max: i,
					inverted: m,
					onSlideStart: s ? void 0 : D,
					onSlideMove: s ? void 0 : O,
					onSlideEnd: s ? void 0 : ie,
					onHomeKeyDown: () => {
						s || (x.current = !0, k(r, 0, { commit: !0 }));
					},
					onEndKeyDown: () => {
						s || (x.current = !0, k(i, w.length - 1, { commit: !0 }));
					},
					onStepKeyDown: ({ event: e, direction: t }) => {
						if (!s) {
							x.current = !0;
							let n = H.includes(e.key) || e.shiftKey && Oe.includes(e.key) ? 10 : 1, i = b.current, o = w[i];
							k(rt(o, {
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
}, "Slider")), [je, Z] = q(W, {
	startEdge: "left",
	endEdge: "right",
	size: "width",
	direction: 1
}), Me = /* @__PURE__ */ z.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { min: n, max: r, dir: i, inverted: a, onSlideStart: o, onSlideMove: s, onSlideEnd: c, onStepKeyDown: l, ...u } = e, [d, f] = z.useState(null), p = _(t, f), m = z.useRef(void 0), h = ne(i), g = h === "ltr", v = g && !a || !g && a;
	function y(e) {
		let t = m.current || d.getBoundingClientRect(), i = tt([0, t.width], v ? [n, r] : [r, n]);
		return m.current = t, i(e - t.left);
	}
	return V(y, "getValueFromPointer"), /* @__PURE__ */ (0, B.jsx)(je, {
		scope: e.__scopeSlider,
		startEdge: v ? "left" : "right",
		endEdge: v ? "right" : "left",
		direction: v ? 1 : -1,
		size: "width",
		children: /* @__PURE__ */ (0, B.jsx)(Pe, {
			dir: h,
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
				m.current = void 0, c?.();
			},
			onStepKeyDown: (e) => {
				let t = U[v ? "from-left" : "from-right"].includes(e.key);
				l?.({
					event: e,
					direction: t ? -1 : 1
				});
			}
		})
	});
}, "SliderHorizontal")), Ne = /* @__PURE__ */ z.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { min: n, max: r, inverted: i, onSlideStart: a, onSlideMove: o, onSlideEnd: s, onStepKeyDown: c, ...l } = e, u = z.useRef(null), d = _(t, u), f = z.useRef(void 0), p = !i;
	function m(e) {
		let t = f.current || u.current.getBoundingClientRect(), i = tt([0, t.height], p ? [r, n] : [n, r]);
		return f.current = t, i(e - t.top);
	}
	return V(m, "getValueFromPointer"), /* @__PURE__ */ (0, B.jsx)(je, {
		scope: e.__scopeSlider,
		startEdge: p ? "bottom" : "top",
		endEdge: p ? "top" : "bottom",
		size: "height",
		direction: p ? 1 : -1,
		children: /* @__PURE__ */ (0, B.jsx)(Pe, {
			"data-orientation": "vertical",
			...l,
			ref: d,
			style: {
				...l.style,
				"--radix-slider-thumb-transform": "translateY(50%)"
			},
			onSlideStart: (e) => {
				let t = m(e.clientY);
				a?.(t);
			},
			onSlideMove: (e) => {
				let t = m(e.clientY);
				o?.(t);
			},
			onSlideEnd: () => {
				f.current = void 0, s?.();
			},
			onStepKeyDown: (e) => {
				let t = U[p ? "from-bottom" : "from-top"].includes(e.key);
				c?.({
					event: e,
					direction: t ? -1 : 1
				});
			}
		})
	});
}, "SliderVertical")), Pe = /* @__PURE__ */ z.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSlider: n, onSlideStart: r, onSlideMove: i, onSlideEnd: a, onHomeKeyDown: o, onEndKeyDown: s, onStepKeyDown: c, ...l } = e, u = X(W, n);
	return /* @__PURE__ */ (0, B.jsx)(S.span, {
		...l,
		ref: t,
		onKeyDown: y(e.onKeyDown, (e) => {
			e.key === "Home" ? (o(e), e.preventDefault()) : e.key === "End" ? (s(e), e.preventDefault()) : H.concat(Oe).includes(e.key) && (c(e), e.preventDefault());
		}),
		onPointerDown: y(e.onPointerDown, (e) => {
			let t = e.target;
			t.setPointerCapture(e.pointerId), e.preventDefault(), u.thumbs.has(t) ? t.focus({
				preventScroll: !0,
				focusVisible: !1
			}) : r(e);
		}),
		onPointerMove: y(e.onPointerMove, (e) => {
			e.target.hasPointerCapture(e.pointerId) && i(e);
		}),
		onPointerUp: y(e.onPointerUp, (e) => {
			let t = e.target;
			t.hasPointerCapture(e.pointerId) && (t.releasePointerCapture(e.pointerId), a(e));
		})
	});
}, "SliderImpl")), Fe = "SliderTrack", Ie = /* @__PURE__ */ z.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSlider: n, ...r } = e, i = X(Fe, n);
	return /* @__PURE__ */ (0, B.jsx)(S.span, {
		"data-disabled": i.disabled ? "" : void 0,
		"data-orientation": i.orientation,
		...r,
		ref: t
	});
}, "SliderTrack")), Le = "SliderRange", Re = /* @__PURE__ */ z.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSlider: n, ...r } = e, i = X(Le, n), a = Z(Le, n), o = _(t, z.useRef(null)), s = i.values.length, c = i.values.map((e) => Ye(e, i.min, i.max)), l = s > 1 ? Math.min(...c) : 0, u = 100 - Math.max(...c);
	return /* @__PURE__ */ (0, B.jsx)(S.span, {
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
}, "SliderRange")), [ze, Be] = q("SliderThumb"), Ve = "SliderThumbProvider";
function He(e) {
	let { __scopeSlider: t, name: n, children: r, internal_do_not_use_render: i } = e, a = X(Ve, t), s = ke(t), [c, l] = z.useState(null), u = z.useMemo(() => c ? s().findIndex((e) => e.ref.current === c) : -1, [s, c]), d = o(c), f = !c || !!a.form || !!c.closest("form"), p = a.values[u], m = n ?? (a.name ? a.name + (a.values.length > 1 ? "[]" : "") : void 0), h = p === void 0 ? 0 : Ye(p, a.min, a.max);
	z.useEffect(() => {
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
	return /* @__PURE__ */ (0, B.jsx)(ze, {
		scope: t,
		...g,
		children: it(i) ? i(g) : r
	});
}
V(He, "SliderThumbProvider");
var Ue = "SliderThumbTrigger", We = /* @__PURE__ */ z.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSlider: n, ...r } = e, i = X(Ue, n), a = Z(Ue, n), { index: o, value: s, percent: c, size: l, onThumbChange: u } = Be(Ue, n), d = _(t, u), f = Xe(o, i.values.length), p = l?.[a.size], m = p ? Qe(p, c, a.direction) : 0;
	return /* @__PURE__ */ (0, B.jsx)("span", {
		style: {
			transform: "var(--radix-slider-thumb-transform)",
			position: "absolute",
			[a.startEdge]: `calc(${c}% + ${m}px)`
		},
		children: /* @__PURE__ */ (0, B.jsx)(G.ItemSlot, {
			scope: n,
			children: /* @__PURE__ */ (0, B.jsx)(S.span, {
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
				onFocus: y(e.onFocus, () => {
					i.valueIndexToChangeRef.current = o;
				})
			})
		})
	});
}, "SliderThumbTrigger")), Ge = /* @__PURE__ */ z.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSlider: n, name: r, ...i } = e;
	return /* @__PURE__ */ (0, B.jsx)(He, {
		__scopeSlider: n,
		name: r,
		internal_do_not_use_render: ({ index: e, isFormControl: r }) => /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(We, {
			...i,
			ref: t,
			__scopeSlider: n
		}), r ? /* @__PURE__ */ (0, B.jsx)(qe, { __scopeSlider: n }, e) : null] })
	});
}, "SliderThumb")), Ke = "SliderBubbleInput", qe = /* @__PURE__ */ z.forwardRef(/* @__PURE__ */ V(function({ __scopeSlider: e, ...t }, n) {
	let { value: r, name: i, form: a } = Be(Ke, e), o = z.useRef(null), s = _(o, n), c = pe(r);
	return z.useEffect(() => {
		let e = o.current;
		if (!e) return;
		let t = window.HTMLInputElement.prototype, n = Object.getOwnPropertyDescriptor(t, "value").set;
		if (c !== r && n) {
			let t = new Event("input", { bubbles: !0 });
			n.call(e, r), e.dispatchEvent(t);
		}
	}, [c, r]), /* @__PURE__ */ (0, B.jsx)(S.input, {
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
V(Je, "getNextSortedValues");
function Ye(e, t, n) {
	return N(100 / (n - t) * (e - t), [0, 100]);
}
V(Ye, "convertValueToPercentage");
function Xe(e, t) {
	if (t > 2) return `Value ${e + 1} of ${t}`;
	if (t === 2) return ["Minimum", "Maximum"][e];
}
V(Xe, "getLabel");
function Ze(e, t) {
	if (e.length === 1) return 0;
	let n = e.map((e) => Math.abs(e - t)), r = Math.min(...n);
	return n.indexOf(r);
}
V(Ze, "getClosestValueIndex");
function Qe(e, t, n) {
	let r = e / 2;
	return (r - tt([0, 50], [0, r])(t) * n) * n;
}
V(Qe, "getThumbInBoundsOffset");
function $e(e) {
	return e.slice(0, -1).map((t, n) => e[n + 1] - t);
}
V($e, "getStepsBetweenValues");
function et(e, t) {
	if (t > 0) {
		let n = $e(e);
		return Math.min(...n) >= t;
	}
	return !0;
}
V(et, "hasMinStepsBetweenValues");
function tt(e, t) {
	return (n) => {
		if (e[0] === e[1] || t[0] === t[1]) return t[0];
		let r = (t[1] - t[0]) / (e[1] - e[0]);
		return t[0] + r * (n - e[0]);
	};
}
V(tt, "linearScale");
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
V(nt, "getDecimalCount");
function Q(e, t) {
	let n = 10 ** t;
	return Math.round(e * n) / n;
}
V(Q, "roundValue");
function rt(e, { min: t, step: n, direction: r, multiplier: i }) {
	let a = nt(n), o = (e - t) / n, s = Math.round(o), c = Q(s * n + t, a) === Q(e, a), l;
	return l = c ? s + i * r : r > 0 ? Math.ceil(o) : Math.floor(o), Q(l * n + t, a);
}
V(rt, "getNextStepValue");
function it(e) {
	return typeof e == "function";
}
V(it, "isFunction");
var at = c("list", [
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
]), ot = c("paintbrush", [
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
]), st = c("settings-2", [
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
function ut({ toolbarStart: e, toolbarEnd: t, hideToolbarWhenEmpty: n = !0, bodyClassName: i, children: a, className: o, scrollTop: s, onScrollTopChange: c }) {
	let l = e != null || t != null || !n, u = (0, z.useRef)(null), d = (0, z.useRef)(null), f = (0, z.useRef)(c);
	return f.current = c, (0, z.useEffect)(() => {
		if (!u.current || s == null) return;
		let e = window.requestAnimationFrame(() => {
			u.current && (u.current.scrollTop = s);
		});
		return () => window.cancelAnimationFrame(e);
	}, [s]), (0, z.useEffect)(() => {
		let e = u.current;
		return () => {
			d.current != null && window.clearTimeout(d.current), e && f.current && f.current(e.scrollTop);
		};
	}, []), /* @__PURE__ */ (0, B.jsxs)("div", {
		className: r("flex h-full min-h-0 min-w-0 max-w-full flex-col", o),
		children: [l ? /* @__PURE__ */ (0, B.jsxs)("header", {
			"data-slot": "controller-toolbar",
			className: "flex min-h-8 shrink-0 flex-wrap items-center justify-between gap-1.5 border-b border-border px-2 py-1",
			children: [/* @__PURE__ */ (0, B.jsx)("div", {
				className: "flex min-w-0 max-w-full flex-wrap items-center gap-1 [&_[data-slot=button]]:h-6! [&_[data-slot=button]]:px-2! [&_[data-slot=select-trigger]]:h-6! [&_[data-slot=toggle-group-item]]:h-6!",
				children: e
			}), /* @__PURE__ */ (0, B.jsx)("div", {
				className: "flex min-w-0 max-w-full flex-wrap items-center gap-1 [&_[data-slot=button]]:h-6! [&_[data-slot=button]]:px-2! [&_[data-slot=select-trigger]]:h-6! [&_[data-slot=toggle-group-item]]:h-6!",
				children: t
			})]
		}) : null, /* @__PURE__ */ (0, B.jsx)("div", {
			"data-slot": "controller-body",
			ref: u,
			onScroll: (e) => {
				if (!f.current) return;
				d.current != null && window.clearTimeout(d.current);
				let t = e.currentTarget.scrollTop;
				d.current = window.setTimeout(() => {
					f.current?.(t);
				}, 150);
			},
			className: r("min-h-0 min-w-0 flex-1 overflow-y-auto", i),
			children: a
		})]
	});
}
//#endregion
//#region src/components/settings-form/SettingsPositionGrid.tsx
var dt = {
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
function ft({ value: e, options: t, disabled: n, onValueChange: i, "aria-label": a }) {
	let o = new Map(t.map((e) => [e.value, e]));
	return /* @__PURE__ */ (0, B.jsx)("div", {
		"data-slot": "settings-position-grid",
		role: "group",
		"aria-label": a,
		className: "grid w-fit grid-cols-3 gap-0.5",
		children: ge.map((t) => {
			let a = o.get(t);
			return a ? /* @__PURE__ */ (0, B.jsxs)(x, { children: [/* @__PURE__ */ (0, B.jsx)(re, {
				asChild: !0,
				children: /* @__PURE__ */ (0, B.jsx)("button", {
					type: "button",
					"aria-label": typeof a.label == "string" ? a.label : t,
					"aria-pressed": e === t,
					disabled: n,
					className: r("grid size-7 place-items-center rounded-[3px] border border-border bg-background text-muted-foreground transition-colors duration-100 hover:bg-muted hover:text-foreground", e === t && "border-foreground/25 bg-muted text-foreground"),
					onClick: () => i(t),
					children: /* @__PURE__ */ (0, B.jsx)("span", {
						className: "relative block size-3.5 rounded-[2px] border border-current/30",
						children: /* @__PURE__ */ (0, B.jsx)("span", { className: r("absolute size-1.5 rounded-[1px] bg-current", dt[t]) })
					})
				})
			}), /* @__PURE__ */ (0, B.jsx)(h, {
				side: "top",
				children: a.label
			})] }, t) : /* @__PURE__ */ (0, B.jsx)("button", {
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
function pt({ className: e, defaultValue: t, value: n, min: i = 0, max: a = 100, thumbLabels: o, ...s }) {
	let c = z.useMemo(() => Array.isArray(n) ? n : Array.isArray(t) ? t : [i, a], [
		n,
		t,
		i,
		a
	]);
	return /* @__PURE__ */ (0, B.jsxs)(Ae, {
		"data-slot": "slider",
		defaultValue: t,
		value: n,
		min: i,
		max: a,
		className: r("relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col", e),
		...s,
		children: [/* @__PURE__ */ (0, B.jsx)(Ie, {
			"data-slot": "slider-track",
			className: r("relative grow overflow-hidden rounded-full bg-muted data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5"),
			children: /* @__PURE__ */ (0, B.jsx)(Re, {
				"data-slot": "slider-range",
				className: r("absolute bg-primary data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full")
			})
		}), Array.from({ length: c.length }, (e, t) => /* @__PURE__ */ (0, B.jsx)(Ge, {
			"data-slot": "slider-thumb",
			"aria-label": o?.[t],
			className: "block size-4 shrink-0 rounded-full border border-primary bg-white shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 focus-visible:outline-hidden disabled:pointer-events-none disabled:opacity-50"
		}, t))]
	});
}
//#endregion
//#region src/components/settings-form/SettingsSliderControl.tsx
function mt(e, t, n, r) {
	return Math.min(n, Math.max(t, Number((t + Math.round((e - t) / r) * r).toFixed(8))));
}
function ht(e, t) {
	return e !== "" && e != null && Number.isFinite(Number(e)) ? Number(e) : t;
}
function gt({ id: e, label: t, value: r, min: i, max: a, step: o, disabled: s, prefix: c, onChange: l }) {
	let [u, d] = (0, z.useState)(String(r));
	(0, z.useEffect)(() => d(String(r)), [r]);
	let f = {
		id: e,
		"aria-label": t,
		inputMode: "decimal",
		disabled: s,
		value: u,
		onChange: (e) => {
			let t = e.target.value;
			if (d(t), t.trim() === "" || !Number.isFinite(Number(t))) return;
			let n = mt(Number(t), i, a, o);
			d(String(n)), n !== r && l(n);
		},
		onBlur: () => d(String(r)),
		onKeyDown: (e) => {
			e.key === "Escape" && (d(String(r)), e.stopPropagation()), e.key === "Enter" && e.currentTarget.blur();
		}
	};
	return c ? /* @__PURE__ */ (0, B.jsxs)(I, { children: [/* @__PURE__ */ (0, B.jsx)(F, { children: /* @__PURE__ */ (0, B.jsx)(P, { children: c }) }), /* @__PURE__ */ (0, B.jsx)(Ce, { ...f })] }) : /* @__PURE__ */ (0, B.jsx)(n, { ...f });
}
function _t({ field: e, value: t, disabled: n, onChange: r }) {
	let i = e.min ?? 0, a = e.max ?? 100, o = e.step ?? 1, s = mt(ht(t, i), i, a, o), c = e.id ?? e.path, l = e.label ?? e.path;
	return /* @__PURE__ */ (0, B.jsx)("div", {
		"data-slot": "settings-number-slider",
		className: "@container/settings-slider min-w-0",
		children: /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "grid min-w-0 grid-cols-1 items-center gap-2 @min-[128px]/settings-slider:grid-cols-[minmax(0,1fr)_3.5rem]",
			children: [/* @__PURE__ */ (0, B.jsx)("div", {
				className: "min-w-0 px-2 py-2",
				children: /* @__PURE__ */ (0, B.jsx)(pt, {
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
			}), /* @__PURE__ */ (0, B.jsx)(gt, {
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
function vt({ field: e, value: t, disabled: n, onChange: r }) {
	let { min: i, max: a } = e, o = e.step ?? 1, s = Array.isArray(t) ? t : [], c = mt(ht(s[0], i), i, a - o, o), l = mt(ht(s[1], a), c + o, a, o), u = e.id ?? e.path, d = e.lowerLabel ?? `${e.label ?? e.path} minimum`, f = e.upperLabel ?? `${e.label ?? e.path} maximum`;
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		"data-slot": "settings-range-slider",
		className: "grid min-w-0 gap-2",
		children: [/* @__PURE__ */ (0, B.jsx)("div", {
			className: "min-w-0 px-2 py-2",
			children: /* @__PURE__ */ (0, B.jsx)(pt, {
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
		}), /* @__PURE__ */ (0, B.jsxs)("div", {
			className: "grid min-w-0 grid-cols-2 gap-2",
			children: [/* @__PURE__ */ (0, B.jsx)(gt, {
				id: `${u}.minimum`,
				label: d,
				prefix: "Min",
				value: c,
				min: i,
				max: l - o,
				step: o,
				disabled: n,
				onChange: (e) => r([e, l])
			}), /* @__PURE__ */ (0, B.jsx)(gt, {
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
function yt(e, t, n) {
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
function bt({ children: e, help: t, className: n, hideDivider: r = !1 }) {
	return /* @__PURE__ */ (0, B.jsx)(R, {
		title: e,
		help: t,
		className: n,
		hideDivider: r
	});
}
//#endregion
//#region src/components/settings-form/SettingsFieldRow.tsx
function xt(e) {
	return e.type === "custom" || e.type === "section" || e.type === "group" || e.type === "alert" ? e.id : e.id ?? e.path;
}
function St(e, t) {
	return typeof e.disabled == "function" ? e.disabled(t) : !!e.disabled;
}
function Ct(e, t) {
	if (e === "" && t.allowEmpty) return "";
	if (e === "") return t.allowEmpty ? "" : 0;
	let n = t.integer ? parseInt(e, 10) : parseFloat(e);
	if (Number.isNaN(n)) return e;
	let r = n;
	return t.min != null && (r = Math.max(t.min, r)), t.max != null && (r = Math.min(t.max, r)), r;
}
function wt({ field: e, ctx: t, disabled: r }) {
	let i = $(t.values, e.path), a = i == null ? "" : String(i), o = /* @__PURE__ */ (0, B.jsx)(Ce, {
		id: xt(e),
		disabled: r,
		placeholder: e.placeholder,
		value: a,
		onChange: (n) => {
			e.type === "number" ? t.setValue(e.path, Ct(n.target.value, e)) : t.setValue(e.path, n.target.value);
		}
	});
	return e.suffix ? /* @__PURE__ */ (0, B.jsxs)(I, { children: [o, /* @__PURE__ */ (0, B.jsx)(F, {
		align: "inline-end",
		children: /* @__PURE__ */ (0, B.jsx)(P, { children: e.suffix })
	})] }) : /* @__PURE__ */ (0, B.jsx)(n, {
		id: xt(e),
		disabled: r,
		placeholder: e.placeholder,
		value: a,
		onChange: (n) => {
			e.type === "number" ? t.setValue(e.path, Ct(n.target.value, e)) : t.setValue(e.path, n.target.value);
		}
	});
}
function Tt({ field: e, ctx: t }) {
	let n = St(e, t.values), r = $(t.values, e.path), i = r == null ? "" : String(r);
	return /* @__PURE__ */ (0, B.jsxs)(I, { children: [
		/* @__PURE__ */ (0, B.jsx)(F, {
			align: "inline-start",
			children: /* @__PURE__ */ (0, B.jsx)(P, {
				className: "min-w-4 justify-center font-medium text-foreground/60",
				children: e.shortLabel
			})
		}),
		/* @__PURE__ */ (0, B.jsx)(Ce, {
			id: xt(e),
			"aria-label": e.label ?? e.shortLabel,
			disabled: n,
			placeholder: e.placeholder,
			value: i,
			onChange: (n) => {
				e.type === "number" ? t.setValue(e.path, Ct(n.target.value, e)) : t.setValue(e.path, n.target.value);
			}
		}),
		e.suffix ? /* @__PURE__ */ (0, B.jsx)(F, {
			align: "inline-end",
			children: /* @__PURE__ */ (0, B.jsx)(P, { children: e.suffix })
		}) : null
	] });
}
function Et({ field: e, ctx: t }) {
	let n = St(e, t.values), r = String($(t.values, e.path) ?? "");
	return /* @__PURE__ */ (0, B.jsxs)(E, {
		orientation: "vertical",
		"data-disabled": n || void 0,
		children: [e.label ? /* @__PURE__ */ (0, B.jsx)(M, {
			"data-role": "settings-input-label",
			className: "text-[11px] leading-4 font-normal text-foreground/55",
			children: e.label
		}) : null, /* @__PURE__ */ (0, B.jsxs)(k, { children: [/* @__PURE__ */ (0, B.jsx)(ft, {
			value: r,
			options: e.options,
			disabled: n,
			onValueChange: (n) => t.setValue(e.path, n)
		}), e.help ? /* @__PURE__ */ (0, B.jsx)(A, { children: e.help }) : null] })]
	});
}
function Dt({ field: e, ctx: t }) {
	let n = e.fields.filter((e) => !e.visible || e.visible(t.values));
	if (n.length === 0) return null;
	let r = Math.max(1, e.columns ?? n.length);
	return /* @__PURE__ */ (0, B.jsxs)(E, {
		orientation: "vertical",
		children: [e.label ? /* @__PURE__ */ (0, B.jsx)(M, {
			"data-role": "settings-input-label",
			className: "text-[11px] leading-4 font-normal text-foreground/55",
			children: e.label
		}) : null, /* @__PURE__ */ (0, B.jsxs)(k, { children: [/* @__PURE__ */ (0, B.jsx)("div", {
			"data-slot": "settings-inline-group",
			className: "grid gap-2",
			style: { gridTemplateColumns: `repeat(${r}, minmax(0, 1fr))` },
			children: n.map((n) => e.inputLabels === "above" ? /* @__PURE__ */ (0, B.jsx)(jt, {
				field: n,
				ctx: t
			}, n.id ?? n.path) : /* @__PURE__ */ (0, B.jsx)(Tt, {
				field: n,
				ctx: t
			}, n.id ?? n.path))
		}), e.help ? /* @__PURE__ */ (0, B.jsx)(A, { children: e.help }) : null] })]
	});
}
function Ot({ help: e }) {
	return e ? /* @__PURE__ */ (0, B.jsx)(A, { children: e }) : null;
}
function kt({ options: e, name: t, values: n, disabled: r, onChange: i }) {
	return /* @__PURE__ */ (0, B.jsx)("div", {
		className: "grid gap-3",
		children: e.map((e) => {
			let a = `${t}-${e.value}`;
			return /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "flex gap-3",
				children: [/* @__PURE__ */ (0, B.jsx)(D, {
					id: a,
					checked: n.includes(e.value),
					disabled: r,
					onCheckedChange: (t) => {
						i(t === !0 ? [...n, e.value] : n.filter((t) => t !== e.value));
					}
				}), /* @__PURE__ */ (0, B.jsxs)("div", {
					className: "grid min-w-0 flex-1 gap-1.5 leading-none",
					children: [/* @__PURE__ */ (0, B.jsx)(ae, {
						htmlFor: a,
						className: "font-normal",
						children: e.label
					}), /* @__PURE__ */ (0, B.jsx)(Ot, { help: e.help })]
				})]
			}, e.value);
		})
	});
}
function At({ field: e, values: t }) {
	return e.visible && !e.visible(t) ? null : /* @__PURE__ */ (0, B.jsxs)(Te, {
		variant: e.variant ?? "info",
		children: [e.title ? /* @__PURE__ */ (0, B.jsx)(L, { children: e.title }) : null, /* @__PURE__ */ (0, B.jsx)(we, { dangerouslySetInnerHTML: { __html: e.html } })]
	});
}
function jt({ field: e, ctx: t }) {
	if (e.visible && !e.visible(t.values)) return null;
	if (e.type === "alert") return /* @__PURE__ */ (0, B.jsx)(At, {
		field: e,
		values: t.values
	});
	if (e.type === "section") return /* @__PURE__ */ (0, B.jsx)(bt, {
		help: e.help,
		children: e.label
	});
	if (e.type === "group") return /* @__PURE__ */ (0, B.jsx)(Dt, {
		field: e,
		ctx: t
	});
	if (e.type === "position-grid") return /* @__PURE__ */ (0, B.jsx)(Et, {
		field: e,
		ctx: t
	});
	if (e.type === "custom") return /* @__PURE__ */ (0, B.jsx)(B.Fragment, { children: e.render(t) });
	let n = St(e, t.values), i = xt(e), a = e.indent ? "pl-6" : void 0;
	if (e.type === "switch") {
		let r = !!$(t.values, e.path);
		return /* @__PURE__ */ (0, B.jsx)(j, {
			id: i,
			label: e.label,
			help: e.help,
			disabled: n,
			className: a,
			checked: r,
			onCheckedChange: (n) => t.setValue(e.path, n)
		});
	}
	if (e.type === "checkbox") {
		let o = !!$(t.values, e.path);
		return /* @__PURE__ */ (0, B.jsxs)(E, {
			orientation: "horizontal",
			"data-disabled": n || void 0,
			className: r("items-start", a),
			children: [/* @__PURE__ */ (0, B.jsx)(D, {
				id: i,
				checked: o,
				disabled: n,
				className: "mt-0.5",
				onCheckedChange: (n) => t.setValue(e.path, n === !0)
			}), /* @__PURE__ */ (0, B.jsxs)(k, {
				className: "translate-y-px",
				children: [e.label ? /* @__PURE__ */ (0, B.jsx)(M, {
					htmlFor: i,
					className: "font-normal",
					children: e.label
				}) : null, e.help ? /* @__PURE__ */ (0, B.jsx)(A, { children: e.help }) : null]
			})]
		});
	}
	let o = null;
	if ((e.type === "select" || e.type === "radio") && e.options.length > 0 && e.options.length <= 3) o = /* @__PURE__ */ (0, B.jsx)(be, {
		id: i,
		"aria-label": e.label,
		options: e.options.map((e) => ({
			...e,
			help: /* @__PURE__ */ (0, B.jsx)(Ot, { help: e.help })
		})),
		value: String($(t.values, e.path) ?? ""),
		disabled: n,
		onValueChange: (n) => t.setValue(e.path, n)
	});
	else if (e.type === "select" || e.type === "radio") o = /* @__PURE__ */ (0, B.jsxs)(fe, {
		value: String($(t.values, e.path) ?? "") || void 0,
		disabled: n,
		onValueChange: (n) => t.setValue(e.path, n),
		children: [/* @__PURE__ */ (0, B.jsx)(le, {
			id: i,
			className: "w-full",
			children: /* @__PURE__ */ (0, B.jsx)(de, { placeholder: ("placeholder" in e ? e.placeholder : void 0) ?? "Select…" })
		}), /* @__PURE__ */ (0, B.jsx)(ce, { children: e.options.map((e) => /* @__PURE__ */ (0, B.jsx)(se, {
			value: e.value,
			children: e.label
		}, e.value)) })]
	});
	else if (e.type === "checkboxes") {
		let r = $(t.values, e.path), a = Array.isArray(r) ? r : [];
		o = /* @__PURE__ */ (0, B.jsx)(kt, {
			name: i,
			options: e.options,
			values: a,
			disabled: n,
			onChange: (n) => t.setValue(e.path, n)
		});
	} else e.type === "color" ? o = /* @__PURE__ */ (0, B.jsx)(Ee, {
		id: i,
		label: e.label ?? "Color",
		value: String($(t.values, e.path) ?? ""),
		placeholder: e.placeholder,
		disabled: n,
		onChange: (n) => t.setValue(e.path, n)
	}) : e.type === "range" ? o = /* @__PURE__ */ (0, B.jsx)(vt, {
		field: e,
		value: $(t.values, e.path),
		disabled: n,
		onChange: (n) => t.setValue(e.path, n)
	}) : e.type === "number" && e.slider ? o = /* @__PURE__ */ (0, B.jsx)(_t, {
		field: e,
		value: $(t.values, e.path),
		disabled: n,
		onChange: (n) => t.setValue(e.path, n)
	}) : (e.type === "text" || e.type === "number") && (o = /* @__PURE__ */ (0, B.jsx)(wt, {
		field: e,
		ctx: t,
		disabled: n
	}));
	return /* @__PURE__ */ (0, B.jsx)(ie, {
		id: i,
		label: e.label,
		help: e.help,
		disabled: n,
		className: a,
		children: o
	});
}
//#endregion
//#region src/components/settings-form/SettingsForm.tsx
function Mt(e) {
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
function Nt(e) {
	return "path" in e ? e.id ?? e.path : e.id;
}
function Pt({ fields: e, ctx: t }) {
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
			return /* @__PURE__ */ (0, B.jsx)(jt, {
				field: n,
				ctx: t
			}, Nt(n));
		}
		return e.fields.some((e) => !e.visible || e.visible(t.values)) ? /* @__PURE__ */ (0, B.jsx)("div", {
			"data-slot": "settings-dependent-fields",
			className: "ml-2 flex min-w-0 flex-col gap-4 border-l-2 border-border pl-4 empty:hidden",
			children: e.fields.map((e) => /* @__PURE__ */ (0, B.jsx)(jt, {
				field: "indent" in e ? {
					...e,
					indent: !1
				} : e,
				ctx: t
			}, Nt(e)))
		}, `dependent:${Nt(e.fields[0])}`) : null;
	});
}
function Ft({ schema: e, values: t, onChange: n, className: i, leading: a, trailing: o }) {
	let s = (0, z.useCallback)((e, r) => {
		n(yt(t, e, r));
	}, [n, t]), c = (0, z.useCallback)((e) => {
		n(e);
	}, [n]), l = (0, z.useMemo)(() => ({
		values: t,
		getValue: (e) => $(t, e),
		setValue: s,
		setValues: c
	}), [
		t,
		s,
		c
	]);
	return /* @__PURE__ */ (0, B.jsx)("form", {
		"data-slot": "settings-form",
		className: r("min-w-0 w-full max-w-full p-3 [overflow-wrap:anywhere] [&_[data-slot=select-trigger]]:min-w-0 [&_[data-slot=select-trigger]]:max-w-full [&_[data-slot=select-value]]:min-w-0 [&_[data-slot=select-value]]:truncate", i),
		onSubmit: (e) => e.preventDefault(),
		children: /* @__PURE__ */ (0, B.jsxs)(O, {
			className: "gap-4",
			children: [
				a,
				Mt(e.fields).map((e) => e.kind === "fields" ? /* @__PURE__ */ (0, B.jsx)(Pt, {
					fields: e.fields,
					ctx: l
				}, "before-sections") : /* @__PURE__ */ (0, B.jsx)(R, {
					title: e.section.label,
					help: e.section.help,
					headerVisible: !e.section.visible || e.section.visible(t),
					children: /* @__PURE__ */ (0, B.jsx)(Pt, {
						fields: e.fields,
						ctx: l
					})
				}, e.section.id)),
				o
			]
		})
	});
}
//#endregion
//#region src/components/ComponentController.tsx
var It = /* @__PURE__ */ e({ ComponentController: () => Bt }), Lt = [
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
		icon: he
	},
	{
		id: "styles",
		label: "Styles",
		icon: ot
	},
	{
		id: "code",
		label: "Code",
		icon: Se
	}
];
function Rt(e) {
	let [t, n] = (0, z.useState)(() => e?.defaultValues ?? {}), r = e?.values !== void 0;
	return {
		values: r ? e.values : t,
		setValues: (t) => {
			r || n(t), e?.onChange?.(t);
		}
	};
}
function zt(e) {
	let [t, n] = (0, z.useState)(() => e?.defaultValue ?? ""), r = e?.value !== void 0;
	return {
		value: r ? e.value : t,
		setValue: (t) => {
			r || n(t), e?.onChange?.(t);
		}
	};
}
function Bt({ settings: e, fields: t, styles: n, template: i, css: o, js: c, templateEntries: _, additionalTemplateEntries: y, onTemplateEntryChange: b, scriptEntries: S, onScriptEntryChange: ee, disabled: ne, defaultMode: w = "settings", className: T, toolbarActions: E, settingsEnd: D }) {
	let O = (0, z.useContext)(v), k = s(), A = k?.id ? Number(k.id) : null, j = te((e) => A ? e.mapSessions[String(A)] : void 0), M = te((e) => e.patchMapSession), ae = te((e) => e.setMapScroll), se = Rt(e), ce = Rt(n), le = zt(i), de = zt(o), fe = zt(c), N = (_?.length ?? 0) > 0, pe = [..._ ?? [], ...y ?? []], he = (S?.length ?? 0) > 0, ge = j?.componentTemplateKey && _?.some((e) => e.id === j.componentTemplateKey) ? j.componentTemplateKey : _?.[0]?.id ?? "", be = j?.componentScriptKey && S?.some((e) => e.id === j.componentScriptKey) ? j.componentScriptKey : S?.[0]?.id ?? "", [Se, P] = (0, z.useState)(() => {
		let e = {};
		for (let t of pe) e[t.id] = {
			html: t.html ?? "",
			css: t.css ?? "",
			js: t.js ?? ""
		};
		return e;
	}), [Ce, F] = (0, z.useState)(() => {
		let e = {};
		for (let t of S ?? []) e[t.id] = t.defaultValue ?? "";
		return e;
	}), I = (e, t) => {
		let n = pe.find((t) => t.id === e), r = {
			...Se[e] ?? {
				html: n?.html ?? "",
				css: n?.css ?? "",
				js: n?.js ?? ""
			},
			...t
		};
		P((t) => ({
			...t,
			[e]: r
		})), b?.(e, r);
	}, we = (e, t) => {
		F((n) => ({
			...n,
			[e]: t
		})), ee?.(e, t);
	}, L = [];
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
	]) if (!ne?.[e === "html" ? "template" : e]) {
		if (N) for (let r of _) {
			if (r.parts && !r.parts.includes(e)) continue;
			let i = _.length === 1 ? e === "html" ? "main" : e === "js" ? "afterRender" : "styles" : e === "html" ? r.label : `${r.label} ${e === "js" ? "afterRender" : "styles"}`;
			L.push({
				id: `template:${r.id}:${e}`,
				category: t,
				label: i,
				language: n,
				value: Se[r.id]?.[e] ?? r[e] ?? "",
				onChange: (t) => I(r.id, { [e]: t })
			});
		}
		else {
			let r = e === "html" ? i : e === "js" ? c : o, a = e === "html" ? le : e === "js" ? fe : de;
			r && L.push({
				id: `flat:${e}`,
				category: t,
				label: e === "html" ? "main" : e === "js" ? "afterRender" : "styles",
				language: r.language ?? n,
				value: a.value,
				onChange: a.setValue
			});
		}
		for (let r of y ?? []) r.parts && !r.parts.includes(e) || L.push({
			id: `template:${r.id}:${e}`,
			category: t,
			label: e === "html" ? r.label : `${r.label} ${e === "js" ? "afterRender" : "styles"}`,
			language: n,
			value: Se[r.id]?.[e] ?? r[e] ?? "",
			onChange: (t) => I(r.id, { [e]: t })
		});
		if (e === "js") for (let e of S ?? []) L.push({
			id: `script:${e.id}`,
			category: t,
			label: e.label.replace(/ @(event|middleware)$/, ""),
			language: n,
			value: Ce[e.id] ?? e.defaultValue ?? "",
			onChange: (t) => we(e.id, t)
		});
	}
	let [Te, Ee] = (0, z.useState)(""), R = j?.componentMode ?? w, De = R === "template" || R === "css" || R === "js" ? N ? `template:${ge}:${R === "template" ? "html" : R}` : R === "js" && he ? `script:${be}` : `flat:${R === "template" ? "html" : R}` : "", V = j?.componentCodeDocument ?? (Te || De), H = L.find((e) => e.id === V) ?? L[0], Oe = {
		settings: e != null,
		fields: t != null,
		interactions: O?.body != null,
		styles: n != null,
		code: L.length > 0
	}, U = Lt.filter(({ id: e }) => Oe[e] && !ne?.[e]), W = U.find((e) => e.id === ([
		"template",
		"css",
		"js"
	].includes(w) ? "code" : w))?.id ?? U[0]?.id ?? "settings", [G, ke] = (0, z.useState)(W), K = A ? j?.componentMode : G, q = K && [
		"template",
		"css",
		"js"
	].includes(K) ? "code" : K, J = q && U.some((e) => e.id === q) ? q : W, Y = J === "code", X = (e) => e.category === "Templates" ? "templates" : e.category === "JS" ? "javascript" : "css", Ae = H && !g(X(H)) ? X(H) : null, je = Y && Ae === "templates", Z = null;
	if (J === "settings" && e ? Z = /* @__PURE__ */ (0, B.jsx)(Ft, {
		schema: O?.settingsLead && !e.retainEnable ? {
			...e.schema,
			fields: e.schema.fields.filter((e) => !("path" in e && e.path === "on"))
		} : e.schema,
		values: se.values,
		onChange: se.setValues,
		leading: O?.settingsLead,
		trailing: D ?? O?.settingsEnd
	}) : J === "fields" ? Z = t : J === "interactions" && O ? Z = O.body : J === "styles" && n ? Z = /* @__PURE__ */ (0, B.jsx)(Ft, {
		schema: n.schema,
		values: ce.values,
		onChange: ce.setValues
	}) : Y && H && (Z = je ? /* @__PURE__ */ (0, B.jsxs)("div", {
		className: "h-full overflow-auto",
		children: [/* @__PURE__ */ (0, B.jsx)("div", {
			className: "p-3",
			children: /* @__PURE__ */ (0, B.jsx)(ie, {
				label: "Template",
				children: /* @__PURE__ */ (0, B.jsx)(ye, {
					"aria-label": "Template preset",
					value: Object.entries(ct).find(([, e]) => e === H.value)?.[0] ?? "",
					placeholder: "Current template",
					options: lt,
					onValueChange: (e) => {
						let t = ct[e];
						t !== void 0 && H.onChange(t);
					}
				})
			})
		}), /* @__PURE__ */ (0, B.jsx)(ue, {
			feature: "templates",
			compact: !0
		})]
	}) : Ae ? /* @__PURE__ */ (0, B.jsx)(ue, { feature: Ae }) : /* @__PURE__ */ (0, B.jsx)(xe, {
		documentId: H.id,
		language: H.language,
		value: H.value,
		onChange: H.onChange
	})), U.length === 0) return /* @__PURE__ */ (0, B.jsx)("p", {
		className: "p-3 text-sm text-muted-foreground",
		children: "No sections configured for this component."
	});
	let Me = Y && H ? /* @__PURE__ */ (0, B.jsxs)(C, {
		modal: !1,
		children: [/* @__PURE__ */ (0, B.jsx)(m, {
			asChild: !0,
			children: /* @__PURE__ */ (0, B.jsxs)(f, {
				variant: "outline",
				size: "xs",
				"aria-label": "Code source",
				className: "max-w-full min-w-0 gap-1.5 font-normal",
				children: [
					/* @__PURE__ */ (0, B.jsx)("span", {
						className: "text-muted-foreground",
						children: H.category
					}),
					/* @__PURE__ */ (0, B.jsx)("span", {
						className: "text-muted-foreground",
						children: "·"
					}),
					/* @__PURE__ */ (0, B.jsx)("span", {
						className: "truncate",
						children: H.label
					}),
					/* @__PURE__ */ (0, B.jsx)(ve, { className: "size-3.5 shrink-0 text-muted-foreground" })
				]
			})
		}), /* @__PURE__ */ (0, B.jsx)(u, {
			align: "end",
			className: "max-h-[min(70vh,28rem)] overflow-y-auto",
			children: [
				"Templates",
				"JS",
				"CSS"
			].map((e) => {
				let t = L.filter((t) => t.category === e);
				return t.length ? /* @__PURE__ */ (0, B.jsxs)(d, {
					"aria-label": e,
					children: [/* @__PURE__ */ (0, B.jsx)(a, {
						className: "py-1 text-xs text-muted-foreground",
						children: e
					}), /* @__PURE__ */ (0, B.jsx)(l, {
						value: H.id,
						onValueChange: (e) => {
							Ee(e), A && M(A, { componentCodeDocument: e });
						},
						children: t.map((e) => /* @__PURE__ */ (0, B.jsxs)(p, {
							value: e.id,
							className: "py-1 text-xs",
							children: [e.label, g(X(e)) ? null : /* @__PURE__ */ (0, B.jsx)(oe, { className: "ml-3" })]
						}, e.id))
					})]
				}, e) : null;
			})
		})]
	}) : null, Ne = J === "interactions" ? O?.toolbarEnd ?? null : Me, Pe = U.length === 1 && U[0].id === "settings";
	return /* @__PURE__ */ (0, B.jsx)(ut, {
		className: r(T),
		bodyClassName: Y ? "overflow-hidden p-0" : void 0,
		toolbarStart: Pe ? null : /* @__PURE__ */ (0, B.jsx)(_e, {
			type: "single",
			variant: "outline",
			size: "sm",
			spacing: 1,
			value: J,
			onValueChange: (e) => {
				if (!e) return;
				let t = e;
				ke(t), A && M(A, { componentMode: t });
			},
			className: "min-w-0 max-w-full flex-wrap justify-start",
			children: U.map(({ id: e, label: t, icon: n }) => /* @__PURE__ */ (0, B.jsxs)(x, { children: [/* @__PURE__ */ (0, B.jsx)(re, {
				asChild: !0,
				children: /* @__PURE__ */ (0, B.jsx)("span", {
					className: "inline-flex",
					children: /* @__PURE__ */ (0, B.jsx)(me, {
						value: e,
						"aria-label": t,
						className: "size-6 p-0",
						children: /* @__PURE__ */ (0, B.jsx)(n, {})
					})
				})
			}), /* @__PURE__ */ (0, B.jsx)(h, {
				side: "bottom",
				children: t
			})] }, e))
		}),
		toolbarEnd: E ? /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [Ne, E] }) : Ne,
		scrollTop: j?.scrollPositions?.components ?? 0,
		onScrollTopChange: A ? (e) => ae(A, "components", e) : void 0,
		children: Z
	});
}
//#endregion
export { ft as a, at as c, $ as i, It as n, ut as o, Ft as r, lt as s, Bt as t };

//# sourceMappingURL=ComponentController-BDmkVlDi.js.map