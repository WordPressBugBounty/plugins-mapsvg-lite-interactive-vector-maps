import { n as e, r as t, t as n } from "./rolldown-runtime-Dqa2HsxW.js";
//#region \0mapsvg-shared-react:react
var r = /* @__PURE__ */ n(((e, t) => {
	t.exports = globalThis.MapSVGReact.React;
})), i = /* @__PURE__ */ t(r(), 1);
function a(e) {
	var t, n, r = "";
	if (typeof e == "string" || typeof e == "number") r += e;
	else if (typeof e == "object") if (Array.isArray(e)) {
		var i = e.length;
		for (t = 0; t < i; t++) e[t] && (n = a(e[t])) && (r && (r += " "), r += n);
	} else for (n in e) e[n] && (r && (r += " "), r += n);
	return r;
}
function o() {
	for (var e, t, n = 0, r = "", i = arguments.length; n < i; n++) (e = arguments[n]) && (t = a(e)) && (r && (r += " "), r += t);
	return r;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/class-variance-authority@0.7.1/node_modules/class-variance-authority/dist/index.mjs
var s = (e) => typeof e == "boolean" ? `${e}` : e === 0 ? "0" : e, c = o, l = (e, t) => (n) => {
	if (t?.variants == null) return c(e, n?.class, n?.className);
	let { variants: r, defaultVariants: i } = t, a = Object.keys(r).map((e) => {
		let t = n?.[e], a = i?.[e];
		if (t === null) return null;
		let o = s(t) || s(a);
		return r[e][o];
	}), o = n && Object.entries(n).reduce((e, t) => {
		let [n, r] = t;
		return r === void 0 || (e[n] = r), e;
	}, {});
	return c(e, a, t?.compoundVariants?.reduce((e, t) => {
		let { class: n, className: r, ...a } = t;
		return Object.entries(a).every((e) => {
			let [t, n] = e;
			return Array.isArray(n) ? n.includes({
				...i,
				...o
			}[t]) : {
				...i,
				...o
			}[t] === n;
		}) ? [
			...e,
			n,
			r
		] : e;
	}, []), n?.class, n?.className);
}, u = /* @__PURE__ */ n(((e, t) => {
	t.exports = globalThis.MapSVGReact.ReactDOM;
})), d = Object.defineProperty, f = (e, t) => d(e, "name", {
	value: t,
	configurable: !0
});
function p(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
f(p, "setRef");
function m(...e) {
	return (t) => {
		let n = !1, r = e.map((e) => {
			let r = p(e, t);
			return !n && typeof r == "function" && (n = !0), r;
		});
		if (n) return () => {
			for (let t = 0; t < r.length; t++) {
				let n = r[t];
				typeof n == "function" ? n() : p(e[t], null);
			}
		};
	};
}
f(m, "composeRefs");
function h(...e) {
	return i.useCallback(m(...e), e);
}
f(h, "useComposedRefs");
//#endregion
//#region \0mapsvg-shared-react:react/jsx-runtime
var g = /* @__PURE__ */ n(((e, t) => {
	t.exports = globalThis.MapSVGReact.jsxRuntime;
})), _ = /* @__PURE__ */ t(u(), 1), v = g(), y = Object.defineProperty, b = (e, t) => y(e, "name", {
	value: t,
	configurable: !0
}), x = /* @__PURE__ */ b(((e, t) => {
	let n = { ...t };
	for (let r in t) {
		let i = e[r], a = t[r];
		if (/^on[A-Z]/.test(r)) if (i && a) {
			let e = typeof i == "function", t = typeof a == "function";
			n[r] = (...n) => {
				let r = t ? a(...n) : void 0;
				return e && i(...n), r;
			};
		} else i && (n[r] = i);
		else r === "style" ? n[r] = {
			...typeof i == "object" ? i : null,
			...typeof a == "object" ? a : null
		} : r === "className" ? n[r] = [i, a].filter(Boolean).join(" ") : r === "aria-describedby" && (n[r] = S(a, i));
	}
	return {
		...e,
		...n
	};
}), "mergeProps");
function S(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
b(S, "concatAriaDescribedby");
var C = i.createContext(x);
C.displayName = "SlotContext";
// @__NO_SIDE_EFFECTS__
function w(e) {
	let t = i.forwardRef((t, n) => {
		let r = i.useContext(C), { children: a, mergeProps: o = r, ...s } = t, c = null, l = !1, u = [];
		M(a) && typeof P == "function" && (a = P(a._payload)), i.Children.forEach(a, (e) => {
			if (A(e)) {
				l = !0;
				let t = e, n = "child" in t.props ? t.props.child : t.props.children;
				M(n) && typeof P == "function" && (n = P(n._payload)), c = O(t, n), u.push(c?.props?.children);
			} else u.push(e);
		}), c ? c = i.cloneElement(c, void 0, u) : !l && i.Children.count(a) === 1 && i.isValidElement(a) && (c = a);
		let d = c ? k(c) : void 0, f = h(n, d);
		if (!c) {
			if (a || a === 0) throw Error(l ? te(e) : ee(e));
			return a;
		}
		let p = o(s, c.props ?? {});
		return c.type !== i.Fragment && (p.ref = n ? f : d), i.cloneElement(c, p);
	});
	return t.displayName = `${e}.Slot`, t;
}
b(w, "createSlot");
var T = /* @__PURE__ */ w("Slot"), E = Symbol.for("radix.slottable");
// @__NO_SIDE_EFFECTS__
function D(e) {
	let t = /* @__PURE__ */ b((e) => "child" in e ? e.children(e.child) : e.children, "Slottable");
	return t.displayName = `${e}.Slottable`, t.__radixId = E, t;
}
b(D, "createSlottable");
var O = /* @__PURE__ */ b((e, t) => {
	if ("child" in e.props) {
		let t = e.props.child;
		return i.isValidElement(t) ? i.cloneElement(t, void 0, e.props.children(t.props.children)) : null;
	}
	return i.isValidElement(t) ? t : null;
}, "getSlottableElementFromSlottable");
function k(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
b(k, "getElementRef");
function A(e) {
	return i.isValidElement(e) && typeof e.type == "function" && "__radixId" in e.type && e.type.__radixId === E;
}
b(A, "isSlottable");
var j = Symbol.for("react.lazy");
function M(e) {
	return typeof e == "object" && !!e && "$$typeof" in e && e.$$typeof === j && "_payload" in e && N(e._payload);
}
b(M, "isLazyComponent");
function N(e) {
	return typeof e == "object" && !!e && "then" in e;
}
b(N, "isPromiseLike");
var ee = /* @__PURE__ */ b((e) => `${e} failed to slot onto its children. Expected a single React element child or \`Slottable\`.`, "createSlotError"), te = /* @__PURE__ */ b((e) => `${e} failed to slot onto its \`Slottable\`. Expected \`Slottable\` to receive a single React element child.`, "createSlottableError"), P = i.use, F = Object.defineProperty, ne = (e, t) => F(e, "name", {
	value: t,
	configurable: !0
}), I = [
	"a",
	"button",
	"div",
	"form",
	"h2",
	"h3",
	"img",
	"input",
	"label",
	"li",
	"nav",
	"ol",
	"p",
	"select",
	"span",
	"svg",
	"ul"
].reduce((e, t) => {
	let n = /* @__PURE__ */ w(`Primitive.${t}`), r = i.forwardRef((e, r) => {
		let { asChild: i, ...a } = e, o = i ? n : t;
		return typeof window < "u" && (window[Symbol.for("radix-ui")] = !0), /* @__PURE__ */ (0, v.jsx)(o, {
			...a,
			ref: r
		});
	});
	return r.displayName = `Primitive.${t}`, {
		...e,
		[t]: r
	};
}, {});
function re(e, t) {
	e && _.flushSync(() => e.dispatchEvent(t));
}
ne(re, "dispatchDiscreteCustomEvent");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-visually-hidden@1.2.9_@types+react-dom@19.2.3_@types+react@19.2.17__@ty_4961a2cca0723cefd8e6bef967bae484/node_modules/@radix-ui/react-visually-hidden/dist/index.mjs
var L = Object.defineProperty, R = (e, t) => L(e, "name", {
	value: t,
	configurable: !0
}), ie = Object.freeze({
	position: "absolute",
	border: 0,
	width: 1,
	height: 1,
	padding: 0,
	margin: -1,
	overflow: "hidden",
	clip: "rect(0, 0, 0, 0)",
	whiteSpace: "nowrap",
	wordWrap: "normal"
}), ae = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ R(function(e, t) {
	return /* @__PURE__ */ (0, v.jsx)(I.span, {
		...e,
		ref: t,
		style: {
			...ie,
			...e.style
		}
	});
}, "VisuallyHidden")), z = Object.defineProperty, B = (e, t) => z(e, "name", {
	value: t,
	configurable: !0
});
// @__NO_SIDE_EFFECTS__
function oe(e, t) {
	let n = i.createContext(t);
	n.displayName = e + "Context";
	let r = /* @__PURE__ */ B((e) => {
		let { children: t, ...r } = e, a = i.useMemo(() => r, Object.values(r));
		return /* @__PURE__ */ (0, v.jsx)(n.Provider, {
			value: a,
			children: t
		});
	}, "Provider");
	r.displayName = e + "Provider";
	function a(r, a = {}) {
		let { optional: o = !1 } = a, s = i.useContext(n);
		if (s) return s;
		if (t !== void 0) return t;
		if (!o) throw Error(`\`${r}\` must be used within \`${e}\``);
	}
	return B(a, "useContext"), [r, a];
}
B(oe, "createContext");
// @__NO_SIDE_EFFECTS__
function se(e, t = []) {
	let n = [];
	function r(t, r) {
		let a = i.createContext(r);
		a.displayName = t + "Context";
		let o = n.length;
		n = [...n, r];
		let s = /* @__PURE__ */ B((t) => {
			let { scope: n, children: r, ...s } = t, c = n?.[e]?.[o] || a, l = i.useMemo(() => s, Object.values(s));
			return /* @__PURE__ */ (0, v.jsx)(c.Provider, {
				value: l,
				children: r
			});
		}, "Provider");
		s.displayName = t + "Provider";
		function c(n, s, c = {}) {
			let { optional: l = !1 } = c, u = s?.[e]?.[o] || a, d = i.useContext(u);
			if (d) return d;
			if (r !== void 0) return r;
			if (!l) throw Error(`\`${n}\` must be used within \`${t}\``);
		}
		return B(c, "useContext"), [s, c];
	}
	B(r, "createContext");
	let a = /* @__PURE__ */ B(() => {
		let t = n.map((e) => i.createContext(e));
		return /* @__PURE__ */ B(function(n) {
			let r = n?.[e] || t;
			return i.useMemo(() => ({ [`__scope${e}`]: {
				...n,
				[e]: r
			} }), [n, r]);
		}, "useScope");
	}, "createScope");
	return a.scopeName = e, [r, ce(a, ...t)];
}
B(se, "createContextScope");
function ce(...e) {
	let t = e[0];
	if (e.length === 1) return t;
	let n = /* @__PURE__ */ B(() => {
		let n = e.map((e) => ({
			useScope: e(),
			scopeName: e.scopeName
		}));
		return /* @__PURE__ */ B(function(e) {
			let r = n.reduce((t, { useScope: n, scopeName: r }) => {
				let i = n(e)[`__scope${r}`];
				return {
					...t,
					...i
				};
			}, {});
			return i.useMemo(() => ({ [`__scope${t.scopeName}`]: r }), [r]);
		}, "useComposedScopes");
	}, "createScope");
	return n.scopeName = t.scopeName, n;
}
B(ce, "composeContextScopes");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-collection@1.1.13_@types+react-dom@19.2.3_@types+react@19.2.17__@types+_2b46d7e99315431b8b5afe1dcb4c547b/node_modules/@radix-ui/react-collection/dist/index.mjs
var le = Object.defineProperty, V = (e, t) => le(e, "name", {
	value: t,
	configurable: !0
});
// @__NO_SIDE_EFFECTS__
function ue(e) {
	let t = e + "CollectionProvider", [n, r] = /* @__PURE__ */ se(t), [a, o] = n(t, {
		collectionRef: { current: null },
		itemMap: /* @__PURE__ */ new Map()
	}), s = /* @__PURE__ */ V((e) => {
		let { scope: t, children: n } = e, r = i.useRef(null), o = i.useRef(/* @__PURE__ */ new Map()).current;
		return /* @__PURE__ */ (0, v.jsx)(a, {
			scope: t,
			itemMap: o,
			collectionRef: r,
			children: n
		});
	}, "CollectionProvider");
	s.displayName = t;
	let c = e + "CollectionSlot", l = /* @__PURE__ */ w(c), u = i.forwardRef((e, t) => {
		let { scope: n, children: r } = e, i = h(t, o(c, n).collectionRef);
		return /* @__PURE__ */ (0, v.jsx)(l, {
			ref: i,
			children: r
		});
	});
	u.displayName = c;
	let d = e + "CollectionItemSlot", f = "data-radix-collection-item", p = /* @__PURE__ */ w(d), m = i.forwardRef((e, t) => {
		let { scope: n, children: r, ...a } = e, s = i.useRef(null), c = h(t, s), l = o(d, n);
		return i.useEffect(() => (l.itemMap.set(s, {
			ref: s,
			...a
		}), () => void l.itemMap.delete(s))), /* @__PURE__ */ (0, v.jsx)(p, {
			[f]: "",
			ref: c,
			children: r
		});
	});
	m.displayName = d;
	function g(t) {
		let n = o(e + "CollectionConsumer", t);
		return i.useCallback(() => {
			let e = n.collectionRef.current;
			if (!e) return [];
			let t = Array.from(e.querySelectorAll(`[${f}]`));
			return Array.from(n.itemMap.values()).sort((e, n) => t.indexOf(e.ref.current) - t.indexOf(n.ref.current));
		}, [n.collectionRef, n.itemMap]);
	}
	return V(g, "useCollection"), [
		{
			Provider: s,
			Slot: u,
			ItemSlot: m
		},
		g,
		r
	];
}
V(ue, "createCollection");
var de = /* @__PURE__ */ new WeakMap(), fe = class e extends Map {
	static {
		V(this, "OrderedDict");
	}
	#e;
	constructor(e) {
		super(e), this.#e = [...super.keys()], de.set(this, !0);
	}
	set(e, t) {
		return de.get(this) && (this.has(e) ? this.#e[this.#e.indexOf(e)] = e : this.#e.push(e)), super.set(e, t), this;
	}
	insert(e, t, n) {
		let r = this.has(t), i = this.#e.length, a = he(e), o = a >= 0 ? a : i + a, s = o < 0 || o >= i ? -1 : o;
		if (s === this.size || r && s === this.size - 1 || s === -1) return this.set(t, n), this;
		let c = this.size + +!r;
		a < 0 && o++;
		let l = [...this.#e], u, d = !1;
		for (let e = o; e < c; e++) if (o === e) {
			let i = l[e];
			l[e] === t && (i = l[e + 1]), r && this.delete(t), u = this.get(i), this.set(t, n);
		} else {
			!d && l[e - 1] === t && (d = !0);
			let n = l[d ? e : e - 1], r = u;
			u = this.get(n), this.delete(n), this.set(n, r);
		}
		return this;
	}
	with(t, n, r) {
		let i = new e(this);
		return i.insert(t, n, r), i;
	}
	before(e) {
		let t = this.#e.indexOf(e) - 1;
		if (!(t < 0)) return this.entryAt(t);
	}
	setBefore(e, t, n) {
		let r = this.#e.indexOf(e);
		return r === -1 ? this : this.insert(r, t, n);
	}
	after(e) {
		let t = this.#e.indexOf(e);
		if (t = t === -1 || t === this.size - 1 ? -1 : t + 1, t !== -1) return this.entryAt(t);
	}
	setAfter(e, t, n) {
		let r = this.#e.indexOf(e);
		return r === -1 ? this : this.insert(r + 1, t, n);
	}
	first() {
		return this.entryAt(0);
	}
	last() {
		return this.entryAt(-1);
	}
	clear() {
		return this.#e = [], super.clear();
	}
	delete(e) {
		let t = super.delete(e);
		return t && this.#e.splice(this.#e.indexOf(e), 1), t;
	}
	deleteAt(e) {
		let t = this.keyAt(e);
		return t !== void 0 && this.delete(t);
	}
	at(e) {
		let t = pe(this.#e, e);
		if (t !== void 0) return this.get(t);
	}
	entryAt(e) {
		let t = pe(this.#e, e);
		if (t !== void 0) return [t, this.get(t)];
	}
	indexOf(e) {
		return this.#e.indexOf(e);
	}
	keyAt(e) {
		return pe(this.#e, e);
	}
	from(e, t) {
		let n = this.indexOf(e);
		if (n === -1) return;
		let r = n + t;
		return r < 0 && (r = 0), r >= this.size && (r = this.size - 1), this.at(r);
	}
	keyFrom(e, t) {
		let n = this.indexOf(e);
		if (n === -1) return;
		let r = n + t;
		return r < 0 && (r = 0), r >= this.size && (r = this.size - 1), this.keyAt(r);
	}
	find(e, t) {
		let n = 0;
		for (let r of this) {
			if (Reflect.apply(e, t, [
				r,
				n,
				this
			])) return r;
			n++;
		}
	}
	findIndex(e, t) {
		let n = 0;
		for (let r of this) {
			if (Reflect.apply(e, t, [
				r,
				n,
				this
			])) return n;
			n++;
		}
		return -1;
	}
	filter(t, n) {
		let r = [], i = 0;
		for (let e of this) Reflect.apply(t, n, [
			e,
			i,
			this
		]) && r.push(e), i++;
		return new e(r);
	}
	map(t, n) {
		let r = [], i = 0;
		for (let e of this) r.push([e[0], Reflect.apply(t, n, [
			e,
			i,
			this
		])]), i++;
		return new e(r);
	}
	reduce(...e) {
		let [t, n] = e, r = 0, i = n ?? this.at(0);
		for (let n of this) i = r === 0 && e.length === 1 ? n : Reflect.apply(t, this, [
			i,
			n,
			r,
			this
		]), r++;
		return i;
	}
	reduceRight(...e) {
		let [t, n] = e, r = n ?? this.at(-1);
		for (let n = this.size - 1; n >= 0; n--) {
			let i = this.at(n);
			r = n === this.size - 1 && e.length === 1 ? i : Reflect.apply(t, this, [
				r,
				i,
				n,
				this
			]);
		}
		return r;
	}
	toSorted(t) {
		let n = [...this.entries()].sort(t);
		return new e(n);
	}
	toReversed() {
		let t = new e();
		for (let e = this.size - 1; e >= 0; e--) {
			let n = this.keyAt(e), r = this.get(n);
			t.set(n, r);
		}
		return t;
	}
	toSpliced(...t) {
		let n = [...this.entries()];
		return n.splice(...t), new e(n);
	}
	slice(t, n) {
		let r = new e(), i = this.size - 1;
		if (t === void 0) return r;
		t < 0 && (t += this.size), n !== void 0 && n > 0 && (i = n - 1);
		for (let e = t; e <= i; e++) {
			let t = this.keyAt(e), n = this.get(t);
			r.set(t, n);
		}
		return r;
	}
	every(e, t) {
		let n = 0;
		for (let r of this) {
			if (!Reflect.apply(e, t, [
				r,
				n,
				this
			])) return !1;
			n++;
		}
		return !0;
	}
	some(e, t) {
		let n = 0;
		for (let r of this) {
			if (Reflect.apply(e, t, [
				r,
				n,
				this
			])) return !0;
			n++;
		}
		return !1;
	}
};
function pe(e, t) {
	if ("at" in Array.prototype) return Array.prototype.at.call(e, t);
	let n = me(e, t);
	return n === -1 ? void 0 : e[n];
}
V(pe, "at");
function me(e, t) {
	let n = e.length, r = he(t), i = r >= 0 ? r : n + r;
	return i < 0 || i >= n ? -1 : i;
}
V(me, "toSafeIndex");
function he(e) {
	return e !== e || e === 0 ? 0 : Math.trunc(e);
}
V(he, "toSafeInteger");
// @__NO_SIDE_EFFECTS__
function ge(e) {
	let t = e + "CollectionProvider", [n, r] = /* @__PURE__ */ se(t), [a, o] = n(t, {
		collectionElement: null,
		collectionRef: { current: null },
		collectionRefObject: { current: null },
		itemMap: new fe(),
		setItemMap: /* @__PURE__ */ V(() => void 0, "setItemMap")
	}), s = /* @__PURE__ */ V(({ state: e, ...t }) => e ? /* @__PURE__ */ (0, v.jsx)(l, {
		...t,
		state: e
	}) : /* @__PURE__ */ (0, v.jsx)(c, { ...t }), "CollectionProvider");
	s.displayName = t;
	let c = /* @__PURE__ */ V((e) => {
		let t = _();
		return /* @__PURE__ */ (0, v.jsx)(l, {
			...e,
			state: t
		});
	}, "CollectionInit");
	c.displayName = t + "Init";
	let l = /* @__PURE__ */ V((e) => {
		let { scope: t, children: n, state: r } = e, o = i.useRef(null), [s, c] = i.useState(null), l = h(o, c), [u, d] = r;
		return i.useEffect(() => {
			if (!s) return;
			let e = be(() => {});
			return e.observe(s, {
				childList: !0,
				subtree: !0
			}), () => {
				e.disconnect();
			};
		}, [s]), /* @__PURE__ */ (0, v.jsx)(a, {
			scope: t,
			itemMap: u,
			setItemMap: d,
			collectionRef: l,
			collectionRefObject: o,
			collectionElement: s,
			children: n
		});
	}, "CollectionProviderImpl");
	l.displayName = t + "Impl";
	let u = e + "CollectionSlot", d = /* @__PURE__ */ w(u), f = i.forwardRef((e, t) => {
		let { scope: n, children: r } = e, i = h(t, o(u, n).collectionRef);
		return /* @__PURE__ */ (0, v.jsx)(d, {
			ref: i,
			children: r
		});
	});
	f.displayName = u;
	let p = e + "CollectionItemSlot", m = /* @__PURE__ */ w(p), g = i.forwardRef((e, t) => {
		let { scope: n, children: r, ...a } = e, s = i.useRef(null), [c, l] = i.useState(null), u = h(t, s, l), { setItemMap: d } = o(p, n), f = i.useRef(a);
		_e(f.current, a) || (f.current = a);
		let g = f.current;
		return i.useEffect(() => {
			let e = g;
			return d((t) => c ? t.has(c) ? t.set(c, {
				...e,
				element: c
			}).toSorted(ye) : (t.set(c, {
				...e,
				element: c
			}), t.toSorted(ye)) : t), () => {
				d((e) => !c || !e.has(c) ? e : (e.delete(c), new fe(e)));
			};
		}, [
			c,
			g,
			d
		]), /* @__PURE__ */ (0, v.jsx)(m, {
			"data-radix-collection-item": "",
			ref: u,
			children: r
		});
	});
	g.displayName = p;
	function _() {
		return i.useState(new fe());
	}
	V(_, "useInitCollection");
	function y(t) {
		let { itemMap: n } = o(e + "CollectionConsumer", t);
		return n;
	}
	return V(y, "useCollection"), [{
		Provider: s,
		Slot: f,
		ItemSlot: g
	}, {
		createCollectionScope: r,
		useCollection: y,
		useInitCollection: _
	}];
}
V(ge, "createCollection");
function _e(e, t) {
	if (e === t) return !0;
	if (typeof e != "object" || typeof t != "object" || e == null || t == null) return !1;
	let n = Object.keys(e), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let r of n) if (!Object.prototype.hasOwnProperty.call(t, r) || e[r] !== t[r]) return !1;
	return !0;
}
V(_e, "shallowEqual");
function ve(e, t) {
	return !!(t.compareDocumentPosition(e) & Node.DOCUMENT_POSITION_PRECEDING);
}
V(ve, "isElementPreceding");
function ye(e, t) {
	return !e[1].element || !t[1].element ? 0 : ve(e[1].element, t[1].element) ? -1 : 1;
}
V(ye, "sortByDocumentPosition");
function be(e) {
	return new MutationObserver((t) => {
		for (let n of t) if (n.type === "childList") {
			e();
			return;
		}
	});
}
V(be, "getChildListObserver");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+primitive@1.1.7/node_modules/@radix-ui/primitive/dist/index.mjs
var xe = Object.defineProperty, Se = (e, t) => xe(e, "name", {
	value: t,
	configurable: !0
}), Ce = !!(typeof window < "u" && window.document && window.document.createElement);
function H(e, t, { checkForDefaultPrevented: n = !0 } = {}) {
	return /* @__PURE__ */ Se(function(r) {
		if (e?.(r), n === !1 || !r || !r.defaultPrevented) return t?.(r);
	}, "handleEvent");
}
Se(H, "composeEventHandlers");
function we(e) {
	if (!Ce) throw Error("Cannot access window outside of the DOM");
	return e?.ownerDocument?.defaultView ?? window;
}
Se(we, "getOwnerWindow");
function Te(e) {
	if (!Ce) throw Error("Cannot access document outside of the DOM");
	return e?.ownerDocument ?? document;
}
Se(Te, "getOwnerDocument");
function Ee(e, t = !1) {
	let { activeElement: n } = Te(e);
	if (!n?.nodeName) return null;
	if (De(n) && n.contentDocument) return Ee(n.contentDocument.body, t);
	if (t) {
		let e = n.getAttribute("aria-activedescendant");
		if (e) {
			let t = Te(n).getElementById(e);
			if (t) return t;
		}
	}
	return n;
}
Se(Ee, "getActiveElement");
function De(e) {
	return e.tagName === "IFRAME";
}
Se(De, "isFrame");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-use-layout-effect@1.1.3_@types+react@19.2.17_react@19.2.8/node_modules/@radix-ui/react-use-layout-effect/dist/index.mjs
var Oe = globalThis?.document ? i.useLayoutEffect : () => {}, ke = Object.defineProperty, Ae = (e, t) => ke(e, "name", {
	value: t,
	configurable: !0
}), je = i.useEffectEvent, Me = i.useInsertionEffect;
function Ne(e) {
	if (typeof je == "function") return je(e);
	let t = i.useRef(() => {
		throw Error("Cannot call an event handler while rendering.");
	});
	return typeof Me == "function" ? Me(() => {
		t.current = e;
	}) : Oe(() => {
		t.current = e;
	}), i.useMemo(() => ((...e) => t.current?.(...e)), []);
}
Ae(Ne, "useEffectEvent");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-use-controllable-state@1.2.5_@types+react@19.2.17_react@19.2.8/node_modules/@radix-ui/react-use-controllable-state/dist/index.mjs
var Pe = Object.defineProperty, Fe = (e, t) => Pe(e, "name", {
	value: t,
	configurable: !0
}), Ie = i.useInsertionEffect || Oe;
function Le({ prop: e, defaultProp: t, onChange: n = /* @__PURE__ */ Fe(() => {}, "onChange"), caller: r }) {
	let [a, o, s] = Re({
		defaultProp: t,
		onChange: n
	}), c = e !== void 0;
	return [c ? e : a, i.useCallback((t) => {
		if (c) {
			let n = ze(t) ? t(e) : t;
			n !== e && s.current?.(n);
		} else o(t);
	}, [
		c,
		e,
		o,
		s
	])];
}
Fe(Le, "useControllableState");
function Re({ defaultProp: e, onChange: t }) {
	let [n, r] = i.useState(e), a = i.useRef(n), o = i.useRef(t);
	return Ie(() => {
		o.current = t;
	}, [t]), i.useEffect(() => {
		a.current !== n && (o.current?.(n), a.current = n);
	}, [n, a]), [
		n,
		r,
		o
	];
}
Fe(Re, "useUncontrolledState");
function ze(e) {
	return typeof e == "function";
}
Fe(ze, "isFunction");
var Be = Symbol("RADIX:SYNC_STATE");
function Ve(e, t, n, r) {
	let { prop: a, defaultProp: o, onChange: s, caller: c } = t, l = a !== void 0, u = Ne(s), d = [{
		...n,
		state: o
	}];
	r && d.push(r);
	let [f, p] = i.useReducer((t, n) => {
		if (n.type === Be) return {
			...t,
			state: n.state
		};
		let r = e(t, n);
		return l && !Object.is(r.state, t.state) && u(r.state), r;
	}, ...d), m = f.state, h = i.useRef(m);
	i.useEffect(() => {
		h.current !== m && (h.current = m, l || u(m));
	}, [
		m,
		h,
		l
	]);
	let g = i.useMemo(() => a === void 0 ? f : {
		...f,
		state: a
	}, [f, a]);
	return i.useEffect(() => {
		l && !Object.is(a, f.state) && p({
			type: Be,
			state: a
		});
	}, [
		a,
		f.state,
		l
	]), [g, p];
}
Fe(Ve, "useControllableStateReducer");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-presence@1.1.9_@types+react-dom@19.2.3_@types+react@19.2.17__@types+rea_72e6ea704280437516187724bdaec8bd/node_modules/@radix-ui/react-presence/dist/index.mjs
var He = Object.defineProperty, Ue = (e, t) => He(e, "name", {
	value: t,
	configurable: !0
});
function We(e, t) {
	return i.useReducer((e, n) => t[e][n] ?? e, e);
}
Ue(We, "useStateMachine");
var Ge = /* @__PURE__ */ Ue((e) => {
	let { present: t, children: n } = e, r = Ke(t), a = typeof n == "function" ? n({ present: r.isPresent }) : i.Children.only(n), o = qe(r.ref, W(a));
	return typeof n == "function" || r.isPresent ? i.cloneElement(a, { ref: o }) : null;
}, "Presence");
function Ke(e) {
	let [t, n] = i.useState(), r = i.useRef(null), a = i.useRef(e), o = i.useRef("none"), s = i.useRef(void 0), [c, l] = We(e ? "mounted" : "unmounted", {
		mounted: {
			UNMOUNT: "unmounted",
			ANIMATION_OUT: "unmountSuspended"
		},
		unmountSuspended: {
			MOUNT: "mounted",
			ANIMATION_END: "unmounted"
		},
		unmounted: { MOUNT: "mounted" }
	});
	return i.useEffect(() => {
		c === "mounted" ? (o.current = s.current ?? Je(r.current), s.current = void 0) : o.current = "none";
	}, [c]), Oe(() => {
		let t = r.current, n = a.current;
		if (n !== e) {
			let r = o.current, i = Je(t);
			e ? (s.current = i, l("MOUNT")) : i === "none" || t?.display === "none" ? l("UNMOUNT") : l(n && r !== i ? "ANIMATION_OUT" : "UNMOUNT"), a.current = e;
		}
	}, [e, l]), Oe(() => {
		if (t) {
			let e, n = t.ownerDocument.defaultView ?? window, i = /* @__PURE__ */ Ue((i) => {
				let o = Je(r.current).includes(CSS.escape(i.animationName));
				if (i.target === t && o && (l("ANIMATION_END"), !a.current)) {
					let r = t.style.animationFillMode;
					t.style.animationFillMode = "forwards", e = n.setTimeout(() => {
						t.style.animationFillMode === "forwards" && (t.style.animationFillMode = r);
					});
				}
			}, "handleAnimationEnd"), s = /* @__PURE__ */ Ue((e) => {
				e.target === t && (o.current = Je(r.current));
			}, "handleAnimationStart");
			return t.addEventListener("animationstart", s), t.addEventListener("animationcancel", i), t.addEventListener("animationend", i), () => {
				n.clearTimeout(e), t.removeEventListener("animationstart", s), t.removeEventListener("animationcancel", i), t.removeEventListener("animationend", i);
			};
		} else l("ANIMATION_END");
	}, [t, l]), {
		isPresent: ["mounted", "unmountSuspended"].includes(c),
		ref: i.useCallback((e) => {
			if (e) {
				let t = getComputedStyle(e);
				r.current = t, s.current = Je(t);
			} else r.current = null;
			n(e);
		}, [])
	};
}
Ue(Ke, "usePresence");
function U(e, t) {
	if (typeof e == "function") return e(t);
	e != null && (e.current = t);
}
Ue(U, "setRef");
function qe(...e) {
	let t = i.useRef(e);
	return t.current = e, i.useCallback((e) => {
		let n = t.current, r = !1, i = n.map((t) => {
			let n = U(t, e);
			return !r && typeof n == "function" && (r = !0), n;
		});
		if (r) return () => {
			for (let e = 0; e < i.length; e++) {
				let t = i[e];
				typeof t == "function" ? t() : U(n[e], null);
			}
		};
	}, []);
}
Ue(qe, "useStableComposedRefs");
function Je(e) {
	return e?.animationName || "none";
}
Ue(Je, "getAnimationName");
function W(e) {
	let t = Object.getOwnPropertyDescriptor(e.props, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning;
	return n ? e.ref : (t = Object.getOwnPropertyDescriptor(e, "ref")?.get, n = t && "isReactWarning" in t && t.isReactWarning, n ? e.props.ref : e.props.ref || e.ref);
}
Ue(W, "getElementRef");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-id@1.1.3_@types+react@19.2.17_react@19.2.8/node_modules/@radix-ui/react-id/dist/index.mjs
var Ye = Object.defineProperty, Xe = (e, t) => Ye(e, "name", {
	value: t,
	configurable: !0
}), Ze = i.useId || (() => void 0), G = 0;
function Qe(e) {
	let [t, n] = i.useState(Ze());
	return Oe(() => {
		e || n((e) => e ?? String(G++));
	}, [e]), e || (t ? `radix-${t}` : "");
}
Xe(Qe, "useId");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-direction@1.1.3_@types+react@19.2.17_react@19.2.8/node_modules/@radix-ui/react-direction/dist/index.mjs
var $e = Object.defineProperty, et = (e, t) => $e(e, "name", {
	value: t,
	configurable: !0
}), tt = i.createContext(void 0);
function K(e) {
	let t = i.useContext(tt);
	return e || t || "ltr";
}
et(K, "useDirection");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-use-callback-ref@1.1.3_@types+react@19.2.17_react@19.2.8/node_modules/@radix-ui/react-use-callback-ref/dist/index.mjs
var nt = Object.defineProperty, rt = (e, t) => nt(e, "name", {
	value: t,
	configurable: !0
});
function it(e) {
	let t = i.useRef(e);
	return i.useEffect(() => {
		t.current = e;
	}), i.useMemo(() => ((...e) => t.current?.(...e)), []);
}
rt(it, "useCallbackRef");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-dismissable-layer@1.1.17_@types+react-dom@19.2.3_@types+react@19.2.17___5c8f3e6e76ce47c058351a084b46994d/node_modules/@radix-ui/react-dismissable-layer/dist/index.mjs
var at = Object.defineProperty, ot = (e, t) => at(e, "name", {
	value: t,
	configurable: !0
}), st = "dismissableLayer.update", ct = "dismissableLayer.pointerDownOutside", lt = "dismissableLayer.focusOutside", ut, dt = i.createContext({
	layers: /* @__PURE__ */ new Set(),
	layersWithOutsidePointerEventsDisabled: /* @__PURE__ */ new Set(),
	branches: /* @__PURE__ */ new Set(),
	dismissableSurfaces: /* @__PURE__ */ new Set()
}), ft = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ ot(function(e, t) {
	let { disableOutsidePointerEvents: n = !1, deferPointerDownOutside: r = !1, onEscapeKeyDown: a, onPointerDownOutside: o, onFocusOutside: s, onInteractOutside: c, onDismiss: l, ...u } = e, d = i.useContext(dt), [f, p] = i.useState(null), m = f?.ownerDocument ?? globalThis?.document, [, g] = i.useState({}), _ = h(t, p), y = Array.from(d.layers), [b] = [...d.layersWithOutsidePointerEventsDisabled].slice(-1), x = b ? y.indexOf(b) : -1, S = f ? y.indexOf(f) : -1, C = d.layersWithOutsidePointerEventsDisabled.size > 0, w = S >= x, T = i.useRef(!1), E = gt((e) => {
		o?.(e), c?.(e), e.defaultPrevented || l?.();
	}, {
		ownerDocument: m,
		deferPointerDownOutside: r,
		isDeferredPointerDownOutsideRef: T,
		dismissableSurfaces: d.dismissableSurfaces,
		shouldHandlePointerDownOutside: i.useCallback((e) => {
			if (!(e instanceof Node)) return !1;
			let t = [...d.branches].some((t) => t.contains(e));
			return w && !t;
		}, [d.branches, w])
	}), D = _t((e) => {
		if (r && T.current) return;
		let t = e.target;
		[...d.branches].some((e) => e.contains(t)) || (s?.(e), c?.(e), e.defaultPrevented || l?.());
	}, m), O = f ? S === y.length - 1 : !1, k = it((e) => {
		e.key === "Escape" && (a?.(e), !e.defaultPrevented && l && (e.preventDefault(), l()));
	});
	return i.useEffect(() => {
		if (O) return m.addEventListener("keydown", k, { capture: !0 }), () => m.removeEventListener("keydown", k, { capture: !0 });
	}, [
		m,
		O,
		k
	]), i.useEffect(() => {
		if (f) return n && (d.layersWithOutsidePointerEventsDisabled.size === 0 && (ut = m.body.style.pointerEvents, m.body.style.pointerEvents = "none"), d.layersWithOutsidePointerEventsDisabled.add(f)), d.layers.add(f), vt(), () => {
			n && (d.layersWithOutsidePointerEventsDisabled.delete(f), d.layersWithOutsidePointerEventsDisabled.size === 0 && (m.body.style.pointerEvents = ut));
		};
	}, [
		f,
		m,
		n,
		d
	]), i.useEffect(() => () => {
		f && (d.layers.delete(f), d.layersWithOutsidePointerEventsDisabled.delete(f), vt());
	}, [f, d]), i.useEffect(() => {
		let e = /* @__PURE__ */ ot(() => g({}), "handleUpdate");
		return document.addEventListener(st, e), () => document.removeEventListener(st, e);
	}, []), /* @__PURE__ */ (0, v.jsx)(I.div, {
		...u,
		ref: _,
		style: {
			pointerEvents: C ? w ? "auto" : "none" : void 0,
			...e.style
		},
		onFocusCapture: H(e.onFocusCapture, D.onFocusCapture),
		onBlurCapture: H(e.onBlurCapture, D.onBlurCapture),
		onPointerDownCapture: H(e.onPointerDownCapture, E.onPointerDownCapture)
	});
}, "DismissableLayer")), pt = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ ot(function(e, t) {
	let n = i.useContext(dt), r = i.useRef(null), a = h(t, r);
	return i.useEffect(() => {
		let e = r.current;
		if (e) return n.branches.add(e), () => {
			n.branches.delete(e);
		};
	}, [n.branches]), /* @__PURE__ */ (0, v.jsx)(I.div, {
		...e,
		ref: a
	});
}, "DismissableLayerBranch"));
function mt() {
	let e = i.useContext(dt), [t, n] = i.useState(null);
	return i.useEffect(() => {
		if (t) return e.dismissableSurfaces.add(t), () => {
			e.dismissableSurfaces.delete(t);
		};
	}, [t, e.dismissableSurfaces]), n;
}
ot(mt, "useDismissableLayerSurface");
var ht = /* @__PURE__ */ ot(() => !0, "IS_TRUE");
function gt(e, t) {
	let { ownerDocument: n = globalThis?.document, deferPointerDownOutside: r = !1, isDeferredPointerDownOutsideRef: a, dismissableSurfaces: o, shouldHandlePointerDownOutside: s = ht } = t, c = it(e), l = i.useRef(!1), u = i.useRef(!1), d = i.useRef(/* @__PURE__ */ new Map()), f = i.useRef(() => {});
	return i.useEffect(() => {
		function e() {
			u.current = !1, a.current = !1, d.current.clear();
		}
		ot(e, "resetOutsideInteraction");
		function t() {
			return Array.from(d.current.values()).some(Boolean);
		}
		ot(t, "isOutsideInteractionIntercepted");
		function i(e) {
			if (!u.current) return;
			let t = e.target;
			t instanceof Node && [...o].some((e) => e.contains(t)) || d.current.set(e.type, !0), e.type === "click" && window.setTimeout(() => {
				u.current && f.current();
			}, 0);
		}
		ot(i, "handleInteractionCapture");
		function p(e) {
			u.current && d.current.set(e.type, !1);
		}
		ot(p, "handleInteractionBubble");
		let m = /* @__PURE__ */ ot((i) => {
			if (i.target && !l.current) {
				let o = function() {
					n.removeEventListener("click", f.current);
					let r = t();
					e(), r || yt(ct, c, p, { discrete: !0 });
				};
				if (ot(o, "handleAndDispatchPointerDownOutsideEvent"), !s(i.target)) {
					n.removeEventListener("click", f.current), e(), l.current = !1;
					return;
				}
				let p = { originalEvent: i };
				u.current = !0, a.current = r && i.button === 0, d.current.clear(), !r || i.button !== 0 ? o() : (n.removeEventListener("click", f.current), f.current = o, n.addEventListener("click", f.current, { once: !0 }));
			} else n.removeEventListener("click", f.current), e();
			l.current = !1;
		}, "handlePointerDown"), h = [
			"pointerup",
			"mousedown",
			"mouseup",
			"touchstart",
			"touchend",
			"click"
		];
		for (let e of h) n.addEventListener(e, i, !0), n.addEventListener(e, p);
		let g = window.setTimeout(() => {
			n.addEventListener("pointerdown", m);
		}, 0);
		return () => {
			window.clearTimeout(g), n.removeEventListener("pointerdown", m), n.removeEventListener("click", f.current);
			for (let e of h) n.removeEventListener(e, i, !0), n.removeEventListener(e, p);
		};
	}, [
		n,
		c,
		r,
		a,
		o,
		s
	]), { onPointerDownCapture: /* @__PURE__ */ ot(() => l.current = !0, "onPointerDownCapture") };
}
ot(gt, "usePointerDownOutside");
function _t(e, t = globalThis?.document) {
	let n = it(e), r = i.useRef(!1);
	return i.useEffect(() => {
		let e = /* @__PURE__ */ ot((e) => {
			e.target && !r.current && yt(lt, n, { originalEvent: e }, { discrete: !1 });
		}, "handleFocus");
		return t.addEventListener("focusin", e), () => t.removeEventListener("focusin", e);
	}, [t, n]), {
		onFocusCapture: /* @__PURE__ */ ot(() => r.current = !0, "onFocusCapture"),
		onBlurCapture: /* @__PURE__ */ ot(() => r.current = !1, "onBlurCapture")
	};
}
ot(_t, "useFocusOutside");
function vt() {
	let e = new CustomEvent(st);
	document.dispatchEvent(e);
}
ot(vt, "dispatchUpdate");
function yt(e, t, n, { discrete: r }) {
	let i = n.originalEvent.target, a = new CustomEvent(e, {
		bubbles: !1,
		cancelable: !0,
		detail: n
	});
	t && i.addEventListener(e, t, { once: !0 }), r ? re(i, a) : i.dispatchEvent(a);
}
ot(yt, "handleAndDispatchCustomEvent");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-focus-scope@1.1.14_@types+react-dom@19.2.3_@types+react@19.2.17__@types_64c0dd537bfd5c932deab82f76993003/node_modules/@radix-ui/react-focus-scope/dist/index.mjs
var bt = Object.defineProperty, xt = (e, t) => bt(e, "name", {
	value: t,
	configurable: !0
}), St = "focusScope.autoFocusOnMount", Ct = "focusScope.autoFocusOnUnmount", wt = {
	bubbles: !1,
	cancelable: !0
}, Tt = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ xt(function(e, t) {
	let { loop: n = !1, trapped: r = !1, onMountAutoFocus: a, onUnmountAutoFocus: o, ...s } = e, [c, l] = i.useState(null), u = it(a), d = it(o), f = i.useRef(null), p = h(t, l), m = i.useRef({
		paused: !1,
		pause() {
			this.paused = !0;
		},
		resume() {
			this.paused = !1;
		}
	}).current;
	i.useEffect(() => {
		if (r) {
			let e = function(e) {
				if (m.paused || !c) return;
				let t = e.target;
				c.contains(t) ? f.current = t : Mt(f.current, { select: !0 });
			}, t = function(e) {
				if (m.paused || !c) return;
				let t = e.relatedTarget;
				t !== null && (c.contains(t) || Mt(f.current, { select: !0 }));
			}, n = function(e) {
				if (document.activeElement === document.body) for (let t of e) t.removedNodes.length > 0 && Mt(c);
			};
			xt(e, "handleFocusIn"), xt(t, "handleFocusOut"), xt(n, "handleMutations"), document.addEventListener("focusin", e), document.addEventListener("focusout", t);
			let r = new MutationObserver(n);
			return c && r.observe(c, {
				childList: !0,
				subtree: !0
			}), () => {
				document.removeEventListener("focusin", e), document.removeEventListener("focusout", t), r.disconnect();
			};
		}
	}, [
		r,
		c,
		m.paused
	]), i.useEffect(() => {
		if (c) {
			Nt.add(m);
			let e = document.activeElement;
			if (!c.contains(e)) {
				let t = new CustomEvent(St, wt);
				c.addEventListener(St, u), c.dispatchEvent(t), t.defaultPrevented || (Et(It(Ot(c)), { select: !0 }), document.activeElement === e && Mt(c));
			}
			return () => {
				c.removeEventListener(St, u), setTimeout(() => {
					let t = new CustomEvent(Ct, wt);
					c.addEventListener(Ct, d), c.dispatchEvent(t), t.defaultPrevented || Mt(e ?? document.body, { select: !0 }), c.removeEventListener(Ct, d), Nt.remove(m);
				}, 0);
			};
		}
	}, [
		c,
		u,
		d,
		m
	]);
	let g = i.useCallback((e) => {
		if (!n && !r || m.paused) return;
		let t = e.key === "Tab" && !e.altKey && !e.ctrlKey && !e.metaKey, i = document.activeElement;
		if (t && i) {
			let t = e.currentTarget, [r, a] = Dt(t);
			r && a ? !e.shiftKey && i === a ? (e.preventDefault(), n && Mt(r, { select: !0 })) : e.shiftKey && i === r && (e.preventDefault(), n && Mt(a, { select: !0 })) : i === t && e.preventDefault();
		}
	}, [
		n,
		r,
		m.paused
	]);
	return /* @__PURE__ */ (0, v.jsx)(I.div, {
		tabIndex: -1,
		...s,
		ref: p,
		onKeyDown: g
	});
}, "FocusScope"));
function Et(e, { select: t = !1 } = {}) {
	let n = document.activeElement;
	for (let r of e) if (Mt(r, { select: t }), document.activeElement !== n) return;
}
xt(Et, "focusFirst");
function Dt(e) {
	let t = Ot(e);
	return [kt(t, e), kt(t.reverse(), e)];
}
xt(Dt, "getTabbableEdges");
function Ot(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: /* @__PURE__ */ xt((e) => {
		let t = e.tagName === "INPUT" && e.type === "hidden";
		return e.disabled || e.hidden || t ? NodeFilter.FILTER_SKIP : e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
	}, "acceptNode") });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
xt(Ot, "getTabbableCandidates");
function kt(e, t) {
	let n = typeof t.checkVisibility == "function" && t.checkVisibility({ checkVisibilityCSS: !0 });
	for (let r of e) if (!(n ? !r.checkVisibility({ checkVisibilityCSS: !0 }) : At(r, { upTo: t }))) return r;
}
xt(kt, "findVisible");
function At(e, { upTo: t }) {
	if (getComputedStyle(e).visibility === "hidden") return !0;
	for (; e;) {
		if (t !== void 0 && e === t) return !1;
		if (getComputedStyle(e).display === "none") return !0;
		e = e.parentElement;
	}
	return !1;
}
xt(At, "isHidden");
function jt(e) {
	return e instanceof HTMLInputElement && "select" in e;
}
xt(jt, "isSelectableInput");
function Mt(e, { select: t = !1 } = {}) {
	if (e && e.focus) {
		let n = document.activeElement;
		e.focus({ preventScroll: !0 }), e !== n && jt(e) && t && e.select();
	}
}
xt(Mt, "focus");
var Nt = Pt();
function Pt() {
	let e = [];
	return {
		add(t) {
			let n = e[0];
			t !== n && n?.pause(), e = Ft(e, t), e.unshift(t);
		},
		remove(t) {
			e = Ft(e, t), e[0]?.resume();
		}
	};
}
xt(Pt, "createFocusScopesStack");
function Ft(e, t) {
	let n = [...e], r = n.indexOf(t);
	return r !== -1 && n.splice(r, 1), n;
}
xt(Ft, "arrayRemove");
function It(e) {
	return e.filter((e) => e.tagName !== "A");
}
xt(It, "removeLinks");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-portal@1.1.15_@types+react-dom@19.2.3_@types+react@19.2.17__@types+reac_835fdb50e921ab143bf8543839f816a2/node_modules/@radix-ui/react-portal/dist/index.mjs
var Lt = Object.defineProperty, Rt = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ ((e, t) => Lt(e, "name", {
	value: t,
	configurable: !0
}))(function(e, t) {
	let { container: n, ...r } = e, [a, o] = i.useState(!1);
	Oe(() => o(!0), []);
	let s = n || a && globalThis?.document?.body;
	return s ? _.createPortal(/* @__PURE__ */ (0, v.jsx)(I.div, {
		...r,
		ref: t
	}), s) : null;
}, "Portal")), zt = Object.defineProperty, Bt = (e, t) => zt(e, "name", {
	value: t,
	configurable: !0
}), Vt = 0, Ht = null;
function Ut(e) {
	return Wt(), e.children;
}
Bt(Ut, "FocusGuards");
function Wt() {
	i.useEffect(() => {
		Ht ||= {
			start: Gt(),
			end: Gt()
		};
		let { start: e, end: t } = Ht;
		return document.body.firstElementChild !== e && document.body.insertAdjacentElement("afterbegin", e), document.body.lastElementChild !== t && document.body.insertAdjacentElement("beforeend", t), Vt++, () => {
			Vt === 1 && (Ht?.start.remove(), Ht?.end.remove(), Ht = null), Vt = Math.max(0, Vt - 1);
		};
	}, []);
}
Bt(Wt, "useFocusGuards");
function Gt() {
	let e = document.createElement("span");
	return e.setAttribute("data-radix-focus-guard", ""), e.tabIndex = 0, e.style.outline = "none", e.style.opacity = "0", e.style.position = "fixed", e.style.pointerEvents = "none", e;
}
Bt(Gt, "createFocusGuard");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/node_modules/.pnpm/tslib@2.6.2/node_modules/tslib/tslib.es6.mjs
var Kt = function() {
	return Kt = Object.assign || function(e) {
		for (var t, n = 1, r = arguments.length; n < r; n++) for (var i in t = arguments[n], t) Object.prototype.hasOwnProperty.call(t, i) && (e[i] = t[i]);
		return e;
	}, Kt.apply(this, arguments);
};
function qt(e, t) {
	var n = {};
	for (var r in e) Object.prototype.hasOwnProperty.call(e, r) && t.indexOf(r) < 0 && (n[r] = e[r]);
	if (e != null && typeof Object.getOwnPropertySymbols == "function") for (var i = 0, r = Object.getOwnPropertySymbols(e); i < r.length; i++) t.indexOf(r[i]) < 0 && Object.prototype.propertyIsEnumerable.call(e, r[i]) && (n[r[i]] = e[r[i]]);
	return n;
}
function Jt(e, t, n) {
	if (n || arguments.length === 2) for (var r = 0, i = t.length, a; r < i; r++) (a || !(r in t)) && (a ||= Array.prototype.slice.call(t, 0, r), a[r] = t[r]);
	return e.concat(a || Array.prototype.slice.call(t));
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/react-remove-scroll-bar@2.3.8_@types+react@19.2.17_react@19.2.8/node_modules/react-remove-scroll-bar/dist/es2015/constants.js
var Yt = "right-scroll-bar-position", Xt = "width-before-scroll-bar", Zt = "with-scroll-bars-hidden", Qt = "--removed-body-scroll-bar-size";
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@19.2.17_react@19.2.8/node_modules/use-callback-ref/dist/es2015/assignRef.js
function $t(e, t) {
	return typeof e == "function" ? e(t) : e && (e.current = t), e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@19.2.17_react@19.2.8/node_modules/use-callback-ref/dist/es2015/useRef.js
function en(e, t) {
	var n = (0, i.useState)(function() {
		return {
			value: e,
			callback: t,
			facade: {
				get current() {
					return n.value;
				},
				set current(e) {
					var t = n.value;
					t !== e && (n.value = e, n.callback(e, t));
				}
			}
		};
	})[0];
	return n.callback = t, n.facade;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/use-callback-ref@1.3.3_@types+react@19.2.17_react@19.2.8/node_modules/use-callback-ref/dist/es2015/useMergeRef.js
var tn = typeof window < "u" ? i.useLayoutEffect : i.useEffect, nn = /* @__PURE__ */ new WeakMap();
function rn(e, t) {
	var n = en(t || null, function(t) {
		return e.forEach(function(e) {
			return $t(e, t);
		});
	});
	return tn(function() {
		var t = nn.get(n);
		if (t) {
			var r = new Set(t), i = new Set(e), a = n.current;
			r.forEach(function(e) {
				i.has(e) || $t(e, null);
			}), i.forEach(function(e) {
				r.has(e) || $t(e, a);
			});
		}
		nn.set(n, e);
	}, [e]), n;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/use-sidecar@1.1.3_@types+react@19.2.17_react@19.2.8/node_modules/use-sidecar/dist/es2015/medium.js
function an(e) {
	return e;
}
function on(e, t) {
	t === void 0 && (t = an);
	var n = [], r = !1;
	return {
		read: function() {
			if (r) throw Error("Sidecar: could not `read` from an `assigned` medium. `read` could be used only with `useMedium`.");
			return n.length ? n[n.length - 1] : e;
		},
		useMedium: function(e) {
			var i = t(e, r);
			return n.push(i), function() {
				n = n.filter(function(e) {
					return e !== i;
				});
			};
		},
		assignSyncMedium: function(e) {
			for (r = !0; n.length;) {
				var t = n;
				n = [], t.forEach(e);
			}
			n = {
				push: function(t) {
					return e(t);
				},
				filter: function() {
					return n;
				}
			};
		},
		assignMedium: function(e) {
			r = !0;
			var t = [];
			if (n.length) {
				var i = n;
				n = [], i.forEach(e), t = n;
			}
			var a = function() {
				var n = t;
				t = [], n.forEach(e);
			}, o = function() {
				return Promise.resolve().then(a);
			};
			o(), n = {
				push: function(e) {
					t.push(e), o();
				},
				filter: function(e) {
					return t = t.filter(e), n;
				}
			};
		}
	};
}
function sn(e) {
	e === void 0 && (e = {});
	var t = on(null);
	return t.options = Kt({
		async: !0,
		ssr: !1
	}, e), t;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/use-sidecar@1.1.3_@types+react@19.2.17_react@19.2.8/node_modules/use-sidecar/dist/es2015/exports.js
var cn = function(e) {
	var t = e.sideCar, n = qt(e, ["sideCar"]);
	if (!t) throw Error("Sidecar: please provide `sideCar` property to import the right car");
	var r = t.read();
	if (!r) throw Error("Sidecar medium not found");
	return i.createElement(r, Kt({}, n));
};
cn.isSideCarExport = !0;
function ln(e, t) {
	return e.useMedium(t), cn;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/react-remove-scroll@2.7.2_@types+react@19.2.17_react@19.2.8/node_modules/react-remove-scroll/dist/es2015/medium.js
var un = sn(), dn = function() {}, fn = i.forwardRef(function(e, t) {
	var n = i.useRef(null), r = i.useState({
		onScrollCapture: dn,
		onWheelCapture: dn,
		onTouchMoveCapture: dn
	}), a = r[0], o = r[1], s = e.forwardProps, c = e.children, l = e.className, u = e.removeScrollBar, d = e.enabled, f = e.shards, p = e.sideCar, m = e.noRelative, h = e.noIsolation, g = e.inert, _ = e.allowPinchZoom, v = e.as, y = v === void 0 ? "div" : v, b = e.gapMode, x = qt(e, [
		"forwardProps",
		"children",
		"className",
		"removeScrollBar",
		"enabled",
		"shards",
		"sideCar",
		"noRelative",
		"noIsolation",
		"inert",
		"allowPinchZoom",
		"as",
		"gapMode"
	]), S = p, C = rn([n, t]), w = Kt(Kt({}, x), a);
	return i.createElement(i.Fragment, null, d && i.createElement(S, {
		sideCar: un,
		removeScrollBar: u,
		shards: f,
		noRelative: m,
		noIsolation: h,
		inert: g,
		setCallbacks: o,
		allowPinchZoom: !!_,
		lockRef: n,
		gapMode: b
	}), s ? i.cloneElement(i.Children.only(c), Kt(Kt({}, w), { ref: C })) : i.createElement(y, Kt({}, w, {
		className: l,
		ref: C
	}), c));
});
fn.defaultProps = {
	enabled: !0,
	removeScrollBar: !0,
	inert: !1
}, fn.classNames = {
	fullWidth: Xt,
	zeroRight: Yt
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/get-nonce@1.0.1/node_modules/get-nonce/dist/es2015/index.js
var pn, mn = function() {
	if (pn) return pn;
	if (typeof __webpack_nonce__ < "u") return __webpack_nonce__;
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/react-style-singleton@2.2.3_@types+react@19.2.17_react@19.2.8/node_modules/react-style-singleton/dist/es2015/singleton.js
function hn() {
	if (!document) return null;
	var e = document.createElement("style");
	e.type = "text/css";
	var t = mn();
	return t && e.setAttribute("nonce", t), e;
}
function gn(e, t) {
	e.styleSheet ? e.styleSheet.cssText = t : e.appendChild(document.createTextNode(t));
}
function _n(e) {
	(document.head || document.getElementsByTagName("head")[0]).appendChild(e);
}
var vn = function() {
	var e = 0, t = null;
	return {
		add: function(n) {
			e == 0 && (t = hn()) && (gn(t, n), _n(t)), e++;
		},
		remove: function() {
			e--, !e && t && (t.parentNode && t.parentNode.removeChild(t), t = null);
		}
	};
}, yn = function() {
	var e = vn();
	return function(t, n) {
		i.useEffect(function() {
			return e.add(t), function() {
				e.remove();
			};
		}, [t && n]);
	};
}, bn = function() {
	var e = yn();
	return function(t) {
		var n = t.styles, r = t.dynamic;
		return e(n, r), null;
	};
}, xn = {
	left: 0,
	top: 0,
	right: 0,
	gap: 0
}, Sn = function(e) {
	return parseInt(e || "", 10) || 0;
}, Cn = function(e) {
	var t = window.getComputedStyle(document.body), n = t[e === "padding" ? "paddingLeft" : "marginLeft"], r = t[e === "padding" ? "paddingTop" : "marginTop"], i = t[e === "padding" ? "paddingRight" : "marginRight"];
	return [
		Sn(n),
		Sn(r),
		Sn(i)
	];
}, wn = function(e) {
	if (e === void 0 && (e = "margin"), typeof window > "u") return xn;
	var t = Cn(e), n = document.documentElement.clientWidth, r = window.innerWidth;
	return {
		left: t[0],
		top: t[1],
		right: t[2],
		gap: Math.max(0, r - n + t[2] - t[0])
	};
}, Tn = bn(), En = "data-scroll-locked", Dn = function(e, t, n, r) {
	var i = e.left, a = e.top, o = e.right, s = e.gap;
	return n === void 0 && (n = "margin"), `
  .${Zt} {
   overflow: hidden ${r};
   padding-right: ${s}px ${r};
  }
  body[${En}] {
    overflow: hidden ${r};
    overscroll-behavior: contain;
    ${[
		t && `position: relative ${r};`,
		n === "margin" && `
    padding-left: ${i}px;
    padding-top: ${a}px;
    padding-right: ${o}px;
    margin-left:0;
    margin-top:0;
    margin-right: ${s}px ${r};
    `,
		n === "padding" && `padding-right: ${s}px ${r};`
	].filter(Boolean).join("")}
  }
  
  .${Yt} {
    right: ${s}px ${r};
  }
  
  .${Xt} {
    margin-right: ${s}px ${r};
  }
  
  .${Yt} .${Yt} {
    right: 0 ${r};
  }
  
  .${Xt} .${Xt} {
    margin-right: 0 ${r};
  }
  
  body[${En}] {
    ${Qt}: ${s}px;
  }
`;
}, On = function() {
	var e = parseInt(document.body.getAttribute("data-scroll-locked") || "0", 10);
	return isFinite(e) ? e : 0;
}, kn = function() {
	i.useEffect(function() {
		return document.body.setAttribute(En, (On() + 1).toString()), function() {
			var e = On() - 1;
			e <= 0 ? document.body.removeAttribute(En) : document.body.setAttribute(En, e.toString());
		};
	}, []);
}, An = function(e) {
	var t = e.noRelative, n = e.noImportant, r = e.gapMode, a = r === void 0 ? "margin" : r;
	kn();
	var o = i.useMemo(function() {
		return wn(a);
	}, [a]);
	return i.createElement(Tn, { styles: Dn(o, !t, a, n ? "" : "!important") });
}, jn = !1;
if (typeof window < "u") try {
	var Mn = Object.defineProperty({}, "passive", { get: function() {
		return jn = !0, !0;
	} });
	window.addEventListener("test", Mn, Mn), window.removeEventListener("test", Mn, Mn);
} catch {
	jn = !1;
}
var Nn = jn ? { passive: !1 } : !1, Pn = function(e) {
	return e.tagName === "TEXTAREA";
}, Fn = function(e, t) {
	if (!(e instanceof Element)) return !1;
	var n = window.getComputedStyle(e);
	return n[t] !== "hidden" && !(n.overflowY === n.overflowX && !Pn(e) && n[t] === "visible");
}, In = function(e) {
	return Fn(e, "overflowY");
}, Ln = function(e) {
	return Fn(e, "overflowX");
}, Rn = function(e, t) {
	var n = t.ownerDocument, r = t;
	do {
		if (typeof ShadowRoot < "u" && r instanceof ShadowRoot && (r = r.host), Vn(e, r)) {
			var i = Hn(e, r);
			if (i[1] > i[2]) return !0;
		}
		r = r.parentNode;
	} while (r && r !== n.body);
	return !1;
}, zn = function(e) {
	return [
		e.scrollTop,
		e.scrollHeight,
		e.clientHeight
	];
}, Bn = function(e) {
	return [
		e.scrollLeft,
		e.scrollWidth,
		e.clientWidth
	];
}, Vn = function(e, t) {
	return e === "v" ? In(t) : Ln(t);
}, Hn = function(e, t) {
	return e === "v" ? zn(t) : Bn(t);
}, Un = function(e, t) {
	return e === "h" && t === "rtl" ? -1 : 1;
}, Wn = function(e, t, n, r, i) {
	var a = Un(e, window.getComputedStyle(t).direction), o = a * r, s = n.target, c = t.contains(s), l = !1, u = o > 0, d = 0, f = 0;
	do {
		if (!s) break;
		var p = Hn(e, s), m = p[0], h = p[1] - p[2] - a * m;
		(m || h) && Vn(e, s) && (d += h, f += m);
		var g = s.parentNode;
		s = g && g.nodeType === Node.DOCUMENT_FRAGMENT_NODE ? g.host : g;
	} while (!c && s !== document.body || c && (t.contains(s) || t === s));
	return (u && (i && Math.abs(d) < 1 || !i && o > d) || !u && (i && Math.abs(f) < 1 || !i && -o > f)) && (l = !0), l;
}, Gn = function(e) {
	return "changedTouches" in e ? [e.changedTouches[0].clientX, e.changedTouches[0].clientY] : [0, 0];
}, Kn = function(e) {
	return [e.deltaX, e.deltaY];
}, qn = function(e) {
	return e && "current" in e ? e.current : e;
}, Jn = function(e, t) {
	return e[0] === t[0] && e[1] === t[1];
}, Yn = function(e) {
	return `
  .block-interactivity-${e} {pointer-events: none;}
  .allow-interactivity-${e} {pointer-events: all;}
`;
}, Xn = 0, Zn = [];
function Qn(e) {
	var t = i.useRef([]), n = i.useRef([0, 0]), r = i.useRef(), a = i.useState(Xn++)[0], o = i.useState(bn)[0], s = i.useRef(e);
	i.useEffect(function() {
		s.current = e;
	}, [e]), i.useEffect(function() {
		if (e.inert) {
			document.body.classList.add(`block-interactivity-${a}`);
			var t = Jt([e.lockRef.current], (e.shards || []).map(qn), !0).filter(Boolean);
			return t.forEach(function(e) {
				return e.classList.add(`allow-interactivity-${a}`);
			}), function() {
				document.body.classList.remove(`block-interactivity-${a}`), t.forEach(function(e) {
					return e.classList.remove(`allow-interactivity-${a}`);
				});
			};
		}
	}, [
		e.inert,
		e.lockRef.current,
		e.shards
	]);
	var c = i.useCallback(function(e, t) {
		if ("touches" in e && e.touches.length === 2 || e.type === "wheel" && e.ctrlKey) return !s.current.allowPinchZoom;
		var i = Gn(e), a = n.current, o = "deltaX" in e ? e.deltaX : a[0] - i[0], c = "deltaY" in e ? e.deltaY : a[1] - i[1], l, u = e.target, d = Math.abs(o) > Math.abs(c) ? "h" : "v";
		if ("touches" in e && d === "h" && u.type === "range") return !1;
		var f = window.getSelection(), p = f && f.anchorNode;
		if (p && (p === u || p.contains(u))) return !1;
		var m = Rn(d, u);
		if (!m) return !0;
		if (m ? l = d : (l = d === "v" ? "h" : "v", m = Rn(d, u)), !m) return !1;
		if (!r.current && "changedTouches" in e && (o || c) && (r.current = l), !l) return !0;
		var h = r.current || l;
		return Wn(h, t, e, h === "h" ? o : c, !0);
	}, []), l = i.useCallback(function(e) {
		var n = e;
		if (!(!Zn.length || Zn[Zn.length - 1] !== o)) {
			var r = "deltaY" in n ? Kn(n) : Gn(n), i = t.current.filter(function(e) {
				return e.name === n.type && (e.target === n.target || n.target === e.shadowParent) && Jn(e.delta, r);
			})[0];
			if (i && i.should) {
				n.cancelable && n.preventDefault();
				return;
			}
			if (!i) {
				var a = (s.current.shards || []).map(qn).filter(Boolean).filter(function(e) {
					return e.contains(n.target);
				});
				(a.length > 0 ? c(n, a[0]) : !s.current.noIsolation) && n.cancelable && n.preventDefault();
			}
		}
	}, []), u = i.useCallback(function(e, n, r, i) {
		var a = {
			name: e,
			delta: n,
			target: r,
			should: i,
			shadowParent: $n(r)
		};
		t.current.push(a), setTimeout(function() {
			t.current = t.current.filter(function(e) {
				return e !== a;
			});
		}, 1);
	}, []), d = i.useCallback(function(e) {
		n.current = Gn(e), r.current = void 0;
	}, []), f = i.useCallback(function(t) {
		u(t.type, Kn(t), t.target, c(t, e.lockRef.current));
	}, []), p = i.useCallback(function(t) {
		u(t.type, Gn(t), t.target, c(t, e.lockRef.current));
	}, []);
	i.useEffect(function() {
		return Zn.push(o), e.setCallbacks({
			onScrollCapture: f,
			onWheelCapture: f,
			onTouchMoveCapture: p
		}), document.addEventListener("wheel", l, Nn), document.addEventListener("touchmove", l, Nn), document.addEventListener("touchstart", d, Nn), function() {
			Zn = Zn.filter(function(e) {
				return e !== o;
			}), document.removeEventListener("wheel", l, Nn), document.removeEventListener("touchmove", l, Nn), document.removeEventListener("touchstart", d, Nn);
		};
	}, []);
	var m = e.removeScrollBar, h = e.inert;
	return i.createElement(i.Fragment, null, h ? i.createElement(o, { styles: Yn(a) }) : null, m ? i.createElement(An, {
		noRelative: e.noRelative,
		gapMode: e.gapMode
	}) : null);
}
function $n(e) {
	for (var t = null; e !== null;) e instanceof ShadowRoot && (t = e.host, e = e.host), e = e.parentNode;
	return t;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/react-remove-scroll@2.7.2_@types+react@19.2.17_react@19.2.8/node_modules/react-remove-scroll/dist/es2015/sidecar.js
var er = ln(un, Qn), tr = i.forwardRef(function(e, t) {
	return i.createElement(fn, Kt({}, e, {
		ref: t,
		sideCar: er
	}));
});
tr.classNames = fn.classNames;
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/aria-hidden@1.2.6/node_modules/aria-hidden/dist/es2015/index.js
var nr = function(e) {
	return typeof document > "u" ? null : (Array.isArray(e) ? e[0] : e).ownerDocument.body;
}, rr = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), ar = {}, or = 0, sr = function(e) {
	return e && (e.host || sr(e.parentNode));
}, cr = function(e, t) {
	return t.map(function(t) {
		if (e.contains(t)) return t;
		var n = sr(t);
		return n && e.contains(n) ? n : (console.error("aria-hidden", t, "in not contained inside", e, ". Doing nothing"), null);
	}).filter(function(e) {
		return !!e;
	});
}, lr = function(e, t, n, r) {
	var i = cr(t, Array.isArray(e) ? e : [e]);
	ar[n] || (ar[n] = /* @__PURE__ */ new WeakMap());
	var a = ar[n], o = [], s = /* @__PURE__ */ new Set(), c = new Set(i), l = function(e) {
		!e || s.has(e) || (s.add(e), l(e.parentNode));
	};
	i.forEach(l);
	var u = function(e) {
		!e || c.has(e) || Array.prototype.forEach.call(e.children, function(e) {
			if (s.has(e)) u(e);
			else try {
				var t = e.getAttribute(r), i = t !== null && t !== "false", c = (rr.get(e) || 0) + 1, l = (a.get(e) || 0) + 1;
				rr.set(e, c), a.set(e, l), o.push(e), c === 1 && i && ir.set(e, !0), l === 1 && e.setAttribute(n, "true"), i || e.setAttribute(r, "true");
			} catch (t) {
				console.error("aria-hidden: cannot operate on ", e, t);
			}
		});
	};
	return u(t), s.clear(), or++, function() {
		o.forEach(function(e) {
			var t = rr.get(e) - 1, i = a.get(e) - 1;
			rr.set(e, t), a.set(e, i), t || (ir.has(e) || e.removeAttribute(r), ir.delete(e)), i || e.removeAttribute(n);
		}), or--, or || (rr = /* @__PURE__ */ new WeakMap(), rr = /* @__PURE__ */ new WeakMap(), ir = /* @__PURE__ */ new WeakMap(), ar = {});
	};
}, ur = function(e, t, n) {
	n === void 0 && (n = "data-aria-hidden");
	var r = Array.from(Array.isArray(e) ? e : [e]), i = t || nr(e);
	return i ? (r.push.apply(r, Array.from(i.querySelectorAll("[aria-live], script"))), lr(r, i, n, "aria-hidden")) : function() {
		return null;
	};
}, dr = Object.defineProperty, fr = (e, t) => dr(e, "name", {
	value: t,
	configurable: !0
}), pr = "Dialog", [mr, hr] = /* @__PURE__ */ se(pr), [gr, _r] = mr(pr), vr = /* @__PURE__ */ fr((e) => {
	let { __scopeDialog: t, children: n, open: r, defaultOpen: a, onOpenChange: o, modal: s = !0 } = e, c = i.useRef(null), l = i.useRef(null), [u, d] = Le({
		prop: r,
		defaultProp: a ?? !1,
		onChange: o,
		caller: pr
	}), [f, p] = i.useState(0), [m, h] = i.useState(0);
	return /* @__PURE__ */ (0, v.jsx)(gr, {
		scope: t,
		triggerRef: c,
		contentRef: l,
		contentId: Qe(),
		titleId: Qe(),
		descriptionId: Qe(),
		titlePresent: f > 0,
		descriptionPresent: m > 0,
		setTitleCount: p,
		setDescriptionCount: h,
		open: u,
		onOpenChange: d,
		onOpenToggle: i.useCallback(() => d((e) => !e), [d]),
		modal: s,
		children: n
	});
}, "Dialog"), yr = "DialogTrigger", br = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let { __scopeDialog: n, ...r } = e, i = _r(yr, n), a = h(t, i.triggerRef);
	return /* @__PURE__ */ (0, v.jsx)(I.button, {
		type: "button",
		"aria-haspopup": "dialog",
		"aria-expanded": i.open,
		"aria-controls": i.open ? i.contentId : void 0,
		"data-state": zr(i.open),
		...r,
		ref: a,
		onClick: H(e.onClick, i.onOpenToggle)
	});
}, "DialogTrigger")), xr = "DialogPortal", [Sr, Cr] = mr(xr, { forceMount: void 0 }), wr = /* @__PURE__ */ fr((e) => {
	let { __scopeDialog: t, forceMount: n, children: r, container: a } = e, o = _r(xr, t);
	return /* @__PURE__ */ (0, v.jsx)(Sr, {
		scope: t,
		forceMount: n,
		children: i.Children.map(r, (e) => /* @__PURE__ */ (0, v.jsx)(Ge, {
			present: n || o.open,
			children: /* @__PURE__ */ (0, v.jsx)(Rt, {
				asChild: !0,
				container: a,
				children: e
			})
		}))
	});
}, "DialogPortal"), Tr = "DialogOverlay", Er = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let n = Cr(Tr, e.__scopeDialog), { forceMount: r = n.forceMount, ...i } = e, a = _r(Tr, e.__scopeDialog);
	return a.modal ? /* @__PURE__ */ (0, v.jsx)(Ge, {
		present: r || a.open,
		children: /* @__PURE__ */ (0, v.jsx)(Or, {
			...i,
			ref: t
		})
	}) : null;
}, "DialogOverlay")), Dr = /* @__PURE__ */ w("DialogOverlay.RemoveScroll"), Or = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let { __scopeDialog: n, ...r } = e, i = _r(Tr, n), a = h(t, mt());
	return /* @__PURE__ */ (0, v.jsx)(tr, {
		as: Dr,
		allowPinchZoom: !0,
		shards: [i.contentRef],
		children: /* @__PURE__ */ (0, v.jsx)(I.div, {
			"data-state": zr(i.open),
			...r,
			ref: a,
			style: {
				pointerEvents: "auto",
				...r.style
			}
		})
	});
}, "DialogOverlayImpl")), kr = "DialogContent", Ar = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let n = Cr(kr, e.__scopeDialog), { forceMount: r = n.forceMount, ...i } = e, a = _r(kr, e.__scopeDialog);
	return /* @__PURE__ */ (0, v.jsx)(Ge, {
		present: r || a.open,
		children: a.modal ? /* @__PURE__ */ (0, v.jsx)(jr, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, v.jsx)(Mr, {
			...i,
			ref: t
		})
	});
}, "DialogContent")), jr = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let n = _r(kr, e.__scopeDialog), r = i.useRef(null), a = h(t, n.contentRef, r);
	return i.useEffect(() => {
		let e = r.current;
		if (e) return ur(e);
	}, []), /* @__PURE__ */ (0, v.jsx)(Nr, {
		...e,
		ref: a,
		trapFocus: n.open,
		disableOutsidePointerEvents: n.open,
		onCloseAutoFocus: H(e.onCloseAutoFocus, (e) => {
			e.preventDefault(), n.triggerRef.current?.focus();
		}),
		onPointerDownOutside: H(e.onPointerDownOutside, (e) => {
			let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0;
			(t.button === 2 || n) && e.preventDefault();
		}),
		onFocusOutside: H(e.onFocusOutside, (e) => e.preventDefault())
	});
}, "DialogContentModal")), Mr = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let n = _r(kr, e.__scopeDialog), r = i.useRef(!1), a = i.useRef(!1);
	return /* @__PURE__ */ (0, v.jsx)(Nr, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		onCloseAutoFocus: (t) => {
			e.onCloseAutoFocus?.(t), t.defaultPrevented || (r.current || n.triggerRef.current?.focus(), t.preventDefault()), r.current = !1, a.current = !1;
		},
		onInteractOutside: (t) => {
			e.onInteractOutside?.(t), t.defaultPrevented || (r.current = !0, t.detail.originalEvent.type === "pointerdown" && (a.current = !0));
			let i = t.target;
			n.triggerRef.current?.contains(i) && t.preventDefault(), t.detail.originalEvent.type === "focusin" && a.current && t.preventDefault();
		}
	});
}, "DialogContentNonModal")), Nr = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let { __scopeDialog: n, trapFocus: r, onOpenAutoFocus: i, onCloseAutoFocus: a, "aria-describedby": o, ...s } = e, c = _r(kr, n);
	return Wt(), /* @__PURE__ */ (0, v.jsx)(v.Fragment, { children: /* @__PURE__ */ (0, v.jsx)(Tt, {
		asChild: !0,
		loop: !0,
		trapped: r,
		onMountAutoFocus: i,
		onUnmountAutoFocus: a,
		children: /* @__PURE__ */ (0, v.jsx)(ft, {
			role: "dialog",
			id: c.contentId,
			"aria-labelledby": c.titlePresent ? c.titleId : void 0,
			"aria-describedby": c.descriptionPresent ? Rr(o, c.descriptionId) : o,
			"data-state": zr(c.open),
			...s,
			ref: t,
			deferPointerDownOutside: !0,
			onDismiss: () => c.onOpenChange(!1)
		})
	}) });
}, "DialogContentImpl")), Pr = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let { __scopeDialog: n, ...r } = e, i = _r("DialogTitle", n), { setTitleCount: a } = i;
	return Oe(() => (a((e) => e + 1), () => a((e) => e - 1)), [a]), /* @__PURE__ */ (0, v.jsx)(I.h2, {
		id: i.titleId,
		...r,
		ref: t
	});
}, "DialogTitle")), Fr = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let { __scopeDialog: n, ...r } = e, i = _r("DialogDescription", n), { setDescriptionCount: a } = i;
	return Oe(() => (a((e) => e + 1), () => a((e) => e - 1)), [a]), /* @__PURE__ */ (0, v.jsx)(I.p, {
		id: i.descriptionId,
		...r,
		ref: t
	});
}, "DialogDescription")), Ir = "DialogClose", Lr = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ fr(function(e, t) {
	let { __scopeDialog: n, ...r } = e, i = _r(Ir, n);
	return /* @__PURE__ */ (0, v.jsx)(I.button, {
		type: "button",
		...r,
		ref: t,
		onClick: H(e.onClick, () => i.onOpenChange(!1))
	});
}, "DialogClose"));
function Rr(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
fr(Rr, "concatAriaDescribedby");
function zr(e) {
	return e ? "open" : "closed";
}
fr(zr, "getState");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-alert-dialog@1.1.21_@types+react-dom@19.2.3_@types+react@19.2.17__@type_de2dcecb43f179bc364eac794aacef25/node_modules/@radix-ui/react-alert-dialog/dist/index.mjs
var Br = Object.defineProperty, Vr = (e, t) => Br(e, "name", {
	value: t,
	configurable: !0
}), [Hr, Ur] = /* @__PURE__ */ se("AlertDialog", [hr]), Wr = hr(), Gr = /* @__PURE__ */ Vr((e) => {
	let { __scopeAlertDialog: t, ...n } = e, r = Wr(t);
	return /* @__PURE__ */ (0, v.jsx)(vr, {
		...r,
		...n,
		modal: !0
	});
}, "AlertDialog");
i.forwardRef(/* @__PURE__ */ Vr(function(e, t) {
	let { __scopeAlertDialog: n, ...r } = e, i = Wr(n);
	return /* @__PURE__ */ (0, v.jsx)(br, {
		...i,
		...r,
		ref: t
	});
}, "AlertDialogTrigger"));
var Kr = /* @__PURE__ */ Vr((e) => {
	let { __scopeAlertDialog: t, ...n } = e, r = Wr(t);
	return /* @__PURE__ */ (0, v.jsx)(wr, {
		...r,
		...n
	});
}, "AlertDialogPortal"), qr = i.forwardRef(/* @__PURE__ */ Vr(function(e, t) {
	let { __scopeAlertDialog: n, ...r } = e, i = Wr(n);
	return /* @__PURE__ */ (0, v.jsx)(Er, {
		...i,
		...r,
		ref: t
	});
}, "AlertDialogOverlay")), [Jr, Yr] = Hr("AlertDialogContent"), Xr = i.forwardRef(/* @__PURE__ */ Vr(function(e, t) {
	let { __scopeAlertDialog: n, children: r, ...a } = e, o = Wr(n), s = h(t, i.useRef(null)), c = i.useRef(null);
	return /* @__PURE__ */ (0, v.jsx)(Jr, {
		scope: n,
		cancelRef: c,
		children: /* @__PURE__ */ (0, v.jsx)(Ar, {
			role: "alertdialog",
			...o,
			...a,
			ref: s,
			onOpenAutoFocus: H(a.onOpenAutoFocus, (e) => {
				e.preventDefault(), c.current?.focus({ preventScroll: !0 });
			}),
			onPointerDownOutside: (e) => e.preventDefault(),
			onInteractOutside: (e) => e.preventDefault(),
			children: r
		})
	});
}, "AlertDialogContent")), Zr = i.forwardRef(/* @__PURE__ */ Vr(function(e, t) {
	let { __scopeAlertDialog: n, ...r } = e, i = Wr(n);
	return /* @__PURE__ */ (0, v.jsx)(Pr, {
		...i,
		...r,
		ref: t
	});
}, "AlertDialogTitle")), Qr = i.forwardRef(/* @__PURE__ */ Vr(function(e, t) {
	let { __scopeAlertDialog: n, ...r } = e, i = Wr(n);
	return /* @__PURE__ */ (0, v.jsx)(Fr, {
		...i,
		...r,
		ref: t
	});
}, "AlertDialogDescription")), $r = i.forwardRef(/* @__PURE__ */ Vr(function(e, t) {
	let { __scopeAlertDialog: n, ...r } = e, i = Wr(n);
	return /* @__PURE__ */ (0, v.jsx)(Lr, {
		...i,
		...r,
		ref: t
	});
}, "AlertDialogAction")), ei = "AlertDialogCancel", ti = i.forwardRef(/* @__PURE__ */ Vr(function(e, t) {
	let { __scopeAlertDialog: n, ...r } = e, { cancelRef: i } = Yr(ei, n), a = Wr(n), o = h(t, i);
	return /* @__PURE__ */ (0, v.jsx)(Lr, {
		...a,
		...r,
		ref: o
	});
}, "AlertDialogCancel")), ni = Object.defineProperty, ri = (e, t) => ni(e, "name", {
	value: t,
	configurable: !0
});
function ii(e) {
	let [t, n] = i.useState(void 0);
	return Oe(() => {
		if (e) {
			n({
				width: e.offsetWidth,
				height: e.offsetHeight
			});
			let t = new ResizeObserver((t) => {
				if (!Array.isArray(t) || !t.length) return;
				let r = t[0], i, a;
				if ("borderBoxSize" in r) {
					let e = r.borderBoxSize, t = Array.isArray(e) ? e[0] : e;
					i = t.inlineSize, a = t.blockSize;
				} else i = e.offsetWidth, a = e.offsetHeight;
				n({
					width: i,
					height: a
				});
			});
			return t.observe(e, { box: "border-box" }), () => t.unobserve(e);
		} else n(void 0);
	}, [e]), t;
}
ri(ii, "useSize");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.mjs
var ai = [
	"top",
	"right",
	"bottom",
	"left"
], oi = Math.min, si = Math.max, ci = Math.round, li = Math.floor, ui = (e) => ({
	x: e,
	y: e
}), di = {
	left: "right",
	right: "left",
	bottom: "top",
	top: "bottom"
};
function fi(e, t, n) {
	return si(e, oi(t, n));
}
function pi(e, t) {
	return typeof e == "function" ? e(t) : e;
}
function mi(e) {
	return e.split("-")[0];
}
function hi(e) {
	return e.split("-")[1];
}
function gi(e) {
	return e === "x" ? "y" : "x";
}
function _i(e) {
	return e === "y" ? "height" : "width";
}
function vi(e) {
	let t = e[0];
	return t === "t" || t === "b" ? "y" : "x";
}
function yi(e) {
	return gi(vi(e));
}
function bi(e, t, n) {
	n === void 0 && (n = !1);
	let r = hi(e), i = yi(e), a = _i(i), o = i === "x" ? r === (n ? "end" : "start") ? "right" : "left" : r === "start" ? "bottom" : "top";
	return t.reference[a] > t.floating[a] && (o = ki(o)), [o, ki(o)];
}
function xi(e) {
	let t = ki(e);
	return [
		Si(e),
		t,
		Si(t)
	];
}
function Si(e) {
	return e.includes("start") ? e.replace("start", "end") : e.replace("end", "start");
}
var Ci = ["left", "right"], wi = ["right", "left"], Ti = ["top", "bottom"], Ei = ["bottom", "top"];
function Di(e, t, n) {
	switch (e) {
		case "top":
		case "bottom": return n ? t ? wi : Ci : t ? Ci : wi;
		case "left":
		case "right": return t ? Ti : Ei;
		default: return [];
	}
}
function Oi(e, t, n, r) {
	let i = hi(e), a = Di(mi(e), n === "start", r);
	return i && (a = a.map((e) => e + "-" + i), t && (a = a.concat(a.map(Si)))), a;
}
function ki(e) {
	let t = mi(e);
	return di[t] + e.slice(t.length);
}
function Ai(e) {
	return {
		top: e.top ?? 0,
		right: e.right ?? 0,
		bottom: e.bottom ?? 0,
		left: e.left ?? 0
	};
}
function ji(e) {
	return typeof e == "number" ? {
		top: e,
		right: e,
		bottom: e,
		left: e
	} : Ai(e);
}
function Mi(e) {
	let { x: t, y: n, width: r, height: i } = e;
	return {
		width: r,
		height: i,
		top: n,
		left: t,
		right: t + r,
		bottom: n + i,
		x: t,
		y: n
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@floating-ui+core@1.8.0/node_modules/@floating-ui/core/dist/floating-ui.core.mjs
function Ni(e, t, n) {
	let { reference: r, floating: i } = e, a = vi(t), o = yi(t), s = _i(o), c = mi(t), l = a === "y", u = r.x + r.width / 2 - i.width / 2, d = r.y + r.height / 2 - i.height / 2, f = r[s] / 2 - i[s] / 2, p;
	switch (c) {
		case "top":
			p = {
				x: u,
				y: r.y - i.height
			};
			break;
		case "bottom":
			p = {
				x: u,
				y: r.y + r.height
			};
			break;
		case "right":
			p = {
				x: r.x + r.width,
				y: d
			};
			break;
		case "left":
			p = {
				x: r.x - i.width,
				y: d
			};
			break;
		default: p = {
			x: r.x,
			y: r.y
		};
	}
	let m = hi(t);
	return m && (p[o] += f * (m === "end" ? 1 : -1) * (n && l ? -1 : 1)), p;
}
async function Pi(e, t) {
	t === void 0 && (t = {});
	let { x: n, y: r, platform: i, rects: a, elements: o, strategy: s } = e, { boundary: c = "clippingAncestors", rootBoundary: l = "viewport", elementContext: u = "floating", altBoundary: d = !1, padding: f = 0 } = pi(t, e), p = ji(f), m = o[d ? u === "floating" ? "reference" : "floating" : u], h = Mi(await i.getClippingRect({
		element: await (i.isElement == null ? void 0 : i.isElement(m)) ?? !0 ? m : m.contextElement || await (i.getDocumentElement == null ? void 0 : i.getDocumentElement(o.floating)),
		boundary: c,
		rootBoundary: l,
		strategy: s
	})), g = u === "floating" ? {
		x: n,
		y: r,
		width: a.floating.width,
		height: a.floating.height
	} : a.reference, _ = await (i.getOffsetParent == null ? void 0 : i.getOffsetParent(o.floating)), v = await (i.isElement == null ? void 0 : i.isElement(_)) && await (i.getScale == null ? void 0 : i.getScale(_)) || {
		x: 1,
		y: 1
	}, y = Mi(i.convertOffsetParentRelativeRectToViewportRelativeRect ? await i.convertOffsetParentRelativeRectToViewportRelativeRect({
		elements: o,
		rect: g,
		offsetParent: _,
		strategy: s
	}) : g);
	return {
		top: (h.top - y.top + p.top) / v.y,
		bottom: (y.bottom - h.bottom + p.bottom) / v.y,
		left: (h.left - y.left + p.left) / v.x,
		right: (y.right - h.right + p.right) / v.x
	};
}
var Fi = 50, Ii = async (e, t, n) => {
	let { placement: r = "bottom", strategy: i = "absolute", middleware: a = [], platform: o } = n, s = o.detectOverflow ? o : {
		...o,
		detectOverflow: Pi
	}, c = await (o.isRTL == null ? void 0 : o.isRTL(t)), l = await o.getElementRects({
		reference: e,
		floating: t,
		strategy: i
	}), { x: u, y: d } = Ni(l, r, c), f = r, p = 0, m = {};
	for (let n = 0; n < a.length; n++) {
		let h = a[n];
		if (!h) continue;
		let { name: g, fn: _ } = h, { x: v, y, data: b, reset: x } = await _({
			x: u,
			y: d,
			initialPlacement: r,
			placement: f,
			strategy: i,
			middlewareData: m,
			rects: l,
			platform: s,
			elements: {
				reference: e,
				floating: t
			}
		});
		u = v ?? u, d = y ?? d, m[g] = {
			...m[g],
			...b
		}, x && p < Fi && (p++, typeof x == "object" && (x.placement && (f = x.placement), x.rects && (l = x.rects === !0 ? await o.getElementRects({
			reference: e,
			floating: t,
			strategy: i
		}) : x.rects), {x: u, y: d} = Ni(l, f, c)), n = -1);
	}
	return {
		x: u,
		y: d,
		placement: f,
		strategy: i,
		middlewareData: m
	};
}, Li = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: r, placement: i, rects: a, platform: o, elements: s, middlewareData: c } = t, { element: l, padding: u = 0 } = pi(e, t) || {};
		if (l == null) return {};
		let d = ji(u), f = {
			x: n,
			y: r
		}, p = yi(i), m = _i(p), h = await o.getDimensions(l), g = p === "y", _ = g ? "top" : "left", v = g ? "bottom" : "right", y = g ? "clientHeight" : "clientWidth", b = a.reference[m] + a.reference[p] - f[p] - a.floating[m], x = f[p] - a.reference[p], S = await (o.getOffsetParent == null ? void 0 : o.getOffsetParent(l)), C = S ? S[y] : 0;
		(!C || !await (o.isElement == null ? void 0 : o.isElement(S))) && (C = s.floating[y] || a.floating[m]);
		let w = b / 2 - x / 2, T = C / 2 - h[m] / 2 - 1, E = oi(d[_], T), D = oi(d[v], T), O = C - h[m] - D, k = C / 2 - h[m] / 2 + w, A = fi(E, k, O), j = !c.arrow && hi(i) != null && k !== A && a.reference[m] / 2 - (k < E ? E : D) - h[m] / 2 < 0, M = j ? k < E ? k - E : k - O : 0;
		return {
			[p]: f[p] + M,
			data: {
				[p]: A,
				centerOffset: k - A - M,
				...j && { alignmentOffset: M }
			},
			reset: j
		};
	}
}), Ri = function(e) {
	return e === void 0 && (e = {}), {
		name: "flip",
		options: e,
		async fn(t) {
			var n;
			let { placement: r, middlewareData: i, rects: a, initialPlacement: o, platform: s, elements: c } = t, { mainAxis: l = !0, crossAxis: u = !0, fallbackPlacements: d, fallbackStrategy: f = "bestFit", fallbackAxisSideDirection: p = "none", flipAlignment: m = !0, ...h } = pi(e, t);
			if ((n = i.arrow) != null && n.alignmentOffset) return {};
			let g = mi(r), _ = vi(o), v = mi(o) === o, y = await (s.isRTL == null ? void 0 : s.isRTL(c.floating)), b = d || (v || !m ? [ki(o)] : xi(o)), x = p !== "none";
			!d && x && b.push(...Oi(o, m, p, y));
			let S = [o, ...b], C = await s.detectOverflow(t, h), w = [], T = i.flip?.overflows || [];
			if (l && w.push(C[g]), u) {
				let e = bi(r, a, y);
				w.push(C[e[0]], C[e[1]]);
			}
			if (T = [...T, {
				placement: r,
				overflows: w
			}], !w.every((e) => e <= 0)) {
				let e = (i.flip?.index || 0) + 1, t = S[e];
				if (t && (!(u === "alignment" && _ !== vi(t)) || T.every((e) => vi(e.placement) !== _ || e.overflows[0] > 0))) return {
					data: {
						index: e,
						overflows: T
					},
					reset: { placement: t }
				};
				let n = T.filter((e) => e.overflows[0] <= 0).sort((e, t) => e.overflows[1] - t.overflows[1])[0]?.placement;
				if (!n) switch (f) {
					case "bestFit": {
						let e = T.filter((e) => {
							if (x) {
								let t = vi(e.placement);
								return t === _ || t === "y";
							}
							return !0;
						}).map((e) => [e.placement, e.overflows.filter((e) => e > 0).reduce((e, t) => e + t, 0)]).sort((e, t) => e[1] - t[1])[0]?.[0];
						e && (n = e);
						break;
					}
					case "initialPlacement":
						n = o;
						break;
				}
				if (r !== n) return { reset: { placement: n } };
			}
			return {};
		}
	};
};
function zi(e, t) {
	return {
		top: e.top - t.height,
		right: e.right - t.width,
		bottom: e.bottom - t.height,
		left: e.left - t.width
	};
}
function Bi(e) {
	return ai.some((t) => e[t] >= 0);
}
var Vi = function(e) {
	return e === void 0 && (e = {}), {
		name: "hide",
		options: e,
		async fn(t) {
			let { rects: n, platform: r } = t, { strategy: i = "referenceHidden", ...a } = pi(e, t);
			switch (i) {
				case "referenceHidden": {
					let e = zi(await r.detectOverflow(t, {
						...a,
						elementContext: "reference"
					}), n.reference);
					return { data: {
						referenceHiddenOffsets: e,
						referenceHidden: Bi(e)
					} };
				}
				case "escaped": {
					let e = zi(await r.detectOverflow(t, {
						...a,
						altBoundary: !0
					}), n.floating);
					return { data: {
						escapedOffsets: e,
						escaped: Bi(e)
					} };
				}
				default: return {};
			}
		}
	};
}, Hi = /*#__PURE__*/ new Set(["left", "top"]);
async function Ui(e, t) {
	let { placement: n, platform: r, elements: i } = e, a = await (r.isRTL == null ? void 0 : r.isRTL(i.floating)), o = mi(n), s = hi(n), c = vi(n) === "y", l = Hi.has(o) ? -1 : 1, u = a && c ? -1 : 1, d = pi(t, e), { mainAxis: f, crossAxis: p, alignmentAxis: m } = typeof d == "number" ? {
		mainAxis: d,
		crossAxis: 0,
		alignmentAxis: null
	} : {
		mainAxis: d.mainAxis || 0,
		crossAxis: d.crossAxis || 0,
		alignmentAxis: d.alignmentAxis
	};
	return s && typeof m == "number" && (p = s === "end" ? m * -1 : m), c ? {
		x: p * u,
		y: f * l
	} : {
		x: f * l,
		y: p * u
	};
}
var Wi = function(e) {
	return e === void 0 && (e = 0), {
		name: "offset",
		options: e,
		async fn(t) {
			var n;
			let { x: r, y: i, placement: a, middlewareData: o } = t, s = await Ui(t, e);
			return a === o.offset?.placement && (n = o.arrow) != null && n.alignmentOffset ? {} : {
				x: r + s.x,
				y: i + s.y,
				data: {
					...s,
					placement: a
				}
			};
		}
	};
}, Gi = function(e) {
	return e === void 0 && (e = {}), {
		name: "shift",
		options: e,
		async fn(t) {
			let { x: n, y: r, placement: i, platform: a } = t, { mainAxis: o = !0, crossAxis: s = !1, limiter: c = { fn: (e) => {
				let { x: t, y: n } = e;
				return {
					x: t,
					y: n
				};
			} }, ...l } = pi(e, t), u = {
				x: n,
				y: r
			}, d = await a.detectOverflow(t, l), f = vi(i), p = gi(f), m = u[p], h = u[f], g = (e, t) => fi(t + d[e === "y" ? "top" : "left"], t, t - d[e === "y" ? "bottom" : "right"]);
			o && (m = g(p, m)), s && (h = g(f, h));
			let _ = c.fn({
				...t,
				[p]: m,
				[f]: h
			});
			return {
				..._,
				data: {
					x: _.x - n,
					y: _.y - r,
					enabled: {
						[p]: o,
						[f]: s
					}
				}
			};
		}
	};
}, Ki = function(e) {
	return e === void 0 && (e = {}), {
		options: e,
		fn(t) {
			let { x: n, y: r, placement: i, rects: a, middlewareData: o } = t, { offset: s = 0, mainAxis: c = !0, crossAxis: l = !0 } = pi(e, t), u = {
				x: n,
				y: r
			}, d = vi(i), f = gi(d), p = u[f], m = u[d], h = pi(s, t), g = typeof h == "number" ? {
				mainAxis: h,
				crossAxis: 0
			} : {
				mainAxis: h.mainAxis ?? 0,
				crossAxis: h.crossAxis ?? 0
			};
			if (c) {
				let e = f === "y" ? "height" : "width", t = a.reference[f] - a.floating[e] + g.mainAxis, n = a.reference[f] + a.reference[e] - g.mainAxis;
				p < t ? p = t : p > n && (p = n);
			}
			if (l) {
				let e = f === "y" ? "width" : "height", t = Hi.has(mi(i)), n = a.reference[d] - a.floating[e] + (t && o.offset?.[d] || 0) + (t ? 0 : g.crossAxis), r = a.reference[d] + a.reference[e] + (t ? 0 : o.offset?.[d] || 0) - (t ? g.crossAxis : 0);
				m < n ? m = n : m > r && (m = r);
			}
			return {
				[f]: p,
				[d]: m
			};
		}
	};
}, qi = function(e) {
	return e === void 0 && (e = {}), {
		name: "size",
		options: e,
		async fn(t) {
			let { placement: n, rects: r, platform: i, elements: a } = t, { apply: o = () => {}, ...s } = pi(e, t), c = await i.detectOverflow(t, s), l = mi(n), u = hi(n), d = vi(n) === "y", { width: f, height: p } = r.floating, m, h;
			l === "top" || l === "bottom" ? (m = l, h = u === (await (i.isRTL == null ? void 0 : i.isRTL(a.floating)) ? "start" : "end") ? "left" : "right") : (h = l, m = u === "end" ? "top" : "bottom");
			let g = p - c.top - c.bottom, _ = f - c.left - c.right, v = oi(p - c[m], g), y = oi(f - c[h], _), b = t.middlewareData.shift, x = !b, S = v, C = y;
			b != null && b.enabled.x && (C = _), b != null && b.enabled.y && (S = g), x && !u && (d ? C = f - 2 * si(c.left, c.right) : S = p - 2 * si(c.top, c.bottom)), await o({
				...t,
				availableWidth: C,
				availableHeight: S
			});
			let w = await i.getDimensions(a.floating);
			return f !== w.width || p !== w.height ? { reset: { rects: !0 } } : {};
		}
	};
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@floating-ui+utils@0.2.12/node_modules/@floating-ui/utils/dist/floating-ui.utils.dom.mjs
function Ji() {
	return typeof window < "u";
}
function Yi(e) {
	return Qi(e) ? (e.nodeName || "").toLowerCase() : "#document";
}
function Xi(e) {
	var t;
	return (e == null || (t = e.ownerDocument) == null ? void 0 : t.defaultView) || window;
}
function Zi(e) {
	return ((Qi(e) ? e.ownerDocument : e.document) || window.document)?.documentElement;
}
function Qi(e) {
	return Ji() ? e instanceof Node || e instanceof Xi(e).Node : !1;
}
function $i(e) {
	return Ji() ? e instanceof Element || e instanceof Xi(e).Element : !1;
}
function ea(e) {
	return Ji() ? e instanceof HTMLElement || e instanceof Xi(e).HTMLElement : !1;
}
function ta(e) {
	return !Ji() || typeof ShadowRoot > "u" ? !1 : e instanceof ShadowRoot || e instanceof Xi(e).ShadowRoot;
}
function na(e) {
	let { overflow: t, overflowX: n, overflowY: r, display: i } = pa(e);
	return /auto|scroll|overlay|hidden|clip/.test(t + r + n) && i !== "inline" && i !== "contents";
}
function ra(e) {
	return /^(table|td|th)$/.test(Yi(e));
}
function ia(e) {
	try {
		if (e.matches(":popover-open")) return !0;
	} catch {}
	try {
		return e.matches(":modal");
	} catch {
		return !1;
	}
}
var aa = /transform|translate|scale|rotate|perspective|filter/, oa = /paint|layout|strict|content/, sa = (e) => !!e && e !== "none", ca;
function la(e) {
	let t = $i(e) ? pa(e) : e;
	return sa(t.transform) || sa(t.translate) || sa(t.scale) || sa(t.rotate) || sa(t.perspective) || !da() && (sa(t.backdropFilter) || sa(t.filter)) || aa.test(t.willChange || "") || oa.test(t.contain || "");
}
function ua(e) {
	let t = ha(e);
	for (; ea(t) && !fa(t);) {
		if (la(t)) return t;
		if (ia(t)) return null;
		t = ha(t);
	}
	return null;
}
function da() {
	return ca ??= typeof CSS < "u" && CSS.supports && CSS.supports("-webkit-backdrop-filter", "none"), ca;
}
function fa(e) {
	return /^(html|body|#document)$/.test(Yi(e));
}
function pa(e) {
	return Xi(e).getComputedStyle(e);
}
function ma(e) {
	return $i(e) ? {
		scrollLeft: e.scrollLeft,
		scrollTop: e.scrollTop
	} : {
		scrollLeft: e.scrollX,
		scrollTop: e.scrollY
	};
}
function ha(e) {
	if (Yi(e) === "html") return e;
	let t = e.assignedSlot || e.parentNode || ta(e) && e.host || Zi(e);
	return ta(t) ? t.host : t;
}
function ga(e) {
	let t = ha(e);
	return fa(t) ? (e.ownerDocument || e).body : ea(t) && na(t) ? t : ga(t);
}
function _a(e, t, n) {
	t === void 0 && (t = []), n === void 0 && (n = !0);
	let r = ga(e), i = r === e.ownerDocument?.body, a = Xi(r);
	if (i) {
		let e = va(a);
		return t.concat(a, a.visualViewport || [], na(r) ? r : [], e && n ? _a(e) : []);
	} else return t.concat(r, _a(r, [], n));
}
function va(e) {
	return e.parent && Object.getPrototypeOf(e.parent) ? e.frameElement : null;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@floating-ui+dom@1.8.0/node_modules/@floating-ui/dom/dist/floating-ui.dom.mjs
function ya(e) {
	let t = pa(e), n = parseFloat(t.width) || 0, r = parseFloat(t.height) || 0, i = ea(e), a = i ? e.offsetWidth : n, o = i ? e.offsetHeight : r, s = ci(n) !== a || ci(r) !== o;
	return s && (n = a, r = o), {
		width: n,
		height: r,
		$: s
	};
}
function ba(e) {
	return $i(e) ? e : e.contextElement;
}
function xa(e) {
	let t = ba(e);
	if (!ea(t)) return ui(1);
	let n = t.getBoundingClientRect(), { width: r, height: i, $: a } = ya(t), o = (a ? ci(n.width) : n.width) / r, s = (a ? ci(n.height) : n.height) / i;
	return (!o || !Number.isFinite(o)) && (o = 1), (!s || !Number.isFinite(s)) && (s = 1), {
		x: o,
		y: s
	};
}
var Sa = /*#__PURE__*/ ui(0);
function Ca(e) {
	let t = Xi(e);
	return !da() || !t.visualViewport ? Sa : {
		x: t.visualViewport.offsetLeft,
		y: t.visualViewport.offsetTop
	};
}
function wa(e, t, n) {
	return t === void 0 && (t = !1), !!n && t && n === Xi(e);
}
function Ta(e, t, n, r) {
	t === void 0 && (t = !1), n === void 0 && (n = !1);
	let i = e.getBoundingClientRect(), a = ba(e), o = ui(1);
	t && (r ? $i(r) && (o = xa(r)) : o = xa(e));
	let s = wa(a, n, r) ? Ca(a) : ui(0), c = (i.left + s.x) / o.x, l = (i.top + s.y) / o.y, u = i.width / o.x, d = i.height / o.y;
	if (a && r) {
		let e = Xi(a), t = $i(r) ? Xi(r) : r, n = e, i = va(n);
		for (; i && t !== n;) {
			let e = xa(i), t = i.getBoundingClientRect(), r = pa(i), a = t.left + (i.clientLeft + parseFloat(r.paddingLeft)) * e.x, o = t.top + (i.clientTop + parseFloat(r.paddingTop)) * e.y;
			c *= e.x, l *= e.y, u *= e.x, d *= e.y, c += a, l += o, n = Xi(i), i = va(n);
		}
	}
	return Mi({
		width: u,
		height: d,
		x: c,
		y: l
	});
}
function Ea(e, t) {
	let n = ma(e).scrollLeft;
	return t ? t.left + n : Ta(Zi(e)).left + n;
}
function Da(e, t) {
	let n = e.getBoundingClientRect();
	return {
		x: n.left + t.scrollLeft - Ea(e, n),
		y: n.top + t.scrollTop
	};
}
function Oa(e) {
	let { elements: t, rect: n, offsetParent: r, strategy: i } = e, a = i === "fixed", o = Zi(r), s = t ? ia(t.floating) : !1;
	if (r === o || s && a) return n;
	let c = {
		scrollLeft: 0,
		scrollTop: 0
	}, l = ui(1), u = ui(0), d = ea(r);
	if ((d || !a) && ((Yi(r) !== "body" || na(o)) && (c = ma(r)), d)) {
		let e = Ta(r);
		l = xa(r), u.x = e.x + r.clientLeft, u.y = e.y + r.clientTop;
	}
	let f = o && !d && !a ? Da(o, c) : ui(0);
	return {
		width: n.width * l.x,
		height: n.height * l.y,
		x: n.x * l.x - c.scrollLeft * l.x + u.x + f.x,
		y: n.y * l.y - c.scrollTop * l.y + u.y + f.y
	};
}
function ka(e) {
	return e.getClientRects ? Array.from(e.getClientRects()) : [];
}
function Aa(e) {
	let t = ma(e), n = e.ownerDocument.body, r = si(e.scrollWidth, e.clientWidth, n.scrollWidth, n.clientWidth), i = si(e.scrollHeight, e.clientHeight, n.scrollHeight, n.clientHeight), a = -t.scrollLeft + Ea(e), o = -t.scrollTop;
	return pa(n).direction === "rtl" && (a += si(e.clientWidth, n.clientWidth) - r), {
		width: r,
		height: i,
		x: a,
		y: o
	};
}
var ja = 25;
function Ma(e, t, n) {
	n === void 0 && (n = "viewport");
	let r = n === "layoutViewport", i = Xi(e), a = Zi(e), o = i.visualViewport, s = a.clientWidth, c = a.clientHeight, l = 0, u = 0;
	if (o) {
		let e = !da() || t === "fixed";
		r ? e || (l = -o.offsetLeft, u = -o.offsetTop) : (s = o.width, c = o.height, e && (l = o.offsetLeft, u = o.offsetTop));
	}
	if (Ea(a) <= 0) {
		let e = a.ownerDocument, t = e.body, n = getComputedStyle(t), r = e.compatMode === "CSS1Compat" && parseFloat(n.marginLeft) + parseFloat(n.marginRight) || 0, i = Math.abs(a.clientWidth - t.clientWidth - r), o = getComputedStyle(a).scrollbarGutter === "stable both-edges" ? i / 2 : i;
		o <= ja && (s -= o);
	}
	return {
		width: s,
		height: c,
		x: l,
		y: u
	};
}
function Na(e, t) {
	let n = Ta(e, !0, t === "fixed"), r = n.top + e.clientTop, i = n.left + e.clientLeft, a = xa(e);
	return {
		width: e.clientWidth * a.x,
		height: e.clientHeight * a.y,
		x: i * a.x,
		y: r * a.y
	};
}
function Pa(e, t, n) {
	let r;
	if (t === "viewport" || t === "layoutViewport") r = Ma(e, n, t);
	else if (t === "document") r = Aa(Zi(e));
	else if ($i(t)) r = Na(t, n);
	else {
		let n = Ca(e);
		r = {
			x: t.x - n.x,
			y: t.y - n.y,
			width: t.width,
			height: t.height
		};
	}
	return Mi(r);
}
function Fa(e, t) {
	let n = t.get(e);
	if (n) return n;
	let r = _a(e, [], !1).filter((e) => $i(e) && Yi(e) !== "body"), i = null, a = pa(e).position === "fixed", o = a ? ha(e) : e;
	for (; $i(o) && !fa(o);) {
		let e = pa(o), t = la(o), n = i ? i.position : a ? "fixed" : "";
		!t && (n === "fixed" || n === "absolute" && e.position === "static") ? r = r.filter((e) => e !== o) : i = e, o = ha(o);
	}
	return t.set(e, r), r;
}
function Ia(e) {
	let { element: t, boundary: n, rootBoundary: r, strategy: i } = e, a = [...n === "clippingAncestors" ? ia(t) ? [] : Fa(t, this._c) : [].concat(n), r], o = Pa(t, a[0], i), s = o.top, c = o.right, l = o.bottom, u = o.left;
	for (let e = 1; e < a.length; e++) {
		let n = Pa(t, a[e], i);
		s = si(n.top, s), c = oi(n.right, c), l = oi(n.bottom, l), u = si(n.left, u);
	}
	return {
		width: c - u,
		height: l - s,
		x: u,
		y: s
	};
}
function La(e) {
	let { width: t, height: n } = ya(e);
	return {
		width: t,
		height: n
	};
}
function Ra(e, t, n) {
	let r = ea(t), i = Zi(t), a = n === "fixed", o = Ta(e, !0, a, t), s = {
		scrollLeft: 0,
		scrollTop: 0
	}, c = ui(0);
	if ((r || !a) && ((Yi(t) !== "body" || na(i)) && (s = ma(t)), r)) {
		let e = Ta(t, !0, a, t);
		c.x = e.x + t.clientLeft, c.y = e.y + t.clientTop;
	}
	!r && i && (c.x = Ea(i));
	let l = i && !r && !a ? Da(i, s) : ui(0);
	return {
		x: o.left + s.scrollLeft - c.x - l.x,
		y: o.top + s.scrollTop - c.y - l.y,
		width: o.width,
		height: o.height
	};
}
function za(e) {
	return pa(e).position === "static";
}
function Ba(e, t) {
	if (!ea(e) || pa(e).position === "fixed") return null;
	if (t) return t(e);
	let n = e.offsetParent;
	return Zi(e) === n && (n = n.ownerDocument.body), n;
}
function Va(e, t) {
	let n = Xi(e);
	if (ia(e)) return n;
	if (!ea(e)) {
		let t = ha(e);
		for (; t && !fa(t);) {
			if ($i(t) && !za(t)) return t;
			t = ha(t);
		}
		return n;
	}
	let r = Ba(e, t);
	for (; r && ra(r) && za(r);) r = Ba(r, t);
	return r && fa(r) && za(r) && !la(r) ? n : r || ua(e) || n;
}
var Ha = async function(e) {
	let t = this.getOffsetParent || Va, n = this.getDimensions, r = await n(e.floating);
	return {
		reference: Ra(e.reference, await t(e.floating), e.strategy),
		floating: {
			x: 0,
			y: 0,
			width: r.width,
			height: r.height
		}
	};
};
function Ua(e) {
	return pa(e).direction === "rtl";
}
var Wa = {
	convertOffsetParentRelativeRectToViewportRelativeRect: Oa,
	getDocumentElement: Zi,
	getClippingRect: Ia,
	getOffsetParent: Va,
	getElementRects: Ha,
	getClientRects: ka,
	getDimensions: La,
	getScale: xa,
	isElement: $i,
	isRTL: Ua
};
function Ga(e, t) {
	return e.x === t.x && e.y === t.y && e.width === t.width && e.height === t.height;
}
function Ka(e, t, n) {
	let r = null, i, a = Zi(e);
	function o() {
		var e;
		clearTimeout(i), (e = r) == null || e.disconnect(), r = null;
	}
	function s(n, c) {
		n === void 0 && (n = !1), c === void 0 && (c = 1), o();
		let l = e.getBoundingClientRect(), { left: u, top: d, width: f, height: p } = l;
		if (n || t(), !f || !p) return;
		let m = li(d), h = li(a.clientWidth - (u + f)), g = li(a.clientHeight - (d + p)), _ = li(u), v = {
			rootMargin: -m + "px " + -h + "px " + -g + "px " + -_ + "px",
			threshold: si(0, oi(1, c)) || 1
		}, y = !0;
		function b(t) {
			let n = t[0].intersectionRatio;
			if (!Ga(l, e.getBoundingClientRect())) return s();
			if (n !== c) {
				if (!y) return s();
				n ? s(!1, n) : i = setTimeout(() => {
					s(!1, 1e-7);
				}, 1e3);
			}
			y = !1;
		}
		try {
			r = new IntersectionObserver(b, {
				...v,
				root: a.ownerDocument
			});
		} catch {
			r = new IntersectionObserver(b, v);
		}
		r.observe(e);
	}
	let c = Xi(e), l = () => s(n);
	return c.addEventListener("resize", l), s(!0), () => {
		c.removeEventListener("resize", l), o();
	};
}
function qa(e, t, n, r) {
	r === void 0 && (r = {});
	let { ancestorScroll: i = !0, ancestorResize: a = !0, elementResize: o = typeof ResizeObserver == "function", layoutShift: s = typeof IntersectionObserver == "function", animationFrame: c = !1 } = r, l = ba(e), u = i || a ? [...l ? _a(l) : [], ...t ? _a(t) : []] : [];
	u.forEach((e) => {
		i && e.addEventListener("scroll", n), a && e.addEventListener("resize", n);
	});
	let d = l && s ? Ka(l, n, a) : null, f = -1, p = null;
	o && (p = new ResizeObserver((e) => {
		let [r] = e;
		r && r.target === l && p && t && (p.unobserve(t), cancelAnimationFrame(f), f = requestAnimationFrame(() => {
			var e;
			(e = p) == null || e.observe(t);
		})), n();
	}), l && !c && p.observe(l), t && p.observe(t));
	let m, h = c ? Ta(e) : null;
	c && g();
	function g() {
		let t = Ta(e);
		h && !Ga(h, t) && n(), h = t, m = requestAnimationFrame(g);
	}
	return n(), () => {
		var e;
		u.forEach((e) => {
			i && e.removeEventListener("scroll", n), a && e.removeEventListener("resize", n);
		}), d?.(), (e = p) == null || e.disconnect(), p = null, c && cancelAnimationFrame(m);
	};
}
var Ja = Wi, Ya = Gi, Xa = Ri, Za = qi, Qa = Vi, $a = Li, eo = Ki, to = (e, t, n) => {
	let r = /* @__PURE__ */ new Map(), i = n ?? {}, a = {
		...Wa,
		...i.platform,
		_c: r
	};
	return Ii(e, t, {
		...i,
		platform: a
	});
}, no = typeof document < "u" ? i.useLayoutEffect : function() {};
function ro(e, t) {
	if (e === t) return !0;
	if (typeof e != typeof t) return !1;
	if (typeof e == "function" && e.toString() === t.toString()) return !0;
	let n, r, i;
	if (e && t && typeof e == "object") {
		if (Array.isArray(e)) {
			if (n = e.length, n !== t.length) return !1;
			for (r = n; r-- !== 0;) if (!ro(e[r], t[r])) return !1;
			return !0;
		}
		if (i = Object.keys(e), n = i.length, n !== Object.keys(t).length) return !1;
		for (r = n; r-- !== 0;) if (!{}.hasOwnProperty.call(t, i[r])) return !1;
		for (r = n; r-- !== 0;) {
			let n = i[r];
			if (!(n === "_owner" && e.$$typeof) && !ro(e[n], t[n])) return !1;
		}
		return !0;
	}
	return e !== e && t !== t;
}
function io(e) {
	return typeof window > "u" ? 1 : (e.ownerDocument.defaultView || window).devicePixelRatio || 1;
}
function ao(e, t) {
	let n = io(e);
	return Math.round(t * n) / n;
}
function oo(e) {
	let t = i.useRef(e);
	return no(() => {
		t.current = e;
	}), t;
}
function so(e) {
	e === void 0 && (e = {});
	let { placement: t = "bottom", strategy: n = "absolute", middleware: r = [], platform: a, elements: { reference: o, floating: s } = {}, transform: c = !0, whileElementsMounted: l, open: u } = e, [d, f] = i.useState({
		x: 0,
		y: 0,
		strategy: n,
		placement: t,
		middlewareData: {},
		isPositioned: !1
	}), [p, m] = i.useState(r);
	ro(p, r) || m(r);
	let [h, g] = i.useState(null), [v, y] = i.useState(null), b = i.useCallback((e) => {
		e !== w.current && (w.current = e, g(e));
	}, []), x = i.useCallback((e) => {
		e !== T.current && (T.current = e, y(e));
	}, []), S = o || h, C = s || v, w = i.useRef(null), T = i.useRef(null), E = i.useRef(d), D = l != null, O = oo(l), k = oo(a), A = oo(u), j = i.useCallback(() => {
		if (!w.current || !T.current) return;
		let e = {
			placement: t,
			strategy: n,
			middleware: p
		};
		k.current && (e.platform = k.current), to(w.current, T.current, e).then((e) => {
			let t = {
				...e,
				isPositioned: A.current !== !1
			};
			M.current && !ro(E.current, t) && (E.current = t, _.flushSync(() => {
				f(t);
			}));
		});
	}, [
		p,
		t,
		n,
		k,
		A
	]);
	no(() => {
		u === !1 && E.current.isPositioned && (E.current.isPositioned = !1, f((e) => ({
			...e,
			isPositioned: !1
		})));
	}, [u]);
	let M = i.useRef(!1);
	no(() => (M.current = !0, () => {
		M.current = !1;
	}), []), no(() => {
		if (S && (w.current = S), C && (T.current = C), S && C) {
			if (O.current) return O.current(S, C, j);
			j();
		}
	}, [
		S,
		C,
		j,
		O,
		D
	]);
	let N = i.useMemo(() => ({
		reference: w,
		floating: T,
		setReference: b,
		setFloating: x
	}), [b, x]), ee = i.useMemo(() => ({
		reference: S,
		floating: C
	}), [S, C]), te = i.useMemo(() => {
		let e = {
			position: n,
			left: 0,
			top: 0
		};
		if (!ee.floating) return e;
		let t = ao(ee.floating, d.x), r = ao(ee.floating, d.y);
		return c ? {
			...e,
			transform: "translate(" + t + "px, " + r + "px)",
			...io(ee.floating) >= 1.5 && { willChange: "transform" }
		} : {
			position: n,
			left: t,
			top: r
		};
	}, [
		n,
		c,
		ee.floating,
		d.x,
		d.y
	]);
	return i.useMemo(() => ({
		...d,
		update: j,
		refs: N,
		elements: ee,
		floatingStyles: te
	}), [
		d,
		j,
		N,
		ee,
		te
	]);
}
var co = (e) => {
	function t(e) {
		return {}.hasOwnProperty.call(e, "current");
	}
	return {
		name: "arrow",
		options: e,
		fn(n) {
			let { element: r, padding: i } = typeof e == "function" ? e(n) : e;
			return r && t(r) ? r.current == null ? {} : $a({
				element: r.current,
				padding: i
			}).fn(n) : r ? $a({
				element: r,
				padding: i
			}).fn(n) : {};
		}
	};
}, lo = (e, t) => {
	let n = Ja(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, uo = (e, t) => {
	let n = Ya(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, fo = (e, t) => ({
	fn: eo(e).fn,
	options: [e, t]
}), po = (e, t) => {
	let n = Xa(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, mo = (e, t) => {
	let n = Za(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, ho = (e, t) => {
	let n = Qa(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, go = (e, t) => {
	let n = co(e);
	return {
		name: n.name,
		fn: n.fn,
		options: [e, t]
	};
}, _o = Object.defineProperty, vo = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ ((e, t) => _o(e, "name", {
	value: t,
	configurable: !0
}))(function(e, t) {
	let { children: n, width: r = 10, height: i = 5, ...a } = e;
	return /* @__PURE__ */ (0, v.jsx)(I.svg, {
		...a,
		ref: t,
		width: r,
		height: i,
		viewBox: "0 0 30 10",
		preserveAspectRatio: "none",
		children: e.asChild ? n : /* @__PURE__ */ (0, v.jsx)("polygon", { points: "0,0 30,0 15,10" })
	});
}, "Arrow")), yo = Object.defineProperty, bo = (e, t) => yo(e, "name", {
	value: t,
	configurable: !0
}), xo = "Popper", [So, Co] = /* @__PURE__ */ se(xo), [wo, To] = So(xo), Eo = /* @__PURE__ */ bo((e) => {
	let { __scopePopper: t, children: n } = e, [r, a] = i.useState(null), [o, s] = i.useState(void 0);
	return /* @__PURE__ */ (0, v.jsx)(wo, {
		scope: t,
		anchor: r,
		onAnchorChange: a,
		placementState: o,
		setPlacementState: s,
		children: n
	});
}, "Popper"), Do = "PopperAnchor", Oo = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bo(function(e, t) {
	let { __scopePopper: n, virtualRef: r, ...a } = e, o = To(Do, n), s = i.useRef(null), c = o.onAnchorChange, l = h(t, i.useCallback((e) => {
		s.current = e, e && c(e);
	}, [c])), u = i.useRef(null);
	i.useEffect(() => {
		if (!r) return;
		let e = u.current;
		u.current = r.current, e !== u.current && c(u.current);
	});
	let d = o.placementState && Ro(o.placementState), f = d?.[0], p = d?.[1];
	return r ? null : /* @__PURE__ */ (0, v.jsx)(I.div, {
		"data-radix-popper-side": f,
		"data-radix-popper-align": p,
		...a,
		ref: l
	});
}, "PopperAnchor")), ko = "PopperContent", [Ao, jo] = So(ko), Mo = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bo(function(e, t) {
	let { __scopePopper: n, side: r = "bottom", sideOffset: a = 0, align: o = "center", alignOffset: s = 0, arrowPadding: c = 0, avoidCollisions: l = !0, collisionBoundary: u = [], collisionPadding: d = 0, sticky: f = "partial", hideWhenDetached: p = !1, updatePositionStrategy: m = "optimized", onPlaced: g, ..._ } = e, y = To(ko, n), [b, x] = i.useState(null), S = h(t, x), [C, w] = i.useState(null), T = ii(C), E = T?.width ?? 0, D = T?.height ?? 0, O = r + (o === "center" ? "" : "-" + o), k = typeof d == "number" ? d : {
		top: 0,
		right: 0,
		bottom: 0,
		left: 0,
		...d
	}, A = Array.isArray(u) ? u : [u], j = A.length > 0, M = {
		padding: k,
		boundary: A.filter(Io),
		altBoundary: j
	}, { refs: N, floatingStyles: ee, placement: te, isPositioned: P, middlewareData: F } = so({
		strategy: "fixed",
		placement: O,
		whileElementsMounted: /* @__PURE__ */ bo((...e) => qa(...e, { animationFrame: m === "always" }), "whileElementsMounted"),
		elements: { reference: y.anchor },
		middleware: [
			lo({
				mainAxis: a + D,
				alignmentAxis: s
			}),
			l && uo({
				mainAxis: !0,
				crossAxis: !1,
				limiter: f === "partial" ? fo() : void 0,
				...M
			}),
			l && po({ ...M }),
			mo({
				...M,
				apply: /* @__PURE__ */ bo(({ elements: e, rects: t, availableWidth: n, availableHeight: r }) => {
					let { width: i, height: a } = t.reference, o = e.floating.style;
					o.setProperty("--radix-popper-available-width", `${n}px`), o.setProperty("--radix-popper-available-height", `${r}px`), o.setProperty("--radix-popper-anchor-width", `${i}px`), o.setProperty("--radix-popper-anchor-height", `${a}px`);
				}, "apply")
			}),
			C && go({
				element: C,
				padding: c
			}),
			Lo({
				arrowWidth: E,
				arrowHeight: D
			}),
			p && ho({
				strategy: "referenceHidden",
				...M,
				boundary: j ? M.boundary : void 0
			})
		]
	}), ne = y.setPlacementState;
	Oe(() => (ne(te), () => {
		ne(void 0);
	}), [te, ne]);
	let [re, L] = Ro(te), R = it(g);
	Oe(() => {
		P && R?.();
	}, [P, R]);
	let ie = F.arrow?.x, ae = F.arrow?.y, z = F.arrow?.centerOffset !== 0, [B, oe] = i.useState();
	return Oe(() => {
		b && oe(window.getComputedStyle(b).zIndex);
	}, [b]), /* @__PURE__ */ (0, v.jsx)("div", {
		ref: N.setFloating,
		"data-radix-popper-content-wrapper": "",
		style: {
			...ee,
			transform: P ? ee.transform : "translate(0, -200%)",
			minWidth: "max-content",
			zIndex: B,
			"--radix-popper-transform-origin": [F.transformOrigin?.x, F.transformOrigin?.y].join(" "),
			...F.hide?.referenceHidden && {
				visibility: "hidden",
				pointerEvents: "none"
			}
		},
		dir: e.dir,
		children: /* @__PURE__ */ (0, v.jsx)(Ao, {
			scope: n,
			placedSide: re,
			placedAlign: L,
			onArrowChange: w,
			arrowX: ie,
			arrowY: ae,
			shouldHideArrow: z,
			children: /* @__PURE__ */ (0, v.jsx)(I.div, {
				"data-side": re,
				"data-align": L,
				..._,
				ref: S,
				style: {
					..._.style,
					animation: P ? _.style?.animation : "none"
				}
			})
		})
	});
}, "PopperContent")), No = "PopperArrow", Po = {
	top: "bottom",
	right: "left",
	bottom: "top",
	left: "right"
}, Fo = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bo(function(e, t) {
	let { __scopePopper: n, ...r } = e, i = jo(No, n), a = Po[i.placedSide];
	return /* @__PURE__ */ (0, v.jsx)("span", {
		ref: i.onArrowChange,
		style: {
			position: "absolute",
			left: i.arrowX,
			top: i.arrowY,
			[a]: 0,
			transformOrigin: {
				top: "",
				right: "0 0",
				bottom: "center 0",
				left: "100% 0"
			}[i.placedSide],
			transform: {
				top: "translateY(100%)",
				right: "translateY(50%) rotate(90deg) translateX(-50%)",
				bottom: "rotate(180deg)",
				left: "translateY(50%) rotate(-90deg) translateX(50%)"
			}[i.placedSide],
			visibility: i.shouldHideArrow ? "hidden" : void 0
		},
		children: /* @__PURE__ */ (0, v.jsx)(vo, {
			...r,
			ref: t,
			style: {
				...r.style,
				display: "block"
			}
		})
	});
}, "PopperArrow"));
function Io(e) {
	return e !== null;
}
bo(Io, "isNotNull");
var Lo = /* @__PURE__ */ bo((e) => ({
	name: "transformOrigin",
	options: e,
	fn(t) {
		let { placement: n, rects: r, middlewareData: i } = t, a = i.arrow?.centerOffset !== 0, o = a ? 0 : e.arrowWidth, s = a ? 0 : e.arrowHeight, [c, l] = Ro(n), u = {
			start: "0%",
			center: "50%",
			end: "100%"
		}[l], d = (i.arrow?.x ?? 0) + o / 2, f = (i.arrow?.y ?? 0) + s / 2, p = "", m = "";
		return c === "bottom" ? (p = a ? u : `${d}px`, m = `${-s}px`) : c === "top" ? (p = a ? u : `${d}px`, m = `${r.floating.height + s}px`) : c === "right" ? (p = `${-s}px`, m = a ? u : `${f}px`) : c === "left" && (p = `${r.floating.width + s}px`, m = a ? u : `${f}px`), { data: {
			x: p,
			y: m
		} };
	}
}), "transformOrigin");
function Ro(e) {
	let [t, n = "center"] = e.split("-");
	return [t, n];
}
bo(Ro, "getSideAndAlignFromPlacement");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-use-is-hydrated@0.1.2_@types+react@19.2.17_react@19.2.8/node_modules/@radix-ui/react-use-is-hydrated/dist/index.mjs
var zo = Object.defineProperty, Bo = (e, t) => zo(e, "name", {
	value: t,
	configurable: !0
}), Vo = !1;
function Ho() {
	let [e, t] = i.useState(Vo);
	return i.useEffect(() => {
		Vo || (Vo = !0, t(!0));
	}, []), e;
}
Bo(Ho, "useIsHydrated");
var Uo = i.useSyncExternalStore;
function Wo() {
	return () => {};
}
Bo(Wo, "subscribe");
function Go() {
	return Uo(Wo, () => !0, () => !1);
}
Bo(Go, "useIsHydratedModern");
var Ko = typeof Uo == "function" ? Go : Ho, qo = Object.defineProperty, Jo = (e, t) => qo(e, "name", {
	value: t,
	configurable: !0
}), Yo = "rovingFocusGroup.onEntryFocus", Xo = {
	bubbles: !1,
	cancelable: !0
}, Zo = "RovingFocusGroup", [Qo, $o, es] = /* @__PURE__ */ ue(Zo), [ts, ns] = /* @__PURE__ */ se(Zo, [es]), [rs, is] = ts(Zo), as = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ Jo(function(e, t) {
	return /* @__PURE__ */ (0, v.jsx)(Qo.Provider, {
		scope: e.__scopeRovingFocusGroup,
		children: /* @__PURE__ */ (0, v.jsx)(Qo.Slot, {
			scope: e.__scopeRovingFocusGroup,
			children: /* @__PURE__ */ (0, v.jsx)(os, {
				...e,
				ref: t
			})
		})
	});
}, "RovingFocusGroup")), os = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ Jo(function(e, t) {
	let { __scopeRovingFocusGroup: n, orientation: r, loop: a = !1, dir: o, currentTabStopId: s, defaultCurrentTabStopId: c, onCurrentTabStopIdChange: l, onEntryFocus: u, preventScrollOnEntryFocus: d = !1, ...f } = e, p = i.useRef(null), m = h(t, p), g = K(o), [_, y] = Le({
		prop: s,
		defaultProp: c ?? null,
		onChange: l,
		caller: Zo
	}), [b, x] = i.useState(!1), S = it(u), C = $o(n), w = i.useRef(!1), [T, E] = i.useState(0);
	return i.useEffect(() => {
		let e = p.current;
		if (e) return e.addEventListener(Yo, S), () => e.removeEventListener(Yo, S);
	}, [S]), /* @__PURE__ */ (0, v.jsx)(rs, {
		scope: n,
		orientation: r,
		dir: g,
		loop: a,
		currentTabStopId: _,
		onItemFocus: i.useCallback((e) => y(e), [y]),
		onItemShiftTab: i.useCallback(() => x(!0), []),
		onFocusableItemAdd: i.useCallback(() => E((e) => e + 1), []),
		onFocusableItemRemove: i.useCallback(() => E((e) => e - 1), []),
		children: /* @__PURE__ */ (0, v.jsx)(I.div, {
			tabIndex: b || T === 0 ? -1 : 0,
			"data-orientation": r,
			...f,
			ref: m,
			style: {
				outline: "none",
				...e.style
			},
			onMouseDown: H(e.onMouseDown, () => {
				w.current = !0;
			}),
			onFocus: H(e.onFocus, (e) => {
				let t = !w.current;
				if (e.target === e.currentTarget && t && !b) {
					let t = new CustomEvent(Yo, Xo);
					if (e.currentTarget.dispatchEvent(t), !t.defaultPrevented) {
						let e = C().filter((e) => e.focusable);
						fs([
							e.find((e) => e.active),
							e.find((e) => e.id === _),
							...e
						].filter(Boolean).map((e) => e.ref.current), d);
					}
				}
				w.current = !1;
			}),
			onBlur: H(e.onBlur, () => x(!1))
		})
	});
}, "RovingFocusGroupImpl")), ss = "RovingFocusGroupItem", cs = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ Jo(function(e, t) {
	let { __scopeRovingFocusGroup: n, focusable: r = !0, active: a = !1, tabStopId: o, children: s, ...c } = e, l = Qe(), u = o || l, d = is(ss, n), f = d.currentTabStopId === u, p = $o(n), { onFocusableItemAdd: m, onFocusableItemRemove: h, currentTabStopId: g } = d, _ = Ko();
	return Oe(() => {
		if (!(!_ || !r)) return m(), () => h();
	}, [
		_,
		r,
		m,
		h
	]), i.useEffect(() => {
		if (!(_ || !r)) return m(), () => h();
	}, [
		_,
		r,
		m,
		h
	]), /* @__PURE__ */ (0, v.jsx)(Qo.ItemSlot, {
		scope: n,
		id: u,
		focusable: r,
		active: a,
		children: /* @__PURE__ */ (0, v.jsx)(I.span, {
			tabIndex: f ? 0 : -1,
			"data-orientation": d.orientation,
			...c,
			ref: t,
			onMouseDown: H(e.onMouseDown, (e) => {
				r ? d.onItemFocus(u) : e.preventDefault();
			}),
			onFocus: H(e.onFocus, () => d.onItemFocus(u)),
			onKeyDown: H(e.onKeyDown, (e) => {
				if (e.key === "Tab" && e.shiftKey) {
					d.onItemShiftTab();
					return;
				}
				if (e.target !== e.currentTarget) return;
				let t = ds(e, d.orientation, d.dir);
				if (t !== void 0) {
					if (e.metaKey || e.ctrlKey || e.altKey || e.shiftKey) return;
					e.preventDefault();
					let n = p().filter((e) => e.focusable).map((e) => e.ref.current);
					if (t === "last") n.reverse();
					else if (t === "prev" || t === "next") {
						t === "prev" && n.reverse();
						let r = n.indexOf(e.currentTarget);
						n = d.loop ? ps(n, r + 1) : n.slice(r + 1);
					}
					setTimeout(() => fs(n));
				}
			}),
			children: typeof s == "function" ? s({
				isCurrentTabStop: f,
				hasTabStop: g != null
			}) : s
		})
	});
}, "RovingFocusGroupItem")), ls = {
	ArrowLeft: "prev",
	ArrowUp: "prev",
	ArrowRight: "next",
	ArrowDown: "next",
	PageUp: "first",
	Home: "first",
	PageDown: "last",
	End: "last"
};
function us(e, t) {
	return t === "rtl" ? e === "ArrowLeft" ? "ArrowRight" : e === "ArrowRight" ? "ArrowLeft" : e : e;
}
Jo(us, "getDirectionAwareKey");
function ds(e, t, n) {
	let r = us(e.key, n);
	if (!(t === "vertical" && ["ArrowLeft", "ArrowRight"].includes(r)) && !(t === "horizontal" && ["ArrowUp", "ArrowDown"].includes(r))) return ls[r];
}
Jo(ds, "getFocusIntent");
function fs(e, t = !1) {
	let n = document.activeElement;
	for (let r of e) if (r === n || (r.focus({ preventScroll: t }), document.activeElement !== n)) return;
}
Jo(fs, "focusFirst");
function ps(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
Jo(ps, "wrapArray");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-menu@2.1.22_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react@_dbe44cd30a3ccab7b832a5aca4038762/node_modules/@radix-ui/react-menu/dist/index.mjs
var ms = Object.defineProperty, q = (e, t) => ms(e, "name", {
	value: t,
	configurable: !0
}), hs = ["Enter", " "], gs = [
	"ArrowDown",
	"PageUp",
	"Home"
], _s = [
	"ArrowUp",
	"PageDown",
	"End"
], vs = [...gs, ..._s];
[...hs], [...hs];
var ys = "Menu", [bs, xs, Ss] = /* @__PURE__ */ ue(ys), [Cs, ws] = /* @__PURE__ */ se(ys, [
	Ss,
	Co,
	ns
]), Ts = Co(), Es = ns(), [Ds, Os] = Cs(ys), [ks, As] = Cs(ys), js = /* @__PURE__ */ q((e) => {
	let { __scopeMenu: t, open: n = !1, children: r, dir: a, onOpenChange: o, modal: s = !0 } = e, c = Ts(t), [l, u] = i.useState(null), d = i.useRef(!1), f = it(o), p = K(a);
	return i.useEffect(() => {
		let e = /* @__PURE__ */ q(() => {
			d.current = !0, document.addEventListener("pointerdown", t, {
				capture: !0,
				once: !0
			}), document.addEventListener("pointermove", t, {
				capture: !0,
				once: !0
			});
		}, "handleKeyDown"), t = /* @__PURE__ */ q(() => d.current = !1, "handlePointer");
		return document.addEventListener("keydown", e, { capture: !0 }), () => {
			document.removeEventListener("keydown", e, { capture: !0 }), document.removeEventListener("pointerdown", t, { capture: !0 }), document.removeEventListener("pointermove", t, { capture: !0 });
		};
	}, []), i.useEffect(() => {
		if (!n) return;
		let e = /* @__PURE__ */ q(() => f(!1), "handleBlur");
		return window.addEventListener("blur", e), () => window.removeEventListener("blur", e);
	}, [n, f]), /* @__PURE__ */ (0, v.jsx)(Eo, {
		...c,
		children: /* @__PURE__ */ (0, v.jsx)(Ds, {
			scope: t,
			open: n,
			onOpenChange: f,
			content: l,
			onContentChange: u,
			children: /* @__PURE__ */ (0, v.jsx)(ks, {
				scope: t,
				onClose: i.useCallback(() => f(!1), [f]),
				isUsingKeyboardRef: d,
				dir: p,
				modal: s,
				children: r
			})
		})
	});
}, "Menu"), Ms = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { __scopeMenu: n, ...r } = e, i = Ts(n);
	return /* @__PURE__ */ (0, v.jsx)(Oo, {
		...i,
		...r,
		ref: t
	});
}, "MenuAnchor")), Ns = "MenuPortal", [Ps, Fs] = Cs(Ns, { forceMount: void 0 }), Is = /* @__PURE__ */ q((e) => {
	let { __scopeMenu: t, forceMount: n, children: r, container: i } = e, a = Os(Ns, t);
	return /* @__PURE__ */ (0, v.jsx)(Ps, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, v.jsx)(Ge, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, v.jsx)(Rt, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
}, "MenuPortal"), Ls = "MenuContent", [Rs, zs] = Cs(Ls), Bs = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let n = Fs(Ls, e.__scopeMenu), { forceMount: r = n.forceMount, ...i } = e, a = Os(Ls, e.__scopeMenu), o = As(Ls, e.__scopeMenu);
	return /* @__PURE__ */ (0, v.jsx)(bs.Provider, {
		scope: e.__scopeMenu,
		children: /* @__PURE__ */ (0, v.jsx)(Ge, {
			present: r || a.open,
			children: /* @__PURE__ */ (0, v.jsx)(bs.Slot, {
				scope: e.__scopeMenu,
				children: o.modal ? /* @__PURE__ */ (0, v.jsx)(Vs, {
					...i,
					ref: t
				}) : /* @__PURE__ */ (0, v.jsx)(Hs, {
					...i,
					ref: t
				})
			})
		})
	});
}, "MenuContent")), Vs = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let n = Os(Ls, e.__scopeMenu), r = i.useRef(null), a = h(t, r);
	return i.useEffect(() => {
		let e = r.current;
		if (e) return ur(e);
	}, []), /* @__PURE__ */ (0, v.jsx)(Ws, {
		...e,
		ref: a,
		trapFocus: n.open,
		disableOutsidePointerEvents: n.open,
		disableOutsideScroll: !0,
		onFocusOutside: H(e.onFocusOutside, (e) => e.preventDefault(), { checkForDefaultPrevented: !1 }),
		onDismiss: () => n.onOpenChange(!1)
	});
}, "MenuRootContentModal")), Hs = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let n = Os(Ls, e.__scopeMenu);
	return /* @__PURE__ */ (0, v.jsx)(Ws, {
		...e,
		ref: t,
		trapFocus: !1,
		disableOutsidePointerEvents: !1,
		disableOutsideScroll: !1,
		onDismiss: () => n.onOpenChange(!1)
	});
}, "MenuRootContentNonModal")), Us = /* @__PURE__ */ w("MenuContent.ScrollLock"), Ws = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { __scopeMenu: n, loop: r = !1, trapFocus: a, onOpenAutoFocus: o, onCloseAutoFocus: s, disableOutsidePointerEvents: c, onEntryFocus: l, onEscapeKeyDown: u, onPointerDownOutside: d, onFocusOutside: f, onInteractOutside: p, onDismiss: m, disableOutsideScroll: g, ..._ } = e, y = Os(Ls, n), b = As(Ls, n), x = Ts(n), S = Es(n), C = xs(n), [w, T] = i.useState(null), E = i.useRef(null), D = h(t, E, y.onContentChange), O = i.useRef(0), k = i.useRef(""), A = i.useRef(0), j = i.useRef(null), M = i.useRef("right"), N = i.useRef(0), ee = g ? tr : i.Fragment, te = g ? {
		as: Us,
		allowPinchZoom: !0
	} : void 0, P = /* @__PURE__ */ q((e) => {
		let t = k.current + e, n = C().filter((e) => !e.disabled), r = document.activeElement, i = n.find((e) => e.ref.current === r)?.textValue, a = hc(n.map((e) => e.textValue), t, i), o = n.find((e) => e.textValue === a)?.ref.current;
		(/* @__PURE__ */ q((function e(t) {
			k.current = t, window.clearTimeout(O.current), t !== "" && (O.current = window.setTimeout(() => e(""), 1e3));
		}), "updateSearch"))(t), o && setTimeout(() => o.focus());
	}, "handleTypeaheadSearch");
	i.useEffect(() => () => window.clearTimeout(O.current), []), Wt();
	let F = i.useCallback((e) => M.current === j.current?.side && _c(e, j.current?.area), []);
	return /* @__PURE__ */ (0, v.jsx)(Rs, {
		scope: n,
		searchRef: k,
		onItemEnter: i.useCallback((e) => {
			F(e) && e.preventDefault();
		}, [F]),
		onItemLeave: i.useCallback((e) => {
			F(e) || (E.current?.focus(), T(null));
		}, [F]),
		onTriggerLeave: i.useCallback((e) => {
			F(e) && e.preventDefault();
		}, [F]),
		pointerGraceTimerRef: A,
		onPointerGraceIntentChange: i.useCallback((e) => {
			j.current = e;
		}, []),
		children: /* @__PURE__ */ (0, v.jsx)(ee, {
			...te,
			children: /* @__PURE__ */ (0, v.jsx)(Tt, {
				asChild: !0,
				trapped: a,
				onMountAutoFocus: H(o, (e) => {
					e.preventDefault(), E.current?.focus({ preventScroll: !0 });
				}),
				onUnmountAutoFocus: s,
				children: /* @__PURE__ */ (0, v.jsx)(ft, {
					asChild: !0,
					disableOutsidePointerEvents: c,
					onEscapeKeyDown: u,
					onPointerDownOutside: d,
					onFocusOutside: f,
					onInteractOutside: p,
					onDismiss: m,
					children: /* @__PURE__ */ (0, v.jsx)(as, {
						asChild: !0,
						...S,
						dir: b.dir,
						orientation: "vertical",
						loop: r,
						currentTabStopId: w,
						onCurrentTabStopIdChange: T,
						onEntryFocus: H(l, (e) => {
							b.isUsingKeyboardRef.current || e.preventDefault();
						}),
						preventScrollOnEntryFocus: !0,
						children: /* @__PURE__ */ (0, v.jsx)(Mo, {
							role: "menu",
							"aria-orientation": "vertical",
							"data-state": uc(y.open),
							"data-radix-menu-content": "",
							dir: b.dir,
							...x,
							..._,
							ref: D,
							style: {
								outline: "none",
								..._.style
							},
							onKeyDown: H(_.onKeyDown, (e) => {
								let t = e.target.closest("[data-radix-menu-content]") === e.currentTarget, n = e.ctrlKey || e.altKey || e.metaKey, r = e.key.length === 1;
								t && (e.key === "Tab" && e.preventDefault(), !n && r && P(e.key));
								let i = E.current;
								if (e.target !== i || !vs.includes(e.key)) return;
								e.preventDefault();
								let a = C().filter((e) => !e.disabled).map((e) => e.ref.current);
								_s.includes(e.key) && a.reverse(), pc(a);
							}),
							onBlur: H(e.onBlur, (e) => {
								e.currentTarget.contains(e.target) || (window.clearTimeout(O.current), k.current = "");
							}),
							onPointerMove: H(e.onPointerMove, vc((e) => {
								let t = e.target, n = N.current !== e.clientX;
								if (e.currentTarget.contains(t) && n) {
									let t = e.clientX > N.current ? "right" : "left";
									M.current = t, N.current = e.clientX;
								}
							}))
						})
					})
				})
			})
		})
	});
}, "MenuContentImpl")), Gs = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, v.jsx)(I.div, {
		role: "group",
		...r,
		ref: t
	});
}, "MenuGroup")), Ks = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, v.jsx)(I.div, {
		...r,
		ref: t
	});
}, "MenuLabel")), qs = "MenuItem", Js = "menu.itemSelect", Ys = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { disabled: n = !1, onSelect: r, ...a } = e, o = i.useRef(null), s = As(qs, e.__scopeMenu), c = zs(qs, e.__scopeMenu), l = h(t, o), u = i.useRef(!1), d = /* @__PURE__ */ q(() => {
		let e = o.current;
		if (!n && e) {
			let t = new CustomEvent(Js, {
				bubbles: !0,
				cancelable: !0
			});
			e.addEventListener(Js, (e) => r?.(e), { once: !0 }), re(e, t), t.defaultPrevented ? u.current = !1 : s.onClose();
		}
	}, "handleSelect");
	return /* @__PURE__ */ (0, v.jsx)(Xs, {
		...a,
		ref: l,
		disabled: n,
		onClick: H(e.onClick, d),
		onPointerDown: (t) => {
			e.onPointerDown?.(t), u.current = !0;
		},
		onPointerUp: H(e.onPointerUp, (e) => {
			u.current || e.currentTarget?.click();
		}),
		onKeyDown: H(e.onKeyDown, (e) => {
			n || e.target !== e.currentTarget || c.searchRef.current !== "" && e.key === " " || hs.includes(e.key) && (e.currentTarget.click(), e.preventDefault());
		})
	});
}, "MenuItem")), Xs = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { __scopeMenu: n, disabled: r = !1, textValue: a, ...o } = e, s = zs(qs, n), c = Es(n), l = i.useRef(null), u = h(t, l), [d, f] = i.useState(!1), [p, m] = i.useState("");
	return i.useEffect(() => {
		let e = l.current;
		e && m((e.textContent ?? "").trim());
	}, [o.children]), /* @__PURE__ */ (0, v.jsx)(bs.ItemSlot, {
		scope: n,
		disabled: r,
		textValue: a ?? p,
		children: /* @__PURE__ */ (0, v.jsx)(cs, {
			asChild: !0,
			...c,
			focusable: !r,
			children: /* @__PURE__ */ (0, v.jsx)(I.div, {
				role: "menuitem",
				"data-highlighted": d ? "" : void 0,
				"aria-disabled": r || void 0,
				"data-disabled": r ? "" : void 0,
				...o,
				ref: u,
				onPointerMove: H(e.onPointerMove, vc((e) => {
					r ? s.onItemLeave(e) : (s.onItemEnter(e), e.defaultPrevented || e.currentTarget.focus({ preventScroll: !0 }));
				})),
				onPointerLeave: H(e.onPointerLeave, vc((e) => s.onItemLeave(e))),
				onFocus: H(e.onFocus, () => f(!0)),
				onBlur: H(e.onBlur, () => f(!1))
			})
		})
	});
}, "MenuItemImpl")), Zs = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { checked: n = !1, onCheckedChange: r, ...i } = e;
	return /* @__PURE__ */ (0, v.jsx)(ic, {
		scope: e.__scopeMenu,
		checked: n,
		children: /* @__PURE__ */ (0, v.jsx)(Ys, {
			role: "menuitemcheckbox",
			"aria-checked": dc(n) ? "mixed" : n,
			...i,
			ref: t,
			"data-state": fc(n),
			onSelect: H(i.onSelect, () => r?.(dc(n) ? !0 : !n), { checkForDefaultPrevented: !1 })
		})
	});
}, "MenuCheckboxItem")), [Qs, $s] = Cs("MenuRadioGroup", {
	value: void 0,
	onValueChange: /* @__PURE__ */ q(() => {}, "onValueChange")
}), ec = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { value: n, onValueChange: r, ...i } = e, a = it(r);
	return /* @__PURE__ */ (0, v.jsx)(Qs, {
		scope: e.__scopeMenu,
		value: n,
		onValueChange: a,
		children: /* @__PURE__ */ (0, v.jsx)(Gs, {
			...i,
			ref: t
		})
	});
}, "MenuRadioGroup")), tc = "MenuRadioItem", nc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { value: n, ...r } = e, i = $s(tc, e.__scopeMenu), a = n === i.value;
	return /* @__PURE__ */ (0, v.jsx)(ic, {
		scope: e.__scopeMenu,
		checked: a,
		children: /* @__PURE__ */ (0, v.jsx)(Ys, {
			role: "menuitemradio",
			"aria-checked": a,
			...r,
			ref: t,
			"data-state": fc(a),
			onSelect: H(r.onSelect, () => i.onValueChange?.(n), { checkForDefaultPrevented: !1 })
		})
	});
}, "MenuRadioItem")), rc = "MenuItemIndicator", [ic, ac] = Cs(rc, { checked: !1 }), oc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { __scopeMenu: n, forceMount: r, ...i } = e, a = ac(rc, n);
	return /* @__PURE__ */ (0, v.jsx)(Ge, {
		present: r || dc(a.checked) || a.checked === !0,
		children: /* @__PURE__ */ (0, v.jsx)(I.span, {
			...i,
			ref: t,
			"data-state": fc(a.checked)
		})
	});
}, "MenuItemIndicator")), sc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ q(function(e, t) {
	let { __scopeMenu: n, ...r } = e;
	return /* @__PURE__ */ (0, v.jsx)(I.div, {
		role: "separator",
		"aria-orientation": "horizontal",
		...r,
		ref: t
	});
}, "MenuSeparator")), [cc, lc] = Cs("MenuSub");
function uc(e) {
	return e ? "open" : "closed";
}
q(uc, "getOpenState");
function dc(e) {
	return e === "indeterminate";
}
q(dc, "isIndeterminate");
function fc(e) {
	return dc(e) ? "indeterminate" : e ? "checked" : "unchecked";
}
q(fc, "getCheckedState");
function pc(e) {
	let t = document.activeElement;
	for (let n of e) if (n === t || (n.focus(), document.activeElement !== t)) return;
}
q(pc, "focusFirst");
function mc(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
q(mc, "wrapArray");
function hc(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = mc(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
q(hc, "getNextMatch");
function gc(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e], s = t[a], c = o.x, l = o.y, u = s.x, d = s.y;
		l > r != d > r && n < (u - c) * (r - l) / (d - l) + c && (i = !i);
	}
	return i;
}
q(gc, "isPointInPolygon");
function _c(e, t) {
	return t ? gc({
		x: e.clientX,
		y: e.clientY
	}, t) : !1;
}
q(_c, "isPointerInGraceArea");
function vc(e) {
	return (t) => t.pointerType === "mouse" ? e(t) : void 0;
}
q(vc, "whenMouse");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-dropdown-menu@2.1.22_@types+react-dom@19.2.3_@types+react@19.2.17__@typ_96c14e467b4dac0e9372e3b8059d2d93/node_modules/@radix-ui/react-dropdown-menu/dist/index.mjs
var yc = Object.defineProperty, bc = (e, t) => yc(e, "name", {
	value: t,
	configurable: !0
}), xc = "DropdownMenu", [Sc, Cc] = /* @__PURE__ */ se(xc, [ws]), wc = ws(), [Tc, Ec] = Sc(xc), Dc = /* @__PURE__ */ bc((e) => {
	let { __scopeDropdownMenu: t, children: n, dir: r, open: a, defaultOpen: o, onOpenChange: s, modal: c = !0 } = e, l = wc(t), u = i.useRef(null), [d, f] = Le({
		prop: a,
		defaultProp: o ?? !1,
		onChange: s,
		caller: xc
	});
	return /* @__PURE__ */ (0, v.jsx)(Tc, {
		scope: t,
		triggerId: Qe(),
		triggerRef: u,
		contentId: Qe(),
		open: d,
		onOpenChange: f,
		onOpenToggle: i.useCallback(() => f((e) => !e), [f]),
		modal: c,
		children: /* @__PURE__ */ (0, v.jsx)(js, {
			...l,
			open: d,
			onOpenChange: f,
			dir: r,
			modal: c,
			children: n
		})
	});
}, "DropdownMenu"), Oc = "DropdownMenuTrigger", kc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, disabled: r = !1, ...i } = e, a = Ec(Oc, n), o = wc(n), s = h(t, a.triggerRef);
	return /* @__PURE__ */ (0, v.jsx)(Ms, {
		asChild: !0,
		...o,
		children: /* @__PURE__ */ (0, v.jsx)(I.button, {
			type: "button",
			id: a.triggerId,
			"aria-haspopup": "menu",
			"aria-expanded": a.open,
			"aria-controls": a.open ? a.contentId : void 0,
			"data-state": a.open ? "open" : "closed",
			"data-disabled": r ? "" : void 0,
			disabled: r,
			...i,
			ref: s,
			onPointerDown: H(e.onPointerDown, (e) => {
				!r && e.button === 0 && e.ctrlKey === !1 && (a.onOpenToggle(), a.open || e.preventDefault());
			}),
			onKeyDown: H(e.onKeyDown, (e) => {
				r || (["Enter", " "].includes(e.key) && a.onOpenToggle(), e.key === "ArrowDown" && a.onOpenChange(!0), [
					"Enter",
					" ",
					"ArrowDown"
				].includes(e.key) && e.preventDefault());
			})
		})
	});
}, "DropdownMenuTrigger")), Ac = /* @__PURE__ */ bc((e) => {
	let { __scopeDropdownMenu: t, ...n } = e, r = wc(t);
	return /* @__PURE__ */ (0, v.jsx)(Is, {
		...r,
		...n
	});
}, "DropdownMenuPortal"), jc = "DropdownMenuContent", Mc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, a = Ec(jc, n), o = wc(n), s = i.useRef(!1);
	return /* @__PURE__ */ (0, v.jsx)(Bs, {
		id: a.contentId,
		"aria-labelledby": a.triggerId,
		...o,
		...r,
		ref: t,
		onCloseAutoFocus: H(e.onCloseAutoFocus, (e) => {
			s.current || a.triggerRef.current?.focus(), s.current = !1, e.preventDefault();
		}),
		onInteractOutside: H(e.onInteractOutside, (e) => {
			let t = e.detail.originalEvent, n = t.button === 0 && t.ctrlKey === !0, r = t.button === 2 || n;
			(!a.modal || r) && (s.current = !0);
		}),
		style: {
			...e.style,
			"--radix-dropdown-menu-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-dropdown-menu-content-available-width": "var(--radix-popper-available-width)",
			"--radix-dropdown-menu-content-available-height": "var(--radix-popper-available-height)",
			"--radix-dropdown-menu-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-dropdown-menu-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
}, "DropdownMenuContent")), Nc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = wc(n);
	return /* @__PURE__ */ (0, v.jsx)(Gs, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuGroup")), Pc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = wc(n);
	return /* @__PURE__ */ (0, v.jsx)(Ks, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuLabel")), Fc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = wc(n);
	return /* @__PURE__ */ (0, v.jsx)(Ys, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuItem")), Ic = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = wc(n);
	return /* @__PURE__ */ (0, v.jsx)(Zs, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuCheckboxItem")), Lc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = wc(n);
	return /* @__PURE__ */ (0, v.jsx)(ec, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuRadioGroup")), Rc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = wc(n);
	return /* @__PURE__ */ (0, v.jsx)(nc, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuRadioItem")), zc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = wc(n);
	return /* @__PURE__ */ (0, v.jsx)(oc, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuItemIndicator")), Bc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ bc(function(e, t) {
	let { __scopeDropdownMenu: n, ...r } = e, i = wc(n);
	return /* @__PURE__ */ (0, v.jsx)(sc, {
		...i,
		...r,
		ref: t
	});
}, "DropdownMenuSeparator")), Vc = Object.defineProperty, Hc = (e, t) => Vc(e, "name", {
	value: t,
	configurable: !0
}), Uc, Wc = "HoverCard", [Gc, Kc] = /* @__PURE__ */ se(Wc, [Co]), qc = Co(), [Jc, Yc] = Gc(Wc), Xc = /* @__PURE__ */ Hc((e) => {
	let { __scopeHoverCard: t, children: n, open: r, defaultOpen: a, onOpenChange: o, openDelay: s = 700, closeDelay: c = 300 } = e, l = qc(t), u = i.useRef(0), d = i.useRef(0), f = i.useRef(!1), p = i.useRef(!1), [m, h] = Le({
		prop: r,
		defaultProp: a ?? !1,
		onChange: o,
		caller: Wc
	}), g = i.useCallback(() => {
		clearTimeout(d.current), u.current = window.setTimeout(() => h(!0), s);
	}, [s, h]), _ = i.useCallback(() => {
		clearTimeout(u.current), !f.current && !p.current && (d.current = window.setTimeout(() => h(!1), c));
	}, [c, h]), y = i.useCallback(() => h(!1), [h]);
	return i.useEffect(() => () => {
		clearTimeout(u.current), clearTimeout(d.current);
	}, []), /* @__PURE__ */ (0, v.jsx)(Jc, {
		scope: t,
		open: m,
		onOpenChange: h,
		onOpen: g,
		onClose: _,
		onDismiss: y,
		hasSelectionRef: f,
		isPointerDownOnContentRef: p,
		children: /* @__PURE__ */ (0, v.jsx)(Eo, {
			...l,
			children: n
		})
	});
}, "HoverCard"), Zc = "HoverCardTrigger", Qc = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ Hc(function(e, t) {
	let { __scopeHoverCard: n, ...r } = e, i = Yc(Zc, n), a = qc(n);
	return /* @__PURE__ */ (0, v.jsx)(Oo, {
		asChild: !0,
		...a,
		children: /* @__PURE__ */ (0, v.jsx)(I.a, {
			"data-state": i.open ? "open" : "closed",
			...r,
			ref: t,
			onPointerEnter: H(e.onPointerEnter, ol(i.onOpen)),
			onPointerLeave: H(e.onPointerLeave, ol(i.onClose)),
			onFocus: H(e.onFocus, i.onOpen),
			onBlur: H(e.onBlur, i.onClose),
			onTouchStart: H(e.onTouchStart, (e) => e.preventDefault())
		})
	});
}, "HoverCardTrigger")), $c = "HoverCardPortal", [el, tl] = Gc($c, { forceMount: void 0 }), nl = /* @__PURE__ */ Hc((e) => {
	let { __scopeHoverCard: t, forceMount: n, children: r, container: i } = e, a = Yc($c, t);
	return /* @__PURE__ */ (0, v.jsx)(el, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, v.jsx)(Ge, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, v.jsx)(Rt, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
}, "HoverCardPortal"), rl = "HoverCardContent", il = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ Hc(function(e, t) {
	let n = tl(rl, e.__scopeHoverCard), { forceMount: r = n.forceMount, ...i } = e, a = Yc(rl, e.__scopeHoverCard);
	return /* @__PURE__ */ (0, v.jsx)(Ge, {
		present: r || a.open,
		children: /* @__PURE__ */ (0, v.jsx)(al, {
			"data-state": a.open ? "open" : "closed",
			...i,
			onPointerEnter: H(e.onPointerEnter, ol(a.onOpen)),
			onPointerLeave: H(e.onPointerLeave, ol(a.onClose)),
			ref: t
		})
	});
}, "HoverCardContent")), al = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ Hc(function(e, t) {
	let { __scopeHoverCard: n, onEscapeKeyDown: r, onPointerDownOutside: a, onFocusOutside: o, onInteractOutside: s, ...c } = e, l = Yc(rl, n), u = qc(n), d = i.useRef(null), f = h(t, d), [p, m] = i.useState(!1);
	return i.useEffect(() => {
		if (p) {
			let e = document.body;
			return Uc = e.style.userSelect || e.style.webkitUserSelect, e.style.userSelect = "none", e.style.webkitUserSelect = "none", () => {
				e.style.userSelect = Uc, e.style.webkitUserSelect = Uc;
			};
		}
	}, [p]), i.useEffect(() => {
		if (d.current) {
			let e = /* @__PURE__ */ Hc(() => {
				m(!1), l.isPointerDownOnContentRef.current = !1, setTimeout(() => {
					document.getSelection()?.toString() !== "" && (l.hasSelectionRef.current = !0);
				});
			}, "handlePointerUp");
			return document.addEventListener("pointerup", e), () => {
				document.removeEventListener("pointerup", e), l.hasSelectionRef.current = !1, l.isPointerDownOnContentRef.current = !1;
			};
		}
	}, [l.isPointerDownOnContentRef, l.hasSelectionRef]), i.useEffect(() => {
		d.current && sl(d.current).forEach((e) => e.setAttribute("tabindex", "-1"));
	}), /* @__PURE__ */ (0, v.jsx)(ft, {
		asChild: !0,
		disableOutsidePointerEvents: !1,
		onInteractOutside: s,
		onEscapeKeyDown: r,
		onPointerDownOutside: a,
		onFocusOutside: H(o, (e) => {
			e.preventDefault();
		}),
		onDismiss: l.onDismiss,
		children: /* @__PURE__ */ (0, v.jsx)(Mo, {
			...u,
			...c,
			onPointerDown: H(c.onPointerDown, (e) => {
				e.currentTarget.contains(e.target) && m(!0), l.hasSelectionRef.current = !1, l.isPointerDownOnContentRef.current = !0;
			}),
			ref: f,
			style: {
				...c.style,
				userSelect: p ? "text" : void 0,
				WebkitUserSelect: p ? "text" : void 0,
				"--radix-hover-card-content-transform-origin": "var(--radix-popper-transform-origin)",
				"--radix-hover-card-content-available-width": "var(--radix-popper-available-width)",
				"--radix-hover-card-content-available-height": "var(--radix-popper-available-height)",
				"--radix-hover-card-trigger-width": "var(--radix-popper-anchor-width)",
				"--radix-hover-card-trigger-height": "var(--radix-popper-anchor-height)"
			}
		})
	});
}, "HoverCardContentImpl"));
function ol(e) {
	return (t) => t.pointerType === "touch" ? void 0 : e();
}
Hc(ol, "excludeTouch");
function sl(e) {
	let t = [], n = document.createTreeWalker(e, NodeFilter.SHOW_ELEMENT, { acceptNode: /* @__PURE__ */ Hc((e) => e.tabIndex >= 0 ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP, "acceptNode") });
	for (; n.nextNode();) t.push(n.currentNode);
	return t;
}
Hc(sl, "getTabbableNodes");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-tooltip@1.2.14_@types+react-dom@19.2.3_@types+react@19.2.17__@types+rea_41e436f8be643b53d00faca403cd0c2a/node_modules/@radix-ui/react-tooltip/dist/index.mjs
var cl = Object.defineProperty, ll = (e, t) => cl(e, "name", {
	value: t,
	configurable: !0
}), [ul, dl] = /* @__PURE__ */ se("Tooltip", [Co]), fl = Co(), pl = "TooltipProvider", ml = 700, hl = "tooltip.open", [gl, _l] = ul(pl), vl = /* @__PURE__ */ ll((e) => {
	let { __scopeTooltip: t, delayDuration: n = ml, skipDelayDuration: r = 300, disableHoverableContent: a = !1, children: o } = e, s = i.useRef(!0), c = i.useRef(!1), l = i.useRef(0);
	return i.useEffect(() => {
		let e = l.current;
		return () => window.clearTimeout(e);
	}, []), /* @__PURE__ */ (0, v.jsx)(gl, {
		scope: t,
		isOpenDelayedRef: s,
		delayDuration: n,
		onOpen: i.useCallback(() => {
			r <= 0 || (window.clearTimeout(l.current), s.current = !1);
		}, [r]),
		onClose: i.useCallback(() => {
			r <= 0 || (window.clearTimeout(l.current), l.current = window.setTimeout(() => s.current = !0, r));
		}, [r]),
		isPointerInTransitRef: c,
		onPointerInTransitChange: i.useCallback((e) => {
			c.current = e;
		}, []),
		disableHoverableContent: a,
		children: o
	});
}, "TooltipProvider"), yl = "Tooltip", [bl, xl] = ul(yl), Sl = /* @__PURE__ */ ll((e) => {
	let { __scopeTooltip: t, children: n, open: r, defaultOpen: a, onOpenChange: o, disableHoverableContent: s, delayDuration: c } = e, l = _l(yl, e.__scopeTooltip), u = fl(t), [d, f] = i.useState(null), [p, m] = i.useState(void 0), h = Qe(), g = i.useRef(0), _ = s ?? l.disableHoverableContent, y = c ?? l.delayDuration, b = i.useRef(!1), [x, S] = Le({
		prop: r,
		defaultProp: a ?? !1,
		onChange: /* @__PURE__ */ ll((e) => {
			e ? (l.onOpen(), document.dispatchEvent(new CustomEvent(hl))) : l.onClose(), o?.(e);
		}, "onChange"),
		caller: yl
	}), C = i.useMemo(() => x ? b.current ? "delayed-open" : "instant-open" : "closed", [x]), w = i.useCallback(() => {
		window.clearTimeout(g.current), g.current = 0, b.current = !1, S(!0);
	}, [S]), T = i.useCallback(() => {
		window.clearTimeout(g.current), g.current = 0, S(!1);
	}, [S]), E = i.useCallback(() => {
		window.clearTimeout(g.current), g.current = window.setTimeout(() => {
			b.current = !0, S(!0), g.current = 0;
		}, y);
	}, [y, S]);
	i.useEffect(() => () => {
		g.current &&= (window.clearTimeout(g.current), 0);
	}, []);
	let D = p ?? h;
	return /* @__PURE__ */ (0, v.jsx)(Eo, {
		...u,
		children: /* @__PURE__ */ (0, v.jsx)(bl, {
			scope: t,
			contentId: D,
			setContentId: m,
			open: x,
			stateAttribute: C,
			trigger: d,
			onTriggerChange: f,
			onTriggerEnter: i.useCallback(() => {
				l.isOpenDelayedRef.current ? E() : w();
			}, [
				l.isOpenDelayedRef,
				E,
				w
			]),
			onTriggerLeave: i.useCallback(() => {
				_ ? T() : (window.clearTimeout(g.current), g.current = 0);
			}, [T, _]),
			onOpen: w,
			onClose: T,
			disableHoverableContent: _,
			children: n
		})
	});
}, "Tooltip"), Cl = "TooltipTrigger", wl = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ ll(function(e, t) {
	let { __scopeTooltip: n, "aria-describedby": r, ...a } = e, o = xl(Cl, n), s = _l(Cl, n), c = fl(n), l = h(t, i.useRef(null), o.onTriggerChange), u = i.useRef(!1), d = i.useRef(!1), f = i.useCallback(() => u.current = !1, []);
	return i.useEffect(() => () => document.removeEventListener("pointerup", f), [f]), /* @__PURE__ */ (0, v.jsx)(Oo, {
		asChild: !0,
		...c,
		children: /* @__PURE__ */ (0, v.jsx)(I.button, {
			"aria-describedby": o.open ? Vl(r, o.contentId) : r,
			"data-state": o.stateAttribute,
			...a,
			ref: l,
			onPointerMove: H(e.onPointerMove, (e) => {
				e.pointerType !== "touch" && !d.current && !s.isPointerInTransitRef.current && (o.onTriggerEnter(), d.current = !0);
			}),
			onPointerLeave: H(e.onPointerLeave, () => {
				o.onTriggerLeave(), d.current = !1;
			}),
			onPointerDown: H(e.onPointerDown, () => {
				o.open && o.onClose(), u.current = !0, document.addEventListener("pointerup", f, { once: !0 });
			}),
			onFocus: H(e.onFocus, () => {
				u.current || o.onOpen();
			}),
			onBlur: H(e.onBlur, o.onClose),
			onClick: H(e.onClick, o.onClose)
		})
	});
}, "TooltipTrigger")), Tl = "TooltipPortal", [El, Dl] = ul(Tl, { forceMount: void 0 }), Ol = /* @__PURE__ */ ll((e) => {
	let { __scopeTooltip: t, forceMount: n, children: r, container: i } = e, a = xl(Tl, t);
	return /* @__PURE__ */ (0, v.jsx)(El, {
		scope: t,
		forceMount: n,
		children: /* @__PURE__ */ (0, v.jsx)(Ge, {
			present: n || a.open,
			children: /* @__PURE__ */ (0, v.jsx)(Rt, {
				asChild: !0,
				container: i,
				children: r
			})
		})
	});
}, "TooltipPortal"), kl = "TooltipContent", Al = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ ll(function(e, t) {
	let n = Dl(kl, e.__scopeTooltip), { forceMount: r = n.forceMount, side: i = "top", ...a } = e, o = xl(kl, e.__scopeTooltip);
	return /* @__PURE__ */ (0, v.jsx)(Ge, {
		present: r || o.open,
		children: o.disableHoverableContent ? /* @__PURE__ */ (0, v.jsx)(Nl, {
			side: i,
			...a,
			ref: t
		}) : /* @__PURE__ */ (0, v.jsx)(jl, {
			side: i,
			...a,
			ref: t
		})
	});
}, "TooltipContent")), jl = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ ll(function(e, t) {
	let n = xl(kl, e.__scopeTooltip), r = _l(kl, e.__scopeTooltip), a = i.useRef(null), o = h(t, a), [s, c] = i.useState(null), { trigger: l, onClose: u } = n, d = a.current, { onPointerInTransitChange: f } = r, p = i.useCallback(() => {
		c(null), f(!1);
	}, [f]), m = i.useCallback((e, t) => {
		let n = e.currentTarget, r = {
			x: e.clientX,
			y: e.clientY
		}, i = Il(r, Fl(r, n.getBoundingClientRect())), a = Ll(t.getBoundingClientRect()), o = zl([...i, ...a]);
		c(o), f(!0);
	}, [f]);
	return i.useEffect(() => () => p(), [p]), i.useEffect(() => {
		if (l && d) {
			let e = /* @__PURE__ */ ll((e) => m(e, d), "handleTriggerLeave"), t = /* @__PURE__ */ ll((e) => m(e, l), "handleContentLeave");
			return l.addEventListener("pointerleave", e), d.addEventListener("pointerleave", t), () => {
				l.removeEventListener("pointerleave", e), d.removeEventListener("pointerleave", t);
			};
		}
	}, [
		l,
		d,
		m,
		p
	]), i.useEffect(() => {
		if (s) {
			let e = /* @__PURE__ */ ll((e) => {
				let t = e.target, n = {
					x: e.clientX,
					y: e.clientY
				}, r = l?.contains(t) || d?.contains(t), i = !Rl(n, s);
				r ? p() : i && (p(), u());
			}, "handleTrackPointerGrace");
			return document.addEventListener("pointermove", e), () => document.removeEventListener("pointermove", e);
		}
	}, [
		l,
		d,
		s,
		u,
		p
	]), /* @__PURE__ */ (0, v.jsx)(Nl, {
		...e,
		ref: o
	});
}, "TooltipContentHoverable")), Ml = /* @__PURE__ */ D("TooltipContent"), Nl = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ ll(function(e, t) {
	let { __scopeTooltip: n, children: r, "aria-label": a, id: o, onEscapeKeyDown: s, onPointerDownOutside: c, ...l } = e, u = xl(kl, n), d = fl(n), { onClose: f } = u;
	i.useEffect(() => (document.addEventListener(hl, f), () => document.removeEventListener(hl, f)), [f]), i.useEffect(() => {
		if (u.trigger) {
			let e = /* @__PURE__ */ ll((e) => {
				e.target instanceof Node && e.target.contains(u.trigger) && f();
			}, "handleScroll");
			return window.addEventListener("scroll", e, { capture: !0 }), () => window.removeEventListener("scroll", e, { capture: !0 });
		}
	}, [u.trigger, f]);
	let { setContentId: p } = u;
	return Oe(() => (p(o), () => {
		p(void 0);
	}), [o, p]), /* @__PURE__ */ (0, v.jsx)(ft, {
		asChild: !0,
		disableOutsidePointerEvents: !1,
		onEscapeKeyDown: s,
		onPointerDownOutside: c,
		onFocusOutside: (e) => e.preventDefault(),
		onDismiss: f,
		children: /* @__PURE__ */ (0, v.jsxs)(Mo, {
			"data-state": u.stateAttribute,
			role: a ? void 0 : "tooltip",
			id: a ? void 0 : u.contentId,
			...d,
			...l,
			ref: t,
			style: {
				...l.style,
				"--radix-tooltip-content-transform-origin": "var(--radix-popper-transform-origin)",
				"--radix-tooltip-content-available-width": "var(--radix-popper-available-width)",
				"--radix-tooltip-content-available-height": "var(--radix-popper-available-height)",
				"--radix-tooltip-trigger-width": "var(--radix-popper-anchor-width)",
				"--radix-tooltip-trigger-height": "var(--radix-popper-anchor-height)"
			},
			children: [/* @__PURE__ */ (0, v.jsx)(Ml, { children: r }), a ? /* @__PURE__ */ (0, v.jsx)(ae, {
				id: u.contentId,
				role: "tooltip",
				children: a
			}) : null]
		})
	});
}, "TooltipContentImpl")), Pl = /* @__PURE__ */ i.forwardRef(/* @__PURE__ */ ll(function(e, t) {
	let { __scopeTooltip: n, ...r } = e, i = fl(n);
	return /* @__PURE__ */ (0, v.jsx)(Fo, {
		...i,
		...r,
		ref: t
	});
}, "TooltipArrow"));
function Fl(e, t) {
	let n = Math.abs(t.top - e.y), r = Math.abs(t.bottom - e.y), i = Math.abs(t.right - e.x), a = Math.abs(t.left - e.x);
	switch (Math.min(n, r, i, a)) {
		case a: return "left";
		case i: return "right";
		case n: return "top";
		case r: return "bottom";
		default: throw Error("unreachable");
	}
}
ll(Fl, "getExitSideFromRect");
function Il(e, t, n = 5) {
	let r = [];
	switch (t) {
		case "top":
			r.push({
				x: e.x - n,
				y: e.y + n
			}, {
				x: e.x + n,
				y: e.y + n
			});
			break;
		case "bottom":
			r.push({
				x: e.x - n,
				y: e.y - n
			}, {
				x: e.x + n,
				y: e.y - n
			});
			break;
		case "left":
			r.push({
				x: e.x + n,
				y: e.y - n
			}, {
				x: e.x + n,
				y: e.y + n
			});
			break;
		case "right":
			r.push({
				x: e.x - n,
				y: e.y - n
			}, {
				x: e.x - n,
				y: e.y + n
			});
			break;
	}
	return r;
}
ll(Il, "getPaddedExitPoints");
function Ll(e) {
	let { top: t, right: n, bottom: r, left: i } = e;
	return [
		{
			x: i,
			y: t
		},
		{
			x: n,
			y: t
		},
		{
			x: n,
			y: r
		},
		{
			x: i,
			y: r
		}
	];
}
ll(Ll, "getPointsFromRect");
function Rl(e, t) {
	let { x: n, y: r } = e, i = !1;
	for (let e = 0, a = t.length - 1; e < t.length; a = e++) {
		let o = t[e], s = t[a], c = o.x, l = o.y, u = s.x, d = s.y;
		l > r != d > r && n < (u - c) * (r - l) / (d - l) + c && (i = !i);
	}
	return i;
}
ll(Rl, "isPointInPolygon");
function zl(e) {
	let t = e.slice();
	return t.sort((e, t) => e.x < t.x ? -1 : e.x > t.x ? 1 : e.y < t.y ? -1 : +(e.y > t.y)), Bl(t);
}
ll(zl, "getHull");
function Bl(e) {
	if (e.length <= 1) return e.slice();
	let t = [];
	for (let n = 0; n < e.length; n++) {
		let r = e[n];
		for (; t.length >= 2;) {
			let e = t[t.length - 1], n = t[t.length - 2];
			if ((e.x - n.x) * (r.y - n.y) >= (e.y - n.y) * (r.x - n.x)) t.pop();
			else break;
		}
		t.push(r);
	}
	t.pop();
	let n = [];
	for (let t = e.length - 1; t >= 0; t--) {
		let r = e[t];
		for (; n.length >= 2;) {
			let e = n[n.length - 1], t = n[n.length - 2];
			if ((e.x - t.x) * (r.y - t.y) >= (e.y - t.y) * (r.x - t.x)) n.pop();
			else break;
		}
		n.push(r);
	}
	return n.pop(), t.length === 1 && n.length === 1 && t[0].x === n[0].x && t[0].y === n[0].y ? t : t.concat(n);
}
ll(Bl, "getHullPresorted");
function Vl(...e) {
	let t = /* @__PURE__ */ new Set();
	for (let n of e) if (typeof n == "string") for (let e of String(n).trim().split(/\s+/)) e && t.add(e);
	return t.size > 0 ? Array.from(t).join(" ") : void 0;
}
ll(Vl, "concatAriaDescribedby");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/tailwind-merge@3.6.0/node_modules/tailwind-merge/dist/bundle-mjs.mjs
var Hl = (e, t) => {
	let n = Array(e.length + t.length);
	for (let t = 0; t < e.length; t++) n[t] = e[t];
	for (let r = 0; r < t.length; r++) n[e.length + r] = t[r];
	return n;
}, Ul = (e, t) => ({
	classGroupId: e,
	validator: t
}), Wl = (e = /* @__PURE__ */ new Map(), t = null, n) => ({
	nextPart: e,
	validators: t,
	classGroupId: n
}), Gl = "-", Kl = [], ql = "arbitrary..", Jl = (e) => {
	let t = Zl(e), { conflictingClassGroups: n, conflictingClassGroupModifiers: r } = e;
	return {
		getClassGroupId: (e) => {
			if (e.startsWith("[") && e.endsWith("]")) return Xl(e);
			let n = e.split(Gl);
			return Yl(n, +(n[0] === "" && n.length > 1), t);
		},
		getConflictingClassGroupIds: (e, t) => {
			if (t) {
				let t = r[e], i = n[e];
				return t ? i ? Hl(i, t) : t : i || Kl;
			}
			return n[e] || Kl;
		}
	};
}, Yl = (e, t, n) => {
	if (e.length - t === 0) return n.classGroupId;
	let r = e[t], i = n.nextPart.get(r);
	if (i) {
		let n = Yl(e, t + 1, i);
		if (n) return n;
	}
	let a = n.validators;
	if (a === null) return;
	let o = t === 0 ? e.join(Gl) : e.slice(t).join(Gl), s = a.length;
	for (let e = 0; e < s; e++) {
		let t = a[e];
		if (t.validator(o)) return t.classGroupId;
	}
}, Xl = (e) => e.slice(1, -1).indexOf(":") === -1 ? void 0 : (() => {
	let t = e.slice(1, -1), n = t.indexOf(":"), r = t.slice(0, n);
	return r ? ql + r : void 0;
})(), Zl = (e) => {
	let { theme: t, classGroups: n } = e;
	return Ql(n, t);
}, Ql = (e, t) => {
	let n = Wl();
	for (let r in e) {
		let i = e[r];
		$l(i, n, r, t);
	}
	return n;
}, $l = (e, t, n, r) => {
	let i = e.length;
	for (let a = 0; a < i; a++) {
		let i = e[a];
		eu(i, t, n, r);
	}
}, eu = (e, t, n, r) => {
	if (typeof e == "string") {
		tu(e, t, n);
		return;
	}
	if (typeof e == "function") {
		nu(e, t, n, r);
		return;
	}
	ru(e, t, n, r);
}, tu = (e, t, n) => {
	let r = e === "" ? t : iu(t, e);
	r.classGroupId = n;
}, nu = (e, t, n, r) => {
	if (au(e)) {
		$l(e(r), t, n, r);
		return;
	}
	t.validators === null && (t.validators = []), t.validators.push(Ul(n, e));
}, ru = (e, t, n, r) => {
	let i = Object.entries(e), a = i.length;
	for (let e = 0; e < a; e++) {
		let [a, o] = i[e];
		$l(o, iu(t, a), n, r);
	}
}, iu = (e, t) => {
	let n = e, r = t.split(Gl), i = r.length;
	for (let e = 0; e < i; e++) {
		let t = r[e], i = n.nextPart.get(t);
		i || (i = Wl(), n.nextPart.set(t, i)), n = i;
	}
	return n;
}, au = (e) => "isThemeGetter" in e && e.isThemeGetter === !0, ou = (e) => {
	if (e < 1) return {
		get: () => void 0,
		set: () => {}
	};
	let t = 0, n = Object.create(null), r = Object.create(null), i = (i, a) => {
		n[i] = a, t++, t > e && (t = 0, r = n, n = Object.create(null));
	};
	return {
		get(e) {
			let t = n[e];
			if (t !== void 0) return t;
			if ((t = r[e]) !== void 0) return i(e, t), t;
		},
		set(e, t) {
			e in n ? n[e] = t : i(e, t);
		}
	};
}, su = "!", cu = ":", lu = [], uu = (e, t, n, r, i) => ({
	modifiers: e,
	hasImportantModifier: t,
	baseClassName: n,
	maybePostfixModifierPosition: r,
	isExternal: i
}), du = (e) => {
	let { prefix: t, experimentalParseClassName: n } = e, r = (e) => {
		let t = [], n = 0, r = 0, i = 0, a, o = e.length;
		for (let s = 0; s < o; s++) {
			let o = e[s];
			if (n === 0 && r === 0) {
				if (o === cu) {
					t.push(e.slice(i, s)), i = s + 1;
					continue;
				}
				if (o === "/") {
					a = s;
					continue;
				}
			}
			o === "[" ? n++ : o === "]" ? n-- : o === "(" ? r++ : o === ")" && r--;
		}
		let s = t.length === 0 ? e : e.slice(i), c = s, l = !1;
		s.endsWith(su) ? (c = s.slice(0, -1), l = !0) : s.startsWith(su) && (c = s.slice(1), l = !0);
		let u = a && a > i ? a - i : void 0;
		return uu(t, l, c, u);
	};
	if (t) {
		let e = t + cu, n = r;
		r = (t) => t.startsWith(e) ? n(t.slice(e.length)) : uu(lu, !1, t, void 0, !0);
	}
	if (n) {
		let e = r;
		r = (t) => n({
			className: t,
			parseClassName: e
		});
	}
	return r;
}, fu = (e) => {
	let t = /* @__PURE__ */ new Map();
	return e.orderSensitiveModifiers.forEach((e, n) => {
		t.set(e, 1e6 + n);
	}), (e) => {
		let n = [], r = [];
		for (let i = 0; i < e.length; i++) {
			let a = e[i], o = a[0] === "[", s = t.has(a);
			o || s ? (r.length > 0 && (r.sort(), n.push(...r), r = []), n.push(a)) : r.push(a);
		}
		return r.length > 0 && (r.sort(), n.push(...r)), n;
	};
}, pu = (e) => ({
	cache: ou(e.cacheSize),
	parseClassName: du(e),
	sortModifiers: fu(e),
	postfixLookupClassGroupIds: mu(e),
	...Jl(e)
}), mu = (e) => {
	let t = Object.create(null), n = e.postfixLookupClassGroups;
	if (n) for (let e = 0; e < n.length; e++) t[n[e]] = !0;
	return t;
}, hu = /\s+/, gu = (e, t) => {
	let { parseClassName: n, getClassGroupId: r, getConflictingClassGroupIds: i, sortModifiers: a, postfixLookupClassGroupIds: o } = t, s = [], c = e.trim().split(hu), l = "";
	for (let e = c.length - 1; e >= 0; --e) {
		let t = c[e], { isExternal: u, modifiers: d, hasImportantModifier: f, baseClassName: p, maybePostfixModifierPosition: m } = n(t);
		if (u) {
			l = t + (l.length > 0 ? " " + l : l);
			continue;
		}
		let h = !!m, g;
		if (h) {
			g = r(p.substring(0, m));
			let e = g && o[g] ? r(p) : void 0;
			e && e !== g && (g = e, h = !1);
		} else g = r(p);
		if (!g) {
			if (!h) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			if (g = r(p), !g) {
				l = t + (l.length > 0 ? " " + l : l);
				continue;
			}
			h = !1;
		}
		let _ = d.length === 0 ? "" : d.length === 1 ? d[0] : a(d).join(":"), v = f ? _ + su : _, y = v + g;
		if (s.indexOf(y) > -1) continue;
		s.push(y);
		let b = i(g, h);
		for (let e = 0; e < b.length; ++e) {
			let t = b[e];
			s.push(v + t);
		}
		l = t + (l.length > 0 ? " " + l : l);
	}
	return l;
}, _u = (...e) => {
	let t = 0, n, r, i = "";
	for (; t < e.length;) (n = e[t++]) && (r = vu(n)) && (i && (i += " "), i += r);
	return i;
}, vu = (e) => {
	if (typeof e == "string") return e;
	let t, n = "";
	for (let r = 0; r < e.length; r++) e[r] && (t = vu(e[r])) && (n && (n += " "), n += t);
	return n;
}, yu = (e, ...t) => {
	let n, r, i, a, o = (o) => (n = pu(t.reduce((e, t) => t(e), e())), r = n.cache.get, i = n.cache.set, a = s, s(o)), s = (e) => {
		let t = r(e);
		if (t) return t;
		let a = gu(e, n);
		return i(e, a), a;
	};
	return a = o, (...e) => a(_u(...e));
}, bu = [], xu = (e) => {
	let t = (t) => t[e] || bu;
	return t.isThemeGetter = !0, t;
}, Su = /^\[(?:(\w[\w-]*):)?(.+)\]$/i, Cu = /^\((?:(\w[\w-]*):)?(.+)\)$/i, wu = /^\d+(?:\.\d+)?\/\d+(?:\.\d+)?$/, Tu = /^(\d+(\.\d+)?)?(xs|sm|md|lg|xl)$/, Eu = /\d+(%|px|r?em|[sdl]?v([hwib]|min|max)|pt|pc|in|cm|mm|cap|ch|ex|r?lh|cq(w|h|i|b|min|max))|\b(calc|min|max|clamp)\(.+\)|^0$/, Du = /^(rgba?|hsla?|hwb|(ok)?(lab|lch)|color-mix)\(.+\)$/, Ou = /^(inset_)?-?((\d+)?\.?(\d+)[a-z]+|0)_-?((\d+)?\.?(\d+)[a-z]+|0)/, ku = /^(url|image|image-set|cross-fade|element|(repeating-)?(linear|radial|conic)-gradient)\(.+\)$/, Au = (e) => wu.test(e), J = (e) => !!e && !Number.isNaN(Number(e)), ju = (e) => !!e && Number.isInteger(Number(e)), Mu = (e) => e.endsWith("%") && J(e.slice(0, -1)), Nu = (e) => Tu.test(e), Pu = () => !0, Fu = (e) => Eu.test(e) && !Du.test(e), Iu = () => !1, Lu = (e) => Ou.test(e), Ru = (e) => ku.test(e), zu = (e) => !Y(e) && !X(e), Bu = (e) => e.startsWith("@container") && (e[10] === "/" && e[11] !== void 0 || e[11] === "s" && e[16] !== void 0 && e.startsWith("-size/", 10) || e[11] === "n" && e[18] !== void 0 && e.startsWith("-normal/", 10)), Vu = (e) => nd(e, od, Iu), Y = (e) => Su.test(e), Hu = (e) => nd(e, sd, Fu), Uu = (e) => nd(e, cd, J), Wu = (e) => nd(e, ud, Pu), Gu = (e) => nd(e, ld, Iu), Ku = (e) => nd(e, id, Iu), qu = (e) => nd(e, ad, Ru), Ju = (e) => nd(e, dd, Lu), X = (e) => Cu.test(e), Yu = (e) => rd(e, sd), Xu = (e) => rd(e, ld), Zu = (e) => rd(e, id), Qu = (e) => rd(e, od), $u = (e) => rd(e, ad), ed = (e) => rd(e, dd, !0), td = (e) => rd(e, ud, !0), nd = (e, t, n) => {
	let r = Su.exec(e);
	return r ? r[1] ? t(r[1]) : n(r[2]) : !1;
}, rd = (e, t, n = !1) => {
	let r = Cu.exec(e);
	return r ? r[1] ? t(r[1]) : n : !1;
}, id = (e) => e === "position" || e === "percentage", ad = (e) => e === "image" || e === "url", od = (e) => e === "length" || e === "size" || e === "bg-size", sd = (e) => e === "length", cd = (e) => e === "number", ld = (e) => e === "family-name", ud = (e) => e === "number" || e === "weight", dd = (e) => e === "shadow", fd = /*#__PURE__*/ yu(() => {
	let e = xu("color"), t = xu("font"), n = xu("text"), r = xu("font-weight"), i = xu("tracking"), a = xu("leading"), o = xu("breakpoint"), s = xu("container"), c = xu("spacing"), l = xu("radius"), u = xu("shadow"), d = xu("inset-shadow"), f = xu("text-shadow"), p = xu("drop-shadow"), m = xu("blur"), h = xu("perspective"), g = xu("aspect"), _ = xu("ease"), v = xu("animate"), y = () => [
		"auto",
		"avoid",
		"all",
		"avoid-page",
		"page",
		"left",
		"right",
		"column"
	], b = () => [
		"center",
		"top",
		"bottom",
		"left",
		"right",
		"top-left",
		"left-top",
		"top-right",
		"right-top",
		"bottom-right",
		"right-bottom",
		"bottom-left",
		"left-bottom"
	], x = () => [
		...b(),
		X,
		Y
	], S = () => [
		"auto",
		"hidden",
		"clip",
		"visible",
		"scroll"
	], C = () => [
		"auto",
		"contain",
		"none"
	], w = () => [
		X,
		Y,
		c
	], T = () => [
		Au,
		"full",
		"auto",
		...w()
	], E = () => [
		ju,
		"none",
		"subgrid",
		X,
		Y
	], D = () => [
		"auto",
		{ span: [
			"full",
			ju,
			X,
			Y
		] },
		ju,
		X,
		Y
	], O = () => [
		ju,
		"auto",
		X,
		Y
	], k = () => [
		"auto",
		"min",
		"max",
		"fr",
		X,
		Y
	], A = () => [
		"start",
		"end",
		"center",
		"between",
		"around",
		"evenly",
		"stretch",
		"baseline",
		"center-safe",
		"end-safe"
	], j = () => [
		"start",
		"end",
		"center",
		"stretch",
		"center-safe",
		"end-safe"
	], M = () => ["auto", ...w()], N = () => [
		Au,
		"auto",
		"full",
		"dvw",
		"dvh",
		"lvw",
		"lvh",
		"svw",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], ee = () => [
		Au,
		"screen",
		"full",
		"dvw",
		"lvw",
		"svw",
		"min",
		"max",
		"fit",
		...w()
	], te = () => [
		Au,
		"screen",
		"full",
		"lh",
		"dvh",
		"lvh",
		"svh",
		"min",
		"max",
		"fit",
		...w()
	], P = () => [
		e,
		X,
		Y
	], F = () => [
		...b(),
		Zu,
		Ku,
		{ position: [X, Y] }
	], ne = () => ["no-repeat", { repeat: [
		"",
		"x",
		"y",
		"space",
		"round"
	] }], I = () => [
		"auto",
		"cover",
		"contain",
		Qu,
		Vu,
		{ size: [X, Y] }
	], re = () => [
		Mu,
		Yu,
		Hu
	], L = () => [
		"",
		"none",
		"full",
		l,
		X,
		Y
	], R = () => [
		"",
		J,
		Yu,
		Hu
	], ie = () => [
		"solid",
		"dashed",
		"dotted",
		"double"
	], ae = () => [
		"normal",
		"multiply",
		"screen",
		"overlay",
		"darken",
		"lighten",
		"color-dodge",
		"color-burn",
		"hard-light",
		"soft-light",
		"difference",
		"exclusion",
		"hue",
		"saturation",
		"color",
		"luminosity"
	], z = () => [
		J,
		Mu,
		Zu,
		Ku
	], B = () => [
		"",
		"none",
		m,
		X,
		Y
	], oe = () => [
		"none",
		J,
		X,
		Y
	], se = () => [
		"none",
		J,
		X,
		Y
	], ce = () => [
		J,
		X,
		Y
	], le = () => [
		Au,
		"full",
		...w()
	];
	return {
		cacheSize: 500,
		theme: {
			animate: [
				"spin",
				"ping",
				"pulse",
				"bounce"
			],
			aspect: ["video"],
			blur: [Nu],
			breakpoint: [Nu],
			color: [Pu],
			container: [Nu],
			"drop-shadow": [Nu],
			ease: [
				"in",
				"out",
				"in-out"
			],
			font: [zu],
			"font-weight": [
				"thin",
				"extralight",
				"light",
				"normal",
				"medium",
				"semibold",
				"bold",
				"extrabold",
				"black"
			],
			"inset-shadow": [Nu],
			leading: [
				"none",
				"tight",
				"snug",
				"normal",
				"relaxed",
				"loose"
			],
			perspective: [
				"dramatic",
				"near",
				"normal",
				"midrange",
				"distant",
				"none"
			],
			radius: [Nu],
			shadow: [Nu],
			spacing: ["px", J],
			text: [Nu],
			"text-shadow": [Nu],
			tracking: [
				"tighter",
				"tight",
				"normal",
				"wide",
				"wider",
				"widest"
			]
		},
		classGroups: {
			aspect: [{ aspect: [
				"auto",
				"square",
				Au,
				Y,
				X,
				g
			] }],
			container: ["container"],
			"container-type": [{ "@container": [
				"",
				"normal",
				"size",
				X,
				Y
			] }],
			"container-named": [Bu],
			columns: [{ columns: [
				J,
				Y,
				X,
				s
			] }],
			"break-after": [{ "break-after": y() }],
			"break-before": [{ "break-before": y() }],
			"break-inside": [{ "break-inside": [
				"auto",
				"avoid",
				"avoid-page",
				"avoid-column"
			] }],
			"box-decoration": [{ "box-decoration": ["slice", "clone"] }],
			box: [{ box: ["border", "content"] }],
			display: [
				"block",
				"inline-block",
				"inline",
				"flex",
				"inline-flex",
				"table",
				"inline-table",
				"table-caption",
				"table-cell",
				"table-column",
				"table-column-group",
				"table-footer-group",
				"table-header-group",
				"table-row-group",
				"table-row",
				"flow-root",
				"grid",
				"inline-grid",
				"contents",
				"list-item",
				"hidden"
			],
			sr: ["sr-only", "not-sr-only"],
			float: [{ float: [
				"right",
				"left",
				"none",
				"start",
				"end"
			] }],
			clear: [{ clear: [
				"left",
				"right",
				"both",
				"none",
				"start",
				"end"
			] }],
			isolation: ["isolate", "isolation-auto"],
			"object-fit": [{ object: [
				"contain",
				"cover",
				"fill",
				"none",
				"scale-down"
			] }],
			"object-position": [{ object: x() }],
			overflow: [{ overflow: S() }],
			"overflow-x": [{ "overflow-x": S() }],
			"overflow-y": [{ "overflow-y": S() }],
			overscroll: [{ overscroll: C() }],
			"overscroll-x": [{ "overscroll-x": C() }],
			"overscroll-y": [{ "overscroll-y": C() }],
			position: [
				"static",
				"fixed",
				"absolute",
				"relative",
				"sticky"
			],
			inset: [{ inset: T() }],
			"inset-x": [{ "inset-x": T() }],
			"inset-y": [{ "inset-y": T() }],
			start: [{
				"inset-s": T(),
				start: T()
			}],
			end: [{
				"inset-e": T(),
				end: T()
			}],
			"inset-bs": [{ "inset-bs": T() }],
			"inset-be": [{ "inset-be": T() }],
			top: [{ top: T() }],
			right: [{ right: T() }],
			bottom: [{ bottom: T() }],
			left: [{ left: T() }],
			visibility: [
				"visible",
				"invisible",
				"collapse"
			],
			z: [{ z: [
				ju,
				"auto",
				X,
				Y
			] }],
			basis: [{ basis: [
				Au,
				"full",
				"auto",
				s,
				...w()
			] }],
			"flex-direction": [{ flex: [
				"row",
				"row-reverse",
				"col",
				"col-reverse"
			] }],
			"flex-wrap": [{ flex: [
				"nowrap",
				"wrap",
				"wrap-reverse"
			] }],
			flex: [{ flex: [
				J,
				Au,
				"auto",
				"initial",
				"none",
				Y
			] }],
			grow: [{ grow: [
				"",
				J,
				X,
				Y
			] }],
			shrink: [{ shrink: [
				"",
				J,
				X,
				Y
			] }],
			order: [{ order: [
				ju,
				"first",
				"last",
				"none",
				X,
				Y
			] }],
			"grid-cols": [{ "grid-cols": E() }],
			"col-start-end": [{ col: D() }],
			"col-start": [{ "col-start": O() }],
			"col-end": [{ "col-end": O() }],
			"grid-rows": [{ "grid-rows": E() }],
			"row-start-end": [{ row: D() }],
			"row-start": [{ "row-start": O() }],
			"row-end": [{ "row-end": O() }],
			"grid-flow": [{ "grid-flow": [
				"row",
				"col",
				"dense",
				"row-dense",
				"col-dense"
			] }],
			"auto-cols": [{ "auto-cols": k() }],
			"auto-rows": [{ "auto-rows": k() }],
			gap: [{ gap: w() }],
			"gap-x": [{ "gap-x": w() }],
			"gap-y": [{ "gap-y": w() }],
			"justify-content": [{ justify: [...A(), "normal"] }],
			"justify-items": [{ "justify-items": [...j(), "normal"] }],
			"justify-self": [{ "justify-self": ["auto", ...j()] }],
			"align-content": [{ content: ["normal", ...A()] }],
			"align-items": [{ items: [...j(), { baseline: ["", "last"] }] }],
			"align-self": [{ self: [
				"auto",
				...j(),
				{ baseline: ["", "last"] }
			] }],
			"place-content": [{ "place-content": A() }],
			"place-items": [{ "place-items": [...j(), "baseline"] }],
			"place-self": [{ "place-self": ["auto", ...j()] }],
			p: [{ p: w() }],
			px: [{ px: w() }],
			py: [{ py: w() }],
			ps: [{ ps: w() }],
			pe: [{ pe: w() }],
			pbs: [{ pbs: w() }],
			pbe: [{ pbe: w() }],
			pt: [{ pt: w() }],
			pr: [{ pr: w() }],
			pb: [{ pb: w() }],
			pl: [{ pl: w() }],
			m: [{ m: M() }],
			mx: [{ mx: M() }],
			my: [{ my: M() }],
			ms: [{ ms: M() }],
			me: [{ me: M() }],
			mbs: [{ mbs: M() }],
			mbe: [{ mbe: M() }],
			mt: [{ mt: M() }],
			mr: [{ mr: M() }],
			mb: [{ mb: M() }],
			ml: [{ ml: M() }],
			"space-x": [{ "space-x": w() }],
			"space-x-reverse": ["space-x-reverse"],
			"space-y": [{ "space-y": w() }],
			"space-y-reverse": ["space-y-reverse"],
			size: [{ size: N() }],
			"inline-size": [{ inline: ["auto", ...ee()] }],
			"min-inline-size": [{ "min-inline": ["auto", ...ee()] }],
			"max-inline-size": [{ "max-inline": ["none", ...ee()] }],
			"block-size": [{ block: ["auto", ...te()] }],
			"min-block-size": [{ "min-block": ["auto", ...te()] }],
			"max-block-size": [{ "max-block": ["none", ...te()] }],
			w: [{ w: [
				s,
				"screen",
				...N()
			] }],
			"min-w": [{ "min-w": [
				s,
				"screen",
				"none",
				...N()
			] }],
			"max-w": [{ "max-w": [
				s,
				"screen",
				"none",
				"prose",
				{ screen: [o] },
				...N()
			] }],
			h: [{ h: [
				"screen",
				"lh",
				...N()
			] }],
			"min-h": [{ "min-h": [
				"screen",
				"lh",
				"none",
				...N()
			] }],
			"max-h": [{ "max-h": [
				"screen",
				"lh",
				...N()
			] }],
			"font-size": [{ text: [
				"base",
				n,
				Yu,
				Hu
			] }],
			"font-smoothing": ["antialiased", "subpixel-antialiased"],
			"font-style": ["italic", "not-italic"],
			"font-weight": [{ font: [
				r,
				td,
				Wu
			] }],
			"font-stretch": [{ "font-stretch": [
				"ultra-condensed",
				"extra-condensed",
				"condensed",
				"semi-condensed",
				"normal",
				"semi-expanded",
				"expanded",
				"extra-expanded",
				"ultra-expanded",
				Mu,
				Y
			] }],
			"font-family": [{ font: [
				Xu,
				Gu,
				t
			] }],
			"font-features": [{ "font-features": [Y] }],
			"fvn-normal": ["normal-nums"],
			"fvn-ordinal": ["ordinal"],
			"fvn-slashed-zero": ["slashed-zero"],
			"fvn-figure": ["lining-nums", "oldstyle-nums"],
			"fvn-spacing": ["proportional-nums", "tabular-nums"],
			"fvn-fraction": ["diagonal-fractions", "stacked-fractions"],
			tracking: [{ tracking: [
				i,
				X,
				Y
			] }],
			"line-clamp": [{ "line-clamp": [
				J,
				"none",
				X,
				Uu
			] }],
			leading: [{ leading: [a, ...w()] }],
			"list-image": [{ "list-image": [
				"none",
				X,
				Y
			] }],
			"list-style-position": [{ list: ["inside", "outside"] }],
			"list-style-type": [{ list: [
				"disc",
				"decimal",
				"none",
				X,
				Y
			] }],
			"text-alignment": [{ text: [
				"left",
				"center",
				"right",
				"justify",
				"start",
				"end"
			] }],
			"placeholder-color": [{ placeholder: P() }],
			"text-color": [{ text: P() }],
			"text-decoration": [
				"underline",
				"overline",
				"line-through",
				"no-underline"
			],
			"text-decoration-style": [{ decoration: [...ie(), "wavy"] }],
			"text-decoration-thickness": [{ decoration: [
				J,
				"from-font",
				"auto",
				X,
				Hu
			] }],
			"text-decoration-color": [{ decoration: P() }],
			"underline-offset": [{ "underline-offset": [
				J,
				"auto",
				X,
				Y
			] }],
			"text-transform": [
				"uppercase",
				"lowercase",
				"capitalize",
				"normal-case"
			],
			"text-overflow": [
				"truncate",
				"text-ellipsis",
				"text-clip"
			],
			"text-wrap": [{ text: [
				"wrap",
				"nowrap",
				"balance",
				"pretty"
			] }],
			indent: [{ indent: w() }],
			"tab-size": [{ tab: [
				ju,
				X,
				Y
			] }],
			"vertical-align": [{ align: [
				"baseline",
				"top",
				"middle",
				"bottom",
				"text-top",
				"text-bottom",
				"sub",
				"super",
				X,
				Y
			] }],
			whitespace: [{ whitespace: [
				"normal",
				"nowrap",
				"pre",
				"pre-line",
				"pre-wrap",
				"break-spaces"
			] }],
			break: [{ break: [
				"normal",
				"words",
				"all",
				"keep"
			] }],
			wrap: [{ wrap: [
				"break-word",
				"anywhere",
				"normal"
			] }],
			hyphens: [{ hyphens: [
				"none",
				"manual",
				"auto"
			] }],
			content: [{ content: [
				"none",
				X,
				Y
			] }],
			"bg-attachment": [{ bg: [
				"fixed",
				"local",
				"scroll"
			] }],
			"bg-clip": [{ "bg-clip": [
				"border",
				"padding",
				"content",
				"text"
			] }],
			"bg-origin": [{ "bg-origin": [
				"border",
				"padding",
				"content"
			] }],
			"bg-position": [{ bg: F() }],
			"bg-repeat": [{ bg: ne() }],
			"bg-size": [{ bg: I() }],
			"bg-image": [{ bg: [
				"none",
				{
					linear: [
						{ to: [
							"t",
							"tr",
							"r",
							"br",
							"b",
							"bl",
							"l",
							"tl"
						] },
						ju,
						X,
						Y
					],
					radial: [
						"",
						X,
						Y
					],
					conic: [
						ju,
						X,
						Y
					]
				},
				$u,
				qu
			] }],
			"bg-color": [{ bg: P() }],
			"gradient-from-pos": [{ from: re() }],
			"gradient-via-pos": [{ via: re() }],
			"gradient-to-pos": [{ to: re() }],
			"gradient-from": [{ from: P() }],
			"gradient-via": [{ via: P() }],
			"gradient-to": [{ to: P() }],
			rounded: [{ rounded: L() }],
			"rounded-s": [{ "rounded-s": L() }],
			"rounded-e": [{ "rounded-e": L() }],
			"rounded-t": [{ "rounded-t": L() }],
			"rounded-r": [{ "rounded-r": L() }],
			"rounded-b": [{ "rounded-b": L() }],
			"rounded-l": [{ "rounded-l": L() }],
			"rounded-ss": [{ "rounded-ss": L() }],
			"rounded-se": [{ "rounded-se": L() }],
			"rounded-ee": [{ "rounded-ee": L() }],
			"rounded-es": [{ "rounded-es": L() }],
			"rounded-tl": [{ "rounded-tl": L() }],
			"rounded-tr": [{ "rounded-tr": L() }],
			"rounded-br": [{ "rounded-br": L() }],
			"rounded-bl": [{ "rounded-bl": L() }],
			"border-w": [{ border: R() }],
			"border-w-x": [{ "border-x": R() }],
			"border-w-y": [{ "border-y": R() }],
			"border-w-s": [{ "border-s": R() }],
			"border-w-e": [{ "border-e": R() }],
			"border-w-bs": [{ "border-bs": R() }],
			"border-w-be": [{ "border-be": R() }],
			"border-w-t": [{ "border-t": R() }],
			"border-w-r": [{ "border-r": R() }],
			"border-w-b": [{ "border-b": R() }],
			"border-w-l": [{ "border-l": R() }],
			"divide-x": [{ "divide-x": R() }],
			"divide-x-reverse": ["divide-x-reverse"],
			"divide-y": [{ "divide-y": R() }],
			"divide-y-reverse": ["divide-y-reverse"],
			"border-style": [{ border: [
				...ie(),
				"hidden",
				"none"
			] }],
			"divide-style": [{ divide: [
				...ie(),
				"hidden",
				"none"
			] }],
			"border-color": [{ border: P() }],
			"border-color-x": [{ "border-x": P() }],
			"border-color-y": [{ "border-y": P() }],
			"border-color-s": [{ "border-s": P() }],
			"border-color-e": [{ "border-e": P() }],
			"border-color-bs": [{ "border-bs": P() }],
			"border-color-be": [{ "border-be": P() }],
			"border-color-t": [{ "border-t": P() }],
			"border-color-r": [{ "border-r": P() }],
			"border-color-b": [{ "border-b": P() }],
			"border-color-l": [{ "border-l": P() }],
			"divide-color": [{ divide: P() }],
			"outline-style": [{ outline: [
				...ie(),
				"none",
				"hidden"
			] }],
			"outline-offset": [{ "outline-offset": [
				J,
				X,
				Y
			] }],
			"outline-w": [{ outline: [
				"",
				J,
				Yu,
				Hu
			] }],
			"outline-color": [{ outline: P() }],
			shadow: [{ shadow: [
				"",
				"none",
				u,
				ed,
				Ju
			] }],
			"shadow-color": [{ shadow: P() }],
			"inset-shadow": [{ "inset-shadow": [
				"none",
				d,
				ed,
				Ju
			] }],
			"inset-shadow-color": [{ "inset-shadow": P() }],
			"ring-w": [{ ring: R() }],
			"ring-w-inset": ["ring-inset"],
			"ring-color": [{ ring: P() }],
			"ring-offset-w": [{ "ring-offset": [J, Hu] }],
			"ring-offset-color": [{ "ring-offset": P() }],
			"inset-ring-w": [{ "inset-ring": R() }],
			"inset-ring-color": [{ "inset-ring": P() }],
			"text-shadow": [{ "text-shadow": [
				"none",
				f,
				ed,
				Ju
			] }],
			"text-shadow-color": [{ "text-shadow": P() }],
			opacity: [{ opacity: [
				J,
				X,
				Y
			] }],
			"mix-blend": [{ "mix-blend": [
				...ae(),
				"plus-darker",
				"plus-lighter"
			] }],
			"bg-blend": [{ "bg-blend": ae() }],
			"mask-clip": [{ "mask-clip": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }, "mask-no-clip"],
			"mask-composite": [{ mask: [
				"add",
				"subtract",
				"intersect",
				"exclude"
			] }],
			"mask-image-linear-pos": [{ "mask-linear": [J] }],
			"mask-image-linear-from-pos": [{ "mask-linear-from": z() }],
			"mask-image-linear-to-pos": [{ "mask-linear-to": z() }],
			"mask-image-linear-from-color": [{ "mask-linear-from": P() }],
			"mask-image-linear-to-color": [{ "mask-linear-to": P() }],
			"mask-image-t-from-pos": [{ "mask-t-from": z() }],
			"mask-image-t-to-pos": [{ "mask-t-to": z() }],
			"mask-image-t-from-color": [{ "mask-t-from": P() }],
			"mask-image-t-to-color": [{ "mask-t-to": P() }],
			"mask-image-r-from-pos": [{ "mask-r-from": z() }],
			"mask-image-r-to-pos": [{ "mask-r-to": z() }],
			"mask-image-r-from-color": [{ "mask-r-from": P() }],
			"mask-image-r-to-color": [{ "mask-r-to": P() }],
			"mask-image-b-from-pos": [{ "mask-b-from": z() }],
			"mask-image-b-to-pos": [{ "mask-b-to": z() }],
			"mask-image-b-from-color": [{ "mask-b-from": P() }],
			"mask-image-b-to-color": [{ "mask-b-to": P() }],
			"mask-image-l-from-pos": [{ "mask-l-from": z() }],
			"mask-image-l-to-pos": [{ "mask-l-to": z() }],
			"mask-image-l-from-color": [{ "mask-l-from": P() }],
			"mask-image-l-to-color": [{ "mask-l-to": P() }],
			"mask-image-x-from-pos": [{ "mask-x-from": z() }],
			"mask-image-x-to-pos": [{ "mask-x-to": z() }],
			"mask-image-x-from-color": [{ "mask-x-from": P() }],
			"mask-image-x-to-color": [{ "mask-x-to": P() }],
			"mask-image-y-from-pos": [{ "mask-y-from": z() }],
			"mask-image-y-to-pos": [{ "mask-y-to": z() }],
			"mask-image-y-from-color": [{ "mask-y-from": P() }],
			"mask-image-y-to-color": [{ "mask-y-to": P() }],
			"mask-image-radial": [{ "mask-radial": [X, Y] }],
			"mask-image-radial-from-pos": [{ "mask-radial-from": z() }],
			"mask-image-radial-to-pos": [{ "mask-radial-to": z() }],
			"mask-image-radial-from-color": [{ "mask-radial-from": P() }],
			"mask-image-radial-to-color": [{ "mask-radial-to": P() }],
			"mask-image-radial-shape": [{ "mask-radial": ["circle", "ellipse"] }],
			"mask-image-radial-size": [{ "mask-radial": [{
				closest: ["side", "corner"],
				farthest: ["side", "corner"]
			}] }],
			"mask-image-radial-pos": [{ "mask-radial-at": b() }],
			"mask-image-conic-pos": [{ "mask-conic": [J] }],
			"mask-image-conic-from-pos": [{ "mask-conic-from": z() }],
			"mask-image-conic-to-pos": [{ "mask-conic-to": z() }],
			"mask-image-conic-from-color": [{ "mask-conic-from": P() }],
			"mask-image-conic-to-color": [{ "mask-conic-to": P() }],
			"mask-mode": [{ mask: [
				"alpha",
				"luminance",
				"match"
			] }],
			"mask-origin": [{ "mask-origin": [
				"border",
				"padding",
				"content",
				"fill",
				"stroke",
				"view"
			] }],
			"mask-position": [{ mask: F() }],
			"mask-repeat": [{ mask: ne() }],
			"mask-size": [{ mask: I() }],
			"mask-type": [{ "mask-type": ["alpha", "luminance"] }],
			"mask-image": [{ mask: [
				"none",
				X,
				Y
			] }],
			filter: [{ filter: [
				"",
				"none",
				X,
				Y
			] }],
			blur: [{ blur: B() }],
			brightness: [{ brightness: [
				J,
				X,
				Y
			] }],
			contrast: [{ contrast: [
				J,
				X,
				Y
			] }],
			"drop-shadow": [{ "drop-shadow": [
				"",
				"none",
				p,
				ed,
				Ju
			] }],
			"drop-shadow-color": [{ "drop-shadow": P() }],
			grayscale: [{ grayscale: [
				"",
				J,
				X,
				Y
			] }],
			"hue-rotate": [{ "hue-rotate": [
				J,
				X,
				Y
			] }],
			invert: [{ invert: [
				"",
				J,
				X,
				Y
			] }],
			saturate: [{ saturate: [
				J,
				X,
				Y
			] }],
			sepia: [{ sepia: [
				"",
				J,
				X,
				Y
			] }],
			"backdrop-filter": [{ "backdrop-filter": [
				"",
				"none",
				X,
				Y
			] }],
			"backdrop-blur": [{ "backdrop-blur": B() }],
			"backdrop-brightness": [{ "backdrop-brightness": [
				J,
				X,
				Y
			] }],
			"backdrop-contrast": [{ "backdrop-contrast": [
				J,
				X,
				Y
			] }],
			"backdrop-grayscale": [{ "backdrop-grayscale": [
				"",
				J,
				X,
				Y
			] }],
			"backdrop-hue-rotate": [{ "backdrop-hue-rotate": [
				J,
				X,
				Y
			] }],
			"backdrop-invert": [{ "backdrop-invert": [
				"",
				J,
				X,
				Y
			] }],
			"backdrop-opacity": [{ "backdrop-opacity": [
				J,
				X,
				Y
			] }],
			"backdrop-saturate": [{ "backdrop-saturate": [
				J,
				X,
				Y
			] }],
			"backdrop-sepia": [{ "backdrop-sepia": [
				"",
				J,
				X,
				Y
			] }],
			"border-collapse": [{ border: ["collapse", "separate"] }],
			"border-spacing": [{ "border-spacing": w() }],
			"border-spacing-x": [{ "border-spacing-x": w() }],
			"border-spacing-y": [{ "border-spacing-y": w() }],
			"table-layout": [{ table: ["auto", "fixed"] }],
			caption: [{ caption: ["top", "bottom"] }],
			transition: [{ transition: [
				"",
				"all",
				"colors",
				"opacity",
				"shadow",
				"transform",
				"none",
				X,
				Y
			] }],
			"transition-behavior": [{ transition: ["normal", "discrete"] }],
			duration: [{ duration: [
				J,
				"initial",
				X,
				Y
			] }],
			ease: [{ ease: [
				"linear",
				"initial",
				_,
				X,
				Y
			] }],
			delay: [{ delay: [
				J,
				X,
				Y
			] }],
			animate: [{ animate: [
				"none",
				v,
				X,
				Y
			] }],
			backface: [{ backface: ["hidden", "visible"] }],
			perspective: [{ perspective: [
				h,
				X,
				Y
			] }],
			"perspective-origin": [{ "perspective-origin": x() }],
			rotate: [{ rotate: oe() }],
			"rotate-x": [{ "rotate-x": oe() }],
			"rotate-y": [{ "rotate-y": oe() }],
			"rotate-z": [{ "rotate-z": oe() }],
			scale: [{ scale: se() }],
			"scale-x": [{ "scale-x": se() }],
			"scale-y": [{ "scale-y": se() }],
			"scale-z": [{ "scale-z": se() }],
			"scale-3d": ["scale-3d"],
			skew: [{ skew: ce() }],
			"skew-x": [{ "skew-x": ce() }],
			"skew-y": [{ "skew-y": ce() }],
			transform: [{ transform: [
				X,
				Y,
				"",
				"none",
				"gpu",
				"cpu"
			] }],
			"transform-origin": [{ origin: x() }],
			"transform-style": [{ transform: ["3d", "flat"] }],
			translate: [{ translate: le() }],
			"translate-x": [{ "translate-x": le() }],
			"translate-y": [{ "translate-y": le() }],
			"translate-z": [{ "translate-z": le() }],
			"translate-none": ["translate-none"],
			zoom: [{ zoom: [
				ju,
				X,
				Y
			] }],
			accent: [{ accent: P() }],
			appearance: [{ appearance: ["none", "auto"] }],
			"caret-color": [{ caret: P() }],
			"color-scheme": [{ scheme: [
				"normal",
				"dark",
				"light",
				"light-dark",
				"only-dark",
				"only-light"
			] }],
			cursor: [{ cursor: [
				"auto",
				"default",
				"pointer",
				"wait",
				"text",
				"move",
				"help",
				"not-allowed",
				"none",
				"context-menu",
				"progress",
				"cell",
				"crosshair",
				"vertical-text",
				"alias",
				"copy",
				"no-drop",
				"grab",
				"grabbing",
				"all-scroll",
				"col-resize",
				"row-resize",
				"n-resize",
				"e-resize",
				"s-resize",
				"w-resize",
				"ne-resize",
				"nw-resize",
				"se-resize",
				"sw-resize",
				"ew-resize",
				"ns-resize",
				"nesw-resize",
				"nwse-resize",
				"zoom-in",
				"zoom-out",
				X,
				Y
			] }],
			"field-sizing": [{ "field-sizing": ["fixed", "content"] }],
			"pointer-events": [{ "pointer-events": ["auto", "none"] }],
			resize: [{ resize: [
				"none",
				"",
				"y",
				"x"
			] }],
			"scroll-behavior": [{ scroll: ["auto", "smooth"] }],
			"scrollbar-thumb-color": [{ "scrollbar-thumb": P() }],
			"scrollbar-track-color": [{ "scrollbar-track": P() }],
			"scrollbar-gutter": [{ "scrollbar-gutter": [
				"auto",
				"stable",
				"both"
			] }],
			"scrollbar-w": [{ scrollbar: [
				"auto",
				"thin",
				"none"
			] }],
			"scroll-m": [{ "scroll-m": w() }],
			"scroll-mx": [{ "scroll-mx": w() }],
			"scroll-my": [{ "scroll-my": w() }],
			"scroll-ms": [{ "scroll-ms": w() }],
			"scroll-me": [{ "scroll-me": w() }],
			"scroll-mbs": [{ "scroll-mbs": w() }],
			"scroll-mbe": [{ "scroll-mbe": w() }],
			"scroll-mt": [{ "scroll-mt": w() }],
			"scroll-mr": [{ "scroll-mr": w() }],
			"scroll-mb": [{ "scroll-mb": w() }],
			"scroll-ml": [{ "scroll-ml": w() }],
			"scroll-p": [{ "scroll-p": w() }],
			"scroll-px": [{ "scroll-px": w() }],
			"scroll-py": [{ "scroll-py": w() }],
			"scroll-ps": [{ "scroll-ps": w() }],
			"scroll-pe": [{ "scroll-pe": w() }],
			"scroll-pbs": [{ "scroll-pbs": w() }],
			"scroll-pbe": [{ "scroll-pbe": w() }],
			"scroll-pt": [{ "scroll-pt": w() }],
			"scroll-pr": [{ "scroll-pr": w() }],
			"scroll-pb": [{ "scroll-pb": w() }],
			"scroll-pl": [{ "scroll-pl": w() }],
			"snap-align": [{ snap: [
				"start",
				"end",
				"center",
				"align-none"
			] }],
			"snap-stop": [{ snap: ["normal", "always"] }],
			"snap-type": [{ snap: [
				"none",
				"x",
				"y",
				"both"
			] }],
			"snap-strictness": [{ snap: ["mandatory", "proximity"] }],
			touch: [{ touch: [
				"auto",
				"none",
				"manipulation"
			] }],
			"touch-x": [{ "touch-pan": [
				"x",
				"left",
				"right"
			] }],
			"touch-y": [{ "touch-pan": [
				"y",
				"up",
				"down"
			] }],
			"touch-pz": ["touch-pinch-zoom"],
			select: [{ select: [
				"none",
				"text",
				"all",
				"auto"
			] }],
			"will-change": [{ "will-change": [
				"auto",
				"scroll",
				"contents",
				"transform",
				X,
				Y
			] }],
			fill: [{ fill: ["none", ...P()] }],
			"stroke-w": [{ stroke: [
				J,
				Yu,
				Hu,
				Uu
			] }],
			stroke: [{ stroke: ["none", ...P()] }],
			"forced-color-adjust": [{ "forced-color-adjust": ["auto", "none"] }]
		},
		conflictingClassGroups: {
			"container-named": ["container-type"],
			overflow: ["overflow-x", "overflow-y"],
			overscroll: ["overscroll-x", "overscroll-y"],
			inset: [
				"inset-x",
				"inset-y",
				"inset-bs",
				"inset-be",
				"start",
				"end",
				"top",
				"right",
				"bottom",
				"left"
			],
			"inset-x": ["right", "left"],
			"inset-y": ["top", "bottom"],
			flex: [
				"basis",
				"grow",
				"shrink"
			],
			gap: ["gap-x", "gap-y"],
			p: [
				"px",
				"py",
				"ps",
				"pe",
				"pbs",
				"pbe",
				"pt",
				"pr",
				"pb",
				"pl"
			],
			px: ["pr", "pl"],
			py: ["pt", "pb"],
			m: [
				"mx",
				"my",
				"ms",
				"me",
				"mbs",
				"mbe",
				"mt",
				"mr",
				"mb",
				"ml"
			],
			mx: ["mr", "ml"],
			my: ["mt", "mb"],
			size: ["w", "h"],
			"font-size": ["leading"],
			"fvn-normal": [
				"fvn-ordinal",
				"fvn-slashed-zero",
				"fvn-figure",
				"fvn-spacing",
				"fvn-fraction"
			],
			"fvn-ordinal": ["fvn-normal"],
			"fvn-slashed-zero": ["fvn-normal"],
			"fvn-figure": ["fvn-normal"],
			"fvn-spacing": ["fvn-normal"],
			"fvn-fraction": ["fvn-normal"],
			"line-clamp": ["display", "overflow"],
			rounded: [
				"rounded-s",
				"rounded-e",
				"rounded-t",
				"rounded-r",
				"rounded-b",
				"rounded-l",
				"rounded-ss",
				"rounded-se",
				"rounded-ee",
				"rounded-es",
				"rounded-tl",
				"rounded-tr",
				"rounded-br",
				"rounded-bl"
			],
			"rounded-s": ["rounded-ss", "rounded-es"],
			"rounded-e": ["rounded-se", "rounded-ee"],
			"rounded-t": ["rounded-tl", "rounded-tr"],
			"rounded-r": ["rounded-tr", "rounded-br"],
			"rounded-b": ["rounded-br", "rounded-bl"],
			"rounded-l": ["rounded-tl", "rounded-bl"],
			"border-spacing": ["border-spacing-x", "border-spacing-y"],
			"border-w": [
				"border-w-x",
				"border-w-y",
				"border-w-s",
				"border-w-e",
				"border-w-bs",
				"border-w-be",
				"border-w-t",
				"border-w-r",
				"border-w-b",
				"border-w-l"
			],
			"border-w-x": ["border-w-r", "border-w-l"],
			"border-w-y": ["border-w-t", "border-w-b"],
			"border-color": [
				"border-color-x",
				"border-color-y",
				"border-color-s",
				"border-color-e",
				"border-color-bs",
				"border-color-be",
				"border-color-t",
				"border-color-r",
				"border-color-b",
				"border-color-l"
			],
			"border-color-x": ["border-color-r", "border-color-l"],
			"border-color-y": ["border-color-t", "border-color-b"],
			translate: [
				"translate-x",
				"translate-y",
				"translate-none"
			],
			"translate-none": [
				"translate",
				"translate-x",
				"translate-y",
				"translate-z"
			],
			"scroll-m": [
				"scroll-mx",
				"scroll-my",
				"scroll-ms",
				"scroll-me",
				"scroll-mbs",
				"scroll-mbe",
				"scroll-mt",
				"scroll-mr",
				"scroll-mb",
				"scroll-ml"
			],
			"scroll-mx": ["scroll-mr", "scroll-ml"],
			"scroll-my": ["scroll-mt", "scroll-mb"],
			"scroll-p": [
				"scroll-px",
				"scroll-py",
				"scroll-ps",
				"scroll-pe",
				"scroll-pbs",
				"scroll-pbe",
				"scroll-pt",
				"scroll-pr",
				"scroll-pb",
				"scroll-pl"
			],
			"scroll-px": ["scroll-pr", "scroll-pl"],
			"scroll-py": ["scroll-pt", "scroll-pb"],
			touch: [
				"touch-x",
				"touch-y",
				"touch-pz"
			],
			"touch-x": ["touch"],
			"touch-y": ["touch"],
			"touch-pz": ["touch"]
		},
		conflictingClassGroupModifiers: { "font-size": ["leading"] },
		postfixLookupClassGroups: ["container-type"],
		orderSensitiveModifiers: [
			"*",
			"**",
			"after",
			"backdrop",
			"before",
			"details-content",
			"file",
			"first-letter",
			"first-line",
			"marker",
			"placeholder",
			"selection"
		]
	};
});
//#endregion
//#region src/lib/utils.ts
function Z(...e) {
	return fd(o(e));
}
//#endregion
//#region src/components/ui/button.tsx
var pd = l("inline-flex shrink-0 items-center justify-center gap-1.5 rounded-[5px] text-xs font-medium whitespace-nowrap transition-all outline-none focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-primary text-primary-foreground hover:bg-primary/90",
			destructive: "bg-destructive text-white hover:bg-destructive/90 focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40",
			outline: "border bg-background shadow-xs hover:bg-accent hover:text-accent-foreground dark:border-input dark:bg-input/30 dark:hover:bg-input/50",
			secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
			ghost: "hover:bg-accent hover:text-accent-foreground dark:hover:bg-accent/50",
			link: "text-primary underline-offset-4 hover:underline"
		},
		size: {
			default: "h-7 px-2.5 py-1 has-[>svg]:px-2",
			xs: "h-6 gap-1 rounded-[5px] px-2 text-xs has-[>svg]:px-1.5 [&_svg:not([class*='size-'])]:size-3",
			sm: "h-7 gap-1 rounded-[5px] px-2.5 has-[>svg]:px-2",
			lg: "h-8 rounded-[5px] px-3.5 has-[>svg]:px-3",
			icon: "size-7",
			"icon-xs": "size-6 rounded-md [&_svg:not([class*='size-'])]:size-3",
			"icon-sm": "size-8",
			"icon-lg": "size-10"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function md({ className: e, variant: t = "default", size: n = "default", asChild: r = !1, ...i }) {
	return /* @__PURE__ */ (0, v.jsx)(r ? T : "button", {
		"data-slot": "button",
		"data-variant": t,
		"data-size": n,
		className: Z(pd({
			variant: t,
			size: n,
			className: e
		})),
		...i
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/lucide-react@1.26.0_react@19.2.8/node_modules/lucide-react/dist/esm/shared/src/utils/mergeClasses.mjs
var hd = (...e) => e.filter((e, t, n) => !!e && e.trim() !== "" && n.indexOf(e) === t).join(" ").trim(), gd = (e) => e.replace(/([a-z0-9])([A-Z])/g, "$1-$2").toLowerCase(), _d = (e) => e.replace(/^([A-Z])|[\s-_]+(\w)/g, (e, t, n) => n ? n.toUpperCase() : t.toLowerCase()), vd = (e) => {
	let t = _d(e);
	return t.charAt(0).toUpperCase() + t.slice(1);
}, yd = {
	xmlns: "http://www.w3.org/2000/svg",
	width: 24,
	height: 24,
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: 2,
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, bd = (e) => {
	for (let t in e) if (t.startsWith("aria-") || t === "role" || t === "title") return !0;
	return !1;
}, xd = (0, i.createContext)({}), Sd = () => (0, i.useContext)(xd), Cd = (0, i.forwardRef)(({ color: e, size: t, strokeWidth: n, absoluteStrokeWidth: r, className: a = "", children: o, iconNode: s, ...c }, l) => {
	let { size: u = 24, strokeWidth: d = 2, absoluteStrokeWidth: f = !1, color: p = "currentColor", className: m = "" } = Sd() ?? {}, h = r ?? f ? Number(n ?? d) * 24 / Number(t ?? u) : n ?? d;
	return (0, i.createElement)("svg", {
		ref: l,
		...yd,
		width: t ?? u ?? yd.width,
		height: t ?? u ?? yd.height,
		stroke: e ?? p,
		strokeWidth: h,
		className: hd("lucide", m, a),
		...!o && !bd(c) && { "aria-hidden": "true" },
		...c
	}, [...s.map(([e, t]) => (0, i.createElement)(e, t)), ...Array.isArray(o) ? o : [o]]);
}), wd = (e, t) => {
	let n = (0, i.forwardRef)(({ className: n, ...r }, a) => (0, i.createElement)(Cd, {
		ref: a,
		iconNode: t,
		className: hd(`lucide-${gd(vd(e))}`, `lucide-${e}`, n),
		...r
	}));
	return n.displayName = vd(e), n;
}, Td = wd("arrow-left", [["path", {
	d: "m12 19-7-7 7-7",
	key: "1l729n"
}], ["path", {
	d: "M19 12H5",
	key: "x3x0zl"
}]]), Ed = wd("check", [["path", {
	d: "M20 6 9 17l-5-5",
	key: "1gmf2c"
}]]), Dd = wd("circle-check", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "m9 12 2 2 4-4",
	key: "dzmm74"
}]]), Od = wd("circle", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}]]), kd = wd("copy-plus", [
	["line", {
		x1: "15",
		x2: "15",
		y1: "12",
		y2: "18",
		key: "1p7wdc"
	}],
	["line", {
		x1: "12",
		x2: "18",
		y1: "15",
		y2: "15",
		key: "1nscbv"
	}],
	["rect", {
		width: "14",
		height: "14",
		x: "8",
		y: "8",
		rx: "2",
		ry: "2",
		key: "17jyea"
	}],
	["path", {
		d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
		key: "zix9uf"
	}]
]), Ad = wd("copy", [["rect", {
	width: "14",
	height: "14",
	x: "8",
	y: "8",
	rx: "2",
	ry: "2",
	key: "17jyea"
}], ["path", {
	d: "M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2",
	key: "zix9uf"
}]]), jd = wd("database", [
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 21 19V5",
		key: "1wlel7"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 21 12",
		key: "mv7ke4"
	}]
]), Md = wd("ellipsis", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "1",
		key: "41hilf"
	}],
	["circle", {
		cx: "19",
		cy: "12",
		r: "1",
		key: "1wjl8i"
	}],
	["circle", {
		cx: "5",
		cy: "12",
		r: "1",
		key: "1pcz8c"
	}]
]), Nd = wd("folder", [["path", {
	d: "M20 20a2 2 0 0 0 2-2V8a2 2 0 0 0-2-2h-7.9a2 2 0 0 1-1.69-.9L9.6 3.9A2 2 0 0 0 7.93 3H4a2 2 0 0 0-2 2v13a2 2 0 0 0 2 2Z",
	key: "1kt360"
}]]), Pd = wd("gauge", [["path", {
	d: "m12 14 4-4",
	key: "9kzdfg"
}], ["path", {
	d: "M3.34 19a10 10 0 1 1 17.32 0",
	key: "19p75a"
}]]), Fd = wd("grip-vertical", [
	["circle", {
		cx: "9",
		cy: "12",
		r: "1",
		key: "1vctgf"
	}],
	["circle", {
		cx: "9",
		cy: "5",
		r: "1",
		key: "hp0tcf"
	}],
	["circle", {
		cx: "9",
		cy: "19",
		r: "1",
		key: "fkjjf6"
	}],
	["circle", {
		cx: "15",
		cy: "12",
		r: "1",
		key: "1tmaij"
	}],
	["circle", {
		cx: "15",
		cy: "5",
		r: "1",
		key: "19l28e"
	}],
	["circle", {
		cx: "15",
		cy: "19",
		r: "1",
		key: "f4zoj3"
	}]
]), Id = wd("info", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "M12 16v-4",
		key: "1dtifu"
	}],
	["path", {
		d: "M12 8h.01",
		key: "e9boi3"
	}]
]), Ld = wd("life-buoy", [
	["circle", {
		cx: "12",
		cy: "12",
		r: "10",
		key: "1mglay"
	}],
	["path", {
		d: "m4.93 4.93 4.24 4.24",
		key: "1ymg45"
	}],
	["path", {
		d: "m14.83 9.17 4.24-4.24",
		key: "1cb5xl"
	}],
	["path", {
		d: "m14.83 14.83 4.24 4.24",
		key: "q42g0n"
	}],
	["path", {
		d: "m9.17 14.83-4.24 4.24",
		key: "bqpfvv"
	}],
	["circle", {
		cx: "12",
		cy: "12",
		r: "4",
		key: "4exip2"
	}]
]), Rd = wd("loader-circle", [["path", {
	d: "M21 12a9 9 0 1 1-6.219-8.56",
	key: "13zald"
}]]), zd = wd("map", [
	["path", {
		d: "M14.106 5.553a2 2 0 0 0 1.788 0l3.659-1.83A1 1 0 0 1 21 4.619v12.764a1 1 0 0 1-.553.894l-4.553 2.277a2 2 0 0 1-1.788 0l-4.212-2.106a2 2 0 0 0-1.788 0l-3.659 1.83A1 1 0 0 1 3 19.381V6.618a1 1 0 0 1 .553-.894l4.553-2.277a2 2 0 0 1 1.788 0z",
		key: "169xi5"
	}],
	["path", {
		d: "M15 5.764v15",
		key: "1pn4in"
	}],
	["path", {
		d: "M9 3.236v15",
		key: "1uimfh"
	}]
]), Bd = wd("message-circle", [["path", {
	d: "M2.992 16.342a2 2 0 0 1 .094 1.167l-1.065 3.29a1 1 0 0 0 1.236 1.168l3.413-.998a2 2 0 0 1 1.099.092 10 10 0 1 0-4.777-4.719",
	key: "1sd12s"
}]]), Vd = wd("octagon-x", [
	["path", {
		d: "m15 9-6 6",
		key: "1uzhvr"
	}],
	["path", {
		d: "M2.586 16.726A2 2 0 0 1 2 15.312V8.688a2 2 0 0 1 .586-1.414l4.688-4.688A2 2 0 0 1 8.688 2h6.624a2 2 0 0 1 1.414.586l4.688 4.688A2 2 0 0 1 22 8.688v6.624a2 2 0 0 1-.586 1.414l-4.688 4.688a2 2 0 0 1-1.414.586H8.688a2 2 0 0 1-1.414-.586z",
		key: "2d38gg"
	}],
	["path", {
		d: "m9 9 6 6",
		key: "z0biqf"
	}]
]), Hd = wd("panel-left", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}], ["path", {
	d: "M9 3v18",
	key: "fh3hqa"
}]]), Ud = wd("pencil", [["path", {
	d: "M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
	key: "1a8usu"
}], ["path", {
	d: "m15 5 4 4",
	key: "1mk7zo"
}]]), Wd = wd("plus", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "M12 5v14",
	key: "s699le"
}]]), Gd = wd("search", [["path", {
	d: "m21 21-4.34-4.34",
	key: "14j7rj"
}], ["circle", {
	cx: "11",
	cy: "11",
	r: "8",
	key: "4ej97u"
}]]), Kd = wd("settings", [["path", {
	d: "M9.671 4.136a2.34 2.34 0 0 1 4.659 0 2.34 2.34 0 0 0 3.319 1.915 2.34 2.34 0 0 1 2.33 4.033 2.34 2.34 0 0 0 0 3.831 2.34 2.34 0 0 1-2.33 4.033 2.34 2.34 0 0 0-3.319 1.915 2.34 2.34 0 0 1-4.659 0 2.34 2.34 0 0 0-3.32-1.915 2.34 2.34 0 0 1-2.33-4.033 2.34 2.34 0 0 0 0-3.831A2.34 2.34 0 0 1 6.35 6.051a2.34 2.34 0 0 0 3.319-1.915",
	key: "1i5ecw"
}], ["circle", {
	cx: "12",
	cy: "12",
	r: "3",
	key: "1v7zrd"
}]]), qd = wd("trash-2", [
	["path", {
		d: "M10 11v6",
		key: "nco0om"
	}],
	["path", {
		d: "M14 11v6",
		key: "outv1u"
	}],
	["path", {
		d: "M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6",
		key: "miytrc"
	}],
	["path", {
		d: "M3 6h18",
		key: "d0wm0j"
	}],
	["path", {
		d: "M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2",
		key: "e791ji"
	}]
]), Jd = wd("triangle-alert", [
	["path", {
		d: "m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3",
		key: "wmoenq"
	}],
	["path", {
		d: "M12 9v4",
		key: "juzpu7"
	}],
	["path", {
		d: "M12 17h.01",
		key: "p32p05"
	}]
]), Yd = wd("x", [["path", {
	d: "M18 6 6 18",
	key: "1bl5f8"
}], ["path", {
	d: "m6 6 12 12",
	key: "d8bk6v"
}]]), Xd = /* @__PURE__ */ e({
	ShadowRootProvider: () => $d,
	usePortalContainer: () => tf,
	useShadowRoot: () => ef
}), Zd = (0, i.createContext)(null);
function Qd() {
	if (typeof document > "u") return null;
	let e = document.getElementById("mapsvg-admin-react-root")?.shadowRoot, t = e?.querySelector("#mapsvg-admin-react-portal");
	return !e || !t ? null : {
		shadowRoot: e,
		portalContainer: t
	};
}
function $d({ shadowRoot: e, portalContainer: t, children: n }) {
	return /* @__PURE__ */ (0, v.jsx)(Zd.Provider, {
		value: {
			shadowRoot: e,
			portalContainer: t
		},
		children: n
	});
}
function ef() {
	let e = (0, i.useContext)(Zd) ?? Qd();
	if (!e) throw Error("useShadowRoot must be used within ShadowRootProvider");
	return e;
}
function tf() {
	return (0, i.useContext)(Zd)?.portalContainer ?? Qd()?.portalContainer;
}
//#endregion
//#region src/components/ui/dialog.tsx
function nf({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(vr, {
		"data-slot": "dialog",
		...e
	});
}
function rf({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(br, {
		"data-slot": "dialog-trigger",
		...e
	});
}
function af({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(wr, {
		"data-slot": "dialog-portal",
		...e
	});
}
function of({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(Lr, {
		"data-slot": "dialog-close",
		...e
	});
}
function sf({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Er, {
		"data-slot": "dialog-overlay",
		className: Z("fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", e),
		...t
	});
}
function cf({ className: e, children: t, showCloseButton: n = !0, ...r }) {
	return /* @__PURE__ */ (0, v.jsxs)(af, {
		"data-slot": "dialog-portal",
		container: tf(),
		children: [/* @__PURE__ */ (0, v.jsx)(sf, {}), /* @__PURE__ */ (0, v.jsxs)(Ar, {
			"data-slot": "dialog-content",
			className: Z("fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 outline-none data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 sm:max-w-lg", e),
			...r,
			children: [t, n && /* @__PURE__ */ (0, v.jsxs)(Lr, {
				"data-slot": "dialog-close",
				className: "absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
				children: [/* @__PURE__ */ (0, v.jsx)(Yd, {}), /* @__PURE__ */ (0, v.jsx)("span", {
					className: "sr-only",
					children: "Close"
				})]
			})]
		})]
	});
}
function lf({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "dialog-header",
		className: Z("flex flex-col gap-2 text-center sm:text-left", e),
		...t
	});
}
function uf({ className: e, showCloseButton: t = !1, children: n, ...r }) {
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		"data-slot": "dialog-footer",
		className: Z("flex flex-col-reverse gap-2 sm:flex-row sm:justify-end", e),
		...r,
		children: [n, t && /* @__PURE__ */ (0, v.jsx)(Lr, {
			asChild: !0,
			children: /* @__PURE__ */ (0, v.jsx)(md, {
				variant: "outline",
				children: "Close"
			})
		})]
	});
}
function df({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Pr, {
		"data-slot": "dialog-title",
		className: Z("text-lg leading-none font-semibold", e),
		...t
	});
}
function ff({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Fr, {
		"data-slot": "dialog-description",
		className: Z("text-sm text-muted-foreground", e),
		...t
	});
}
//#endregion
//#region src/lib/layout-migration.ts
var pf = [
	"mapsvg-sidebar-left",
	"mapsvg-sidebar-right",
	"mapsvg-sidebar",
	"mapsvg-top-container",
	"mapsvg-header",
	"mapsvg-footer",
	"mapsvg-wrap"
];
function mf(e) {
	if (typeof e != "string") return [];
	let t = e.replace(/\/\*[\s\S]*?\*\//g, "");
	return pf.filter((e) => RegExp(`(?:^|[^-\\w])${e}(?![-\\w])`).test(t));
}
//#endregion
//#region src/lib/layout-grid.ts
var hf = /^[A-Z][A-Za-z0-9]*$/;
function gf(e, t, n) {
	let r = (e.normalize("NFKD").replace(/\p{M}/gu, "").match(/[A-Za-z0-9]+/g) ?? []).map((e) => e[0].toUpperCase() + (/^[A-Z]+$/.test(e) ? e.slice(1).toLowerCase() : e.slice(1))).join("") || "Slot";
	/^[A-Z]/.test(r) || (r = `Slot${r}`), r = r.slice(0, 64);
	let i = new Set(t);
	n?.excludeId && i.delete(n.excludeId), i.add("Map");
	let a = r, o = 2;
	for (; i.has(a);) {
		let e = String(o++);
		a = r.slice(0, 64 - e.length) + e;
	}
	return a;
}
var _f = [
	"desktop",
	"tablet",
	"mobile"
], vf = [
	{
		id: "Header",
		x: 0,
		y: 0,
		w: 12,
		h: 1
	},
	{
		id: "LeftSidebar",
		x: 0,
		y: 1,
		w: 3,
		h: 6
	},
	{
		id: "Main",
		x: 3,
		y: 1,
		w: 6,
		h: 6
	},
	{
		id: "RightSidebar",
		x: 9,
		y: 1,
		w: 3,
		h: 6
	},
	{
		id: "Footer",
		x: 0,
		y: 7,
		w: 12,
		h: 1
	}
], yf = [
	{
		id: "Header",
		x: 0,
		y: 0,
		w: 12,
		h: 1
	},
	{
		id: "LeftSidebar",
		x: 0,
		y: 1,
		w: 4,
		h: 5
	},
	{
		id: "Main",
		x: 4,
		y: 1,
		w: 8,
		h: 5
	},
	{
		id: "RightSidebar",
		x: 0,
		y: 6,
		w: 12,
		h: 2
	},
	{
		id: "Footer",
		x: 0,
		y: 8,
		w: 12,
		h: 1
	}
], bf = [
	{
		id: "Header",
		x: 0,
		y: 0,
		w: 12,
		h: 1
	},
	{
		id: "Main",
		x: 0,
		y: 1,
		w: 12,
		h: 4
	},
	{
		id: "LeftSidebar",
		x: 0,
		y: 5,
		w: 12,
		h: 2
	},
	{
		id: "RightSidebar",
		x: 0,
		y: 7,
		w: 12,
		h: 2
	},
	{
		id: "Footer",
		x: 0,
		y: 9,
		w: 12,
		h: 1
	}
];
function xf() {
	return {
		desktop: structuredClone(vf),
		tablet: structuredClone(yf),
		mobile: structuredClone(bf)
	};
}
function Sf() {
	return {
		column: 12,
		gap: 0,
		cellHeight: 64,
		grids: xf()
	};
}
function Cf(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function wf(e) {
	if (!Cf(e)) return null;
	let t = typeof e.id == "string" ? e.id : "";
	if (t === "Map" && (t = "Main"), !hf.test(t)) return null;
	let n = Number(e.x), r = Number(e.y), i = Number(e.w), a = Number(e.h);
	return [
		n,
		r,
		i,
		a
	].every((e) => Number.isFinite(e)) ? {
		id: t,
		x: Math.max(0, Math.floor(n)),
		y: Math.max(0, Math.floor(r)),
		w: Math.max(1, Math.floor(i)),
		h: Math.max(1, Math.floor(a))
	} : null;
}
function Tf(e, t) {
	if (!Array.isArray(e)) return structuredClone(t);
	let n = [], r = /* @__PURE__ */ new Set();
	for (let t of e) {
		let e = wf(t);
		!e || r.has(e.id) || (r.add(e.id), n.push(e));
	}
	return n;
}
function Ef(e) {
	let t = Sf();
	if (!Cf(e)) return t;
	let n = Cf(e.grids) ? e.grids : {}, r = xf();
	return {
		column: typeof e.column == "number" && e.column > 0 ? Math.floor(e.column) : t.column,
		gap: 0,
		cellHeight: (() => {
			let n = typeof e.cellHeight == "number" && e.cellHeight > 0 ? e.cellHeight : t.cellHeight;
			return Math.max(n, 64);
		})(),
		grids: {
			desktop: Tf(n.desktop, r.desktop),
			tablet: Tf(n.tablet, r.tablet),
			mobile: Tf(n.mobile, r.mobile)
		},
		...e.mountMode === "tree" ? { mountMode: "tree" } : {},
		...Array.isArray(e.deletedNodeTypes) ? { deletedNodeTypes: [...new Set(e.deletedNodeTypes.filter((e) => e === "map" || e === "mobileToolbar"))] } : {}
	};
}
//#endregion
//#region ../mapsvg/Core/createUuid.ts
function Df() {
	let e = globalThis.crypto;
	if (typeof e?.randomUUID == "function") return e.randomUUID();
	let t = /* @__PURE__ */ new Uint8Array(16);
	if (typeof e?.getRandomValues == "function") e.getRandomValues(t);
	else for (let e = 0; e < t.length; e++) t[e] = Math.floor(Math.random() * 256);
	t[6] = t[6] & 15 | 64, t[8] = t[8] & 63 | 128;
	let n = Array.from(t, (e) => e.toString(16).padStart(2, "0")).join("");
	return [
		n.slice(0, 8),
		n.slice(8, 12),
		n.slice(12, 16),
		n.slice(16, 20),
		n.slice(20)
	].join("-");
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/zustand@5.0.14_@types+react@19.2.17_immer@11.1.18_react@19.2.8_use-sync-external-store@1.6.0_react@19.2.8_/node_modules/zustand/esm/vanilla.mjs
var Of = (e) => {
	let t, n = /* @__PURE__ */ new Set(), r = (e, r) => {
		let i = typeof e == "function" ? e(t) : e;
		if (!Object.is(i, t)) {
			let e = t;
			t = r ?? (typeof i != "object" || !i) ? i : Object.assign({}, t, i), n.forEach((n) => n(t, e));
		}
	}, i = () => t, a = {
		setState: r,
		getState: i,
		getInitialState: () => o,
		subscribe: (e) => (n.add(e), () => n.delete(e))
	}, o = t = e(r, i, a);
	return a;
}, kf = ((e) => e ? Of(e) : Of), Af = (e) => e;
function jf(e, t = Af) {
	let n = i.default.useSyncExternalStore(e.subscribe, i.default.useCallback(() => t(e.getState()), [e, t]), i.default.useCallback(() => t(e.getInitialState()), [e, t]));
	return i.default.useDebugValue(n), n;
}
var Mf = (e) => {
	let t = kf(e), n = (e) => jf(t, e);
	return Object.assign(n, t), n;
}, Nf = ((e) => e ? Mf(e) : Mf);
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/zustand@5.0.14_@types+react@19.2.17_immer@11.1.18_react@19.2.8_use-sync-external-store@1.6.0_react@19.2.8_/node_modules/zustand/esm/middleware.mjs
function Pf(e, t) {
	let n;
	try {
		n = e();
	} catch {
		return;
	}
	return {
		getItem: (e) => {
			let r = (e) => e === null ? null : JSON.parse(e, t?.reviver), i = n.getItem(e) ?? null;
			return i instanceof Promise ? i.then(r) : r(i);
		},
		setItem: (e, r) => n.setItem(e, JSON.stringify(r, t?.replacer)),
		removeItem: (e) => n.removeItem(e)
	};
}
var Ff = (e) => (t) => {
	try {
		let n = e(t);
		return n instanceof Promise ? n : {
			then(e) {
				return Ff(e)(n);
			},
			catch(e) {
				return this;
			}
		};
	} catch (e) {
		return {
			then(e) {
				return this;
			},
			catch(t) {
				return Ff(t)(e);
			}
		};
	}
}, If = (e, t) => (n, r, i) => {
	let a = {
		storage: Pf(() => window.localStorage),
		partialize: (e) => e,
		version: 0,
		merge: (e, t) => ({
			...t,
			...e
		}),
		...t
	}, o = !1, s = 0, c = /* @__PURE__ */ new Set(), l = /* @__PURE__ */ new Set(), u = a.storage;
	if (!u) return e((...e) => {
		console.warn(`[zustand persist middleware] Unable to update item '${a.name}', the given storage is currently unavailable.`), n(...e);
	}, r, i);
	let d = () => {
		let e = a.partialize({ ...r() });
		return u.setItem(a.name, {
			state: e,
			version: a.version
		});
	}, f = i.setState;
	i.setState = (e, t) => (f(e, t), d());
	let p = e((...e) => (n(...e), d()), r, i);
	i.getInitialState = () => p;
	let m, h = () => {
		if (!u) return;
		let e = ++s;
		o = !1, c.forEach((e) => e(r() ?? p));
		let t = a.onRehydrateStorage?.call(a, r() ?? p) || void 0;
		return Ff(u.getItem.bind(u))(a.name).then((e) => {
			if (e) if (typeof e.version == "number" && e.version !== a.version) {
				if (a.migrate) {
					let t = a.migrate(e.state, e.version);
					return t instanceof Promise ? t.then((e) => [!0, e]) : [!0, t];
				}
				console.error("State loaded from storage couldn't be migrated since no migrate function was provided");
			} else return [!1, e.state];
			return [!1, void 0];
		}).then((t) => {
			if (e !== s) return;
			let [i, o] = t;
			if (m = a.merge(o, r() ?? p), n(m, !0), i) return d();
		}).then(() => {
			e === s && (t?.(r(), void 0), m = r(), o = !0, l.forEach((e) => e(m)));
		}).catch((n) => {
			e === s && t?.(void 0, n);
		});
	};
	return i.persist = {
		setOptions: (e) => {
			a = {
				...a,
				...e
			}, e.storage && (u = e.storage);
		},
		clearStorage: () => {
			u?.removeItem(a.name);
		},
		getOptions: () => a,
		rehydrate: () => h(),
		hasHydrated: () => o,
		onHydrate: (e) => (c.add(e), () => {
			c.delete(e);
		}),
		onFinishHydration: (e) => (l.add(e), () => {
			l.delete(e);
		})
	}, a.skipHydration || h(), m || p;
};
//#endregion
//#region src/lib/workspace-store.ts
function Lf(e) {
	return e?.kind === "map" || e?.kind === "chat" ? e.mapId : null;
}
function Rf(e) {
	return e?.kind === "database" || e?.kind === "db-table" || e?.kind === "db-query";
}
function zf(e) {
	return e?.kind === "database" ? e.selection : Rf(e) ? e : null;
}
function Bf(e, t) {
	let n = Lf(e);
	return n && n === Lf(t) ? !0 : e.kind === "chat" && t.kind === "chat" && e.chatId != null && e.chatId === t.chatId || Vf(e) === Vf(t);
}
function Vf(e) {
	return e.kind === "map" ? `map:${e.mapId}` : e.kind === "chat" ? `chat:${e.sessionId}` : e.kind === "database" ? `database:${e.sessionId}` : e.kind === "db-query" ? `db-query:${e.queryId}` : `db-table:${e.schemaId}`;
}
function Hf() {
	if (typeof window > "u") return "mapsvg-react-workspace-v2:ssr";
	let e = window.mapsvgReactAdminParams?.user?.id, t = window.mapsvgReactAdminParams?.homeUrl ?? window.location.origin;
	return `mapsvg-react-workspace-v2:${encodeURIComponent(t)}:${e ?? "anonymous"}`;
}
function Uf() {
	return Date.now();
}
function Wf(e) {
	let t = Object.fromEntries(Object.entries(e.mapSessions).map(([e, t]) => {
		let { beforeRecordTab: n, recordRole: r, positionField: i, ...a } = t;
		return a.settingsTab === "record" && (a.settingsTab = n ?? "components"), [e, a];
	}));
	return {
		tabs: e.tabs,
		activeTabId: e.activeTabId,
		mapSessions: t,
		mapDrafts: e.mapDrafts,
		uiTheme: e.uiTheme,
		updatedAt: e.updatedAt
	};
}
function Gf() {
	return Wf(Q.getState());
}
var Q = Nf()(If((e, t) => ({
	tabs: [],
	activeTabId: null,
	mapSessions: {},
	mapDrafts: {},
	mapBaselines: {},
	mapServerBaselines: {},
	mapTitleBaselines: {},
	uiTheme: "compact",
	updatedAt: 0,
	setUiTheme: (t) => {
		e({
			uiTheme: t,
			updatedAt: Uf()
		});
	},
	openResource: (n, r) => {
		let i = Vf(n), a = t().tabs.find((e) => Bf(e.resource, n));
		return a ? (e({
			activeTabId: a.id,
			updatedAt: Uf()
		}), a.id) : (e((e) => ({
			tabs: [...e.tabs, {
				id: i,
				resource: n,
				title: r
			}],
			activeTabId: i,
			updatedAt: Uf()
		})), i);
	},
	activateTab: (n) => {
		(n === null || t().tabs.some((e) => e.id === n)) && e({
			activeTabId: n,
			updatedAt: Uf()
		});
	},
	updateDatabaseTab: (t, n, r) => {
		e((e) => ({
			tabs: e.tabs.map((e) => e.id === t && Rf(e.resource) ? {
				...e,
				title: r,
				resource: {
					kind: "database",
					sessionId: e.resource.kind === "database" ? e.resource.sessionId : Df(),
					selection: n
				}
			} : e),
			updatedAt: Uf()
		}));
	},
	attachMapTab: (t, n, r) => e((e) => ({
		tabs: e.tabs.map((e) => e.id === t ? {
			...e,
			title: r,
			resource: {
				kind: "map",
				mapId: n
			}
		} : e),
		updatedAt: Uf()
	})),
	updateChatTab: (t, n) => {
		e((e) => {
			let r = e.tabs.find((e) => e.id === t && e.resource.kind === "chat") ?? e.tabs.find((e) => e.resource.kind === "chat" && e.resource.chatId === n.id);
			if (!r || r.resource.kind !== "chat") return e;
			let i = r.resource, a = e.tabs.filter((e) => e.id !== r.id && (n.mapId && Lf(e.resource) === n.mapId || e.resource.kind === "chat" && e.resource.chatId === n.id)), o = e.tabs.filter((e) => !a.includes(e)).map((e) => e.id === r.id ? {
				...e,
				title: n.title,
				resource: {
					...i,
					kind: "chat",
					chatId: n.id,
					mapId: n.mapId
				}
			} : e);
			return JSON.stringify(o) === JSON.stringify(e.tabs) ? e : {
				tabs: o,
				activeTabId: a.some((t) => t.id === e.activeTabId) ? r.id : e.activeTabId,
				updatedAt: Uf()
			};
		});
	},
	closeTab: (t) => {
		e((e) => {
			let n = e.tabs.findIndex((e) => e.id === t);
			if (n < 0) return e;
			let r = e.tabs.filter((e) => e.id !== t);
			return e.activeTabId === t ? {
				tabs: r,
				activeTabId: (r[Math.min(n, r.length - 1)] ?? null)?.id ?? null,
				updatedAt: Uf()
			} : {
				tabs: r,
				updatedAt: Uf()
			};
		});
	},
	closeResource: (e) => {
		for (let n of t().tabs.filter((t) => Bf(t.resource, e))) t().closeTab(n.id);
	},
	renameResource: (t, n) => {
		e((e) => ({
			tabs: e.tabs.map((e) => Bf(e.resource, t) ? {
				...e,
				title: n
			} : e),
			updatedAt: Uf()
		}));
	},
	patchMapSession: (t, n) => {
		let r = String(t);
		e((e) => ({
			mapSessions: {
				...e.mapSessions,
				[r]: {
					...e.mapSessions[r],
					...n,
					updatedAt: Uf()
				}
			},
			updatedAt: Uf()
		}));
	},
	setMapScroll: (t, n, r) => {
		let i = String(t);
		e((e) => {
			let t = e.mapSessions[i] ?? {};
			return {
				mapSessions: {
					...e.mapSessions,
					[i]: {
						...t,
						scrollPositions: {
							...t.scrollPositions ?? {},
							[n]: r
						},
						updatedAt: Uf()
					}
				},
				updatedAt: Uf()
			};
		});
	},
	setMapBaseline: (t, n) => {
		e((e) => ({ mapBaselines: {
			...e.mapBaselines,
			[String(t)]: n
		} }));
	},
	setMapServerBaseline: (t, n) => {
		e((e) => ({ mapServerBaselines: {
			...e.mapServerBaselines,
			[String(t)]: n
		} }));
	},
	setMapTitleBaseline: (t, n) => {
		e((e) => ({ mapTitleBaselines: {
			...e.mapTitleBaselines,
			[String(t)]: n
		} }));
	},
	setMapDraft: (t, n) => {
		e((e) => ({
			mapDrafts: {
				...e.mapDrafts,
				[String(t)]: n
			},
			updatedAt: Uf()
		}));
	},
	clearMapDraft: (t) => {
		let n = String(t);
		e((e) => {
			if (!e.mapDrafts[n]) return e;
			let t = { ...e.mapDrafts };
			return delete t[n], {
				mapDrafts: t,
				updatedAt: Uf()
			};
		});
	},
	setMapDraftConflict: (t, n) => {
		let r = String(t);
		e((e) => {
			let t = e.mapDrafts[r];
			return !t || !!t.conflicted === n ? e : {
				mapDrafts: {
					...e.mapDrafts,
					[r]: {
						...t,
						conflicted: n
					}
				},
				updatedAt: Uf()
			};
		});
	},
	clearMapWorkspaceState: (t) => {
		let n = String(t);
		e((e) => {
			let t = { ...e.mapSessions }, r = { ...e.mapDrafts }, i = { ...e.mapBaselines }, a = { ...e.mapServerBaselines }, o = { ...e.mapTitleBaselines };
			return delete t[n], delete r[n], delete i[n], delete a[n], delete o[n], {
				mapSessions: t,
				mapDrafts: r,
				mapBaselines: i,
				mapServerBaselines: a,
				mapTitleBaselines: o,
				updatedAt: Uf()
			};
		});
	},
	hydrateLocalDrafts: (t) => {
		e((e) => {
			let n = { ...e.mapDrafts }, r = e.updatedAt;
			for (let [e, i] of Object.entries(t)) {
				let t = n[e];
				(!t || i.updatedAt > t.updatedAt) && (n[e] = i), r = Math.max(r, i.updatedAt);
			}
			return {
				mapDrafts: n,
				updatedAt: r
			};
		});
	},
	hydrateRemote: (n) => {
		if (!n) return;
		let r = t(), i = n.mapDrafts ?? {}, a = { ...r.mapDrafts }, o = !1;
		for (let [e, t] of Object.entries(i)) {
			let n = r.mapDrafts[e];
			(!n || t.updatedAt > n.updatedAt) && (a[e] = t, o = !0);
		}
		if (n.updatedAt > r.updatedAt) {
			e({
				tabs: Array.isArray(n.tabs) ? n.tabs : [],
				activeTabId: n.activeTabId ?? null,
				mapSessions: n.mapSessions ?? {},
				mapDrafts: a,
				uiTheme: n.uiTheme === "default" || n.uiTheme === "compact" ? n.uiTheme : r.uiTheme,
				updatedAt: n.updatedAt
			});
			return;
		}
		o && e({ mapDrafts: a });
	}
}), {
	name: Hf(),
	storage: Pf(() => localStorage),
	partialize: (e) => ({
		...Wf(e),
		mapDrafts: {}
	}),
	version: 3
}));
//#endregion
//#region src/lib/app-page-label.ts
function Kf(e) {
	let t = e?.id.match(/^scene-(\d+)$/)?.[1];
	return t && (!e?.title || e.title === `Scene ${t}`) ? `Page ${t}` : e?.title || e?.id || "Page";
}
//#endregion
//#region src/lib/app-page-context.ts
function qf(e, t) {
	let n = Array.isArray(e.scenes) ? e.scenes : [], r = Array.isArray(e.nodes) ? e.nodes : [], i = n.find((e) => e.id === t);
	if (!i) return /* @__PURE__ */ new Set();
	if (n.length === 1) return new Set(r.map((e) => e.id));
	let a = new Map(r.map((e) => [e.id, e])), o = [i.rootNodeId, i.bodyNodeId].filter((e) => !!e), s = /* @__PURE__ */ new Set();
	for (; o.length;) {
		let e = o.pop();
		s.has(e) || !a.has(e) || (s.add(e), o.push(...a.get(e)?.children ?? []));
	}
	return s;
}
function Jf(e, t, n) {
	return qf(e, t).has(n) ? !(Array.isArray(e.scenes) ? e.scenes : []).some((r) => r.id !== t && qf(e, r.id).has(n)) : !1;
}
//#endregion
//#region src/lib/single-page-map.ts
function Yf(e) {
	let t = Array.from(e.nodes ?? []), n = Array.from(e.scenes ?? []), r = new Map(t.map((e) => [e.id, e]));
	return new Map((n.length ? n : [{ id: "default" }]).map((e) => {
		let i = n.length > 1 ? [e.rootNodeId, e.bodyNodeId] : t.filter((e) => e.type === "slot" || e.type === "body").map((e) => e.id), a = /* @__PURE__ */ new Set(), o = 0;
		for (; i.length;) {
			let e = i.pop();
			if (!e || a.has(e)) continue;
			a.add(e);
			let t = r.get(e);
			t && (t.type === "map" && o++, i.push(...t.children ?? []));
		}
		return [e.id, o];
	}));
}
function Xf(e, t) {
	let n = Yf(e);
	return [...Yf(t)].some(([e, t]) => t > 1 && t > (n.get(e) ?? 0));
}
function Zf(e, t, n) {
	let r = "new-map";
	for (; e.some((e) => e.id === r);) r += "-new";
	let i = e.map((e) => e.id === n ? {
		...e,
		children: [...e.children ?? [], r]
	} : e);
	return i.push({
		id: r,
		type: "map",
		children: []
	}), !Xf({
		nodes: e,
		scenes: t
	}, {
		nodes: i,
		scenes: t
	});
}
//#endregion
//#region ../mapsvg/Map/surfaceColors.ts
var Qf = /* @__PURE__ */ new Set([
	"background",
	"leftSidebar",
	"rightSidebar",
	"header",
	"footer",
	"detailsView",
	"directory",
	"directorySearch",
	"modalFilters",
	"popover",
	"tooltip"
]);
function $f(e, t) {
	let n = e && typeof e == "object" ? e : {}, r = t && typeof t == "object" ? t : {}, i = [.../* @__PURE__ */ new Set([...Object.keys(n), ...Object.keys(r)])].filter((e) => JSON.stringify(n[e]) !== JSON.stringify(r[e]));
	return i.length > 0 && i.every((e) => Qf.has(e));
}
//#endregion
//#region src/lib/app-state-graph.ts
var ep = "root", tp = (e) => `scene:${e}`, np = (e) => JSON.parse(JSON.stringify(e)), rp = (e, t) => JSON.stringify(e) === JSON.stringify(t), ip = (e) => typeof e == "object" && !!e && !Array.isArray(e), ap = (e) => ![
	"__proto__",
	"prototype",
	"constructor"
].includes(e), op = (e) => `@${e}`;
function sp(e) {
	return (Array.isArray(e.scenes) ? e.scenes : []).filter((e) => ip(e) && typeof e.id == "string" && typeof e.title == "string");
}
function cp(e, t, n = []) {
	if (rp(e, t)) return [];
	if (n[0] === "nodes" && n.length === 3 && n[2] === "settings" && (Array.isArray(e) && !e.length && ip(t) && (e = {}), Array.isArray(t) && !t.length && ip(e) && (t = {})), ["nodes", "scenes"].includes(n[0]) && n.length === 1 && Array.isArray(e) && Array.isArray(t)) {
		let r = [], i = new Map(e.filter(ip).map((e) => [String(e.id), e])), a = new Map(t.filter(ip).map((e) => [String(e.id), e]));
		for (let e of /* @__PURE__ */ new Set([...i.keys(), ...a.keys()])) r.push(...cp(i.get(e), a.get(e), [...n, op(e)]));
		return r;
	}
	return ip(e) && ip(t) ? [.../* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])].filter(ap).flatMap((r) => cp(e[r], t[r], [...n, r])) : [{
		path: n,
		...t === void 0 ? { remove: !0 } : { value: np(t) }
	}];
}
function lp(e) {
	let [t, , n] = e;
	return !e.length || e.some((e) => !ap(e)) || [
		"stateGraph",
		"layout",
		"containers",
		"id",
		"title",
		"loadingText",
		"source",
		"svgData",
		"svgFileVersion",
		"useShadowRoot",
		"typography",
		"database",
		"db_map_id",
		"regionPrefix",
		"galleries"
	].includes(t) ? !1 : t === "nodes" ? e.length > 2 && [
		"settings",
		"styles",
		"template",
		"css",
		"js"
	].includes(n) && !(n === "settings" && e.length < 4) && !(n === "settings" && [
		"placement",
		"chromeGrid",
		"responsiveLayout"
	].includes(e[3])) : t !== "scenes" || e.length > 2 && ["theme", "dataBindings"].includes(n);
}
function up(e, t) {
	let n = np(e);
	for (let e of t) {
		if (!e.path.length || e.path.some((e) => !ap(e))) throw Error("Invalid state property path.");
		let t = n;
		for (let n = 0; n < e.path.length; n++) {
			let r = e.path[n], i = n === e.path.length - 1;
			if (Array.isArray(t) && r.startsWith("@")) {
				let n = t.findIndex((e) => ip(e) && String(e.id) === r.slice(1));
				if (i) e.remove ? n >= 0 && t.splice(n, 1) : n >= 0 ? t[n] = np(e.value) : t.push(np(e.value));
				else {
					if (n < 0) break;
					t = t[n];
				}
			} else if (ip(t)) i ? e.remove ? delete t[r] : t[r] = np(e.value) : (Array.isArray(t[r]) && !t[r].length && !e.path[n + 1].startsWith("@") && (t[r] = {}), !ip(t[r]) && !Array.isArray(t[r]) && (t[r] = {}), t = t[r]);
			else break;
		}
	}
	return n;
}
function dp(e) {
	return {
		version: 1,
		branches: e.map((e) => ({
			id: tp(e.id),
			name: e.title,
			sceneId: e.id
		})),
		states: [],
		defaultStateId: null
	};
}
function fp(e, t) {
	if (!ip(e) || e.version !== 1 && e.version !== 2 || !Array.isArray(e.branches) || !Array.isArray(e.states)) throw Error("Unsupported App Scenes document.");
	let n = np(e), r = new Set(t.map((e) => e.id)), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Map();
	for (let e of n.branches) {
		if (!e || typeof e.id != "string" || !e.id || typeof e.name != "string" || !e.name.trim() || !r.has(e.sceneId) || i.has(e.id)) throw Error("Invalid App Scenes group.");
		i.set(e.id, e);
	}
	for (let e of n.states) {
		if (!e || typeof e.id != "string" || !e.id || e.id === "root" || e.id.startsWith("scene:") || a.has(e.id) || typeof e.title != "string" || !e.title.trim() || !Array.isArray(e.changes) || !r.has(e.sceneId) || i.get(e.branchId)?.sceneId !== e.sceneId) throw Error("Invalid App Scene.");
		for (let t of e.changes) {
			if (!t || !Array.isArray(t.path) || !t.path.every((e) => typeof e == "string") || !lp(t.path) || t.remove !== !0 && !Object.prototype.hasOwnProperty.call(t, "value")) throw Error("Invalid App Scene override.");
			if (t.path[0] === "scenes" && t.path[1] !== op(e.sceneId)) throw Error("A Scene cannot override another Page.");
		}
		a.set(e.id, e);
	}
	for (let e of n.states) {
		if (n.version === 2 && e.parentId !== null) throw Error("Scenes inherit Page base, not another Scene.");
		let t = /* @__PURE__ */ new Set(), r = e;
		for (; r;) {
			if (t.has(r.id)) throw Error("App Scenes cannot contain cycles.");
			if (t.add(r.id), r.parentId === null) break;
			let n = a.get(r.parentId);
			if (!n || n.sceneId !== e.sceneId) throw Error("Missing or incompatible Scene parent.");
			r = n;
		}
	}
	if (n.defaultStateId !== null && !a.has(n.defaultStateId) && !(n.version === 2 && t.some((e) => tp(e.id) === n.defaultStateId))) throw Error("Unknown default Scene.");
	return n;
}
function pp(e, t) {
	let n = [], r = /* @__PURE__ */ new Set(), i = new Map(e.states.map((e) => [e.id, e])), a = i.get(t);
	for (; a;) {
		if (r.has(a.id)) throw Error("App Scenes cannot contain cycles.");
		r.add(a.id), n.unshift(a), a = a.parentId ? i.get(a.parentId) : void 0;
	}
	return n;
}
function mp(e, t, n) {
	return pp(t, n).reduce((e, t) => up(e, t.changes), np(e));
}
function hp(e, t, n, r, i, a) {
	let o = np(e), s = n ? o.states.find((e) => e.id === n) : void 0;
	if (n && (!s || s.sceneId !== t)) throw Error("Invalid Scene parent.");
	if (e.version === 2 && n !== null) throw Error("Scenes inherit Page base, not another Scene.");
	if (r === "branch" && n !== null) throw Error("Create a new variant from the Page base.");
	let c = i.trim();
	if (!c) throw Error("Enter a Scene title.");
	let l = `state-${Df()}`, u = s?.branchId ?? tp(t);
	if (r === "branch") {
		let e = a?.trim();
		if (!e) throw Error("Enter a branch name.");
		if (o.branches.some((n) => n.sceneId === t && n.name.toLowerCase() === e.toLowerCase())) throw Error("That branch name is already used.");
		u = `branch-${Df()}`, o.branches.push({
			id: u,
			name: e,
			sceneId: t
		});
	}
	if (r === "continue" && e.version === 1) {
		let e = o.states.find((e) => e.parentId === n && e.sceneId === t && e.branchId === u);
		e && (e.parentId = l);
	}
	return o.states.push({
		id: l,
		title: c,
		sceneId: t,
		branchId: u,
		parentId: n,
		changes: []
	}), {
		graph: o,
		id: l
	};
}
function gp(e, t, n) {
	let r = np(e), i = r.states.find((e) => e.id === t);
	if (!i) throw Error("Unknown Scene.");
	for (let e of n) {
		if (!lp(e.path)) throw Error("Structural settings belong to App.");
		let t = JSON.stringify(e.path);
		i.changes = i.changes.filter((e) => JSON.stringify(e.path) !== t), i.changes.push(np(e));
	}
	return r;
}
function _p(e, t) {
	return e.version === 2 ? np(e) : {
		...dp(t),
		version: 2,
		defaultStateId: e.defaultStateId,
		states: e.states.map((t) => ({
			...np(t),
			parentId: null,
			branchId: tp(t.sceneId),
			changes: np(pp(e, t.id).flatMap((e) => e.changes))
		}))
	};
}
//#endregion
//#region src/lib/app-state-editor.ts
var vp = "mapsvg:app-state-changed", yp = Symbol.for("mapsvg.admin.app-state-editor"), bp = class e {
	map;
	ownerStateVersion = 1;
	base;
	projected;
	persisted;
	applying = !1;
	pendingNotification = !1;
	rawData;
	rawUpdate;
	graph;
	activeId = ep;
	projectionRevision = 0;
	listeners = /* @__PURE__ */ new Set();
	constructor(e) {
		this.map = e, this.rawData = e.getData?.bind(e) ?? (() => ({
			id: e.id,
			options: np(e.options)
		})), this.rawUpdate = e.update.bind(e), this.base = this.readRaw();
		let t = sp(this.base);
		this.persisted = e.options.stateGraph !== void 0, this.graph = _p(this.persisted ? fp(e.options.stateGraph, t) : dp(t), t), this.projected = np(this.base), e.getData = () => (this.capture(), {
			...this.rawData(),
			options: this.canonicalOptions()
		}), e.update = (t) => {
			if (this.applying) {
				this.rawUpdate(t);
				return;
			}
			if ((t.nodes || t.scenes) && Xf(e.options, {
				...e.options,
				...t
			})) throw Error("Only one Map component can be added to a Page.");
			this.capture(), t.regions && Array.isArray(e.options.regions) && (e.options.regions = Object.fromEntries(Object.entries(e.options.regions))), this.rawUpdate(t), t.regions && e.reloadAllRegionStyles?.(), this.capture(), this.project();
		};
		let n = Q.getState().mapSessions[String(e.id)]?.activeStateId, r = n && this.isPoint(n) ? n : this.graph.defaultStateId ?? "root";
		this.isPoint(r) && (this.activeId = r), this.project(!0);
	}
	static adopt(t) {
		if (Object.getPrototypeOf(t) === e.prototype) return t;
		if (t.ownerStateVersion !== void 0 && t.ownerStateVersion !== 1) throw Error("Reload the Map editor after changing its Scene storage contract.");
		return t.capture(), Object.setPrototypeOf(t, e.prototype), t.ownerStateVersion === void 0 && Object.defineProperty(t, "ownerStateVersion", { value: 1 }), t.project(!0), t.notify(), t;
	}
	readRaw() {
		let e = np(this.rawData().options);
		return delete e.stateGraph, e;
	}
	canonicalOptions() {
		return {
			...np(this.base),
			...this.persisted ? { stateGraph: np(this.graph) } : {}
		};
	}
	scenes() {
		return sp(this.base);
	}
	activePageId() {
		let e = this.graph.states.find((e) => e.id === this.activeId)?.sceneId ?? this.scenes().find((e) => tp(e.id) === this.activeId)?.id ?? Q.getState().mapSessions[String(this.map.id)]?.activePageId;
		return this.scenes().find((t) => t.id === e)?.id ?? this.scenes()[0]?.id;
	}
	canEditNode(e) {
		let t = this.activePageId();
		return !t || Jf(this.base, t, e);
	}
	isPoint(e) {
		return e === "root" || this.scenes().some((t) => tp(t.id) === e) || this.graph.states.some((t) => t.id === e);
	}
	label() {
		let e = this.graph.states.find((e) => e.id === this.activeId);
		if (e) return `${Kf(this.scenes().find((t) => t.id === e.sceneId))}: ${e.title}`;
		let t = this.scenes().find((e) => tp(e.id) === this.activeId) ?? this.scenes()[0];
		return this.activeId === "root" ? "App : Base" : `${Kf(t)}: Base`;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	notify() {
		this.pendingNotification || (this.pendingNotification = !0, queueMicrotask(() => {
			this.pendingNotification = !1;
			for (let e of this.listeners) e();
			typeof window < "u" && window.dispatchEvent(new Event(vp));
		}));
	}
	capture() {
		if (this.applying) return;
		let e = this.readRaw(), t = cp(this.projected, e);
		if (!t.length) return;
		let n = this.graph.states.find((e) => e.id === this.activeId), r = this.activePageId();
		if (this.activeId !== "root" && r && t.some((e) => lp(e.path) && (e.path[0] === "scenes" && e.path[1] !== `@${r}` || e.path[0] === "nodes" && !Jf(this.base, r, e.path[1].slice(1))))) throw this.project(!0), this.notify(), Error("Switch to the owning Page before editing its settings.");
		let i = t.filter((e) => n && lp(e.path) && (e.path[0] !== "scenes" || e.path[1] === `@${n.sceneId}`)), a = t.filter((e) => !i.includes(e));
		this.base = up(this.base, a), n && i.length && (this.graph = gp(this.graph, n.id, i), this.persisted = !0);
		let o = new Set(this.scenes().map((e) => e.id));
		this.graph.states = this.graph.states.filter((e) => o.has(e.sceneId)), this.graph.branches = this.graph.branches.filter((e) => o.has(e.sceneId));
		let s = new Set((Array.isArray(this.base.nodes) ? this.base.nodes : []).map((e) => `@${e.id}`));
		for (let e of this.graph.states) e.changes = e.changes.filter((e) => e.path[0] !== "nodes" || s.has(e.path[1]));
		this.graph.defaultStateId && !this.isPoint(this.graph.defaultStateId) && (this.graph.defaultStateId = null), this.isPoint(this.activeId) || (this.activeId = ep), this.projected = e, this.notify();
	}
	readRuntime() {
		let e = np(this.map.getRuntimeOptions?.() ?? this.readRaw());
		return !this.map.getRuntimeOptions && this.map.getViewBox && (e.viewBox = this.map.getViewBox().toArray()), delete e.stateGraph, e;
	}
	project(e = !1) {
		let t = mp(this.base, this.graph, this.activeId), n = this.readRaw(), r = cp(n, t);
		e && r.push(...cp(this.readRuntime(), t));
		let i = [...new Set(r.map((e) => e.path[0]))], a = JSON.stringify(n.scenes);
		this.applying = !0;
		try {
			let e = {};
			for (let n of i) e[n] = t[n];
			if (i.includes("colors")) {
				let r = n.colors, i = t.colors;
				e.colors = {
					...i,
					...Object.fromEntries(Object.keys(r ?? {}).filter((e) => Qf.has(e) && !(e in (i ?? {}))).map((e) => [e, ""]))
				};
			}
			i.includes("viewBox") && Array.isArray(t.viewBox) && this.map.setInitialViewBox?.(np(t.viewBox)), i.includes("events") && this.map.setEvents && (this.map.setEvents(t.events ?? {}, !0), delete e.events), i.includes("middlewares") && this.map.setMiddlewares && (this.map.setMiddlewares(t.middlewares ?? {}, !0), delete e.middlewares), this.map.setActivePage?.(this.activePageId()), Object.keys(e).length && this.rawUpdate(e);
			for (let e of i) t[e] === void 0 ? delete this.map.options[e] : this.map.options[e] = np(t[e]);
			(i.some((e) => [
				"regions",
				"regionStatuses",
				"regionDataRules"
			].includes(e)) || i.includes("colors") && !$f(n.colors, t.colors)) && this.map.reloadAllRegionStyles?.(), i.includes("markerDataRules") && this.map.reloadMarkerImages?.(), (i.includes("nodes") || i.includes("scenes")) && this.map.refreshTreeLayout?.(i.length === 1 && i[0] === "nodes" ? n.nodes : void 0), this.persisted && (this.map.options.stateGraph = np(this.graph)), this.projected = this.readRaw(), this.map.refreshPageBindings?.();
		} finally {
			this.applying = !1;
		}
		if (!this.map.refreshPageBindings && a !== JSON.stringify(t.scenes)) {
			let e = this.map;
			e.objectsRepository?.reload?.(), e.regionsRepository?.reload?.();
		}
	}
	select(e) {
		if (!this.isPoint(e)) throw Error("Unknown App Scene.");
		this.capture();
		let t = this.activePageId();
		this.activeId = e, this.project(!0), this.projectionRevision++;
		let n = this.activePageId();
		Q.getState().patchMapSession(this.map.id, {
			activeStateId: e,
			activePageId: n,
			...t === n ? {} : {
				selectedNodeId: null,
				selectedSceneId: n,
				selectedPageData: null,
				selectedComponentId: null
			}
		}), this.notify();
	}
	create(e, t) {
		if (this.capture(), !this.scenes().some((t) => t.id === e)) throw Error("Unknown Page.");
		let n = hp(this.graph, e, null, "continue", t);
		return this.graph = fp(n.graph, this.scenes()), this.persisted = !0, this.project(), this.notify(), n.id;
	}
	duplicate(e) {
		this.capture();
		let t = this.graph.states.find((t) => t.id === e);
		if (!t) throw Error("Unknown Scene.");
		let n = new Set(this.graph.states.filter((e) => e.sceneId === t.sceneId).map((e) => e.title)), r = `${t.title} copy`, i = 2;
		for (; n.has(r);) r = `${t.title} copy ${i++}`;
		let a = this.create(t.sceneId, r);
		return this.graph.states.find((e) => e.id === a).changes = np(t.changes), this.project(), this.notify(), a;
	}
	rename(e, t) {
		this.capture();
		let n = this.graph.states.find((t) => t.id === e);
		if (!n || !t.trim()) throw Error("Enter a Scene title.");
		n.title = t.trim(), this.persisted = !0, this.project(), this.notify();
	}
	reset(e) {
		this.capture();
		let t = this.graph.states.find((t) => t.id === e);
		t && (t.changes = [], this.project(!0), this.projectionRevision++, this.notify());
	}
	setDefault(e) {
		if (!this.isPoint(e)) throw Error("Choose a Scene, Page or root.");
		this.capture(), this.graph.defaultStateId = e === "root" ? null : e, this.persisted = !0, this.project(), this.notify();
	}
};
function xp(e) {
	let t = e[yp];
	return t || (t = new bp(e), Object.defineProperty(e, yp, { value: t })), bp.adopt(t);
}
function Sp(e) {
	if (!e) return "pending";
	let t = e[yp];
	return `${e.id}:${t?.activeId ?? "root"}:${t?.projectionRevision ?? 0}`;
}
function Cp(e) {
	if (e) return e[yp]?.activePageId() ?? sp(e.options)[0]?.id;
}
var wp = "#mapsvg-map-%id% .mapsvg-tooltip {\n\n}\n#mapsvg-map-%id% .mapsvg-popover {\n\n}\n#mapsvg-map-%id% .mapsvg-details-container {\n\n}\n#mapsvg-map-%id% .mapsvg-directory-item {\n\n}\n#mapsvg-map-%id% .mapsvg-region-label {\n  /* background-color: rgba(255,255,255,.6); */\n  font-size: 11px;\n  padding: 3px 5px;\n  border-radius: 4px;\n}\n#mapsvg-map-%id% .mapsvg-marker-label {\n  padding: 3px 5px;\n}\n#mapsvg-map-%id% .mapsvg-filters-wrap {\n\n}\n", Tp = {
	tooltipRegion: {
		html: "{{id}} - {{title}}",
		css: "",
		js: ""
	},
	tooltipMarker: {
		html: "{{title}}",
		css: "",
		js: ""
	},
	ProductCard: {
		html: "<!--\n  ProductCard — WooCommerce product card (inline fields).\n\n  Recommended: Details View + style preset \"Card\".\n\n  Usage as partial (e.g. in Region Details):\n  [[>ProductCard product=objects.0.post]]\n\n  Replace [] symbols in the example with {}\n\n  Buttons:\n  - Add to cart — optional: replace the Book now block with [[[product.add_to_cart_html]]]\n    (Woo form HTML for simple purchasable products; use triple braces so HTML is not escaped).\n  - Book now — shown when product.book_now_url is set (checkout URL that adds the product).\n  - View product — fallback link to product.url when book_now_url is empty.\n  - Variable/grouped/external products: when product.use_product_embed is true, the full\n    Woo embed [[[product]]] is used instead of this card.\n-->\n{{#if product}}\n  {{#if product.use_product_embed}}\n    {{product}}\n  {{else}}\n    <article class=\"mapsvg-product-simple\">\n      <div class=\"mapsvg-product-gallery\">\n        {{#if product.gallery.0.full}}\n          <img src=\"{{product.gallery.0.full}}\" alt=\"{{product.post_title}}\" class=\"mapsvg-product-image\" loading=\"lazy\" />\n        {{/if}}\n      </div>\n\n      <div class=\"mapsvg-product-body\">\n        <h2 class=\"mapsvg-product-title\">{{product.post_title}}</h2>\n\n        {{#if product.sku}}\n          <div class=\"mapsvg-product-badges\">\n            <span class=\"mapsvg-product-badge\">{{product.sku}}</span>\n            {{#if product.is_on_sale}}\n              <span class=\"mapsvg-product-badge\">Sale</span>\n            {{/if}}\n          </div>\n        {{else}}\n          {{#if product.is_on_sale}}\n            <div class=\"mapsvg-product-badges\">\n              <span class=\"mapsvg-product-badge\">Sale</span>\n            </div>\n          {{/if}}\n        {{/if}}\n\n        {{#if product.short_description}}\n          <div class=\"mapsvg-product-excerpt\">{{{product.short_description}}}</div>\n        {{/if}}\n\n        <div class=\"mapsvg-product-footer\">\n          {{#if product.price_html}}\n            <div class=\"mapsvg-product-price-wrap\">\n              <span class=\"mapsvg-product-price-label\">Price</span>\n              <div class=\"mapsvg-product-price\">{{{product.price_html}}}</div>\n            </div>\n          {{/if}}\n\n          {{#if product.book_now_url}}\n            <div class=\"mapsvg-product-cart\">\n              <a class=\"mapsvg-product-cart-link\" href=\"{{product.book_now_url}}\">Book now</a>\n            </div>\n          {{else}}\n            <div class=\"mapsvg-product-cart\">\n              <a class=\"mapsvg-product-cart-link\" href=\"{{product.url}}\" target=\"_blank\" rel=\"noopener\">View product</a>\n            </div>\n          {{/if}}\n        </div>\n      </div>\n    </article>\n  {{/if}}\n{{/if}}",
		css: ".mapsvg-product-simple {\n  --ms-text: #111;\n  --ms-muted: #8a8a8e;\n  --ms-desc: #5c5c62;\n  --ms-line: #e4e4ea;\n  --ms-bg: #fff;\n  --ms-accent: #5c5890;\n  --ms-accent-hover: #4f4b7e;\n  --ms-grad-from: #c4c0ff;\n  --ms-grad-to: #6b6698;\n  --ms-btn-radius: 12px;\n\n  background: var(--ms-bg);\n  overflow: hidden;\n  color: var(--ms-text);\n  font-family: -apple-system, BlinkMacSystemFont, \"SF Pro Text\", \"Segoe UI\", Roboto, Helvetica, Arial, sans-serif;\n  -webkit-font-smoothing: antialiased;\n  width: 100%;\n}\n\n.mapsvg-product-gallery {\n  position: relative;\n  margin: 0;\n  padding: 0;\n  height: fit-content;\n  display: block;\n  overflow: hidden;\n}\n\n.mapsvg-product-image {\n  width: 100%;\n  height: 100%;\n  display: block;\n  object-fit: cover;\n  object-position: center;\n}\n\n.mapsvg-product-body {\n  padding: 10px 20px 20px 15px;\n}\n\n.mapsvg-product-title {\n  margin: 0 0 10px;\n  font-size: 1.35rem;\n  line-height: 1.25;\n  font-weight: 700;\n  letter-spacing: -0.02em;\n}\n\n.mapsvg-product-badges {\n  display: flex;\n  flex-wrap: wrap;\n  gap: 6px;\n  margin: 0 0 12px;\n}\n\n.mapsvg-product-badge {\n  display: inline-block;\n  padding: 3px 8px;\n  border: 1px solid var(--ms-line);\n  border-radius: 6px;\n  color: var(--ms-muted);\n  font-size: 0.68rem;\n  font-weight: 600;\n  letter-spacing: 0.04em;\n  text-transform: uppercase;\n  line-height: 1.4;\n}\n\n.mapsvg-product-excerpt {\n  margin: 0 0 18px;\n  color: var(--ms-desc);\n  font-size: 0.92rem;\n  line-height: 1.55;\n}\n\n.mapsvg-product-excerpt p {\n  margin: 0;\n}\n\n.mapsvg-product-footer {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 14px;\n}\n\n.mapsvg-product-price-wrap {\n  flex: 0 0 auto;\n  min-width: 0;\n}\n\n.mapsvg-product-price-label {\n  display: block;\n  margin: 0 0 2px;\n  font-size: 0.65rem;\n  font-weight: 700;\n  letter-spacing: 0.08em;\n  text-transform: uppercase;\n  color: var(--ms-muted);\n}\n\n.mapsvg-product-price {\n  margin: 0;\n  font-size: 1.25rem;\n  line-height: 1.2;\n  font-weight: 700;\n  color: var(--ms-text);\n}\n\n.mapsvg-product-price del {\n  color: var(--ms-muted);\n  font-weight: 500;\n  font-size: 0.85em;\n  margin-right: 0.35em;\n}\n\n.mapsvg-product-price ins {\n  text-decoration: none;\n  color: var(--ms-text);\n  font-weight: 700;\n}\n\n.mapsvg-product-price .amount {\n  white-space: nowrap;\n}\n\n.mapsvg-product-cart {\n  flex: 1 1 auto;\n  margin: 0;\n  max-width: 62%;\n}\n\n.mapsvg-product-cart form.cart {\n  display: flex;\n  align-items: center;\n  justify-content: flex-end;\n  gap: 0;\n  margin: 0;\n}\n\n.mapsvg-product-cart .quantity,\n.mapsvg-product-cart input.qty {\n  display: none !important;\n}\n\n.mapsvg-product-cart button,\n.mapsvg-product-cart .single_add_to_cart_button {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 0.45em;\n  width: 100%;\n  min-height: 46px;\n  border: 0;\n  border-radius: var(--ms-btn-radius);\n  padding: 0 18px;\n  background: var(--ms-accent);\n  color: #fff !important;\n  font-size: 0.95rem;\n  font-weight: 600;\n  letter-spacing: 0.01em;\n  cursor: pointer;\n  white-space: nowrap;\n  line-height: 1;\n}\n\n.mapsvg-product-cart button svg,\n.mapsvg-product-cart .single_add_to_cart_button svg {\n  display: block;\n  flex-shrink: 0;\n  width: 1.15em;\n  height: 1.15em;\n  stroke: currentColor;\n}\n\n.mapsvg-product-cart button:hover,\n.mapsvg-product-cart .single_add_to_cart_button:hover {\n  background: var(--ms-accent-hover);\n}\n\n.mapsvg-product-cart-link {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 100%;\n  min-height: 46px;\n  border-radius: var(--ms-btn-radius);\n  padding: 0 18px;\n  background: var(--ms-accent);\n  color: #fff !important;\n  font-size: 0.95rem;\n  font-weight: 600;\n  text-decoration: none !important;\n}\n\n.mapsvg-product-cart-link:hover {\n  background: var(--ms-accent-hover);\n  color: #fff !important;\n}\n",
		js: ""
	},
	popoverRegion: {
		html: "<div>\n  <p>This is the demo content of the <strong>Region Popover</strong>.</p>\n#mapsvg-template-linkpopoverRegionhttps://mapsvg.com/docs/map-editor/templates_blank</div>\n<hr />\n\n<!-- Region fields are available in this template -->\n<h5>{{#if title}} {{title}} {{else}} {{id}} {{/if}}</h5>\n<p>Status: {{status_text}}</p>\n\n<!-- Show all linked Database Objects: -->\n{{#each objects}}\n\n  <!-- DB Object are available inside of this block -->\n\n  <h5>{{title}}</h5>\n  <!-- When you need to render a field as HTML, use 3 curly braces instead of 2:-->\n  <p>{{{description}}}</p>\n  <p><em>{{location.address.formatted}}</em></p>\n\n  <!-- Show all images: -->\n  {{#each images}}\nthumbnailmediumfull    <!-- are available in this block                -->\n{{thumbnail}}  {{/each}}\n\n{{/each}}",
		css: "",
		js: ""
	},
	popoverMarker: {
		html: "<div>\n  <p>This is the demo content of the <strong>DB Object Popover</strong>.</p>\n#mapsvg-template-linkpopoverhttps://mapsvg.com/docs/map-editor/templates_blank</div>\n<hr />\n\n<!-- DB Object fields are available in this template. -->\n<h5>{{title}}</h5>\n<!-- When you need to render a fields as HTML, use 3 curly braces instead of 2:-->\n<p>{{{description}}}</p>\n<p><em>{{location.address.formatted}}</em></p>\n\n<!-- Show all images: -->\n{{#each images}}\nthumbnailmediumfull  <!-- are available in this block                -->\n{{thumbnail}}{{/each}}\n\n<!-- Show all linked Regions, comma-separated: -->\n<p> Regions: \n  {{#each regions}}\n    <!-- Region fields are available in this block -->\n    {{#if title}}\n      {{title}}\n    {{else}}\n      {{id}}\n    {{/if}}{{#unless @last}}, {{/unless}}\n  {{/each}}\n</p>",
		css: "",
		js: ""
	},
	detailsView: {
		html: "<div>\n  <p>This is the demo content of the <strong>DB Object Details View</strong>.</p>\n#mapsvg-template-linkdetailsViewhttps://mapsvg.com/docs/map-editor/templates_blank</div>\n<hr />\n\n<!-- DB Object fields are available in this template. -->\n<h5>{{title}}</h5>\n<!-- When you need to render a fields as HTML, use 3 curly braces instead of 2:-->\n<p>{{{description}}}</p>\n<p><em>{{location.address.formatted}}</em></p>\n\n<!-- Show all images: -->\n{{#each images}}\nthumbnailmediumfull  <!-- are available in this block                -->\n{{thumbnail}}{{/each}}\n\n<!-- Show all linked Regions, comma-separated: -->\n<p> Regions: \n  {{#each regions}}\n    <!-- Region fields are available in this block -->\n    {{#if title}}\n      {{title}}\n    {{else}}\n      {{id}}\n    {{/if}}{{#unless @last}}, {{/unless}}\n  {{/each}}\n</p>",
		css: "",
		js: ""
	}
}, Ep = [
	"beforeRedraw",
	"afterRedraw",
	"beforeShow",
	"afterShow",
	"beforeClose",
	"afterClose"
], Dp = {
	...Object.fromEntries([
		"popover",
		"tooltip",
		"detailsView"
	].flatMap((e) => Ep.map((t) => [`${t}.${e}`, "function(event) {\n  const { map, data: { controller } } = event\n\n}"]))),
	"click.region": "function(event) {\n  const { map, data: { region } } = event\n\n  // Triggered when a region on the map is clicked.\n  // You can access the clicked region's data using the 'region' property.\n}",
	"mouseover.region": "function(event) {\n  const { map, data: { region } } = event\n\n  // Triggered when the mouse pointer hovers over a region on the map.\n  // You can access the hovered region's data using the 'region' property.\n}",
	"mouseout.region": "function(event) {\n  const { map, data: { region } } = event\n\n  // Triggered when the mouse pointer moves out of a region on the map.\n  // You can access the region's data using the 'region' property.\n}",
	"click.marker": "function(event) {\n  const { map, data: { marker } } = event  \n  \n}",
	"mouseover.marker": "function(event) {\n  const { map, data: { marker } } = event  \n  \n}",
	"mouseout.marker": "function(event) {\n  const { map, data: { marker } } = event  \n  \n}",
	afterInit: "function(event) {\n  const { map } = event;\n\n  // This event handler triggers after the map has fully initialized and all data has loaded.\n  // It's a good place to execute any custom logic or manipulation that requires the map to be fully set up.\n\n  // \"map\" gives you access to the MapSVG instance, allowing you to:\n  // - Interact with the map's regions, markers, and other elements.\n  // - Access or modify the map's settings, such as zoom level, center position, etc.\n  // - Attach additional event listeners or perform post-initialization tasks.\n}\n",
	beforeInit: "function(event) {\n  const { map } = event;\n\n  // This event handler triggers just before the map begins its initialization process.\n  // It's a good place to set up any pre-initialization configurations or modifications.\n\n  // \"map\" provides access to the MapSVG instance, allowing you to:\n  // - Set or modify map settings before initialization starts (e.g., set default options).\n  // - Add or alter data that will be used during initialization, such as regions or markers.\n  // - Prepare any custom logic that needs to run early in the initialization phase.\n}\n",
	afterLoadRegions: "function(event) {\n  const { map } = event;\n\n  // This event triggers after all regions from the regionsRepository have been fully loaded onto the map.\n  // At this point:\n  // - Regions are connected to their respective data objects.\n  // - The directory (if present) is refreshed and populated with the updated data.\n\n  // This is a good place to:\n  // - Perform actions that depend on the regions being fully available on the map.\n  // - Update or manipulate the directory based on the newly loaded data.\n  // - Implement custom logic or effects that require all regions to be loaded.\n\n  // Example:\n  // console.log('Regions are fully loaded and connected to data:', map.regions);\n}\n",
	afterLoadObjects: "function(event) {\n  const { map } = event;\n\n  // This event triggers after all objects from the objectsRepository have been fully loaded onto the map.\n  // At this point:\n  // - Objects are connected to their respective markers and regions.\n  // - The directory (if present) is updated with the new data for these objects.\n\n  // This is a good place to:\n  // - Perform actions that depend on the objects being fully loaded and connected.\n  // - Update or manipulate the map’s markers or regions based on the newly loaded objects.\n  // - Implement custom logic or visual effects that require all objects to be loaded and displayed.\n\n  // Example:\n  // console.log('Objects are fully loaded and connected to markers and regions:', map.objects);\n}\n",
	zoom: "function(event) {\n  const { map } = event;\n\n  // This event handler triggers whenever the map is zoomed in or out.\n  // It's useful for executing actions based on the zoom level of the map.\n\n  // \"map.zoomLevel\" provides the current zoom level of the map.\n  // You can use this to perform tasks like:\n  // - Adjusting the visibility of certain elements based on zoom.\n  // - Logging or displaying the current zoom level for debugging or user information.\n  // - Dynamically loading additional data or layers depending on the zoom level.\n\n  // Example usage:\n  // console.log(map.zoomLevel);\n}\n",
	"beforeLoad.repository": "function(event) {\n  const { map, data: { repository } } = event  \n\n  // Perform actions or logging before the data is fetched from an API source into repository internal storage.\n\n}",
	"afterLoad.repository": "function(event) {\n  const { map, data: { repository } } = event  \n\n  // Perform actions or logging before the data is fetched from an API source into repository internal storage.\n\n}"
}, Op = {
	mapLoad: "function(data, ctx){\n  const { map } = ctx\n\n  // Example: Modify map options dynamically before applying them.\n  // You can conditionally change map settings based on factors like the current URL,\n  // user roles, or other runtime conditions.\n\n  // IMPORTANT: Consider checking if the map is being displayed in the WordPress admin area \n  // (by verifying map.inBackend). Typically, you don't want to run this middleware in the backend, \n  // because if you modify the map options here and then save the map, those modifications \n  // will be saved as default options in the database.\n\n  // For example, if the map is not in the backend and the user is viewing a specific post, \n  // you might disable the zoom controls:\n  // \n  // if (!map.inBackend && window.location.href.includes(\"/a-post-about-cats\")) {\n  //   data.controls.zoom = false;\n  // }\n\n  // Always return the modified or unmodified data from the middleware:\n  return data\n}",
	render: "function(data, ctx){\n  const { controller } = ctx;\n\n  // This middleware function allows you to modify the data before it is sent to a specific controller.\n  // Available controllers: details, popover, tooltip, directory, filters.\n  // You can customize the data for different controllers, such as formatting numbers, strings, etc.\n\n  // Example: If the controller is \"details\", format the \"totalAmount\" field from \"1000000\" to \"1,000,000\".\n  // Uncomment and customize the following block to apply such transformations:\n  //\n  // if(controller.is(\"details\")){\n  //    return { ...data, totalAmount: data.totalAmount.toLocaleString('en-US') };  \n  // }\n\n  // Always return the data object after processing to ensure it continues through the middleware chain.\n  return data;      \n}",
	request: "function(data, ctx){\n  const { request, repository, map } = ctx;\n  \n  // This middleware function allows you to modify the request data before it is sent to the server.\n  // Use this when you need to interact with a custom API that expects a different query format from MapSVG.\n  \n  // Example: If the request is for the \"users\" repository and the action is \"index\",\n  // you can modify the request data by appending \"_bar\" to the \"foo\" property.\n  //\n  // if(repository.schema.objectNamePlural === \"users\" && request.action === \"index\") {\n  //   data = {\n  //     ...data,\n  //     foo: data.foo + \"_bar\"\n  //   };\n  // }\n\n  // Always return the data object after processing to ensure it continues through the middleware chain.\n  return data;\n}",
	response: "function(data, ctx){\n  const { request, response, repository, map } = ctx;\n  \n  // This middleware function allows you to modify the response data received from the server.\n  // Use this when working with a custom API that returns data in a format different from what MapSVG expects.\n  \n  // Example: A response format that is compatible with MapSVG might look like this:\n  // {\n  //   users: {\n  //     items: [\n  //       {id: 1, name: \"John\"},\n  //       {id: 2, name: \"Anna\"},\n  //     ],\n  //     hasMore: true\n  //   }\n  // }\n  //\n  // Suppose your actual API response has this structure:\n  // {\n  //   items: [\n  //     {id: 1, name: \"John\"},\n  //     {id: 2, name: \"Anna\"},\n  //   ],\n  //   page: 3,\n  //   totalPages: 120\n  // }\n  //\n  // The following code modifies the response for the \"users\" repository \n  // when fetching a list of models (the \"index\" action).\n  // \n  // if(repository.schema.objectNamePlural === \"users\" && request.action === \"index\") {\n  //   const dataParsed = typeof response.data === \"string\" ? JSON.parse(response.data) : data;\n  //   const dataFormatted = {\n  //     users: {\n  //       items: dataParsed.items,\n  //       hasMore: dataParsed.page < dataParsed.totalPages\n  //     }\n  //   };\n  //   return dataFormatted;\n  // } \n  \n  // Always return the data object after processing to ensure it continues through the middleware chain.\n  return data;    \n}\n"
}, kp = /* @__PURE__ */ e({
	applyOptionsPatchToLiveMap: () => Rp,
	getAdminMapInstance: () => Pp,
	getAdminMapPreviewState: () => Fp,
	registerAdminMapInstance: () => Np,
	subscribeAdminMapInstance: () => Ip
}), Ap = null, jp = /* @__PURE__ */ new Set();
function Mp() {
	for (let e of jp) e(Ap);
}
function Np(e) {
	Ap = e, Mp();
}
function Pp() {
	return Ap;
}
function Fp(e) {
	if (!Ap || Ap.id !== e || !Lp(Ap.options)) return null;
	try {
		let e = JSON.parse(JSON.stringify(Ap.options));
		return Lp(e) ? {
			mapId: Ap.id,
			options: e
		} : null;
	} catch {
		return null;
	}
}
function Ip(e) {
	return jp.add(e), e(Ap), () => {
		jp.delete(e);
	};
}
function Lp(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Rp(e) {
	if (!Ap || !Lp(e) || Object.keys(e).length === 0 || typeof Ap.update != "function") return !1;
	try {
		let t = Object.keys(e).length === 1 && e.nodes ? Ap.options.nodes : void 0, { layout: n, ...r } = e, i = "layout" in e ? {
			...r,
			layout: n
		} : e;
		return Ap.update(i), (e.nodes || e.scenes) && !e.layout && Ap.refreshTreeLayout?.(t), !0;
	} catch (e) {
		return console.error("[mapsvg-admin-react] Failed to apply options patch to live map", e), !1;
	}
}
//#endregion
//#region src/lib/live-map-options.ts
var zp = /* @__PURE__ */ e({
	mergeOptionsSlice: () => Hp,
	patchLiveColors: () => Qp,
	patchLiveMapOptions: () => qp,
	patchLiveMapScript: () => Jp,
	readLiveColors: () => rm,
	readLiveCss: () => Wp,
	readLiveDatabase: () => nm,
	readLiveEventScript: () => Gp,
	readLiveMiddleware: () => Kp,
	readLiveTemplate: () => Up,
	regionStylesFromColors: () => em,
	regionStylesToColors: () => tm,
	subscribeLiveMapOptions: () => Xp,
	useAdminMap: () => Vp
});
function Bp(e) {
	return typeof e == "object" && !!e && !Array.isArray(e);
}
function Vp() {
	return (0, i.useSyncExternalStore)(Ip, Pp, () => null);
}
function Hp(e, t) {
	let n = structuredClone(e);
	if (!Bp(t)) return n;
	let r = (e, t) => {
		let n = { ...e };
		for (let i of Object.keys(e)) {
			if (!(i in t)) continue;
			let e = t[i];
			Bp(e) && Bp(n[i]) ? n[i] = r(n[i], e) : n[i] = e;
		}
		return n;
	};
	return r(n, t);
}
function Up(e, t) {
	let n = Tp[t], r = e?.options?.templates, i = r && Bp(r) ? r[t] : void 0;
	return typeof i == "string" ? {
		html: i,
		css: n?.css ?? "",
		js: n?.js || "function({ el, map, controller }) {\n  \n}"
	} : Bp(i) ? {
		html: typeof i.html == "string" ? i.html : n?.html ?? "",
		css: typeof i.css == "string" ? i.css : n?.css ?? "",
		js: typeof i.js == "string" ? i.js : n?.js || "function({ el, map, controller }) {\n  \n}"
	} : {
		html: n?.html ?? "",
		css: n?.css ?? "",
		js: n?.js || "function({ el, map, controller }) {\n  \n}"
	};
}
function Wp(e, t) {
	let n = e?.options?.css;
	return typeof n == "string" ? n : t;
}
function Gp(e, t, n) {
	let r = e?.options?.events;
	return Bp(r) && typeof r[t] == "string" ? r[t] : n;
}
function Kp(e, t, n) {
	let r = e?.options?.middlewares;
	return Bp(r) && typeof r[t] == "string" ? r[t] : n;
}
function qp(e) {
	let t = Pp();
	if (!t || typeof t.update != "function") return;
	let n = Object.keys(e).length === 1 && e.nodes ? t.options.nodes : void 0;
	t.update(e), (e.nodes || e.scenes) && !e.layout && t.refreshTreeLayout?.(n), Zp();
}
function Jp(e, t) {
	let n = Pp();
	if (n) {
		if (e.startsWith("middlewares.")) {
			let r = { [e.slice(12)]: t };
			n.setMiddlewares ? n.setMiddlewares(r, !0) : n.update({ middlewares: r });
		} else n.setEvents ? n.setEvents({ [e]: t }, !0) : n.update({ events: { [e]: t } });
		Zp();
	}
}
var Yp = /* @__PURE__ */ new Set();
function Xp(e) {
	return Yp.add(e), window.addEventListener(vp, e), () => {
		Yp.delete(e), window.removeEventListener(vp, e);
	};
}
function Zp() {
	for (let e of Yp) e();
}
function Qp(e) {
	qp({ colors: e });
}
function $p(e) {
	return typeof e == "number" || typeof e == "string" && /^-?\d+(\.\d+)?$/.test(e.trim());
}
function em(e, t) {
	let n = Hp(e, t);
	return {
		...n,
		hoverMode: $p(n.hover) ? "brightness" : "color",
		selectedMode: $p(n.selected) ? "brightness" : "color"
	};
}
function tm(e) {
	let { hoverMode: t, selectedMode: n, ...r } = e;
	return r;
}
function nm(e) {
	let t = e?.options?.database;
	return Bp(t) ? t : {};
}
function rm(e) {
	let t = e?.options?.colors;
	return Bp(t) ? t : {};
}
//#endregion
//#region src/components/layout/LayoutMigrationDialog.tsx
var im = /* @__PURE__ */ e({
	LayoutMigrationProvider: () => om,
	useLayoutMigration: () => sm
}), am = (0, i.createContext)(null);
function om({ mapId: e, children: t }) {
	let n = Vp(), [r, a] = (0, i.useState)(null);
	(0, i.useEffect)(() => a(null), [e]);
	let o = (t) => {
		if (!(!n || e == null || n.id !== e)) {
			if (Ef(n.options?.layout).mountMode === "tree") {
				t();
				return;
			}
			a({
				mapId: e,
				action: t
			});
		}
	}, s = mf(n?.options?.css);
	return /* @__PURE__ */ (0, v.jsxs)(am.Provider, {
		value: { requestMigration: o },
		children: [t, /* @__PURE__ */ (0, v.jsx)(nf, {
			open: r != null,
			onOpenChange: (e) => {
				e || a(null);
			},
			children: /* @__PURE__ */ (0, v.jsxs)(cf, {
				className: "sm:max-w-xl",
				children: [
					/* @__PURE__ */ (0, v.jsxs)(lf, {
						className: "text-left",
						children: [/* @__PURE__ */ (0, v.jsx)(df, { children: "Migrate to the new layout?" }), /* @__PURE__ */ (0, v.jsx)(ff, { children: "The new layout mounts components in slot containers instead of the old sidebar, header, and footer containers." })]
					}),
					/* @__PURE__ */ (0, v.jsxs)("div", {
						className: "space-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, v.jsx)("p", { children: "Custom CSS targeting old container classes will no longer style the new slot containers. Custom JavaScript that selects or controls the old containers will no longer control slot content." }),
							s.length > 0 ? /* @__PURE__ */ (0, v.jsxs)("p", {
								className: "rounded-md border border-amber-300 bg-amber-50 p-3 text-amber-900",
								children: [
									"Your map CSS contains references to old container classes:",
									" ",
									/* @__PURE__ */ (0, v.jsx)("strong", { children: s.map((e) => `.${e}`).join(", ") }),
									"."
								]
							}) : /* @__PURE__ */ (0, v.jsx)("p", {
								className: "rounded-md border border-border bg-muted/40 p-3",
								children: "We did not find old container classes in this map’s CSS. They may still be used in your WordPress theme or elsewhere, so please check any custom code you added."
							}),
							/* @__PURE__ */ (0, v.jsx)("p", { children: "Migration is saved automatically in your draft. You can inspect the result before publishing it to the front-end." })
						]
					}),
					/* @__PURE__ */ (0, v.jsxs)(uf, { children: [/* @__PURE__ */ (0, v.jsx)(md, {
						type: "button",
						variant: "outline",
						onClick: () => a(null),
						children: "Cancel"
					}), /* @__PURE__ */ (0, v.jsx)(md, {
						type: "button",
						onClick: () => {
							let t = r;
							a(null), t && n?.id === t.mapId && e === t.mapId && t.action();
						},
						children: "Migrate"
					})] })
				]
			})
		})]
	});
}
function sm() {
	return (0, i.useContext)(am) ?? { requestMigration: (e) => e() };
}
//#endregion
//#region src/lib/deferred-admin-component.tsx
function cm() {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		role: "status",
		className: "flex min-h-0 flex-1 items-center justify-center p-6 text-sm text-muted-foreground",
		children: "Loading…"
	});
}
function lm({ open: e, children: t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		hidden: !e,
		style: { display: e ? "contents" : "none" },
		children: t
	});
}
var um = class extends i.Component {
	state = { failed: !1 };
	static getDerivedStateFromError() {
		return { failed: !0 };
	}
	render() {
		return this.state.failed ? /* @__PURE__ */ (0, v.jsxs)("div", {
			role: "alert",
			className: "flex flex-col items-center justify-center gap-3 p-6 text-sm",
			children: [/* @__PURE__ */ (0, v.jsx)("p", { children: "This panel could not load." }), /* @__PURE__ */ (0, v.jsx)(md, {
				type: "button",
				size: "sm",
				variant: "outline",
				onClick: this.props.onRetry,
				children: "Try again"
			})]
		}) : this.props.children;
	}
};
function dm(e) {
	let t = (0, i.lazy)(e);
	return function(n) {
		let [{ Panel: r, attempt: a }, o] = (0, i.useState)(() => ({
			Panel: t,
			attempt: 0
		}));
		return /* @__PURE__ */ (0, v.jsx)(um, {
			onRetry: () => {
				t = (0, i.lazy)(e), o(({ attempt: e }) => ({
					Panel: t,
					attempt: e + 1
				}));
			},
			children: /* @__PURE__ */ (0, v.jsx)(i.Suspense, {
				fallback: /* @__PURE__ */ (0, v.jsx)(cm, {}),
				children: (0, i.createElement)(r, n)
			})
		}, a);
	};
}
//#endregion
//#region src/components/component-interactions-context.tsx
var fm = (0, i.createContext)(null);
function pm({ children: e, interactions: t, toolbarEnd: n, settingsLead: r, settingsEnd: i }) {
	return /* @__PURE__ */ (0, v.jsx)(fm.Provider, {
		value: {
			body: t,
			toolbarEnd: n,
			settingsLead: r,
			settingsEnd: i
		},
		children: e
	});
}
//#endregion
//#region src/lib/shared-controller-bridge.ts
var mm = /* @__PURE__ */ e({
	ComponentController: () => hm,
	ComponentInteractionsProvider: () => pm
}), hm = dm(() => import("./ComponentController-f866intR.js").then((e) => e.n).then((e) => ({ default: e.ComponentController }))), gm = /* @__PURE__ */ e({
	Tooltip: () => vm,
	TooltipContent: () => bm,
	TooltipProvider: () => _m,
	TooltipTrigger: () => ym
});
function _m({ delayDuration: e = 0, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(vl, {
		"data-slot": "tooltip-provider",
		delayDuration: e,
		...t
	});
}
function vm({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(Sl, {
		"data-slot": "tooltip",
		...e
	});
}
function ym({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(wl, {
		"data-slot": "tooltip-trigger",
		...e
	});
}
function bm({ className: e, sideOffset: t = 0, children: n, ...r }) {
	let i = tf();
	return /* @__PURE__ */ (0, v.jsx)(Ol, {
		container: i,
		children: /* @__PURE__ */ (0, v.jsxs)(Al, {
			"data-slot": "tooltip-content",
			sideOffset: t,
			className: Z("z-50 w-fit origin-(--radix-tooltip-content-transform-origin) animate-in rounded-md bg-foreground px-3 py-1.5 text-xs text-balance text-background fade-in-0 zoom-in-95 data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95", e),
			...r,
			children: [n, /* @__PURE__ */ (0, v.jsx)(Pl, { className: "z-50 size-2.5 translate-y-[calc(-50%_-_2px)] rotate-45 rounded-[2px] bg-foreground fill-foreground" })]
		})
	});
}
//#endregion
//#region src/lib/app-draft-recovery.ts
var xm = class {
	name;
	constructor(e = "mapsvg-app-draft-recovery-v1") {
		this.name = e;
	}
	open() {
		return typeof indexedDB > "u" ? Promise.reject(/* @__PURE__ */ Error("IndexedDB is unavailable")) : new Promise((e, t) => {
			let n = indexedDB.open(this.name, 1);
			n.onupgradeneeded = () => n.result.createObjectStore("copies", { keyPath: "key" }), n.onsuccess = () => e(n.result), n.onerror = () => t(n.error ?? /* @__PURE__ */ Error("Could not open local draft storage")), n.onblocked = () => t(/* @__PURE__ */ Error("Local draft storage is blocked by another tab"));
		});
	}
	async transaction(e, t) {
		let n = await this.open();
		try {
			return await new Promise((r, i) => {
				let a = n.transaction("copies", t ? "readwrite" : "readonly"), o = a.objectStore("copies"), s = o.getAll(IDBKeyRange.bound(`${e}:`, `${e}:\uffff`)), c = [], l;
				s.onsuccess = () => {
					try {
						let n = new Map(s.result.map((e) => [e.key, e.value])), r = new Map(n);
						if (t?.(r), t) {
							for (let e of n.keys()) r.has(e) || o.delete(e);
							for (let [t, i] of r) {
								if (!t.startsWith(`${e}:`)) throw Error("Draft cache write outside its scope");
								n.get(t) !== i && o.put({
									key: t,
									value: i
								});
							}
						}
						c = [...r].map(([e, t]) => ({
							key: e,
							value: t
						}));
					} catch (e) {
						l = e, a.abort();
					}
				}, a.oncomplete = () => r(c), a.onerror = a.onabort = () => i(l ?? a.error ?? /* @__PURE__ */ Error("Local draft transaction failed"));
			});
		} finally {
			n.close();
		}
	}
	read(e) {
		return this.transaction(e);
	}
	update(e, t) {
		return this.transaction(e, t);
	}
};
//#endregion
//#region src/lib/admin-params.ts
function Sm() {
	let e = window.mapsvgReactAdminParams;
	return {
		apiUrl: e?.apiUrl ?? "",
		ajaxUrl: e?.ajaxUrl ?? window.ajaxurl ?? "",
		nonce: e?.nonce ?? "",
		pluginUrl: e?.pluginUrl ?? "",
		homeUrl: e?.homeUrl ?? "",
		dashboardUrl: e?.dashboardUrl,
		licenseProductSlug: e?.licenseProductSlug,
		cssUrl: e?.cssUrl ?? "",
		previewScripts: e?.previewScripts,
		version: e?.version ?? "",
		plan: e?.plan ?? "",
		adminFeatureModules: Array.isArray(e?.adminFeatureModules) ? e.adminFeatureModules.filter((e) => typeof e == "string") : [],
		dataLayerV2Enabled: !!e?.dataLayerV2Enabled,
		globalQueriesEnabled: !!e?.globalQueriesEnabled,
		databaseImportEnabled: e?.databaseImportEnabled === !0 || e?.databaseImportEnabled === "1",
		maps: Array.isArray(e?.maps) ? e.maps : [],
		svgFiles: Array.isArray(e?.svgFiles) ? e.svgFiles : [],
		deferredCatalogs: e?.deferredCatalogs === !0 || e?.deferredCatalogs === "1",
		svgRegistryEnabled: e?.svgRegistryEnabled === !0 || e?.svgRegistryEnabled === "1",
		imageFiles: Array.isArray(e?.imageFiles) ? e.imageFiles : [],
		markerImages: Array.isArray(e?.markerImages) ? e.markerImages : [],
		user: {
			id: Number(e?.user?.id ?? 0),
			name: e?.user?.name ?? "User",
			email: e?.user?.email ?? "",
			isAdmin: !!e?.user?.isAdmin,
			canEditJavaScript: e?.user?.canEditJavaScript
		},
		options: e?.options ?? {},
		license: e?.license ?? void 0,
		ai: e?.ai
	};
}
function Cm(e) {
	return e === "mapsvg-lite";
}
//#endregion
//#region src/lib/admin-rest-fetch.ts
var wm = "Your WordPress session could not be renewed. Sign in again, then retry. Your local drafts are retained.", Tm = class extends Error {}, Em = null;
function Dm(e) {
	window.mapsvgReactAdminParams && (window.mapsvgReactAdminParams.nonce = e);
}
function Om() {
	let e = new URL(Sm().apiUrl, window.location.href);
	if (e.origin !== window.location.origin) throw new Tm(wm);
	return e.searchParams.has("rest_route") ? e.searchParams.set("rest_route", "/wp/v2/users/me") : e.pathname = e.pathname.replace(/\/mapsvg\/v1\/?$/, "/wp/v2/users/me"), e.searchParams.set("_fields", "id"), e.href;
}
async function km() {
	if (Em) return Em;
	let e = Sm(), t = e.user.id;
	Em = (async () => {
		let n = new AbortController(), r = window.setTimeout(() => n.abort(), 1e4);
		try {
			let r = new URL(e.ajaxUrl || "admin-ajax.php", window.location.href);
			if (r.origin !== window.location.origin || !t) throw new Tm(wm);
			r.searchParams.set("action", "rest-nonce");
			let i = await fetch(r.href, {
				credentials: "same-origin",
				cache: "no-store",
				signal: n.signal
			}), a = (await i.text()).trim();
			if (!i.ok || !/^[a-z0-9]{10}$/i.test(a)) throw new Tm(wm);
			let o = await fetch(Om(), {
				credentials: "same-origin",
				cache: "no-store",
				signal: n.signal,
				headers: { "X-WP-Nonce": a }
			}), s = await o.json();
			if (!o.ok || s?.id !== t || Sm().user.id !== t) throw new Tm(wm);
			return Dm(a), a;
		} catch {
			throw new Tm(wm);
		} finally {
			window.clearTimeout(r);
		}
	})();
	try {
		return await Em;
	} finally {
		Em = null;
	}
}
async function Am(e, t = {}) {
	let n = new Headers(t.headers).get("X-WP-Nonce"), r = await fetch(e, t);
	if (n && r.status === 403 && window.location && new URL(e, window.location.href).origin === window.location.origin && (typeof r.clone == "function" ? await r.clone().json().catch(() => null) : null)?.code === "rest_cookie_invalid_nonce") {
		t.signal?.throwIfAborted();
		let i = Sm().nonce, a = i && i !== n ? i : await km();
		t.signal?.throwIfAborted();
		let o = new Headers(t.headers);
		if (o.set("X-WP-Nonce", a), r = await fetch(e, {
			...t,
			headers: o
		}), n = a, r.status === 403 && (await r.clone().json().catch(() => null))?.code === "rest_cookie_invalid_nonce") throw new Tm(wm);
	}
	let i = r.ok ? r.headers?.get("X-WP-Nonce") : null;
	return i && Sm().nonce === n && Dm(i), r;
}
//#endregion
//#region src/lib/app-code-permissions.ts
var jm = [
	"events",
	"middlewares",
	"onClick",
	"mouseOver",
	"mouseOut",
	"menuOnClick",
	"beforeLoad",
	"afterLoad"
], Mm = (e) => e && typeof e == "object" && !Array.isArray(e) ? e : {}, Nm = (e) => typeof e == "object" && e ? Object.values(e).some(Nm) : e != null && e !== "", Pm = () => Sm().user.canEditJavaScript !== !1;
function Fm(e) {
	let t = {};
	for (let n of jm) Nm(e[n]) && (t[n] = e[n]);
	let n = {};
	for (let [t, r] of Object.entries(Mm(e.templates))) {
		let e = Mm(r).js;
		Nm(e) && (n[t] = e);
	}
	Object.keys(n).length && (t.templates = n);
	let r = {};
	for (let [t, n] of Object.entries(e.nodes ?? {})) {
		let e = Mm(n), i = {};
		Nm(e.js) && (i.js = e.js), Nm(Mm(e.template).js) && (i.template = Mm(e.template).js), Object.keys(i).length && (r[String(e.id ?? t)] = i);
	}
	return Object.keys(r).length && (t.nodes = r), t;
}
function Im(e) {
	let t = Mm(e);
	if (!Array.isArray(t.path)) return !1;
	let n = t.path;
	if (jm.includes(n[0]) || n[0] === "templates" && (n.length < 3 || n[2] === "js") || n[0] === "nodes" && (n.length < 3 || n[2] === "js" || n[2] === "template" && (n.length < 4 || n[3] === "js"))) return !0;
	let r = t.value;
	for (let e of [...t.path].reverse()) r = { [e]: r };
	return Object.keys(Fm(Mm(r))).length > 0;
}
function Lm(e, t) {
	let n = structuredClone(e), r = (e, t, n) => {
		Object.prototype.hasOwnProperty.call(t, n) ? e[n] = structuredClone(t[n]) : delete e[n];
	};
	for (let e of jm) r(n, t, e);
	for (let [e, i] of Object.entries(Mm(n.templates))) i && typeof i == "object" && !Array.isArray(i) && r(i, Mm(Mm(t.templates)[e]), "js");
	let i = new Map((Array.isArray(t.nodes) ? t.nodes : []).map((e) => [Mm(e).id, Mm(e)]));
	for (let e of Array.isArray(n.nodes) ? n.nodes : []) {
		let t = Mm(e), n = i.get(t.id) ?? {};
		r(t, n, "js"), t.template && typeof t.template == "object" && r(Mm(t.template), Mm(n.template), "js");
	}
	let a = new Map((Mm(t.stateGraph).states ?? []).map((e) => [Mm(e).id, Mm(e)]));
	for (let e of Mm(n.stateGraph).states ?? []) {
		let t = Mm(e), n = a.get(t.id);
		t.changes = [...Array.isArray(t.changes) ? t.changes.filter((e) => !Im(e)) : [], ...Array.isArray(n?.changes) ? structuredClone(n.changes.filter(Im)) : []];
	}
	return n;
}
//#endregion
//#region src/lib/project-metadata.ts
var Rm = "mapsvg:project-updated", zm = (e, t) => `mapsvg-project-publication-v1:${e.apiUrl}:${e.user.id}:${t}`;
function Bm(e, t) {
	if (e.previewKey || !t.previewScripts?.length) return e;
	try {
		let n = JSON.parse(localStorage.getItem(zm(t, e.id)) ?? "null");
		if (Number.isSafeInteger(n?.version) && n.version > 0 && Number.isFinite(Date.parse(n.updatedAt))) return {
			...e,
			previewKey: `live:${n.version}`,
			updatedAt: n.updatedAt
		};
	} catch {}
	return {
		...e,
		previewKey: "live:current"
	};
}
function Vm(e, t, n, r) {
	if (t.project?.previewKey) return;
	let i = Sm();
	if (!i.previewScripts?.length) return;
	let a = (/* @__PURE__ */ new Date()).toISOString(), o = zm(i, e);
	try {
		n ? localStorage.setItem(o, JSON.stringify({
			version: n,
			updatedAt: a
		})) : localStorage.removeItem(o);
	} catch {}
	let s = n ? `live:${n}` : r ? `draft:${r.id}:${r.revision}` : "live:current";
	window.dispatchEvent(new CustomEvent(Rm, { detail: {
		id: e,
		previewKey: s,
		updatedAt: a
	} }));
}
//#endregion
//#region src/lib/resource-api-url.ts
function Hm(e, t = "") {
	if (!e || e.includes("#")) throw Error("Invalid resource API baseUrl");
	let n = e.indexOf("?"), r = n < 0 ? e : e.slice(0, n), i = n < 0 ? "" : e.slice(n + 1), a = new URLSearchParams(i);
	if (a.has("rest_route")) {
		let e = a.get("rest_route");
		if (a.getAll("rest_route").length !== 1 || !e.startsWith("/")) throw Error("Invalid resource API rest_route");
		return a.set("rest_route", e.replace(/\/+$/, "") + t), r + "?" + a.toString();
	}
	return r.replace(/\/+$/, "") + t + (i ? "?" + i : "");
}
//#endregion
//#region src/lib/app-drafts.ts
var Um = /* @__PURE__ */ e({
	AppDraftSession: () => eh,
	DraftHttpError: () => Km,
	authoringSnapshot: () => Qm,
	autosaveAppDraftSessions: () => ih,
	clearAppDraftSessions: () => rh,
	draftRequest: () => qm,
	forgetAppDraftSession: () => sh,
	getAppDraftSession: () => nh,
	handleAppDraftStorageEvent: () => oh,
	prepareAppDraftSessionsForReload: () => ah
});
function Wm(e) {
	let t = JSON.parse(e);
	return t.synced === !0 && !t.confirmed && (t.confirmed = t.snapshot), t;
}
function Gm(e) {
	if (!$m(e.snapshot, e.confirmed)) return JSON.stringify(e);
	let { confirmed: t, ...n } = e;
	return JSON.stringify({
		...n,
		synced: !0
	});
}
var Km = class extends Error {
	status;
	constructor(e, t) {
		super(e), this.status = t;
	}
};
async function qm(e, t = "GET", n, r) {
	let i = Sm(), a = new AbortController(), o = () => a.abort();
	r?.aborted && a.abort(), r?.addEventListener("abort", o, { once: !0 });
	let s = setTimeout(o, 15e3);
	try {
		let r = await Am(Hm(i.apiUrl, e), {
			method: t,
			signal: a.signal,
			credentials: "same-origin",
			cache: "no-store",
			headers: {
				Accept: "application/json",
				"X-WP-Nonce": i.nonce,
				...n === void 0 ? {} : { "Content-Type": "application/json" }
			},
			...n === void 0 ? {} : { body: JSON.stringify(n) }
		}), o = await r.json().catch(() => null);
		if (a.signal.throwIfAborted(), !r.ok || !o) throw new Km(o?.message ?? `Draft operation failed (${r.status}).`, r.status);
		return t !== "GET" && o.project?.id && window.dispatchEvent(new CustomEvent(Rm, { detail: o.project })), o;
	} finally {
		clearTimeout(s), r?.removeEventListener("abort", o);
	}
}
function Jm(e) {
	if (e instanceof Tm) return !1;
	let t = e && typeof e == "object" && "status" in e ? Number(e.status) : null;
	return t === null || t >= 500 || t === 408 || t === 429;
}
function Ym(e) {
	let { snapshot: t, revision: n, ...r } = e;
	return r;
}
function Xm(e) {
	return JSON.parse(JSON.stringify(e));
}
function Zm(e) {
	return Array.isArray(e) ? `[${e.map(Zm).join(",")}]` : e && typeof e == "object" ? `{${Object.keys(e).sort().map((t) => `${JSON.stringify(t)}:${Zm(e[t])}`).join(",")}}` : JSON.stringify(e) ?? "null";
}
function Qm(e) {
	let t = Xm(e);
	return t.title = t.options.title ?? t.title ?? "", t.svgFilePath = t.options.source ?? "", t;
}
function $m(e, t) {
	return Zm(e.options) === Zm(t.options);
}
var eh = class {
	mapId;
	recoveryStore;
	copies = /* @__PURE__ */ new Map();
	activeId = null;
	recoveries = [];
	versions = [];
	publishedVersionId = null;
	ready = !1;
	error = null;
	offline = !1;
	connectionError = null;
	busy = !1;
	transitioning = !1;
	setTransitioning(e) {
		this.transitioning = e, this.emit();
	}
	listeners = /* @__PURE__ */ new Set();
	pending = null;
	initializing = null;
	reconnecting = null;
	versionMetadataGeneration = 0;
	writer = Df();
	scope;
	api;
	storage;
	recoveryCache = /* @__PURE__ */ new Map();
	localPending = Promise.resolve();
	localGeneration = /* @__PURE__ */ new Map();
	localSlots = /* @__PURE__ */ new Map();
	serverDraftIds = /* @__PURE__ */ new Set();
	channel;
	disposed = !1;
	constructor(e, t = qm, n = () => window.localStorage, r, i = new xm()) {
		this.mapId = e, this.recoveryStore = i;
		let a = Sm();
		this.scope = r ?? `mapsvg-app-drafts-v3:${encodeURIComponent(a.homeUrl)}:${a.user.id}:${e}`, this.api = t, this.storage = n;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	emit() {
		for (let e of this.listeners) e();
	}
	get active() {
		return this.activeId == null ? void 0 : this.copies.get(this.activeId);
	}
	key(e) {
		return `${this.scope}:${e}`;
	}
	path(e, t = "") {
		return `/apps/${this.mapId}/drafts${e === void 0 ? "" : `/${e}`}${t}`;
	}
	async waitForLocalPersistence() {
		await this.localPending;
	}
	async prepareForReload() {
		if (this.ready && (await this.autosave(), this.cacheSelection(), await this.waitForLocalPersistence(), [...this.copies.values()].some((e) => !e.localSaved) || this.activeId != null && this.recoveryCache.get(`${this.scope}:active`) !== String(this.activeId))) throw Error("Your App draft could not be saved locally. Keep the editor open and retry before reloading.");
	}
	localEntries() {
		return new Map(this.recoveryCache);
	}
	queueLocal(e) {
		this.localPending = this.localPending.catch(() => {}).then(e).catch((e) => {
			this.error = `Local cache failed: ${String(e)}`, this.emit();
		});
	}
	async updateCache(e) {
		let t = await this.recoveryStore.update(this.scope, e);
		this.recoveryCache = new Map(t.map((e) => [e.key, e.value]));
	}
	async migrateLocalStorage() {
		let e = /* @__PURE__ */ new Map(), t;
		try {
			t = this.storage();
			for (let n = 0; n < t.length; n++) {
				let r = t.key(n);
				if (r?.startsWith(`${this.scope}:`)) {
					let n = t.getItem(r);
					n !== null && e.set(r, n);
				}
			}
		} catch {
			return;
		}
		if (e.size) {
			for (let [t, n] of e) this.recoveryCache.has(t) || this.recoveryCache.set(t, n);
			await this.updateCache((t) => {
				for (let [n, r] of e) {
					let e = t.get(n);
					if (e === void 0) t.set(n, r);
					else if (e !== r && n !== `${this.scope}:active`) {
						try {
							let i = Wm(r), a = Wm(e);
							if (i.writer && i.writer === a.writer && Number.isInteger(i.sequence) && Number.isInteger(a.sequence) && (i.sequence > a.sequence && t.set(n, r), i.sequence !== a.sequence)) continue;
						} catch {}
						[...t.values()].includes(r) || t.set(`${n}:legacy:${Df()}`, r);
					}
				}
			});
			for (let [n, r] of e) try {
				t.getItem(n) === r && t.removeItem(n);
			} catch {}
		}
	}
	draftId(e) {
		return Number(e.slice(this.scope.length + 1).split(":")[0]);
	}
	collectGarbage(e, t) {
		let n = /* @__PURE__ */ new Set(), r = /* @__PURE__ */ new Map();
		for (let [t, n] of e) try {
			let e = Wm(n);
			if (e.writer && Number.isInteger(e.sequence) && e.snapshot?.options && e.confirmed?.options) {
				let n = `${this.draftId(t)}:${e.writer}`;
				r.set(n, Math.max(r.get(n) ?? -1, e.sequence));
			}
		} catch {}
		let i = [...e].sort(([e], [t]) => Number(t === this.key(this.draftId(t))) - Number(e === this.key(this.draftId(e))));
		for (let [a, o] of i) try {
			let i = Wm(o), s = this.draftId(a);
			if (!s || !i.snapshot?.options || !i.confirmed?.options) continue;
			if (Number.isInteger(i.sequence) && i.sequence < (r.get(`${s}:${i.writer}`) ?? -1)) {
				e.delete(a);
				continue;
			}
			let c = !i.conflicted && $m(i.snapshot, i.confirmed), l = t?.id === s && $m(i.snapshot, t.snapshot);
			if (c && a !== this.key(s) && this.serverDraftIds.has(s) || l && !(c && a === this.key(s))) {
				e.delete(a);
				continue;
			}
			let u = `${s}:${Zm(i.snapshot.options)}:${Zm(i.confirmed.options)}:${i.revision}:${!!i.conflicted}`;
			n.has(u) ? e.delete(a) : n.add(u);
		} catch {}
		let a = /* @__PURE__ */ new Set(), o = !1;
		for (let [t, n] of e) if (this.draftId(t)) try {
			let e = Wm(n);
			if (!e.snapshot?.options || !e.confirmed?.options) {
				o = !0;
				continue;
			}
			for (let t of [e.snapshot, e.confirmed]) typeof t.options.source == "string" && a.add(t.options.source);
		} catch {
			o = !0;
		}
		if (!o) {
			for (let t of e.keys()) if (t.startsWith(`${this.scope}:svg:`)) try {
				a.has(decodeURIComponent(t.slice(`${this.scope}:svg:`.length))) || e.delete(t);
			} catch {}
		}
	}
	cacheSelection() {
		let e = String(this.activeId ?? "");
		this.queueLocal(() => this.updateCache((t) => {
			e ? t.set(`${this.scope}:active`, e) : t.delete(`${this.scope}:active`);
		}));
	}
	persist(e) {
		let t = e.draft.id, n = (this.localGeneration.get(t) ?? 0) + 1;
		this.localGeneration.set(t, n);
		let r = {
			draft: Ym(e.draft),
			snapshot: Xm(e.snapshot),
			confirmed: Xm(e.confirmed),
			revision: e.revision,
			writer: this.writer,
			updatedAt: Date.now(),
			sequence: n,
			conflicted: e.conflicted
		}, i = Gm(r), a = !e.dirty && !e.conflicted;
		e.localSaved = a, e.localError = void 0, this.queueLocal(async () => {
			try {
				let o, s = !1;
				if (await this.updateCache((e) => {
					let n = this.localSlots.get(t), c = this.key(t), l = n?.key ?? c, u = e.get(l);
					if (a) {
						n && u === n.raw && e.delete(l), this.collectGarbage(e, {
							id: t,
							snapshot: r.confirmed
						});
						let a = e.get(c);
						(a === void 0 || this.isClean(a)) && e.set(c, i), o = {
							key: c,
							raw: i
						};
					} else u !== void 0 && u !== n?.raw && (l = `${c}:recovery:${this.writer}`, e.has(l) && e.get(l) !== n?.raw && (l += `:${Df()}`), s = !0, r.conflicted = !0, i = Gm(r)), e.set(l, i), o = {
						key: l,
						raw: i
					}, this.collectGarbage(e);
				}), this.localSlots.set(t, o), this.localGeneration.get(t) !== n || this.copies.get(t) !== e) return;
				if (e.localSaved = !0, e.localError = void 0, s && (e.conflicted = !0, e.serverError = "Another tab changed this draft. Your copy is retained; recover it as a new draft."), !r.conflicted && !this.disposed) try {
					this.channel?.postMessage({
						key: this.key(t),
						newValue: i
					});
				} catch {}
				this.emit();
			} catch (r) {
				this.localGeneration.get(t) === n && this.copies.get(t) === e && !a && (e.localSaved = !1, e.localError = `Local save failed: ${String(r)}`, this.emit());
			}
		});
	}
	isClean(e) {
		try {
			let t = Wm(e);
			return !!(!t.conflicted && t.snapshot?.options && t.confirmed?.options && $m(t.snapshot, t.confirmed));
		} catch {
			return !1;
		}
	}
	dispose() {
		this.disposed = !0, this.channel?.close(), this.channel = void 0;
	}
	adopt(e) {
		let t = Qm(e.snapshot), n = {
			draft: e,
			confirmed: t,
			snapshot: t,
			revision: e.revision,
			dirty: !1,
			localSaved: !0,
			conflicted: !1
		}, r = [];
		try {
			for (let [i, a] of this.localEntries()) if (this.draftId(i) === e.id) try {
				let e = Wm(a);
				if (!e.snapshot?.options || !e.confirmed?.options || !Number.isInteger(e.revision)) throw Error("Invalid local draft copy");
				(e.conflicted || !$m(e.snapshot, e.confirmed)) && (this.offline || !$m(e.snapshot, t)) && r.push({
					key: i,
					local: e
				});
			} catch (e) {
				n.localError = `Local recovery failed: ${String(e)}`;
			}
			r.sort((t, n) => t.local.writer === n.local.writer && t.local.sequence !== n.local.sequence ? (n.local.sequence ?? 0) - (t.local.sequence ?? 0) : (n.local.updatedAt ?? 0) - (t.local.updatedAt ?? 0) || Number(n.key === this.key(e.id)) - Number(t.key === this.key(e.id)));
			let i = r.find((e) => !e.local.conflicted) ?? r[0];
			if (i && (this.localSlots.set(e.id, {
				key: i.key,
				raw: this.recoveryCache.get(i.key)
			}), n.snapshot = Qm(i.local.snapshot), n.dirty = !$m(n.snapshot, t), n.conflicted = !!i.local.conflicted || n.dirty && !$m(Qm(i.local.confirmed), t), n.conflicted && (n.serverError = "The server has a newer version of this draft. Your local copy is retained.")), !i) {
				let t = this.recoveryCache.get(this.key(e.id));
				t !== void 0 && this.localSlots.set(e.id, {
					key: this.key(e.id),
					raw: t
				});
			}
			for (let t of r) !$m(t.local.snapshot, n.snapshot) && !this.recoveries.some((e) => $m(e.snapshot, t.local.snapshot)) && this.recoveries.push({
				key: t.key,
				title: `${e.title} · recovered tab`,
				snapshot: t.local.snapshot
			});
		} catch (e) {
			n.localError = `Local recovery failed: ${String(e)}`;
		}
		return this.copies.set(e.id, n), this.serverDraftIds.add(e.id), n;
	}
	markUnavailable(e) {
		this.offline = !0, this.connectionError = e instanceof Error ? e.message : String(e), this.emit();
	}
	async readIndex() {
		let e = new AbortController(), t, n = new Promise((n, r) => {
			t = setTimeout(() => {
				e.abort(), r(new Km("Draft server did not respond in time.", 408));
			}, 8e3);
		});
		try {
			return await Promise.race([this.api(this.path(), "GET", void 0, e.signal), n]);
		} finally {
			clearTimeout(t);
		}
	}
	cachedDrafts() {
		let e = /* @__PURE__ */ new Map();
		for (let [t, n] of this.recoveryCache) {
			let r = this.draftId(t);
			if (!(!Number.isSafeInteger(r) || r <= 0)) try {
				let i = Wm(n);
				if (i.snapshot?.id !== this.mapId || !i.snapshot.options || i.confirmed?.id !== this.mapId || !i.confirmed.options || !Number.isSafeInteger(i.revision) || i.revision < 1) continue;
				(!e.has(r) || t === this.key(r)) && e.set(r, {
					id: r,
					map_id: this.mapId,
					title: String(i.draft?.title ?? i.snapshot.options.title ?? `Draft ${r}`),
					source_version_id: i.draft?.source_version_id ?? null,
					author_id: i.draft?.author_id ?? Sm().user.id,
					created_at: i.draft?.created_at ?? "",
					updated_at: i.draft?.updated_at ?? "",
					svgImageBase: i.draft?.svgImageBase,
					snapshot: i.confirmed,
					revision: i.revision
				});
			} catch {}
		}
		return [...e.values()];
	}
	async cacheIndex(e) {
		await this.updateCache((t) => {
			for (let n of e.drafts) {
				let e = Qm(n.snapshot);
				this.collectGarbage(t, {
					id: n.id,
					snapshot: e
				});
				let r = this.key(n.id), i = t.get(r);
				(i === void 0 || this.isClean(i) && (!Wm(i).draft || Wm(i).revision !== n.revision || !$m(Wm(i).snapshot, e))) && t.set(r, Gm({
					draft: Ym(n),
					snapshot: e,
					confirmed: e,
					revision: n.revision,
					writer: this.writer,
					updatedAt: Date.now()
				}));
			}
			t.set(`${this.scope}:index`, JSON.stringify({
				versions: e.versions,
				published_version_id: e.published_version_id
			})), this.collectGarbage(t);
		});
	}
	cachedPreview(e) {
		if (!Jm(e) || !this.active) throw e;
		return this.markUnavailable(e), Xm(this.active.snapshot);
	}
	async previewSvg(e, t, n) {
		let r = `${this.scope}:svg:${encodeURIComponent(e)}`, i = () => {
			try {
				let e = JSON.parse(this.recoveryCache.get(r) ?? "null");
				return typeof e?.content == "string" ? e.content : void 0;
			} catch {
				return;
			}
		};
		if (this.offline && i()) return i();
		let a;
		try {
			a = await n();
		} catch (e) {
			let t = i();
			if (t && Jm(e)) return t;
			throw e;
		}
		return this.queueLocal(() => this.updateCache((e) => {
			e.set(r, JSON.stringify({
				revision: t,
				content: a
			}));
		})), a;
	}
	async reconnect() {
		if (this.reconnecting) return this.reconnecting;
		let e = this.serial(async () => {
			if (!this.offline) return;
			let e;
			try {
				e = await this.readIndex();
			} catch (e) {
				throw this.connectionError = e instanceof Error ? e.message : String(e), this.emit(), e;
			}
			this.serverDraftIds = new Set(e.drafts.map((e) => e.id)), this.versions = e.versions, this.publishedVersionId = e.published_version_id;
			for (let t of this.copies.values()) {
				let n = e.drafts.find((e) => e.id === t.draft.id);
				if (!n) t.conflicted = !0, t.serverError = "Draft is missing on the server. Your local copy is retained; recover it as a new draft.";
				else {
					let e = Qm(n.snapshot);
					$m(e, t.confirmed) || $m(e, t.snapshot) ? (t.draft = n, t.revision = n.revision, t.confirmed = e, t.dirty = !$m(t.snapshot, e), t.conflicted || (t.serverError = void 0)) : (t.conflicted = !0, t.serverError = "The server draft changed while disconnected. Both copies are retained; recover your local copy as a new draft.");
				}
				this.persist(t);
			}
			for (let t of e.drafts) this.copies.has(t.id) || this.adopt(t);
			this.queueLocal(() => this.cacheIndex(e)), this.offline = !1, this.connectionError = null, this.emit();
		});
		this.reconnecting = e;
		try {
			await e;
		} finally {
			this.reconnecting === e && (this.reconnecting = null);
		}
	}
	initialize(e) {
		return this.initializing ||= (async () => {
			try {
				let t;
				try {
					for (let e of await this.recoveryStore.read(this.scope)) this.recoveryCache.set(e.key, e.value);
					await this.migrateLocalStorage();
				} catch (e) {
					t = `Local recovery failed: ${String(e)}`;
				}
				let n;
				try {
					n = await this.readIndex(), this.serverDraftIds = new Set(n.drafts.map((e) => e.id));
					try {
						await this.cacheIndex(n);
					} catch (e) {
						t = `Local recovery failed: ${String(e)}`;
					}
				} catch (e) {
					if (!Jm(e)) throw e;
					let t = this.cachedDrafts();
					if (!t.length) throw e;
					let r = {
						versions: [],
						published_version_id: null
					};
					try {
						let e = JSON.parse(this.recoveryCache.get(`${this.scope}:index`) ?? "null");
						Array.isArray(e?.versions) && (r = {
							versions: e.versions,
							published_version_id: e.published_version_id ?? null
						});
					} catch {}
					n = {
						drafts: t,
						...r
					}, this.markUnavailable(e);
				}
				typeof window.BroadcastChannel == "function" && !this.disposed && (this.channel = new window.BroadcastChannel(this.scope), this.channel.onmessage = (e) => this.onStorage(e.data));
				for (let e of n.drafts) {
					let n = this.adopt(e);
					t && (n.localError = t);
				}
				this.versions = n.versions, this.publishedVersionId = n.published_version_id;
				let r = null;
				if (r = Number(this.recoveryCache.get(`${this.scope}:active`)) || null, this.activeId = r && this.copies.has(r) ? r : n.drafts[0]?.id ?? null, e && this.active && !this.offline) {
					let t = {
						...this.active.snapshot,
						options: Xm(e)
					}, n = await this.api(this.path(), "POST", {
						title: "Recovered local draft",
						snapshot: t,
						client_key: `indexeddb:${Zm(e)}`
					});
					this.adopt(n.draft), this.activeId = n.draft.id;
				}
				try {
					for (let [e, t] of this.localEntries()) {
						let n = Number(e.slice(this.scope.length + 1).split(":")[0]);
						if (!(!n || this.copies.has(n))) try {
							let r = Wm(t);
							r.snapshot?.options && r.confirmed?.options && !this.recoveries.some((e) => $m(e.snapshot, r.snapshot)) && this.recoveries.push({
								key: e,
								title: `Missing server draft #${n}`,
								snapshot: r.snapshot
							});
						} catch {}
					}
				} catch {}
				this.offline && this.serverDraftIds.clear(), this.ready = !0, this.error = null;
			} catch (e) {
				throw this.error = e instanceof Error ? e.message : String(e), this.initializing = null, e;
			} finally {
				this.emit();
			}
		})(), this.initializing;
	}
	capture(e) {
		let t = this.active;
		if (!t || Number(e.id) !== this.mapId) return;
		let n = Qm(e);
		Pm() || (n.options = Lm(n.options, t.confirmed.options)), !$m(n, t.snapshot) && (t.snapshot = n, t.dirty = !$m(n, t.confirmed), this.persist(t), this.emit());
	}
	onStorage(e) {
		for (let t of this.copies.values()) if (!(e.key !== this.key(t.draft.id) || !e.newValue || t.conflicted)) try {
			let n = JSON.parse(e.newValue);
			if (n.writer === this.writer || !n.snapshot?.options || $m(n.snapshot, t.snapshot)) return;
			t.conflicted = !0, t.serverError = "Another tab changed this draft. Your copy is retained; recover it as a new draft.", this.persist(t), this.emit();
		} catch {}
	}
	async serial(e) {
		for (; this.pending;) await this.pending.catch(() => {});
		let t = e();
		this.pending = t;
		try {
			return await t;
		} finally {
			this.pending === t && (this.pending = null), this.emit();
		}
	}
	async flush(e = this.activeId) {
		if (e != null) return this.serial(async () => {
			let t = this.copies.get(e);
			if (!t) return;
			if (t.conflicted) throw Error(t.serverError ?? "Draft revision conflict");
			if (this.offline) throw Error("Server unavailable. Your local edits are retained.");
			if (!t.dirty) return;
			let n = Xm(t.snapshot), r = t.revision;
			this.busy = !0, this.emit();
			try {
				let i = await this.api(this.path(e), "PUT", {
					snapshot: n,
					revision: r
				});
				if (i.revision !== r + 1) throw Error("The server did not confirm the expected draft revision.");
				this.publishedVersionId === null && Vm(this.mapId, i, null, {
					id: e,
					revision: i.revision
				}), t.revision = i.revision, t.confirmed = n, t.dirty = !$m(t.snapshot, n), t.serverError = void 0, this.persist(t);
			} catch (e) {
				throw t.serverError = e instanceof Error ? e.message : String(e), e instanceof Km && (e.status === 409 || e.status === 404) && (t.conflicted = !0), Jm(e) && this.markUnavailable(e), this.persist(t), e;
			} finally {
				this.busy = !1, this.emit();
			}
		});
	}
	async saveSvg(e, t, n, r = this.activeId) {
		return this.writeSvg(e, {
			svg: t,
			resetGeometry: n
		}, r);
	}
	async replaceSvg(e, t, n, r, i = this.activeId) {
		return this.writeSvg(e, {
			source: t,
			pageId: n,
			stateId: r
		}, i);
	}
	async writeSvg(e, t, n) {
		if (n == null) throw Error("Choose a draft before saving SVG");
		return await this.flush(n), this.serial(async () => {
			let r = this.copies.get(n);
			if (!r || this.activeId !== n || r.snapshot.options.source !== e) throw Error("This SVG editor is no longer active.");
			if (r.conflicted) throw Error(r.serverError ?? "Draft revision conflict");
			if (this.offline) throw Error("Server unavailable. Your SVG edits are retained in the editor.");
			let i = "svg" in t, a = r.revision, o = i ? {
				...t,
				source: e
			} : t;
			this.busy = !0, this.emit();
			try {
				let s = await this.api(this.path(n, i ? "/svg" : "/svg-source"), "POST", {
					revision: a,
					...o
				});
				if (s.draft?.id !== n || s.draft.revision !== a + 1 || typeof s.draft.snapshot?.options?.source != "string" || i && (!Number.isSafeInteger(s.draft.snapshot.svgFileLastChanged) || Number(s.draft.snapshot.svgFileLastChanged) <= 0 || typeof s.svg != "string" || !s.svg)) throw Error("The server did not confirm the saved SVG revision.");
				let c = Qm(s.draft.snapshot);
				if (r.snapshot.options.source === e) {
					let e = {
						...r.snapshot.options,
						source: c.options.source
					};
					if (c.options.svgAsset ? e.svgAsset = Xm(c.options.svgAsset) : delete e.svgAsset, !i || t.resetGeometry) for (let t of [
						"width",
						"height",
						"viewBox"
					]) e[t] = c.options[t];
					r.snapshot = Qm({
						...r.snapshot,
						options: e,
						svgFileLastChanged: c.svgFileLastChanged
					});
				}
				if (r.draft = s.draft, r.revision = s.draft.revision, r.confirmed = c, r.dirty = !$m(r.snapshot, c), r.serverError = void 0, this.persist(r), i) {
					let e = `${this.scope}:svg:${encodeURIComponent(String(c.options.source))}`;
					this.queueLocal(() => this.updateCache((t) => {
						t.set(e, JSON.stringify({
							revision: c.svgFileLastChanged,
							content: s.svg
						}));
					}));
				}
				return Xm(c);
			} catch (e) {
				throw r.serverError = e instanceof Error ? e.message : String(e), e instanceof Km && (e.status === 409 || e.status === 404) && (r.conflicted = !0), Jm(e) && this.markUnavailable(e), this.persist(r), e;
			} finally {
				this.busy = !1, this.emit();
			}
		});
	}
	async autosave() {
		if (this.offline) try {
			await this.reconnect();
		} catch {
			return;
		}
		for (let e of this.copies.values()) e.localSaved || (this.persist(e), this.emit()), e.dirty && !e.conflicted && await this.flush(e.draft.id).catch(() => {});
	}
	async select(e) {
		if (!this.copies.has(e)) throw Error("Draft not found");
		await this.flush().catch(() => {}), await this.serial(async () => {
			if (this.offline) {
				this.activeId = e, this.cacheSelection(), this.emit();
				return;
			}
			let t = await this.api(this.path(e)), n = this.copies.get(e);
			n.dirty || n.conflicted ? n.revision !== t.draft.revision && (n.conflicted = !0, n.serverError = "Server revision changed; recover your copy as a new draft.") : this.adopt(t.draft), this.activeId = e, this.cacheSelection(), this.emit();
		});
	}
	async pull(e = this.activeId) {
		if (e == null) throw Error("Choose a draft before pulling changes");
		let t = this.copies.get(e);
		if (!t) throw Error("Draft not found");
		let n = Xm(t.snapshot), r = () => this.copies.get(e) === t && $m(t.snapshot, n), i = () => /* @__PURE__ */ Error("The local draft changed while pulling. Your newer edits are retained; try again.");
		await this.serial(async () => {
			if (!r()) throw i();
			this.busy = !0, this.emit();
			try {
				await this.waitForLocalPersistence();
				let n = this.localSlots.get(e), a = this.key(e), o = this.recoveryCache.get(a), s = (await this.api(this.path(e)).catch((e) => {
					throw Jm(e) && this.markUnavailable(e), e;
				})).draft;
				if (s?.id !== e || s.map_id !== this.mapId || s.snapshot?.id !== this.mapId || !s.snapshot.options || !Number.isSafeInteger(s.revision) || s.revision < 1) throw Error("The server did not return the requested draft.");
				if (await this.waitForLocalPersistence(), !r()) throw i();
				let c = Qm(s.snapshot), l = (this.localGeneration.get(e) ?? 0) + 1, u = Gm({
					draft: Ym(s),
					snapshot: c,
					confirmed: c,
					revision: s.revision,
					writer: this.writer,
					updatedAt: Date.now(),
					sequence: l
				}), d;
				if (await this.updateCache((e) => {
					if (!r()) throw i();
					if (e.get(a) !== o || n && e.get(n.key) !== n.raw) throw Error("Another tab changed the local cache while pulling. Both copies are retained; try again.");
					if (o !== void 0 && n?.key !== a && !this.isClean(o)) {
						let t = `${a}:recovery:${Df()}`;
						e.set(t, o);
						try {
							d = {
								key: t,
								title: `${s.title} · recovered tab`,
								snapshot: Wm(o).snapshot
							};
						} catch {}
					}
					n && n.key !== a && e.delete(n.key), e.set(a, u), this.collectGarbage(e);
				}), !r()) throw this.persist(t), i();
				this.localGeneration.set(e, l), this.localSlots.set(e, {
					key: a,
					raw: u
				}), this.copies.set(e, {
					draft: s,
					snapshot: c,
					confirmed: c,
					revision: s.revision,
					dirty: !1,
					localSaved: !0,
					conflicted: !1
				}), this.serverDraftIds.add(e), this.recoveries = this.recoveries.filter((e) => e.key !== n?.key), d && !this.recoveries.some((e) => $m(e.snapshot, d.snapshot)) && this.recoveries.push(d), this.offline = !1, this.connectionError = null;
				try {
					this.channel?.postMessage({
						key: a,
						newValue: u
					});
				} catch {}
			} finally {
				this.busy = !1, this.emit();
			}
		});
	}
	async refreshHistory() {
		let e = this.versionMetadataGeneration, t = await this.api(this.path());
		this.serverDraftIds = new Set(t.drafts.map((e) => e.id)), e === this.versionMetadataGeneration && (this.versions = t.versions, this.publishedVersionId = t.published_version_id);
		for (let e of t.drafts) this.copies.has(e.id) || this.adopt(e);
		this.emit();
	}
	async create(e, t, n) {
		let r = n ? Xm(n) : this.active ? Xm(this.active.snapshot) : void 0, i = await this.api(this.path(), "POST", {
			title: e,
			...t ? { version_id: t } : { snapshot: r },
			client_key: Df()
		});
		this.persist(this.adopt(i.draft)), this.activeId = i.draft.id, this.cacheSelection(), this.emit();
	}
	async rename(e, t) {
		await this.serial(async () => {
			let n = this.copies.get(e);
			if (!n) throw Error("Draft not found");
			if (this.offline) throw Error("Reconnect before renaming a draft. Your local edits are retained.");
			if (n.conflicted) throw Error(n.serverError ?? "Draft revision conflict");
			this.busy = !0, this.emit();
			try {
				let r = await this.api(this.path(e, "/rename"), "POST", {
					title: t,
					revision: n.revision
				});
				if (r.revision !== n.revision + 1 || typeof r.title != "string") throw Error("The server did not confirm the draft name.");
				n.revision = r.revision, n.draft = {
					...n.draft,
					title: r.title,
					revision: r.revision
				}, n.serverError = void 0, this.persist(n);
			} catch (e) {
				throw n.serverError = e instanceof Error ? e.message : String(e), e instanceof Km && (e.status === 409 || e.status === 404) && (n.conflicted = !0), Jm(e) && this.markUnavailable(e), this.persist(n), e;
			} finally {
				this.busy = !1, this.emit();
			}
		});
	}
	async renameVersion(e, t, n) {
		await this.serial(async () => {
			if (this.offline) throw Error("Reconnect before renaming a version.");
			if (!this.versions.some((t) => t.id === e)) throw Error("Version not found");
			this.busy = !0, this.emit();
			try {
				let r = await this.api(`/apps/${this.mapId}/versions/${e}/rename`, "POST", {
					title: t,
					expected_title: n
				});
				if (r.version_id !== e || typeof r.title != "string") throw Error("The server did not confirm the version name.");
				this.versionMetadataGeneration++, this.versions = this.versions.map((t) => t.id === e ? {
					...t,
					title: r.title
				} : t), this.queueLocal(() => this.cacheIndex({
					drafts: [],
					versions: this.versions,
					published_version_id: this.publishedVersionId
				}));
			} catch (e) {
				throw Jm(e) && this.markUnavailable(e), e;
			} finally {
				this.busy = !1, this.emit();
			}
		});
	}
	async restore(e) {
		let t = this.activeId;
		if (t == null) return;
		let n = Xm(this.active.snapshot);
		await this.flush(t), await this.serial(async () => {
			let r = this.copies.get(t);
			if (!$m(n, r.snapshot) || r.dirty || r.conflicted) throw Error("The draft changed during restore. Retry to include the latest changes.");
			let i = await this.api(this.path(t, "/restore"), "POST", {
				revision: r.revision,
				version_id: e
			});
			if (!$m(n, r.snapshot)) throw r.revision = i.draft.revision, r.confirmed = Qm(i.draft.snapshot), r.draft = i.draft, r.dirty = !$m(r.snapshot, r.confirmed), this.persist(r), Error("Version restored on server; newer local edits retained. Save them or switch drafts to inspect the restored version.");
			this.copies.delete(t);
			let a = i.draft, o = Qm(a.snapshot), s = {
				draft: a,
				snapshot: o,
				confirmed: o,
				revision: a.revision,
				dirty: !1,
				localSaved: !1,
				conflicted: !1
			};
			this.copies.set(t, s), this.persist(s), this.emit();
		}), await this.refreshHistory();
	}
	async checkout(e) {
		let t = await this.serial(async () => {
			this.busy = !0, this.emit();
			try {
				let t = await this.api(`/apps/${this.mapId}/versions/${e}/checkout`, "POST");
				if (t.version_id !== e || t.snapshot?.id !== this.mapId || !t.snapshot.options) throw Error("The server did not confirm the live version.");
				return this.publishedVersionId = t.version_id, Vm(this.mapId, t, t.version_id), Qm(t.snapshot);
			} finally {
				this.busy = !1, this.emit();
			}
		});
		return await this.refreshHistory().catch(() => {}), t;
	}
	async publish(e, t = this.activeId) {
		if (t == null) throw Error("Choose a draft before Publish");
		let n = Qm(e);
		Pm() || (n.options = Lm(n.options, this.copies.get(t).confirmed.options)), t === this.activeId && this.capture(e), this.offline && await this.reconnect();
		let r = await this.serial(async () => {
			let e = this.copies.get(t);
			if (e.conflicted) throw Error(e.serverError ?? "Draft revision conflict");
			this.busy = !0, this.emit();
			try {
				let r = await this.api(this.path(t, "/publish"), "POST", {
					snapshot: n,
					revision: e.revision,
					request_id: Df()
				});
				if (r.revision !== e.revision + 1 || !Number.isSafeInteger(r.version_id) || r.version_id <= 0) throw Error("The server did not confirm the publication revision.");
				return e.draft.migration = !1, e.revision = r.revision, e.confirmed = n, e.dirty = !$m(e.snapshot, n), e.serverError = void 0, this.publishedVersionId = r.version_id, Vm(this.mapId, r, r.version_id), this.persist(e), r.version_id;
			} catch (t) {
				throw e.serverError = t instanceof Error ? t.message : String(t), t instanceof Km && (t.status === 409 || t.status === 404) && (e.conflicted = !0), Jm(t) && this.markUnavailable(t), this.persist(e), t;
			} finally {
				this.busy = !1, this.emit();
			}
		});
		return await this.refreshHistory().catch(() => {}), r;
	}
	async versionSnapshot(e) {
		return Qm((await this.api(`/apps/${this.mapId}/versions/${e}`)).version.snapshot);
	}
	async unpublish(e) {
		await this.serial(async () => {
			let t = await this.api(`/apps/${this.mapId}/versions/${e}/unpublish`, "POST");
			if (t.unpublished_version_id !== e || t.published_version_id !== null) throw Error("The server did not confirm Unpublish.");
			this.publishedVersionId = null;
			let n = this.active;
			Vm(this.mapId, t, null, n && {
				id: n.draft.id,
				revision: n.revision
			}), this.emit();
		}), await this.refreshHistory().catch(() => {});
	}
	async deleteDraft(e) {
		let t = this.copies.get(e);
		if (!t) throw Error("Draft not found");
		let n = Xm(t.snapshot);
		await this.serial(async () => {
			let t = this.copies.get(e);
			if ((await this.api(this.path(e), "DELETE", { revision: t.revision })).deleted_draft_id !== e) throw Error("The server did not confirm deletion.");
			if (!$m(n, t.snapshot)) throw t.conflicted = !0, t.serverError = "Draft deleted on server; newer local edits retained. Recover them as a new draft.", this.persist(t), Error(t.serverError);
			this.copies.delete(e), this.serverDraftIds.delete(e), this.localGeneration.set(e, (this.localGeneration.get(e) ?? 0) + 1);
			let r = this.localSlots.get(e);
			this.queueLocal(() => this.updateCache((t) => {
				let n = this.localSlots.get(e);
				n && t.get(n.key) === n.raw && t.delete(n.key), this.localSlots.delete(e);
				for (let [n, r] of t) this.draftId(n) === e && this.isClean(r) && t.delete(n);
				this.collectGarbage(t);
			})), r && (this.recoveries = this.recoveries.filter((e) => e.key !== r.key)), this.activeId === e && (this.activeId = this.copies.keys().next().value ?? null, this.cacheSelection()), this.emit();
		});
	}
	async preview(e) {
		if (this.offline) throw Error("Reconnect before opening the site preview. Your local edits are retained.");
		let t = this.activeId;
		if (t == null) throw Error("Choose a draft");
		return await this.flush(t), this.serial(async () => {
			let n = this.copies.get(t);
			if (n.dirty || n.conflicted) throw Error("Draft changed while saving. Retry preview.");
			return (await this.api(this.path(t, "/preview"), "POST", {
				revision: n.revision,
				url: e
			})).url;
		});
	}
}, th = /* @__PURE__ */ new Map();
function nh(e) {
	let t = th.get(e);
	return t || (t = new eh(e), th.set(e, t)), t;
}
function rh() {
	for (let e of th.values()) e.dispose();
	th.clear();
}
async function ih() {
	await Promise.all([...th.values()].filter((e) => e.ready).map((e) => e.autosave()));
}
async function ah() {
	let e = [...th.values()].filter((e) => e.ready);
	await Promise.all(e.map((e) => e.prepareForReload()));
}
function oh(e) {
	for (let t of th.values()) t.onStorage(e);
}
function sh(e) {
	th.get(e)?.dispose(), th.delete(e);
}
//#endregion
//#region src/lib/upgrade-reload.ts
var ch = /* @__PURE__ */ e({
	assertUpgradeReloadSafe: () => uh,
	useUpgradeReloadGuard: () => dh,
	useUpgradeReloadPreparation: () => fh
}), lh = /* @__PURE__ */ new Set();
function uh() {
	for (let e of lh) e();
}
function dh(e, t) {
	let n = (0, i.useRef)({
		blocked: e,
		message: t
	});
	n.current = {
		blocked: e,
		message: t
	}, (0, i.useEffect)(() => {
		let e = () => {
			if (n.current.blocked) throw Error(n.current.message);
		};
		return lh.add(e), () => {
			lh.delete(e);
		};
	}, []);
}
function fh(e) {
	let t = (0, i.useRef)(e);
	t.current = e, (0, i.useEffect)(() => {
		let e = () => t.current();
		return lh.add(e), () => {
			lh.delete(e);
		};
	}, []);
}
//#endregion
//#region src/lib/workspace-context.ts
var ph = /* @__PURE__ */ e({ getActiveWorkspaceTabId: () => mh });
function mh() {
	return Q.getState().activeTabId;
}
//#endregion
//#region ../mapsvg/Core/productFeatures.ts
function hh(e, t, n) {
	return !["lite", "mapsvg-lite"].includes(t) || n?.hasCapability(e) === !0;
}
function gh(e, t) {
	return t ? e : e.filter((e) => e.type === "distance");
}
function _h(e, t) {
	let n = [...t];
	return [...e.flatMap((e) => e.type === "distance" ? n.length ? [n.shift()] : [] : [e]), ...n];
}
function vh(e) {
	return !!e && (e.type === "post" || !!e.postType);
}
//#endregion
//#region src/lib/product-features.ts
function yh(e) {
	return hh(e, Sm().plan, window.MapSVG?.extensions);
}
function bh(e) {
	return ["directory", "mobileToolbar"].includes(e) ? "directory" : null;
}
function xh(e) {
	let t = bh(e);
	return !t || yh(t);
}
//#endregion
//#region ../mapsvg/Gallery/gallery-options.ts
var Sh = {
	title: "",
	type: "multi",
	background: "",
	thumb_width: 50,
	thumb_height: 50,
	thumb_margin: 3,
	max_height: 250,
	lightbox: !0,
	lb_button_show: !1,
	lb_button_text: "View all ({{counter}})"
};
function Ch(e) {
	return Array.isArray(e) ? Array.from(e).filter((e) => typeof e == "object" && !!e && !Array.isArray(e) && (typeof e.id == "string" || typeof e.id == "number")) : [];
}
function wh(e) {
	return typeof e.title == "string" && e.title.trim() ? e.title.trim() : `Gallery ${e.id}`;
}
function Th(e) {
	let t = Df(), n = 1, r = new Set(e.map(wh));
	for (; r.has(`Gallery ${n}`);) n++;
	return {
		...Sh,
		id: t,
		title: `Gallery ${n}`
	};
}
function Eh(e) {
	return e === !0 || e === 1 || e === "1" || e === "true";
}
function Dh(e) {
	return /^(?:[A-Za-z_$][\w$]*)(?:\.(?:[A-Za-z_$][\w$]*|\d+))*$/.test(e) && !e.split(".").some((e) => [
		"__proto__",
		"prototype",
		"constructor"
	].includes(e));
}
function Oh(e, t, n) {
	if (!Dh(n)) throw Error("Choose an image field or enter a valid field path.");
	return `{{mapsvg_gallery ${JSON.stringify(`${e}.${t}`)} ${n}}}`;
}
//#endregion
//#region src/lib/app-galleries.ts
var kh = /* @__PURE__ */ e({
	GALLERY_DEFAULTS: () => Sh,
	createAppGallery: () => Mh,
	deleteAppGallery: () => Nh,
	galleryBoolean: () => Eh,
	galleryImageFields: () => Ph,
	galleryTemplateTag: () => Oh,
	galleryTitle: () => wh,
	readGalleries: () => Ch,
	selectAppGallery: () => Ah,
	updateAppGallery: () => jh,
	validGalleryFieldPath: () => Dh
});
function Ah(e, t, n = "components") {
	Q.getState().patchMapSession(e, {
		selectedComponentId: n,
		selectedGalleryId: t === null ? null : String(t),
		selectedNodeId: null,
		selectedSceneId: null
	});
}
function jh(e, t, n) {
	if (!yh("gallery") || Pp() !== e) return;
	let r = Ch(e.options.galleries);
	if (!r.some((e) => String(e.id) === String(t))) return;
	let i = Object.fromEntries(Object.entries(n).filter(([e]) => e !== "id"));
	Object.keys(i).length && qp({ galleries: r.map((e) => String(e.id) === String(t) ? {
		...e,
		...i
	} : e) });
}
function Mh(e, t) {
	if (!yh("gallery") || Pp() !== e) return;
	let n = Ch(e.options.galleries), r = Th(n);
	return t && (r.id = t, r.title = t), qp({ galleries: [...n, r] }), Ah(e.id, r.id), r;
}
function Nh(e, t) {
	!yh("gallery") || Pp() !== e || (qp({ galleries: Ch(e.options.galleries).filter((e) => String(e.id) !== String(t)) }), Ah(e.id, null));
}
function Ph(e) {
	let t = [];
	for (let [n, r] of [["Objects", e?.objectsRepository], ["Regions", e?.regionsRepository]]) for (let e of r?.getSchema?.()?.getFields?.() ?? []) {
		if (e.protected && e.visible === !1) continue;
		let r = e.type === "post" ? `${e.name}.gallery` : ["image", "images"].includes(e.type) ? e.name : null;
		if (!r) continue;
		let i = `${n} · ${e.label || e.name} (${r})`;
		t.push({
			value: `${n}:${r}`,
			path: r,
			label: i
		}), n === "Objects" && t.push({
			value: `RegionObjects:${r}`,
			path: `objects.0.${r}`,
			label: `Region → first object · ${e.label || e.name} (objects.0.${r})`
		});
	}
	return t;
}
//#endregion
//#region src/lib/install-shared-admin.ts
function Fh() {
	Object.assign(window, { MapSVGAdminShared: {
		"@/lib/upgrade-reload": ch,
		"@/lib/workspace-context": ph,
		"@/components/layout/LayoutMigrationDialog": im,
		"@/components/ComponentController": mm,
		"@/components/ui/tooltip": gm,
		"@/lib/live-map-options": zp,
		"@/lib/apply-options-patch": kp,
		"@/lib/shadow-root": Xd,
		"@/lib/app-galleries": kh,
		"@/lib/app-drafts": Um
	} });
}
//#endregion
//#region \0mapsvg-shared-react:react-dom/client
var Ih = /* @__PURE__ */ n(((e, t) => {
	t.exports = globalThis.MapSVGReact.ReactDOMClient;
}));
//#endregion
//#region src/lib/extensions.ts
function Lh() {
	let e = window.MapSVG?.extensions;
	if (!e) throw Error("[mapsvg-admin-react] Shared MapSVG extension host is not available");
	return e;
}
function Rh(e) {
	return Lh().hasCapability(e);
}
//#endregion
//#region src/lib/admin-extension-registry.ts
function zh(e) {
	let t = Lh();
	return t.seal("admin.panel"), t.get("admin.panel", e);
}
function Bh() {
	let e = Lh();
	return e.seal("admin.navigation"), e.list("admin.navigation").map((e) => e.value);
}
function Vh() {
	return Lh().list("admin.style").map((e) => e.value).filter((e) => typeof e.url == "string" && e.url !== "");
}
function Hh() {
	let e = Lh();
	for (let t of [
		"admin.navigation",
		"admin.panel",
		"admin.style",
		"admin.component",
		"admin.node",
		"admin.schema"
	]) e.seal(t);
	e.sealCapabilities();
}
function Uh(e) {
	let t = new Set(e.map((e) => e.id)), n = Bh().filter((e) => e.surface === "settings-tab").map((e) => e.tab);
	for (let e of n) {
		if (t.has(e.id)) throw Error("[MapSVG admin extensions] Paid settings tab \"" + e.id + "\" collides with a Lite-owned tab. Register a panel for the Lite tab instead.");
		t.add(e.id);
	}
	return [...e, ...n].sort((e, t) => e.order - t.order || e.id.localeCompare(t.id));
}
//#endregion
//#region src/lib/project-chats.ts
function Wh(e) {
	let t, n = 0;
	for (let r of e) {
		let e = r.title.trim();
		if (r.mapId != null || !e || e === "New project" || e === "New chat") continue;
		let i = Date.parse(r.updatedAt) || Date.parse(r.createdAt) || 0;
		(!t || i > n || i === n && r.id > t.id) && (t = r, n = i);
	}
	return t;
}
var Gh = "mapsvg:project-chat-changed";
//#endregion
//#region src/lib/use-app-draft-session.ts
function Kh(e) {
	let [, t] = (0, i.useReducer)((e) => e + 1, 0), n = e == null ? null : nh(e);
	return (0, i.useEffect)(() => n?.subscribe(t), [n]), n;
}
//#endregion
//#region src/components/ui/empty.tsx
function qh({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "empty",
		className: Z("flex min-w-0 flex-1 flex-col items-center justify-center gap-6 rounded-lg border-dashed p-6 text-center text-balance md:p-12", e),
		...t
	});
}
function Jh({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "empty-header",
		className: Z("flex max-w-sm flex-col items-center gap-2 text-center", e),
		...t
	});
}
function Yh({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "empty-title",
		className: Z("text-lg font-medium tracking-tight", e),
		...t
	});
}
function Xh({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "empty-description",
		className: Z("text-sm/relaxed text-muted-foreground [&>a]:underline [&>a]:underline-offset-4 [&>a:hover]:text-primary", e),
		...t
	});
}
//#endregion
//#region src/components/StartScreenPanel.tsx
function Zh({ onNewMap: e, chatId: t, onChatSaved: n }) {
	let r = (0, i.useMemo)(() => zh("ai-start-screen")?.Panel, []), a = /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "start-screen-actions",
		role: "group",
		"aria-label": "Map creation",
		className: "flex flex-wrap justify-center gap-2 py-2",
		children: /* @__PURE__ */ (0, v.jsx)(md, {
			type: "button",
			variant: "outline",
			onClick: e,
			children: "Create new map manually"
		})
	});
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "map-preview-panel",
		className: "relative flex h-full min-h-0 flex-col overflow-hidden",
		children: /* @__PURE__ */ (0, v.jsx)("div", {
			className: "relative min-h-0 flex-1 overflow-hidden",
			children: r ? /* @__PURE__ */ (0, v.jsx)(r, {
				mapId: null,
				chatId: t,
				onChatSaved: n,
				startScreenActions: a
			}) : /* @__PURE__ */ (0, v.jsx)("div", {
				className: "flex h-full items-center justify-center p-6",
				children: /* @__PURE__ */ (0, v.jsxs)(qh, {
					className: "border-0 md:p-6",
					children: [/* @__PURE__ */ (0, v.jsxs)(Jh, { children: [/* @__PURE__ */ (0, v.jsx)(Yh, {
						className: "text-xl",
						children: "Welcome to MapSVG"
					}), /* @__PURE__ */ (0, v.jsx)(Xh, { children: "Select a map from Maps, or create a new one to get started." })] }), a]
				})
			})
		})
	});
}
//#endregion
//#region src/components/ui/input.tsx
function Qh({ className: e, type: t, ...n }) {
	return /* @__PURE__ */ (0, v.jsx)("input", {
		type: t,
		"data-slot": "input",
		className: Z("h-7 w-full min-w-0 rounded-[5px] border border-input bg-background px-2 py-1 text-xs transition-[color,box-shadow] outline-none selection:bg-primary selection:text-primary-foreground file:inline-flex file:h-6 file:border-0 file:bg-transparent file:text-xs file:font-medium file:text-foreground placeholder:text-muted-foreground disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 dark:bg-input/30", "focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35", "aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40", e),
		...n
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/sonner@2.0.7_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/sonner/dist/index.mjs
function $h(e) {
	if (!e || typeof document > "u") return;
	let t = document.head || document.getElementsByTagName("head")[0], n = document.createElement("style");
	n.type = "text/css", t.appendChild(n), n.styleSheet ? n.styleSheet.cssText = e : n.appendChild(document.createTextNode(e));
}
var eg = (e) => {
	switch (e) {
		case "success": return rg;
		case "info": return ag;
		case "warning": return ig;
		case "error": return og;
		default: return null;
	}
}, tg = Array(12).fill(0), ng = ({ visible: e, className: t }) => /*#__PURE__*/ i.default.createElement("div", {
	className: ["sonner-loading-wrapper", t].filter(Boolean).join(" "),
	"data-visible": e
}, /*#__PURE__*/ i.default.createElement("div", { className: "sonner-spinner" }, tg.map((e, t) => /*#__PURE__*/ i.default.createElement("div", {
	className: "sonner-loading-bar",
	key: `spinner-bar-${t}`
})))), rg = /*#__PURE__*/ i.default.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
}, /*#__PURE__*/ i.default.createElement("path", {
	fillRule: "evenodd",
	d: "M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z",
	clipRule: "evenodd"
})), ig = /*#__PURE__*/ i.default.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 24 24",
	fill: "currentColor",
	height: "20",
	width: "20"
}, /*#__PURE__*/ i.default.createElement("path", {
	fillRule: "evenodd",
	d: "M9.401 3.003c1.155-2 4.043-2 5.197 0l7.355 12.748c1.154 2-.29 4.5-2.599 4.5H4.645c-2.309 0-3.752-2.5-2.598-4.5L9.4 3.003zM12 8.25a.75.75 0 01.75.75v3.75a.75.75 0 01-1.5 0V9a.75.75 0 01.75-.75zm0 8.25a.75.75 0 100-1.5.75.75 0 000 1.5z",
	clipRule: "evenodd"
})), ag = /*#__PURE__*/ i.default.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
}, /*#__PURE__*/ i.default.createElement("path", {
	fillRule: "evenodd",
	d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a.75.75 0 000 1.5h.253a.25.25 0 01.244.304l-.459 2.066A1.75 1.75 0 0010.747 15H11a.75.75 0 000-1.5h-.253a.25.25 0 01-.244-.304l.459-2.066A1.75 1.75 0 009.253 9H9z",
	clipRule: "evenodd"
})), og = /*#__PURE__*/ i.default.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	viewBox: "0 0 20 20",
	fill: "currentColor",
	height: "20",
	width: "20"
}, /*#__PURE__*/ i.default.createElement("path", {
	fillRule: "evenodd",
	d: "M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z",
	clipRule: "evenodd"
})), sg = /*#__PURE__*/ i.default.createElement("svg", {
	xmlns: "http://www.w3.org/2000/svg",
	width: "12",
	height: "12",
	viewBox: "0 0 24 24",
	fill: "none",
	stroke: "currentColor",
	strokeWidth: "1.5",
	strokeLinecap: "round",
	strokeLinejoin: "round"
}, /*#__PURE__*/ i.default.createElement("line", {
	x1: "18",
	y1: "6",
	x2: "6",
	y2: "18"
}), /*#__PURE__*/ i.default.createElement("line", {
	x1: "6",
	y1: "6",
	x2: "18",
	y2: "18"
})), cg = () => {
	let [e, t] = i.default.useState(document.hidden);
	return i.default.useEffect(() => {
		let e = () => {
			t(document.hidden);
		};
		return document.addEventListener("visibilitychange", e), () => window.removeEventListener("visibilitychange", e);
	}, []), e;
}, lg = 1, ug = new class {
	constructor() {
		this.subscribe = (e) => (this.subscribers.push(e), () => {
			let t = this.subscribers.indexOf(e);
			this.subscribers.splice(t, 1);
		}), this.publish = (e) => {
			this.subscribers.forEach((t) => t(e));
		}, this.addToast = (e) => {
			this.publish(e), this.toasts = [...this.toasts, e];
		}, this.create = (e) => {
			let { message: t, ...n } = e, r = typeof e?.id == "number" || e.id?.length > 0 ? e.id : lg++, i = this.toasts.find((e) => e.id === r), a = e.dismissible === void 0 || e.dismissible;
			return this.dismissedToasts.has(r) && this.dismissedToasts.delete(r), i ? this.toasts = this.toasts.map((n) => n.id === r ? (this.publish({
				...n,
				...e,
				id: r,
				title: t
			}), {
				...n,
				...e,
				id: r,
				dismissible: a,
				title: t
			}) : n) : this.addToast({
				title: t,
				...n,
				dismissible: a,
				id: r
			}), r;
		}, this.dismiss = (e) => (e ? (this.dismissedToasts.add(e), requestAnimationFrame(() => this.subscribers.forEach((t) => t({
			id: e,
			dismiss: !0
		})))) : this.toasts.forEach((e) => {
			this.subscribers.forEach((t) => t({
				id: e.id,
				dismiss: !0
			}));
		}), e), this.message = (e, t) => this.create({
			...t,
			message: e
		}), this.error = (e, t) => this.create({
			...t,
			message: e,
			type: "error"
		}), this.success = (e, t) => this.create({
			...t,
			type: "success",
			message: e
		}), this.info = (e, t) => this.create({
			...t,
			type: "info",
			message: e
		}), this.warning = (e, t) => this.create({
			...t,
			type: "warning",
			message: e
		}), this.loading = (e, t) => this.create({
			...t,
			type: "loading",
			message: e
		}), this.promise = (e, t) => {
			if (!t) return;
			let n;
			t.loading !== void 0 && (n = this.create({
				...t,
				promise: e,
				type: "loading",
				message: t.loading,
				description: typeof t.description == "function" ? void 0 : t.description
			}));
			let r = Promise.resolve(e instanceof Function ? e() : e), a = n !== void 0, o, s = r.then(async (e) => {
				if (o = ["resolve", e], i.default.isValidElement(e)) a = !1, this.create({
					id: n,
					type: "default",
					message: e
				});
				else if (fg(e) && !e.ok) {
					a = !1;
					let r = typeof t.error == "function" ? await t.error(`HTTP error! status: ${e.status}`) : t.error, o = typeof t.description == "function" ? await t.description(`HTTP error! status: ${e.status}`) : t.description, s = typeof r == "object" && !i.default.isValidElement(r) ? r : { message: r };
					this.create({
						id: n,
						type: "error",
						description: o,
						...s
					});
				} else if (e instanceof Error) {
					a = !1;
					let r = typeof t.error == "function" ? await t.error(e) : t.error, o = typeof t.description == "function" ? await t.description(e) : t.description, s = typeof r == "object" && !i.default.isValidElement(r) ? r : { message: r };
					this.create({
						id: n,
						type: "error",
						description: o,
						...s
					});
				} else if (t.success !== void 0) {
					a = !1;
					let r = typeof t.success == "function" ? await t.success(e) : t.success, o = typeof t.description == "function" ? await t.description(e) : t.description, s = typeof r == "object" && !i.default.isValidElement(r) ? r : { message: r };
					this.create({
						id: n,
						type: "success",
						description: o,
						...s
					});
				}
			}).catch(async (e) => {
				if (o = ["reject", e], t.error !== void 0) {
					a = !1;
					let r = typeof t.error == "function" ? await t.error(e) : t.error, o = typeof t.description == "function" ? await t.description(e) : t.description, s = typeof r == "object" && !i.default.isValidElement(r) ? r : { message: r };
					this.create({
						id: n,
						type: "error",
						description: o,
						...s
					});
				}
			}).finally(() => {
				a && (this.dismiss(n), n = void 0), t.finally == null || t.finally.call(t);
			}), c = () => new Promise((e, t) => s.then(() => o[0] === "reject" ? t(o[1]) : e(o[1])).catch(t));
			return typeof n != "string" && typeof n != "number" ? { unwrap: c } : Object.assign(n, { unwrap: c });
		}, this.custom = (e, t) => {
			let n = t?.id || lg++;
			return this.create({
				jsx: e(n),
				id: n,
				...t
			}), n;
		}, this.getActiveToasts = () => this.toasts.filter((e) => !this.dismissedToasts.has(e.id)), this.subscribers = [], this.toasts = [], this.dismissedToasts = /* @__PURE__ */ new Set();
	}
}(), dg = (e, t) => {
	let n = t?.id || lg++;
	return ug.addToast({
		title: e,
		...t,
		id: n
	}), n;
}, fg = (e) => e && typeof e == "object" && "ok" in e && typeof e.ok == "boolean" && "status" in e && typeof e.status == "number", pg = Object.assign(dg, {
	success: ug.success,
	info: ug.info,
	warning: ug.warning,
	error: ug.error,
	custom: ug.custom,
	message: ug.message,
	promise: ug.promise,
	dismiss: ug.dismiss,
	loading: ug.loading
}, {
	getHistory: () => ug.toasts,
	getToasts: () => ug.getActiveToasts()
});
$h("[data-sonner-toaster][dir=ltr],html[dir=ltr]{--toast-icon-margin-start:-3px;--toast-icon-margin-end:4px;--toast-svg-margin-start:-1px;--toast-svg-margin-end:0px;--toast-button-margin-start:auto;--toast-button-margin-end:0;--toast-close-button-start:0;--toast-close-button-end:unset;--toast-close-button-transform:translate(-35%, -35%)}[data-sonner-toaster][dir=rtl],html[dir=rtl]{--toast-icon-margin-start:4px;--toast-icon-margin-end:-3px;--toast-svg-margin-start:0px;--toast-svg-margin-end:-1px;--toast-button-margin-start:0;--toast-button-margin-end:auto;--toast-close-button-start:unset;--toast-close-button-end:0;--toast-close-button-transform:translate(35%, -35%)}[data-sonner-toaster]{position:fixed;width:var(--width);font-family:ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,Segoe UI,Roboto,Helvetica Neue,Arial,Noto Sans,sans-serif,Apple Color Emoji,Segoe UI Emoji,Segoe UI Symbol,Noto Color Emoji;--gray1:hsl(0, 0%, 99%);--gray2:hsl(0, 0%, 97.3%);--gray3:hsl(0, 0%, 95.1%);--gray4:hsl(0, 0%, 93%);--gray5:hsl(0, 0%, 90.9%);--gray6:hsl(0, 0%, 88.7%);--gray7:hsl(0, 0%, 85.8%);--gray8:hsl(0, 0%, 78%);--gray9:hsl(0, 0%, 56.1%);--gray10:hsl(0, 0%, 52.3%);--gray11:hsl(0, 0%, 43.5%);--gray12:hsl(0, 0%, 9%);--border-radius:8px;box-sizing:border-box;padding:0;margin:0;list-style:none;outline:0;z-index:999999999;transition:transform .4s ease}@media (hover:none) and (pointer:coarse){[data-sonner-toaster][data-lifted=true]{transform:none}}[data-sonner-toaster][data-x-position=right]{right:var(--offset-right)}[data-sonner-toaster][data-x-position=left]{left:var(--offset-left)}[data-sonner-toaster][data-x-position=center]{left:50%;transform:translateX(-50%)}[data-sonner-toaster][data-y-position=top]{top:var(--offset-top)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--offset-bottom)}[data-sonner-toast]{--y:translateY(100%);--lift-amount:calc(var(--lift) * var(--gap));z-index:var(--z-index);position:absolute;opacity:0;transform:var(--y);touch-action:none;transition:transform .4s,opacity .4s,height .4s,box-shadow .2s;box-sizing:border-box;outline:0;overflow-wrap:anywhere}[data-sonner-toast][data-styled=true]{padding:16px;background:var(--normal-bg);border:1px solid var(--normal-border);color:var(--normal-text);border-radius:var(--border-radius);box-shadow:0 4px 12px rgba(0,0,0,.1);width:var(--width);font-size:13px;display:flex;align-items:center;gap:6px}[data-sonner-toast]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-y-position=top]{top:0;--y:translateY(-100%);--lift:1;--lift-amount:calc(1 * var(--gap))}[data-sonner-toast][data-y-position=bottom]{bottom:0;--y:translateY(100%);--lift:-1;--lift-amount:calc(var(--lift) * var(--gap))}[data-sonner-toast][data-styled=true] [data-description]{font-weight:400;line-height:1.4;color:#3f3f3f}[data-rich-colors=true][data-sonner-toast][data-styled=true] [data-description]{color:inherit}[data-sonner-toaster][data-sonner-theme=dark] [data-description]{color:#e8e8e8}[data-sonner-toast][data-styled=true] [data-title]{font-weight:500;line-height:1.5;color:inherit}[data-sonner-toast][data-styled=true] [data-icon]{display:flex;height:16px;width:16px;position:relative;justify-content:flex-start;align-items:center;flex-shrink:0;margin-left:var(--toast-icon-margin-start);margin-right:var(--toast-icon-margin-end)}[data-sonner-toast][data-promise=true] [data-icon]>svg{opacity:0;transform:scale(.8);transform-origin:center;animation:sonner-fade-in .3s ease forwards}[data-sonner-toast][data-styled=true] [data-icon]>*{flex-shrink:0}[data-sonner-toast][data-styled=true] [data-icon] svg{margin-left:var(--toast-svg-margin-start);margin-right:var(--toast-svg-margin-end)}[data-sonner-toast][data-styled=true] [data-content]{display:flex;flex-direction:column;gap:2px}[data-sonner-toast][data-styled=true] [data-button]{border-radius:4px;padding-left:8px;padding-right:8px;height:24px;font-size:12px;color:var(--normal-bg);background:var(--normal-text);margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end);border:none;font-weight:500;cursor:pointer;outline:0;display:flex;align-items:center;flex-shrink:0;transition:opacity .4s,box-shadow .2s}[data-sonner-toast][data-styled=true] [data-button]:focus-visible{box-shadow:0 0 0 2px rgba(0,0,0,.4)}[data-sonner-toast][data-styled=true] [data-button]:first-of-type{margin-left:var(--toast-button-margin-start);margin-right:var(--toast-button-margin-end)}[data-sonner-toast][data-styled=true] [data-cancel]{color:var(--normal-text);background:rgba(0,0,0,.08)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-styled=true] [data-cancel]{background:rgba(255,255,255,.3)}[data-sonner-toast][data-styled=true] [data-close-button]{position:absolute;left:var(--toast-close-button-start);right:var(--toast-close-button-end);top:0;height:20px;width:20px;display:flex;justify-content:center;align-items:center;padding:0;color:var(--gray12);background:var(--normal-bg);border:1px solid var(--gray4);transform:var(--toast-close-button-transform);border-radius:50%;cursor:pointer;z-index:1;transition:opacity .1s,background .2s,border-color .2s}[data-sonner-toast][data-styled=true] [data-close-button]:focus-visible{box-shadow:0 4px 12px rgba(0,0,0,.1),0 0 0 2px rgba(0,0,0,.2)}[data-sonner-toast][data-styled=true] [data-disabled=true]{cursor:not-allowed}[data-sonner-toast][data-styled=true]:hover [data-close-button]:hover{background:var(--gray2);border-color:var(--gray5)}[data-sonner-toast][data-swiping=true]::before{content:'';position:absolute;left:-100%;right:-100%;height:100%;z-index:-1}[data-sonner-toast][data-y-position=top][data-swiping=true]::before{bottom:50%;transform:scaleY(3) translateY(50%)}[data-sonner-toast][data-y-position=bottom][data-swiping=true]::before{top:50%;transform:scaleY(3) translateY(-50%)}[data-sonner-toast][data-swiping=false][data-removed=true]::before{content:'';position:absolute;inset:0;transform:scaleY(2)}[data-sonner-toast][data-expanded=true]::after{content:'';position:absolute;left:0;height:calc(var(--gap) + 1px);bottom:100%;width:100%}[data-sonner-toast][data-mounted=true]{--y:translateY(0);opacity:1}[data-sonner-toast][data-expanded=false][data-front=false]{--scale:var(--toasts-before) * 0.05 + 1;--y:translateY(calc(var(--lift-amount) * var(--toasts-before))) scale(calc(-1 * var(--scale)));height:var(--front-toast-height)}[data-sonner-toast]>*{transition:opacity .4s}[data-sonner-toast][data-x-position=right]{right:0}[data-sonner-toast][data-x-position=left]{left:0}[data-sonner-toast][data-expanded=false][data-front=false][data-styled=true]>*{opacity:0}[data-sonner-toast][data-visible=false]{opacity:0;pointer-events:none}[data-sonner-toast][data-mounted=true][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset)));height:var(--initial-height)}[data-sonner-toast][data-removed=true][data-front=true][data-swipe-out=false]{--y:translateY(calc(var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=true]{--y:translateY(calc(var(--lift) * var(--offset) + var(--lift) * -100%));opacity:0}[data-sonner-toast][data-removed=true][data-front=false][data-swipe-out=false][data-expanded=false]{--y:translateY(40%);opacity:0;transition:transform .5s,opacity .2s}[data-sonner-toast][data-removed=true][data-front=false]::before{height:calc(var(--initial-height) + 20%)}[data-sonner-toast][data-swiping=true]{transform:var(--y) translateY(var(--swipe-amount-y,0)) translateX(var(--swipe-amount-x,0));transition:none}[data-sonner-toast][data-swiped=true]{user-select:none}[data-sonner-toast][data-swipe-out=true][data-y-position=bottom],[data-sonner-toast][data-swipe-out=true][data-y-position=top]{animation-duration:.2s;animation-timing-function:ease-out;animation-fill-mode:forwards}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=left]{animation-name:swipe-out-left}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=right]{animation-name:swipe-out-right}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=up]{animation-name:swipe-out-up}[data-sonner-toast][data-swipe-out=true][data-swipe-direction=down]{animation-name:swipe-out-down}@keyframes swipe-out-left{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) - 100%));opacity:0}}@keyframes swipe-out-right{from{transform:var(--y) translateX(var(--swipe-amount-x));opacity:1}to{transform:var(--y) translateX(calc(var(--swipe-amount-x) + 100%));opacity:0}}@keyframes swipe-out-up{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) - 100%));opacity:0}}@keyframes swipe-out-down{from{transform:var(--y) translateY(var(--swipe-amount-y));opacity:1}to{transform:var(--y) translateY(calc(var(--swipe-amount-y) + 100%));opacity:0}}@media (max-width:600px){[data-sonner-toaster]{position:fixed;right:var(--mobile-offset-right);left:var(--mobile-offset-left);width:100%}[data-sonner-toaster][dir=rtl]{left:calc(var(--mobile-offset-left) * -1)}[data-sonner-toaster] [data-sonner-toast]{left:0;right:0;width:calc(100% - var(--mobile-offset-left) * 2)}[data-sonner-toaster][data-x-position=left]{left:var(--mobile-offset-left)}[data-sonner-toaster][data-y-position=bottom]{bottom:var(--mobile-offset-bottom)}[data-sonner-toaster][data-y-position=top]{top:var(--mobile-offset-top)}[data-sonner-toaster][data-x-position=center]{left:var(--mobile-offset-left);right:var(--mobile-offset-right);transform:none}}[data-sonner-toaster][data-sonner-theme=light]{--normal-bg:#fff;--normal-border:var(--gray4);--normal-text:var(--gray12);--success-bg:hsl(143, 85%, 96%);--success-border:hsl(145, 92%, 87%);--success-text:hsl(140, 100%, 27%);--info-bg:hsl(208, 100%, 97%);--info-border:hsl(221, 91%, 93%);--info-text:hsl(210, 92%, 45%);--warning-bg:hsl(49, 100%, 97%);--warning-border:hsl(49, 91%, 84%);--warning-text:hsl(31, 92%, 45%);--error-bg:hsl(359, 100%, 97%);--error-border:hsl(359, 100%, 94%);--error-text:hsl(360, 100%, 45%)}[data-sonner-toaster][data-sonner-theme=light] [data-sonner-toast][data-invert=true]{--normal-bg:#000;--normal-border:hsl(0, 0%, 20%);--normal-text:var(--gray1)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast][data-invert=true]{--normal-bg:#fff;--normal-border:var(--gray3);--normal-text:var(--gray12)}[data-sonner-toaster][data-sonner-theme=dark]{--normal-bg:#000;--normal-bg-hover:hsl(0, 0%, 12%);--normal-border:hsl(0, 0%, 20%);--normal-border-hover:hsl(0, 0%, 25%);--normal-text:var(--gray1);--success-bg:hsl(150, 100%, 6%);--success-border:hsl(147, 100%, 12%);--success-text:hsl(150, 86%, 65%);--info-bg:hsl(215, 100%, 6%);--info-border:hsl(223, 43%, 17%);--info-text:hsl(216, 87%, 65%);--warning-bg:hsl(64, 100%, 6%);--warning-border:hsl(60, 100%, 9%);--warning-text:hsl(46, 87%, 65%);--error-bg:hsl(358, 76%, 10%);--error-border:hsl(357, 89%, 16%);--error-text:hsl(358, 100%, 81%)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]{background:var(--normal-bg);border-color:var(--normal-border);color:var(--normal-text)}[data-sonner-toaster][data-sonner-theme=dark] [data-sonner-toast] [data-close-button]:hover{background:var(--normal-bg-hover);border-color:var(--normal-border-hover)}[data-rich-colors=true][data-sonner-toast][data-type=success]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=success] [data-close-button]{background:var(--success-bg);border-color:var(--success-border);color:var(--success-text)}[data-rich-colors=true][data-sonner-toast][data-type=info]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=info] [data-close-button]{background:var(--info-bg);border-color:var(--info-border);color:var(--info-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=warning] [data-close-button]{background:var(--warning-bg);border-color:var(--warning-border);color:var(--warning-text)}[data-rich-colors=true][data-sonner-toast][data-type=error]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}[data-rich-colors=true][data-sonner-toast][data-type=error] [data-close-button]{background:var(--error-bg);border-color:var(--error-border);color:var(--error-text)}.sonner-loading-wrapper{--size:16px;height:var(--size);width:var(--size);position:absolute;inset:0;z-index:10}.sonner-loading-wrapper[data-visible=false]{transform-origin:center;animation:sonner-fade-out .2s ease forwards}.sonner-spinner{position:relative;top:50%;left:50%;height:var(--size);width:var(--size)}.sonner-loading-bar{animation:sonner-spin 1.2s linear infinite;background:var(--gray11);border-radius:6px;height:8%;left:-10%;position:absolute;top:-3.9%;width:24%}.sonner-loading-bar:first-child{animation-delay:-1.2s;transform:rotate(.0001deg) translate(146%)}.sonner-loading-bar:nth-child(2){animation-delay:-1.1s;transform:rotate(30deg) translate(146%)}.sonner-loading-bar:nth-child(3){animation-delay:-1s;transform:rotate(60deg) translate(146%)}.sonner-loading-bar:nth-child(4){animation-delay:-.9s;transform:rotate(90deg) translate(146%)}.sonner-loading-bar:nth-child(5){animation-delay:-.8s;transform:rotate(120deg) translate(146%)}.sonner-loading-bar:nth-child(6){animation-delay:-.7s;transform:rotate(150deg) translate(146%)}.sonner-loading-bar:nth-child(7){animation-delay:-.6s;transform:rotate(180deg) translate(146%)}.sonner-loading-bar:nth-child(8){animation-delay:-.5s;transform:rotate(210deg) translate(146%)}.sonner-loading-bar:nth-child(9){animation-delay:-.4s;transform:rotate(240deg) translate(146%)}.sonner-loading-bar:nth-child(10){animation-delay:-.3s;transform:rotate(270deg) translate(146%)}.sonner-loading-bar:nth-child(11){animation-delay:-.2s;transform:rotate(300deg) translate(146%)}.sonner-loading-bar:nth-child(12){animation-delay:-.1s;transform:rotate(330deg) translate(146%)}@keyframes sonner-fade-in{0%{opacity:0;transform:scale(.8)}100%{opacity:1;transform:scale(1)}}@keyframes sonner-fade-out{0%{opacity:1;transform:scale(1)}100%{opacity:0;transform:scale(.8)}}@keyframes sonner-spin{0%{opacity:1}100%{opacity:.15}}@media (prefers-reduced-motion){.sonner-loading-bar,[data-sonner-toast],[data-sonner-toast]>*{transition:none!important;animation:none!important}}.sonner-loader{position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);transform-origin:center;transition:opacity .2s,transform .2s}.sonner-loader[data-visible=false]{opacity:0;transform:scale(.8) translate(-50%,-50%)}");
function mg(e) {
	return e.label !== void 0;
}
var hg = 3, gg = "24px", _g = "16px", vg = 4e3, yg = 356, bg = 14, xg = 45, Sg = 200;
function Cg(...e) {
	return e.filter(Boolean).join(" ");
}
function wg(e) {
	let [t, n] = e.split("-"), r = [];
	return t && r.push(t), n && r.push(n), r;
}
var Tg = (e) => {
	let { invert: t, toast: n, unstyled: r, interacting: a, setHeights: o, visibleToasts: s, heights: c, index: l, toasts: u, expanded: d, removeToast: f, defaultRichColors: p, closeButton: m, style: h, cancelButtonStyle: g, actionButtonStyle: _, className: v = "", descriptionClassName: y = "", duration: b, position: x, gap: S, expandByDefault: C, classNames: w, icons: T, closeButtonAriaLabel: E = "Close toast" } = e, [D, O] = i.default.useState(null), [k, A] = i.default.useState(null), [j, M] = i.default.useState(!1), [N, ee] = i.default.useState(!1), [te, P] = i.default.useState(!1), [F, ne] = i.default.useState(!1), [I, re] = i.default.useState(!1), [L, R] = i.default.useState(0), [ie, ae] = i.default.useState(0), z = i.default.useRef(n.duration || b || vg), B = i.default.useRef(null), oe = i.default.useRef(null), se = l === 0, ce = l + 1 <= s, le = n.type, V = n.dismissible !== !1, ue = n.className || "", de = n.descriptionClassName || "", fe = i.default.useMemo(() => c.findIndex((e) => e.toastId === n.id) || 0, [c, n.id]), pe = i.default.useMemo(() => n.closeButton ?? m, [n.closeButton, m]), me = i.default.useMemo(() => n.duration || b || vg, [n.duration, b]), he = i.default.useRef(0), ge = i.default.useRef(0), _e = i.default.useRef(0), ve = i.default.useRef(null), [ye, be] = x.split("-"), xe = i.default.useMemo(() => c.reduce((e, t, n) => n >= fe ? e : e + t.height, 0), [c, fe]), Se = cg(), Ce = n.invert || t, H = le === "loading";
	ge.current = i.default.useMemo(() => fe * S + xe, [fe, xe]), i.default.useEffect(() => {
		z.current = me;
	}, [me]), i.default.useEffect(() => {
		M(!0);
	}, []), i.default.useEffect(() => {
		let e = oe.current;
		if (e) {
			let t = e.getBoundingClientRect().height;
			return ae(t), o((e) => [{
				toastId: n.id,
				height: t,
				position: n.position
			}, ...e]), () => o((e) => e.filter((e) => e.toastId !== n.id));
		}
	}, [o, n.id]), i.default.useLayoutEffect(() => {
		if (!j) return;
		let e = oe.current, t = e.style.height;
		e.style.height = "auto";
		let r = e.getBoundingClientRect().height;
		e.style.height = t, ae(r), o((e) => e.find((e) => e.toastId === n.id) ? e.map((e) => e.toastId === n.id ? {
			...e,
			height: r
		} : e) : [{
			toastId: n.id,
			height: r,
			position: n.position
		}, ...e]);
	}, [
		j,
		n.title,
		n.description,
		o,
		n.id,
		n.jsx,
		n.action,
		n.cancel
	]);
	let we = i.default.useCallback(() => {
		ee(!0), R(ge.current), o((e) => e.filter((e) => e.toastId !== n.id)), setTimeout(() => {
			f(n);
		}, Sg);
	}, [
		n,
		f,
		o,
		ge
	]);
	i.default.useEffect(() => {
		if (n.promise && le === "loading" || n.duration === Infinity || n.type === "loading") return;
		let e;
		return d || a || Se ? (() => {
			if (_e.current < he.current) {
				let e = (/* @__PURE__ */ new Date()).getTime() - he.current;
				z.current -= e;
			}
			_e.current = (/* @__PURE__ */ new Date()).getTime();
		})() : z.current !== Infinity && (he.current = (/* @__PURE__ */ new Date()).getTime(), e = setTimeout(() => {
			n.onAutoClose == null || n.onAutoClose.call(n, n), we();
		}, z.current)), () => clearTimeout(e);
	}, [
		d,
		a,
		n,
		le,
		Se,
		we
	]), i.default.useEffect(() => {
		n.delete && (we(), n.onDismiss == null || n.onDismiss.call(n, n));
	}, [we, n.delete]);
	function Te() {
		return T?.loading ? /*#__PURE__*/ i.default.createElement("div", {
			className: Cg(w?.loader, n?.classNames?.loader, "sonner-loader"),
			"data-visible": le === "loading"
		}, T.loading) : /*#__PURE__*/ i.default.createElement(ng, {
			className: Cg(w?.loader, n?.classNames?.loader),
			visible: le === "loading"
		});
	}
	let Ee = n.icon || T?.[le] || eg(le);
	return /*#__PURE__*/ i.default.createElement("li", {
		tabIndex: 0,
		ref: oe,
		className: Cg(v, ue, w?.toast, n?.classNames?.toast, w?.default, w?.[le], n?.classNames?.[le]),
		"data-sonner-toast": "",
		"data-rich-colors": n.richColors ?? p,
		"data-styled": !(n.jsx || n.unstyled || r),
		"data-mounted": j,
		"data-promise": !!n.promise,
		"data-swiped": I,
		"data-removed": N,
		"data-visible": ce,
		"data-y-position": ye,
		"data-x-position": be,
		"data-index": l,
		"data-front": se,
		"data-swiping": te,
		"data-dismissible": V,
		"data-type": le,
		"data-invert": Ce,
		"data-swipe-out": F,
		"data-swipe-direction": k,
		"data-expanded": !!(d || C && j),
		"data-testid": n.testId,
		style: {
			"--index": l,
			"--toasts-before": l,
			"--z-index": u.length - l,
			"--offset": `${N ? L : ge.current}px`,
			"--initial-height": C ? "auto" : `${ie}px`,
			...h,
			...n.style
		},
		onDragEnd: () => {
			P(!1), O(null), ve.current = null;
		},
		onPointerDown: (e) => {
			e.button !== 2 && (H || !V || (B.current = /* @__PURE__ */ new Date(), R(ge.current), e.target.setPointerCapture(e.pointerId), e.target.tagName !== "BUTTON" && (P(!0), ve.current = {
				x: e.clientX,
				y: e.clientY
			})));
		},
		onPointerUp: () => {
			if (F || !V) return;
			ve.current = null;
			let e = Number(oe.current?.style.getPropertyValue("--swipe-amount-x").replace("px", "") || 0), t = Number(oe.current?.style.getPropertyValue("--swipe-amount-y").replace("px", "") || 0), r = (/* @__PURE__ */ new Date()).getTime() - B.current?.getTime(), i = D === "x" ? e : t, a = Math.abs(i) / r;
			if (Math.abs(i) >= xg || a > .11) {
				R(ge.current), n.onDismiss == null || n.onDismiss.call(n, n), A(D === "x" ? e > 0 ? "right" : "left" : t > 0 ? "down" : "up"), we(), ne(!0);
				return;
			} else {
				var o, s;
				(o = oe.current) == null || o.style.setProperty("--swipe-amount-x", "0px"), (s = oe.current) == null || s.style.setProperty("--swipe-amount-y", "0px");
			}
			re(!1), P(!1), O(null);
		},
		onPointerMove: (t) => {
			var n, r;
			if (!ve.current || !V || window.getSelection()?.toString().length > 0) return;
			let i = t.clientY - ve.current.y, a = t.clientX - ve.current.x, o = e.swipeDirections ?? wg(x);
			!D && (Math.abs(a) > 1 || Math.abs(i) > 1) && O(Math.abs(a) > Math.abs(i) ? "x" : "y");
			let s = {
				x: 0,
				y: 0
			}, c = (e) => 1 / (1.5 + Math.abs(e) / 20);
			if (D === "y") {
				if (o.includes("top") || o.includes("bottom")) if (o.includes("top") && i < 0 || o.includes("bottom") && i > 0) s.y = i;
				else {
					let e = i * c(i);
					s.y = Math.abs(e) < Math.abs(i) ? e : i;
				}
			} else if (D === "x" && (o.includes("left") || o.includes("right"))) if (o.includes("left") && a < 0 || o.includes("right") && a > 0) s.x = a;
			else {
				let e = a * c(a);
				s.x = Math.abs(e) < Math.abs(a) ? e : a;
			}
			(Math.abs(s.x) > 0 || Math.abs(s.y) > 0) && re(!0), (n = oe.current) == null || n.style.setProperty("--swipe-amount-x", `${s.x}px`), (r = oe.current) == null || r.style.setProperty("--swipe-amount-y", `${s.y}px`);
		}
	}, pe && !n.jsx && le !== "loading" ? /*#__PURE__*/ i.default.createElement("button", {
		"aria-label": E,
		"data-disabled": H,
		"data-close-button": !0,
		onClick: H || !V ? () => {} : () => {
			we(), n.onDismiss == null || n.onDismiss.call(n, n);
		},
		className: Cg(w?.closeButton, n?.classNames?.closeButton)
	}, T?.close ?? sg) : null, (le || n.icon || n.promise) && n.icon !== null && (T?.[le] !== null || n.icon) ? /*#__PURE__*/ i.default.createElement("div", {
		"data-icon": "",
		className: Cg(w?.icon, n?.classNames?.icon)
	}, n.promise || n.type === "loading" && !n.icon ? n.icon || Te() : null, n.type === "loading" ? null : Ee) : null, /*#__PURE__*/ i.default.createElement("div", {
		"data-content": "",
		className: Cg(w?.content, n?.classNames?.content)
	}, /*#__PURE__*/ i.default.createElement("div", {
		"data-title": "",
		className: Cg(w?.title, n?.classNames?.title)
	}, n.jsx ? n.jsx : typeof n.title == "function" ? n.title() : n.title), n.description ? /*#__PURE__*/ i.default.createElement("div", {
		"data-description": "",
		className: Cg(y, de, w?.description, n?.classNames?.description)
	}, typeof n.description == "function" ? n.description() : n.description) : null), /*#__PURE__*/ i.default.isValidElement(n.cancel) ? n.cancel : n.cancel && mg(n.cancel) ? /*#__PURE__*/ i.default.createElement("button", {
		"data-button": !0,
		"data-cancel": !0,
		style: n.cancelButtonStyle || g,
		onClick: (e) => {
			mg(n.cancel) && V && (n.cancel.onClick == null || n.cancel.onClick.call(n.cancel, e), we());
		},
		className: Cg(w?.cancelButton, n?.classNames?.cancelButton)
	}, n.cancel.label) : null, /*#__PURE__*/ i.default.isValidElement(n.action) ? n.action : n.action && mg(n.action) ? /*#__PURE__*/ i.default.createElement("button", {
		"data-button": !0,
		"data-action": !0,
		style: n.actionButtonStyle || _,
		onClick: (e) => {
			mg(n.action) && (n.action.onClick == null || n.action.onClick.call(n.action, e), !e.defaultPrevented && we());
		},
		className: Cg(w?.actionButton, n?.classNames?.actionButton)
	}, n.action.label) : null);
};
function Eg() {
	if (typeof window > "u" || typeof document > "u") return "ltr";
	let e = document.documentElement.getAttribute("dir");
	return e === "auto" || !e ? window.getComputedStyle(document.documentElement).direction : e;
}
function Dg(e, t) {
	let n = {};
	return [e, t].forEach((e, t) => {
		let r = t === 1, i = r ? "--mobile-offset" : "--offset", a = r ? _g : gg;
		function o(e) {
			[
				"top",
				"right",
				"bottom",
				"left"
			].forEach((t) => {
				n[`${i}-${t}`] = typeof e == "number" ? `${e}px` : e;
			});
		}
		typeof e == "number" || typeof e == "string" ? o(e) : typeof e == "object" ? [
			"top",
			"right",
			"bottom",
			"left"
		].forEach((t) => {
			e[t] === void 0 ? n[`${i}-${t}`] = a : n[`${i}-${t}`] = typeof e[t] == "number" ? `${e[t]}px` : e[t];
		}) : o(a);
	}), n;
}
var Og = /*#__PURE__*/ i.default.forwardRef(function(e, t) {
	let { id: n, invert: r, position: a = "bottom-right", hotkey: o = ["altKey", "KeyT"], expand: s, closeButton: c, className: l, offset: u, mobileOffset: d, theme: f = "light", richColors: p, duration: m, style: h, visibleToasts: g = hg, toastOptions: v, dir: y = Eg(), gap: b = bg, icons: x, containerAriaLabel: S = "Notifications" } = e, [C, w] = i.default.useState([]), T = i.default.useMemo(() => n ? C.filter((e) => e.toasterId === n) : C.filter((e) => !e.toasterId), [C, n]), E = i.default.useMemo(() => Array.from(new Set([a].concat(T.filter((e) => e.position).map((e) => e.position)))), [T, a]), [D, O] = i.default.useState([]), [k, A] = i.default.useState(!1), [j, M] = i.default.useState(!1), [N, ee] = i.default.useState(f === "system" ? typeof window < "u" && window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light" : f), te = i.default.useRef(null), P = o.join("+").replace(/Key/g, "").replace(/Digit/g, ""), F = i.default.useRef(null), ne = i.default.useRef(!1), I = i.default.useCallback((e) => {
		w((t) => (t.find((t) => t.id === e.id)?.delete || ug.dismiss(e.id), t.filter(({ id: t }) => t !== e.id)));
	}, []);
	return i.default.useEffect(() => ug.subscribe((e) => {
		if (e.dismiss) {
			requestAnimationFrame(() => {
				w((t) => t.map((t) => t.id === e.id ? {
					...t,
					delete: !0
				} : t));
			});
			return;
		}
		setTimeout(() => {
			_.default.flushSync(() => {
				w((t) => {
					let n = t.findIndex((t) => t.id === e.id);
					return n === -1 ? [e, ...t] : [
						...t.slice(0, n),
						{
							...t[n],
							...e
						},
						...t.slice(n + 1)
					];
				});
			});
		});
	}), [C]), i.default.useEffect(() => {
		if (f !== "system") {
			ee(f);
			return;
		}
		if (f === "system" && (window.matchMedia && window.matchMedia("(prefers-color-scheme: dark)").matches ? ee("dark") : ee("light")), typeof window > "u") return;
		let e = window.matchMedia("(prefers-color-scheme: dark)");
		try {
			e.addEventListener("change", ({ matches: e }) => {
				ee(e ? "dark" : "light");
			});
		} catch {
			e.addListener(({ matches: e }) => {
				try {
					ee(e ? "dark" : "light");
				} catch (e) {
					console.error(e);
				}
			});
		}
	}, [f]), i.default.useEffect(() => {
		C.length <= 1 && A(!1);
	}, [C]), i.default.useEffect(() => {
		let e = (e) => {
			if (o.every((t) => e[t] || e.code === t)) {
				var t;
				A(!0), (t = te.current) == null || t.focus();
			}
			e.code === "Escape" && (document.activeElement === te.current || te.current?.contains(document.activeElement)) && A(!1);
		};
		return document.addEventListener("keydown", e), () => document.removeEventListener("keydown", e);
	}, [o]), i.default.useEffect(() => {
		if (te.current) return () => {
			F.current && (F.current.focus({ preventScroll: !0 }), F.current = null, ne.current = !1);
		};
	}, [te.current]), /*#__PURE__*/ i.default.createElement("section", {
		ref: t,
		"aria-label": `${S} ${P}`,
		tabIndex: -1,
		"aria-live": "polite",
		"aria-relevant": "additions text",
		"aria-atomic": "false",
		suppressHydrationWarning: !0
	}, E.map((t, n) => {
		let [a, o] = t.split("-");
		return T.length ? /*#__PURE__*/ i.default.createElement("ol", {
			key: t,
			dir: y === "auto" ? Eg() : y,
			tabIndex: -1,
			ref: te,
			className: l,
			"data-sonner-toaster": !0,
			"data-sonner-theme": N,
			"data-y-position": a,
			"data-x-position": o,
			style: {
				"--front-toast-height": `${D[0]?.height || 0}px`,
				"--width": `${yg}px`,
				"--gap": `${b}px`,
				...h,
				...Dg(u, d)
			},
			onBlur: (e) => {
				ne.current && !e.currentTarget.contains(e.relatedTarget) && (ne.current = !1, F.current &&= (F.current.focus({ preventScroll: !0 }), null));
			},
			onFocus: (e) => {
				e.target instanceof HTMLElement && e.target.dataset.dismissible === "false" || ne.current || (ne.current = !0, F.current = e.relatedTarget);
			},
			onMouseEnter: () => A(!0),
			onMouseMove: () => A(!0),
			onMouseLeave: () => {
				j || A(!1);
			},
			onDragEnd: () => A(!1),
			onPointerDown: (e) => {
				e.target instanceof HTMLElement && e.target.dataset.dismissible === "false" || M(!0);
			},
			onPointerUp: () => M(!1)
		}, T.filter((e) => !e.position && n === 0 || e.position === t).map((n, a) => /*#__PURE__*/ i.default.createElement(Tg, {
			key: n.id,
			icons: x,
			index: a,
			toast: n,
			defaultRichColors: p,
			duration: v?.duration ?? m,
			className: v?.className,
			descriptionClassName: v?.descriptionClassName,
			invert: r,
			visibleToasts: g,
			closeButton: v?.closeButton ?? c,
			interacting: j,
			position: t,
			style: v?.style,
			unstyled: v?.unstyled,
			classNames: v?.classNames,
			cancelButtonStyle: v?.cancelButtonStyle,
			actionButtonStyle: v?.actionButtonStyle,
			closeButtonAriaLabel: v?.closeButtonAriaLabel,
			removeToast: I,
			toasts: T.filter((e) => e.position == n.position),
			heights: D.filter((e) => e.position == n.position),
			setHeights: O,
			expandByDefault: s,
			gap: b,
			expanded: k,
			swipeDirections: e.swipeDirections
		}))) : null;
	}));
});
//#endregion
//#region src/lib/projects.ts
function kg(e) {
	return e.title?.trim() || `Map #${e.id}`;
}
function Ag(e, t) {
	let n = (e) => t[e.id]?.lastOpenedAt ?? t[e.id]?.updatedAt ?? 0;
	return e.filter((e) => n(e) > 0).sort((e, t) => n(t) - n(e));
}
function jg(e, t) {
	let n = t.trim().toLowerCase();
	if (!n) return e;
	let r = n.replace(/^#(?=\d)/, "");
	return e.filter((e) => kg(e).toLowerCase().includes(n) || String(e.id).includes(r));
}
var Mg = (e) => Date.UTC(e.getFullYear(), e.getMonth(), e.getDate()) / 864e5;
function Ng(e, t = /* @__PURE__ */ new Date()) {
	let n = new Date(t.getFullYear(), t.getMonth(), 0);
	n.setDate(Math.min(t.getDate(), n.getDate()));
	let r = e.getFullYear() !== t.getFullYear();
	if (r || Mg(e) < Mg(n)) return "Updated " + e.toLocaleDateString("en-US", {
		month: "long",
		day: "numeric",
		...r ? { year: "numeric" } : {}
	});
	let i = (e, t) => `Updated ${e} ${t}${e === 1 ? "" : "s"} ago`, a = Mg(t) - Mg(e);
	if (a >= 7) return i(Math.floor(a / 7), "week");
	if (a > 0) return i(a, "day");
	let o = Math.floor((t.getTime() - e.getTime()) / 6e4);
	return o >= 60 ? i(Math.floor(o / 60), "hour") : o > 0 ? i(o, "minute") : "Updated just now";
}
function Pg(e) {
	return `[mapsvg id="${e}"]`;
}
async function Fg(e) {
	let t = Pg(e);
	try {
		await navigator.clipboard.writeText(t);
	} catch {
		let e = document.createElement("textarea");
		e.value = t, e.readOnly = !0, e.style.cssText = "position:fixed;left:-9999px", document.body.appendChild(e);
		try {
			if (e.select(), !document.execCommand("copy")) throw Error();
		} catch {
			pg.error("Could not copy shortcode");
			return;
		} finally {
			e.remove();
		}
	}
	pg.success("Shortcode copied");
}
//#endregion
//#region src/components/useProjectDialog.tsx
function Ig({ onRenameMap: e, onDeleteMap: t }) {
	let [n, r] = (0, i.useState)(null), [a, o] = (0, i.useState)(""), [s, c] = (0, i.useState)(!1), [l, u] = (0, i.useState)("");
	function d(e, t) {
		r({
			kind: e,
			map: t
		}), o(kg(t)), u("");
	}
	let f = n?.kind === "delete";
	async function p() {
		if (!(!n || s)) {
			c(!0);
			try {
				f ? await t(n.map.id) : await e(n.map.id, a.trim()), r(null);
			} catch (e) {
				u(e instanceof Error ? e.message : "Could not update the map. Please retry.");
			} finally {
				c(!1);
			}
		}
	}
	return {
		open: d,
		dialog: n && /* @__PURE__ */ (0, v.jsx)(nf, {
			open: !0,
			onOpenChange: (e) => {
				!e && !s && r(null);
			},
			children: /* @__PURE__ */ (0, v.jsxs)(cf, {
				className: "sm:max-w-sm",
				children: [/* @__PURE__ */ (0, v.jsxs)(lf, { children: [/* @__PURE__ */ (0, v.jsx)(df, { children: f ? "Delete map?" : "Rename map" }), /* @__PURE__ */ (0, v.jsx)(ff, {
					className: "wrap-anywhere",
					children: f ? `Delete “${kg(n.map)}” (#${n.map.id})?` : `Enter a new name for map #${n.map.id}.`
				})] }), /* @__PURE__ */ (0, v.jsxs)("form", {
					className: "flex flex-col gap-4",
					onSubmit: (e) => {
						e.preventDefault(), p();
					},
					children: [
						!f && /* @__PURE__ */ (0, v.jsx)(Qh, {
							"aria-label": "Map name",
							value: a,
							onChange: (e) => o(e.target.value),
							onFocus: (e) => e.currentTarget.select(),
							disabled: s
						}),
						l && /* @__PURE__ */ (0, v.jsx)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: l
						}),
						/* @__PURE__ */ (0, v.jsxs)(uf, { children: [/* @__PURE__ */ (0, v.jsx)(md, {
							type: "button",
							variant: "outline",
							disabled: s,
							onClick: () => r(null),
							children: "Cancel"
						}), /* @__PURE__ */ (0, v.jsx)(md, {
							type: "submit",
							variant: f ? "destructive" : "default",
							disabled: s || !f && (!a.trim() || a.trim() === kg(n.map)),
							children: f ? "Delete" : "Rename"
						})] })
					]
				})]
			})
		})
	};
}
//#endregion
//#region src/components/ui/textarea.tsx
function Lg({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("textarea", {
		"data-slot": "textarea",
		className: Z("flex field-sizing-content min-h-14 w-full rounded-[5px] border border-input bg-background px-2 py-1.5 text-xs transition-[color,box-shadow] outline-none placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40", e),
		...t
	});
}
//#endregion
//#region src/components/ui/input-group.tsx
function Rg({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "input-group",
		role: "group",
		className: Z("group/input-group relative flex w-full items-center rounded-md border border-input shadow-xs transition-[color,box-shadow] outline-none dark:bg-input/30", "h-7 min-w-0 has-[>textarea]:h-auto", "has-[>[data-align=inline-start]]:[&>input]:pl-2", "has-[>[data-align=inline-end]]:[&>input]:pr-2", "has-[>[data-align=block-start]]:h-auto has-[>[data-align=block-start]]:flex-col has-[>[data-align=block-start]]:[&>input]:pb-3", "has-[>[data-align=block-end]]:h-auto has-[>[data-align=block-end]]:flex-col has-[>[data-align=block-end]]:[&>input]:pt-3", "has-[[data-slot=input-group-control]:focus-visible]:border-ring has-[[data-slot=input-group-control]:focus-visible]:ring-[3px] has-[[data-slot=input-group-control]:focus-visible]:ring-ring/50", "has-[[data-slot][aria-invalid=true]]:border-destructive has-[[data-slot][aria-invalid=true]]:ring-destructive/20 dark:has-[[data-slot][aria-invalid=true]]:ring-destructive/40", e),
		...t
	});
}
var zg = l("flex h-auto cursor-text items-center justify-center gap-1.5 py-1 text-xs font-medium text-muted-foreground select-none group-data-[disabled=true]/input-group:opacity-50 [&>kbd]:rounded-[calc(var(--radius)-5px)] [&>svg:not([class*='size-'])]:size-4", {
	variants: { align: {
		"inline-start": "order-first pl-3 has-[>button]:ml-[-0.45rem] has-[>kbd]:ml-[-0.35rem]",
		"inline-end": "order-last pr-3 has-[>button]:mr-[-0.45rem] has-[>kbd]:mr-[-0.35rem]",
		"block-start": "order-first w-full justify-start px-3 pt-3 group-has-[>input]/input-group:pt-2.5 [.border-b]:pb-3",
		"block-end": "order-last w-full justify-start px-3 pb-3 group-has-[>input]/input-group:pb-2.5 [.border-t]:pt-3"
	} },
	defaultVariants: { align: "inline-start" }
});
function Bg({ className: e, align: t = "inline-start", ...n }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		role: "group",
		"data-slot": "input-group-addon",
		"data-align": t,
		className: Z(zg({ align: t }), e),
		onClick: (e) => {
			e.target.closest("button") || e.currentTarget.parentElement?.querySelector("input")?.focus();
		},
		...n
	});
}
var Vg = l("flex items-center gap-1.5 text-xs shadow-none", {
	variants: { size: {
		xs: "h-6 gap-1 rounded-[calc(var(--radius)-5px)] px-2 has-[>svg]:px-2 [&>svg:not([class*='size-'])]:size-3.5",
		sm: "h-8 gap-1.5 rounded-md px-2.5 has-[>svg]:px-2.5",
		"icon-xs": "size-6 rounded-[calc(var(--radius)-5px)] p-0 has-[>svg]:p-0",
		"icon-sm": "size-8 p-0 has-[>svg]:p-0"
	} },
	defaultVariants: { size: "xs" }
});
function Hg({ className: e, type: t = "button", variant: n = "ghost", size: r = "xs", ...i }) {
	return /* @__PURE__ */ (0, v.jsx)(md, {
		type: t,
		"data-size": r,
		variant: n,
		className: Z(Vg({ size: r }), e),
		...i
	});
}
function Ug({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("span", {
		className: Z("flex items-center gap-1.5 text-xs text-muted-foreground [&_svg]:pointer-events-none [&_svg:not([class*='size-'])]:size-4", e),
		...t
	});
}
function Wg({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Qh, {
		"data-slot": "input-group-control",
		className: Z("flex-1 rounded-none border-0 bg-transparent shadow-none focus-visible:ring-0 dark:bg-transparent", e),
		...t
	});
}
function Gg({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Lg, {
		"data-slot": "input-group-control",
		className: Z("flex-1 resize-none rounded-none border-0 bg-transparent py-3 shadow-none focus-visible:ring-0 dark:bg-transparent", e),
		...t
	});
}
//#endregion
//#region src/lib/project-previews.ts
var Kg = new xm("mapsvg-project-thumbnails-v1"), qg = 10 * 6e4;
function Jg(e, t, n = !0) {
	return !e.previewKey || t?.key === e.previewKey ? Infinity : !t && n || !e.previewKey.startsWith("draft:") ? 0 : (Date.parse(e.updatedAt ?? "") || 0) + qg;
}
var Yg = async (...e) => (await import("./project-capture-BIKdwIlv.js")).captureProject(...e), Xg = class {
	scope;
	render;
	images = /* @__PURE__ */ new Map();
	listeners = /* @__PURE__ */ new Set();
	projects = /* @__PURE__ */ new Map();
	pending = /* @__PURE__ */ new Set();
	requested = /* @__PURE__ */ new Set();
	active;
	timer;
	ready = !1;
	listOpen = !1;
	constructor(e, t = Yg) {
		this.scope = e, this.render = t;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	url = (e) => this.images.get(e)?.url;
	notify() {
		for (let e of this.listeners) e();
	}
	start() {
		let e = !1;
		return Kg.read(this.scope).then((t) => {
			if (!e) {
				for (let { key: e, value: n } of t) {
					let t = Number(e.slice(this.scope.length + 1).split(":")[0]);
					if (this.projects.has(t)) try {
						let e = JSON.parse(n);
						/^data:image\/(png|webp);base64,/.test(e.url) && this.images.set(t, e);
					} catch {}
				}
				this.notify();
			}
		}).catch(() => {}).finally(() => {
			e || (this.ready = !0, this.run());
		}), () => {
			e = !0, this.ready = !1, clearTimeout(this.timer), this.active?.controller.abort();
		};
	}
	sync(e, t) {
		let n = this.projects;
		this.projects = new Map(e.map((e) => [e.id, e]));
		for (let e of n.keys()) this.projects.has(e) || (this.pending.delete(e), this.requested.delete(e), this.images.delete(e), Kg.update(`${this.scope}:${e}`, (e) => e.clear()).catch(() => {}));
		let r = [];
		for (let i of e) {
			let e = n.get(i.id);
			e && i.previewKey !== e.previewKey ? r.push(i.id) : t && (!this.listOpen || !e) && this.pending.add(i.id);
		}
		r.length && (this.pending = /* @__PURE__ */ new Set([...r, ...this.pending])), this.listOpen = t;
		let i = this.active?.map;
		i && this.projects.get(i.id)?.previewKey !== i.previewKey && this.active?.controller.abort(), this.run();
	}
	request(e) {
		e !== this.active?.map.id && (this.requested.add(e), this.pending = /* @__PURE__ */ new Set([e, ...this.pending]), this.run());
	}
	run() {
		if (!this.ready || this.active) return;
		clearTimeout(this.timer);
		let e = Infinity, t = Date.now();
		for (let n of this.pending) {
			let r = this.projects.get(n), i = this.images.get(n), a = this.requested.delete(n), o = r ? Jg(r, i, this.listOpen || a) : Infinity;
			if (!r || o === Infinity) {
				this.pending.delete(n);
				continue;
			}
			if (o > t) {
				e = Math.min(e, o);
				continue;
			}
			this.pending.delete(n);
			let s = new AbortController();
			this.active = {
				map: r,
				controller: s
			}, this.render(r, i, s.signal).then((e) => {
				if (s.signal.aborted || this.projects.get(n)?.previewKey !== e.key) return;
				this.images.set(n, e), this.notify();
				let t = `${this.scope}:${n}`;
				Kg.update(t, (n) => n.set(t + ":image", JSON.stringify(e))).catch(() => {});
			}).catch((e) => {
				s.signal.aborted || console.warn(`Could not capture Map #${n}`, e);
			}).finally(() => {
				this.active = void 0, this.run();
			});
			return;
		}
		e !== Infinity && (this.timer = setTimeout(() => this.run(), Math.min(e - t, qg)));
	}
}, Zg = (0, i.createContext)(null);
function Qg(e, t) {
	let [n] = (0, i.useState)(() => {
		let e = Sm();
		return new Xg(`${e.apiUrl}:${e.user.id}`);
	});
	return (0, i.useEffect)(() => n.start(), [n]), (0, i.useEffect)(() => n.sync(e, t), [
		e,
		t,
		n
	]), n;
}
var $g = () => () => {};
function e_(e, t = !1) {
	let n = (0, i.useContext)(Zg);
	return (0, i.useEffect)(() => {
		t && n?.request(e);
	}, [
		e,
		t,
		n
	]), (0, i.useSyncExternalStore)(n?.subscribe ?? $g, () => n?.url(e));
}
//#endregion
//#region src/components/Projects.tsx
function t_({ label: e, children: t }) {
	return /* @__PURE__ */ (0, v.jsxs)(vm, {
		delayDuration: 350,
		children: [/* @__PURE__ */ (0, v.jsx)(ym, {
			asChild: !0,
			children: t
		}), /* @__PURE__ */ (0, v.jsx)(bm, {
			sideOffset: 5,
			children: e
		})]
	});
}
function n_({ map: e, large: t = !1 }) {
	let n = e_(e.id, t);
	return /* @__PURE__ */ (0, v.jsx)("span", {
		className: Z("grid shrink-0 place-items-center overflow-hidden rounded-md border bg-muted/40", t ? "aspect-square w-full" : "size-[100px]"),
		children: n ? /* @__PURE__ */ (0, v.jsx)("img", {
			src: n,
			alt: "",
			className: "size-full object-contain object-center"
		}) : /* @__PURE__ */ (0, v.jsx)(zd, {
			"aria-hidden": !0,
			className: "size-6 text-muted-foreground/40"
		})
	});
}
function r_({ map: e, large: t = !1 }) {
	let n = e.updatedAt ? new Date(e.updatedAt) : null;
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "flex min-w-0 flex-col gap-1 items-start",
		children: [/* @__PURE__ */ (0, v.jsx)(t_, {
			label: "Copy shortcode",
			children: /* @__PURE__ */ (0, v.jsxs)(md, {
				type: "button",
				size: "sm",
				variant: t ? "secondary" : "ghost",
				"aria-label": "Copy shortcode",
				className: Z("relative z-10 text-muted-foreground", t ? "w-full justify-between" : "-ml-2"),
				onClick: () => void Fg(e.id),
				children: [/* @__PURE__ */ (0, v.jsx)("code", {
					className: "text-xs font-normal",
					children: Pg(e.id)
				}), /* @__PURE__ */ (0, v.jsx)(Ad, { className: "size-3.5" })]
			})
		}), n && Number.isFinite(n.getTime()) ? /* @__PURE__ */ (0, v.jsx)("time", {
			className: "text-xs text-muted-foreground",
			dateTime: e.updatedAt ?? void 0,
			children: Ng(n)
		}) : null]
	});
}
function i_({ maps: e, onCreate: t, ...n }) {
	let [r, a] = (0, i.useState)(""), o = jg(e, r), { open: s, dialog: c } = Ig(n);
	return /* @__PURE__ */ (0, v.jsxs)("section", {
		"aria-label": "Projects",
		className: "@container/projects flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, v.jsxs)("div", {
				className: "mx-auto flex w-full max-w-5xl flex-wrap items-center gap-3 px-4 py-5 @lg/projects:px-8",
				children: [
					/* @__PURE__ */ (0, v.jsx)("h1", {
						className: "text-xl font-semibold tracking-tight",
						children: "Projects"
					}),
					/* @__PURE__ */ (0, v.jsx)(t_, {
						label: "Create a new map",
						children: /* @__PURE__ */ (0, v.jsxs)(md, {
							onClick: t,
							children: [/* @__PURE__ */ (0, v.jsx)(Wd, {}), "Create"]
						})
					}),
					/* @__PURE__ */ (0, v.jsxs)(Rg, {
						className: "ml-auto w-56 max-w-full",
						children: [/* @__PURE__ */ (0, v.jsx)(Wg, {
							type: "search",
							"aria-label": "Search maps",
							placeholder: "Search by name or ID",
							value: r,
							onChange: (e) => a(e.target.value)
						}), /* @__PURE__ */ (0, v.jsx)(Bg, { children: /* @__PURE__ */ (0, v.jsx)(Gd, {}) })]
					})
				]
			}),
			/* @__PURE__ */ (0, v.jsxs)("div", {
				className: "min-h-0 flex-1 overflow-y-auto",
				children: [/* @__PURE__ */ (0, v.jsx)("ul", {
					"aria-label": "Saved maps",
					className: "mx-auto w-full max-w-5xl px-4 pb-5 @lg/projects:px-8",
					children: o.map((e) => {
						let t = kg(e), r = n.duplicatingMapId === e.id;
						return /* @__PURE__ */ (0, v.jsxs)("li", {
							className: "relative grid grid-cols-[auto_1fr] items-center gap-x-4 gap-y-1 border-t py-3 hover:bg-muted/40 @md/projects:grid-cols-[auto_1fr_auto]",
							children: [
								/* @__PURE__ */ (0, v.jsx)("div", {
									className: "row-span-2 @md/projects:row-span-1",
									children: /* @__PURE__ */ (0, v.jsx)(n_, { map: e })
								}),
								/* @__PURE__ */ (0, v.jsxs)("div", {
									className: "min-w-0",
									children: [
										/* @__PURE__ */ (0, v.jsx)("h2", {
											className: "text-sm font-medium",
											children: /* @__PURE__ */ (0, v.jsx)(t_, {
												label: "Open in editor",
												children: /* @__PURE__ */ (0, v.jsx)("button", {
													type: "button",
													className: "text-left wrap-anywhere after:absolute after:inset-0 focus-visible:after:ring-2 focus-visible:after:ring-ring",
													"aria-label": `Open ${t} in editor`,
													onClick: () => n.onSelectMap(e.id),
													children: t
												})
											})
										}),
										/* @__PURE__ */ (0, v.jsx)(r_, { map: e }),
										n.duplicateError?.mapId === e.id && /* @__PURE__ */ (0, v.jsx)("p", {
											role: "alert",
											className: "text-xs text-destructive",
											children: n.duplicateError.message
										})
									]
								}),
								/* @__PURE__ */ (0, v.jsxs)("div", {
									className: "relative flex gap-1 text-muted-foreground",
									children: [
										/* @__PURE__ */ (0, v.jsx)(t_, {
											label: "Rename",
											children: /* @__PURE__ */ (0, v.jsx)(md, {
												variant: "ghost",
												size: "icon",
												"aria-label": "Rename",
												onClick: () => s("rename", e),
												children: /* @__PURE__ */ (0, v.jsx)(Ud, {})
											})
										}),
										/* @__PURE__ */ (0, v.jsx)(t_, {
											label: r ? "Duplicating…" : "Duplicate",
											children: /* @__PURE__ */ (0, v.jsx)(md, {
												variant: "ghost",
												size: "icon",
												"aria-label": "Duplicate",
												disabled: n.duplicatingMapId !== null,
												onClick: () => void n.onDuplicateMap(e.id, t),
												children: /* @__PURE__ */ (0, v.jsx)(kd, {})
											})
										}),
										/* @__PURE__ */ (0, v.jsx)(t_, {
											label: "Delete",
											children: /* @__PURE__ */ (0, v.jsx)(md, {
												variant: "ghost",
												size: "icon",
												"aria-label": "Delete",
												className: "hover:text-destructive",
												onClick: () => s("delete", e),
												children: /* @__PURE__ */ (0, v.jsx)(qd, {})
											})
										})
									]
								})
							]
						}, e.id);
					})
				}), !o.length && /* @__PURE__ */ (0, v.jsx)(qh, { children: /* @__PURE__ */ (0, v.jsxs)(Jh, { children: [/* @__PURE__ */ (0, v.jsx)(Yh, { children: e.length ? "No matching maps" : "No projects yet" }), /* @__PURE__ */ (0, v.jsx)(Xh, { children: e.length ? "Try another name or ID." : "Use Create to make your first map." })] }) })]
			}),
			c
		]
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/zustand@5.0.14_@types+react@19.2.17_immer@11.1.18_react@19.2.8_use-sync-external-store@1.6.0_react@19.2.8_/node_modules/zustand/esm/vanilla/shallow.mjs
var a_ = (e) => Symbol.iterator in e, o_ = (e) => "entries" in e, s_ = (e, t) => {
	let n = e instanceof Map ? e : new Map(e.entries()), r = t instanceof Map ? t : new Map(t.entries());
	if (n.size !== r.size) return !1;
	for (let [e, t] of n) if (!r.has(e) || !Object.is(t, r.get(e))) return !1;
	return !0;
}, c_ = (e, t) => {
	let n = e[Symbol.iterator](), r = t[Symbol.iterator](), i = n.next(), a = r.next();
	for (; !i.done && !a.done;) {
		if (!Object.is(i.value, a.value)) return !1;
		i = n.next(), a = r.next();
	}
	return !!i.done && !!a.done;
};
function l_(e, t) {
	return Object.is(e, t) ? !0 : typeof e != "object" || !e || typeof t != "object" || !t || Object.getPrototypeOf(e) !== Object.getPrototypeOf(t) ? !1 : a_(e) && a_(t) ? o_(e) && o_(t) ? s_(e, t) : c_(e, t) : s_({ entries: () => Object.entries(e) }, { entries: () => Object.entries(t) });
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/zustand@5.0.14_@types+react@19.2.17_immer@11.1.18_react@19.2.8_use-sync-external-store@1.6.0_react@19.2.8_/node_modules/zustand/esm/react/shallow.mjs
function u_(e) {
	let t = i.default.useRef(void 0);
	return (n) => {
		let r = e(n);
		return l_(t.current, r) ? t.current : t.current = r;
	};
}
//#endregion
//#region src/components/ui/dropdown-menu.tsx
function d_({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(Dc, {
		"data-slot": "dropdown-menu",
		...e
	});
}
function f_({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(kc, {
		"data-slot": "dropdown-menu-trigger",
		...e
	});
}
function p_({ className: e, sideOffset: t = 4, ...n }) {
	let r = tf();
	return /* @__PURE__ */ (0, v.jsx)(Ac, {
		container: r,
		children: /* @__PURE__ */ (0, v.jsx)(Mc, {
			"data-slot": "dropdown-menu-content",
			sideOffset: t,
			className: Z("z-50 max-h-(--radix-dropdown-menu-content-available-height) min-w-[8rem] origin-(--radix-dropdown-menu-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover p-1 text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", e),
			...n
		})
	});
}
function m_({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(Nc, {
		"data-slot": "dropdown-menu-group",
		...e
	});
}
function h_({ className: e, inset: t, variant: n = "default", ...r }) {
	return /* @__PURE__ */ (0, v.jsx)(Fc, {
		"data-slot": "dropdown-menu-item",
		"data-inset": t,
		"data-variant": n,
		className: Z("relative flex cursor-default items-center gap-2 rounded-sm px-2 py-1.5 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 data-[inset]:pl-8 data-[variant=destructive]:text-destructive data-[variant=destructive]:focus:bg-destructive/10 data-[variant=destructive]:focus:text-destructive dark:data-[variant=destructive]:focus:bg-destructive/20 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground data-[variant=destructive]:*:[svg]:text-destructive!", e),
		...r
	});
}
function g_({ className: e, children: t, checked: n, ...r }) {
	return /* @__PURE__ */ (0, v.jsxs)(Ic, {
		"data-slot": "dropdown-menu-checkbox-item",
		className: Z("relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		checked: n,
		...r,
		children: [/* @__PURE__ */ (0, v.jsx)("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ (0, v.jsx)(zc, { children: /* @__PURE__ */ (0, v.jsx)(Ed, { className: "size-4" }) })
		}), t]
	});
}
function __({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(Lc, {
		"data-slot": "dropdown-menu-radio-group",
		...e
	});
}
function v_({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, v.jsxs)(Rc, {
		"data-slot": "dropdown-menu-radio-item",
		className: Z("relative flex cursor-default items-center gap-2 rounded-sm py-1.5 pr-2 pl-8 text-sm outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...n,
		children: [/* @__PURE__ */ (0, v.jsx)("span", {
			className: "pointer-events-none absolute left-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ (0, v.jsx)(zc, { children: /* @__PURE__ */ (0, v.jsx)(Od, { className: "size-2 fill-current" }) })
		}), t]
	});
}
function y_({ className: e, inset: t, ...n }) {
	return /* @__PURE__ */ (0, v.jsx)(Pc, {
		"data-slot": "dropdown-menu-label",
		"data-inset": t,
		className: Z("px-2 py-1.5 text-sm font-medium data-[inset]:pl-8", e),
		...n
	});
}
function b_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Bc, {
		"data-slot": "dropdown-menu-separator",
		className: Z("-mx-1 my-1 h-px bg-border", e),
		...t
	});
}
function x_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("span", {
		"data-slot": "dropdown-menu-shortcut",
		className: Z("ml-auto text-xs tracking-widest text-muted-foreground", e),
		...t
	});
}
//#endregion
//#region src/hooks/use-mobile.ts
var S_ = 768;
function C_() {
	let [e, t] = i.useState(void 0);
	return i.useEffect(() => {
		let e = window.matchMedia(`(max-width: ${S_ - 1}px)`), n = () => {
			t(window.innerWidth < S_);
		};
		return e.addEventListener("change", n), t(window.innerWidth < S_), () => e.removeEventListener("change", n);
	}, []), !!e;
}
//#endregion
//#region src/components/ui/sheet.tsx
function w_({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(vr, {
		"data-slot": "sheet",
		...e
	});
}
function T_({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(wr, {
		"data-slot": "sheet-portal",
		...e
	});
}
function E_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Er, {
		"data-slot": "sheet-overlay",
		className: Z("fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", e),
		...t
	});
}
function D_({ className: e, children: t, side: n = "right", showCloseButton: r = !0, ...i }) {
	return /* @__PURE__ */ (0, v.jsxs)(T_, { children: [/* @__PURE__ */ (0, v.jsx)(E_, {}), /* @__PURE__ */ (0, v.jsxs)(Ar, {
		"data-slot": "sheet-content",
		className: Z("fixed z-50 flex flex-col gap-4 bg-background shadow-lg transition ease-in-out data-[state=closed]:animate-out data-[state=closed]:duration-300 data-[state=open]:animate-in data-[state=open]:duration-500", n === "right" && "inset-y-0 right-0 h-full w-3/4 border-l data-[state=closed]:slide-out-to-right data-[state=open]:slide-in-from-right sm:max-w-sm", n === "left" && "inset-y-0 left-0 h-full w-3/4 border-r data-[state=closed]:slide-out-to-left data-[state=open]:slide-in-from-left sm:max-w-sm", n === "top" && "inset-x-0 top-0 h-auto border-b data-[state=closed]:slide-out-to-top data-[state=open]:slide-in-from-top", n === "bottom" && "inset-x-0 bottom-0 h-auto border-t data-[state=closed]:slide-out-to-bottom data-[state=open]:slide-in-from-bottom", e),
		...i,
		children: [t, r && /* @__PURE__ */ (0, v.jsxs)(Lr, {
			className: "absolute top-4 right-4 rounded-xs opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:outline-hidden disabled:pointer-events-none data-[state=open]:bg-secondary",
			children: [/* @__PURE__ */ (0, v.jsx)(Yd, { className: "size-4" }), /* @__PURE__ */ (0, v.jsx)("span", {
				className: "sr-only",
				children: "Close"
			})]
		})]
	})] });
}
function O_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "sheet-header",
		className: Z("flex flex-col gap-1.5 p-4", e),
		...t
	});
}
function k_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Pr, {
		"data-slot": "sheet-title",
		className: Z("font-semibold text-foreground", e),
		...t
	});
}
function A_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Fr, {
		"data-slot": "sheet-description",
		className: Z("text-sm text-muted-foreground", e),
		...t
	});
}
//#endregion
//#region src/components/ui/skeleton.tsx
function j_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "skeleton",
		className: Z("animate-pulse rounded-md bg-accent", e),
		...t
	});
}
//#endregion
//#region src/components/ui/sidebar.tsx
var M_ = "sidebar_state", N_ = 3600 * 24 * 7, P_ = "16rem", F_ = "18rem", I_ = "3rem", L_ = "b", R_ = i.createContext(null);
function z_() {
	let e = i.useContext(R_);
	if (!e) throw Error("useSidebar must be used within a SidebarProvider.");
	return e;
}
function B_({ defaultOpen: e = !0, open: t, onOpenChange: n, className: r, style: a, children: o, ...s }) {
	let c = C_(), [l, u] = i.useState(!1), [d, f] = i.useState(e), p = t ?? d, m = i.useCallback((e) => {
		let t = typeof e == "function" ? e(p) : e;
		n ? n(t) : f(t), document.cookie = `${M_}=${t}; path=/; max-age=${N_}`;
	}, [n, p]), h = i.useCallback(() => c ? u((e) => !e) : m((e) => !e), [
		c,
		m,
		u
	]);
	i.useEffect(() => {
		let e = (e) => {
			e.key === L_ && (e.metaKey || e.ctrlKey) && (e.preventDefault(), h());
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [h]);
	let g = p ? "expanded" : "collapsed", _ = i.useMemo(() => ({
		state: g,
		open: p,
		setOpen: m,
		isMobile: c,
		openMobile: l,
		setOpenMobile: u,
		toggleSidebar: h
	}), [
		g,
		p,
		m,
		c,
		l,
		u,
		h
	]);
	return /* @__PURE__ */ (0, v.jsx)(R_.Provider, {
		value: _,
		children: /* @__PURE__ */ (0, v.jsx)(_m, {
			delayDuration: 0,
			children: /* @__PURE__ */ (0, v.jsx)("div", {
				"data-slot": "sidebar-wrapper",
				style: {
					"--sidebar-width": P_,
					"--sidebar-width-icon": I_,
					...a
				},
				className: Z("group/sidebar-wrapper flex min-h-svh w-full has-data-[variant=inset]:bg-sidebar", r),
				...s,
				children: o
			})
		})
	});
}
function V_({ side: e = "left", variant: t = "sidebar", collapsible: n = "offcanvas", responsive: r = !0, className: i, children: a, ...o }) {
	let { isMobile: s, state: c, openMobile: l, setOpenMobile: u } = z_();
	return n === "none" ? /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "sidebar",
		className: Z("flex h-full w-(--sidebar-width) flex-col bg-sidebar text-sidebar-foreground", i),
		...o,
		children: a
	}) : r && s ? /* @__PURE__ */ (0, v.jsx)(w_, {
		open: l,
		onOpenChange: u,
		...o,
		children: /* @__PURE__ */ (0, v.jsxs)(D_, {
			"data-sidebar": "sidebar",
			"data-slot": "sidebar",
			"data-mobile": "true",
			className: "w-(--sidebar-width) bg-sidebar p-0 text-sidebar-foreground [&>button]:hidden",
			style: { "--sidebar-width": F_ },
			side: e,
			children: [/* @__PURE__ */ (0, v.jsxs)(O_, {
				className: "sr-only",
				children: [/* @__PURE__ */ (0, v.jsx)(k_, { children: "Sidebar" }), /* @__PURE__ */ (0, v.jsx)(A_, { children: "Displays the mobile sidebar." })]
			}), /* @__PURE__ */ (0, v.jsx)("div", {
				className: "flex h-full w-full flex-col",
				children: a
			})]
		})
	}) : /* @__PURE__ */ (0, v.jsxs)("div", {
		className: Z("group peer text-sidebar-foreground", r ? "hidden md:block" : "block"),
		"data-state": c,
		"data-collapsible": c === "collapsed" ? n : "",
		"data-variant": t,
		"data-side": e,
		"data-slot": "sidebar",
		children: [/* @__PURE__ */ (0, v.jsx)("div", {
			"data-slot": "sidebar-gap",
			className: Z("relative w-(--sidebar-width) bg-transparent transition-[width] duration-200 ease-linear", "group-data-[collapsible=offcanvas]:w-0", "group-data-[side=right]:rotate-180", t === "floating" || t === "inset" ? "group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4)))]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon)")
		}), /* @__PURE__ */ (0, v.jsx)("div", {
			"data-slot": "sidebar-container",
			className: Z("fixed inset-y-0 z-10 h-svh w-(--sidebar-width) transition-[left,right,width] duration-200 ease-linear", r ? "hidden md:flex" : "flex", e === "left" ? "left-0 group-data-[collapsible=offcanvas]:left-[calc(var(--sidebar-width)*-1)]" : "right-0 group-data-[collapsible=offcanvas]:right-[calc(var(--sidebar-width)*-1)]", t === "floating" || t === "inset" ? "p-2 group-data-[collapsible=icon]:w-[calc(var(--sidebar-width-icon)+(--spacing(4))+2px)]" : "group-data-[collapsible=icon]:w-(--sidebar-width-icon) group-data-[side=left]:border-r group-data-[side=right]:border-l", i),
			...o,
			children: /* @__PURE__ */ (0, v.jsx)("div", {
				"data-sidebar": "sidebar",
				"data-slot": "sidebar-inner",
				className: "flex h-full w-full flex-col bg-sidebar group-data-[variant=floating]:rounded-lg group-data-[variant=floating]:border group-data-[variant=floating]:border-sidebar-border group-data-[variant=floating]:shadow-sm",
				children: a
			})
		})]
	});
}
function H_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("main", {
		"data-slot": "sidebar-inset",
		className: Z("relative flex w-full flex-1 flex-col bg-background", "md:peer-data-[variant=inset]:m-2 md:peer-data-[variant=inset]:ml-0 md:peer-data-[variant=inset]:rounded-xl md:peer-data-[variant=inset]:shadow-sm md:peer-data-[variant=inset]:peer-data-[state=collapsed]:ml-2", e),
		...t
	});
}
function U_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Qh, {
		"data-slot": "sidebar-input",
		"data-sidebar": "input",
		className: Z("h-7 w-full bg-background shadow-none", e),
		...t
	});
}
function W_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "sidebar-header",
		"data-sidebar": "header",
		className: Z("flex flex-col gap-2 p-2", e),
		...t
	});
}
function G_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "sidebar-footer",
		"data-sidebar": "footer",
		className: Z("flex flex-col gap-2 p-2", e),
		...t
	});
}
function K_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "sidebar-content",
		"data-sidebar": "content",
		className: Z("flex min-h-0 flex-1 flex-col gap-2 overflow-auto group-data-[collapsible=icon]:overflow-hidden", e),
		...t
	});
}
function q_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "sidebar-group",
		"data-sidebar": "group",
		className: Z("relative flex w-full min-w-0 flex-col p-2", e),
		...t
	});
}
function J_({ className: e, asChild: t = !1, ...n }) {
	return /* @__PURE__ */ (0, v.jsx)(t ? T : "div", {
		"data-slot": "sidebar-group-label",
		"data-sidebar": "group-label",
		className: Z("flex h-8 shrink-0 items-center rounded-md px-2 text-xs font-medium text-sidebar-foreground/70 ring-sidebar-ring outline-hidden transition-[margin,opacity] duration-200 ease-linear focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "group-data-[collapsible=icon]:-mt-8 group-data-[collapsible=icon]:opacity-0", e),
		...n
	});
}
function Y_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "sidebar-group-content",
		"data-sidebar": "group-content",
		className: Z("w-full text-xs", e),
		...t
	});
}
function X_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("ul", {
		"data-slot": "sidebar-menu",
		"data-sidebar": "menu",
		className: Z("flex w-full min-w-0 flex-col gap-1", e),
		...t
	});
}
function Z_({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("li", {
		"data-slot": "sidebar-menu-item",
		"data-sidebar": "menu-item",
		className: Z("group/menu-item relative", e),
		...t
	});
}
var Q_ = l("peer/menu-button flex w-full items-center gap-1.5 overflow-hidden rounded-[5px] p-1.5 text-left text-xs ring-sidebar-ring outline-hidden transition-[width,height,padding] group-has-data-[sidebar=menu-action]/menu-item:pr-8 group-data-[collapsible=icon]:size-8! group-data-[collapsible=icon]:p-2! hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 active:bg-sidebar-accent active:text-sidebar-accent-foreground disabled:pointer-events-none disabled:opacity-50 aria-disabled:pointer-events-none aria-disabled:opacity-50 data-[active=true]:bg-sidebar-accent data-[active=true]:font-medium data-[active=true]:text-sidebar-accent-foreground data-[state=open]:hover:bg-sidebar-accent data-[state=open]:hover:text-sidebar-accent-foreground [&>span:last-child]:truncate [&>svg]:size-4 [&>svg]:shrink-0", {
	variants: {
		variant: {
			default: "hover:bg-sidebar-accent hover:text-sidebar-accent-foreground",
			outline: "bg-background shadow-[0_0_0_1px_var(--sidebar-border)] hover:bg-sidebar-accent hover:text-sidebar-accent-foreground hover:shadow-[0_0_0_1px_var(--sidebar-accent)]"
		},
		size: {
			default: "h-7 text-xs",
			sm: "h-6 text-xs",
			lg: "h-10 text-xs group-data-[collapsible=icon]:p-0!"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function $_({ asChild: e = !1, isActive: t = !1, variant: n = "default", size: r = "default", tooltip: i, className: a, ...o }) {
	let s = e ? T : "button", { isMobile: c, state: l } = z_(), u = /* @__PURE__ */ (0, v.jsx)(s, {
		"data-slot": "sidebar-menu-button",
		"data-sidebar": "menu-button",
		"data-size": r,
		"data-active": t,
		className: Z(Q_({
			variant: n,
			size: r
		}), a),
		...o
	});
	return i ? (typeof i == "string" && (i = { children: i }), /* @__PURE__ */ (0, v.jsxs)(vm, { children: [/* @__PURE__ */ (0, v.jsx)(ym, {
		asChild: !0,
		children: u
	}), /* @__PURE__ */ (0, v.jsx)(bm, {
		side: "right",
		align: "center",
		hidden: l !== "collapsed" || c,
		...i
	})] })) : u;
}
function ev({ className: e, asChild: t = !1, showOnHover: n = !1, ...r }) {
	return /* @__PURE__ */ (0, v.jsx)(t ? T : "button", {
		"data-slot": "sidebar-menu-action",
		"data-sidebar": "menu-action",
		className: Z("absolute top-1.5 right-1 flex aspect-square w-5 items-center justify-center rounded-md p-0 text-sidebar-foreground ring-sidebar-ring outline-hidden transition-transform peer-hover/menu-button:text-sidebar-accent-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground focus-visible:ring-2 [&>svg]:size-4 [&>svg]:shrink-0", "after:absolute after:-inset-2 md:after:hidden", "peer-data-[size=sm]/menu-button:top-1", "peer-data-[size=default]/menu-button:top-1.5", "peer-data-[size=lg]/menu-button:top-2.5", "group-data-[collapsible=icon]:hidden", n && "group-focus-within/menu-item:opacity-100 group-hover/menu-item:opacity-100 peer-data-[active=true]/menu-button:text-sidebar-accent-foreground data-[state=open]:opacity-100 md:opacity-0", e),
		...r
	});
}
//#endregion
//#region src/components/ui/hover-card.tsx
function tv({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(Xc, {
		"data-slot": "hover-card",
		...e
	});
}
function nv({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(Qc, {
		"data-slot": "hover-card-trigger",
		...e
	});
}
function rv({ className: e, align: t = "center", sideOffset: n = 4, ...r }) {
	let i = tf();
	return /* @__PURE__ */ (0, v.jsx)(nl, {
		"data-slot": "hover-card-portal",
		container: i,
		children: /* @__PURE__ */ (0, v.jsx)(il, {
			"data-slot": "hover-card-content",
			align: t,
			sideOffset: n,
			className: Z("z-50 w-64 origin-(--radix-hover-card-content-transform-origin) rounded-md border bg-popover p-4 text-popover-foreground shadow-md outline-hidden data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", e),
			...r
		})
	});
}
//#endregion
//#region src/components/AppSidebar.tsx
var iv = "h-8 p-2 cursor-pointer";
function av({ maps: e, onSelectMap: t, children: n }) {
	let [r, a] = (0, i.useState)(null), [o, s] = (0, i.useState)(0), c = (0, i.useCallback)((e) => {
		if (!e) return;
		let t = () => s(e.offsetHeight);
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []), l = (e, t) => {
		if (!(t instanceof Element) || !e.contains(t)) return;
		let n = t.closest("[data-project-id]");
		if (!n) {
			t.closest("[data-chat-id]") && a(null);
			return;
		}
		let i = Number(n.dataset.projectId), o = n.offsetTop + n.offsetHeight / 2;
		r?.id === i && r.center === o && e.dataset.state === "open" || a({
			id: i,
			center: o,
			moving: e.dataset.state === "open"
		});
	}, u = e.find((e) => e.id === r?.id);
	return /* @__PURE__ */ (0, v.jsxs)(tv, {
		openDelay: 110,
		closeDelay: 180,
		children: [/* @__PURE__ */ (0, v.jsx)(nv, {
			asChild: !0,
			"data-slot": "sidebar-menu",
			children: /* @__PURE__ */ (0, v.jsx)(X_, {
				className: "relative",
				onPointerOver: (e) => {
					e.pointerType !== "touch" && l(e.currentTarget, e.target);
				},
				onFocus: (e) => l(e.currentTarget, e.target),
				onPointerDown: () => a(null),
				children: n
			})
		}), r && u && /* @__PURE__ */ (0, v.jsxs)(rv, {
			ref: c,
			side: "right",
			sideOffset: 12,
			align: "start",
			alignOffset: r.center - o / 2,
			collisionPadding: 12,
			"data-moving": r.moving,
			className: "mapsvg-recent-card space-y-2 p-3",
			children: [
				/* @__PURE__ */ (0, v.jsx)(t_, {
					label: "Open in editor",
					children: /* @__PURE__ */ (0, v.jsx)("button", {
						type: "button",
						className: "block w-full",
						"aria-label": `Open ${kg(u)} in editor`,
						onClick: () => t(u.id),
						children: /* @__PURE__ */ (0, v.jsx)(n_, {
							map: u,
							large: !0
						})
					})
				}),
				/* @__PURE__ */ (0, v.jsx)("h3", {
					className: "wrap-anywhere text-sm font-medium",
					children: kg(u)
				}),
				/* @__PURE__ */ (0, v.jsx)(r_, {
					map: u,
					large: !0
				})
			]
		})]
	});
}
function ov() {
	return /* @__PURE__ */ (0, v.jsxs)("svg", {
		"aria-hidden": "true",
		focusable: "false",
		viewBox: "0 0 16 16",
		fill: "currentColor",
		children: [
			/* @__PURE__ */ (0, v.jsx)("path", { d: "M12.633 7.653c0-.848-.305-1.435-.566-1.892l-.08-.13c-.317-.51-.594-.958-.594-1.48 0-.63.478-1.218 1.152-1.218q.03 0 .058.003l.031.003A6.84 6.84 0 0 0 8 1.137 6.86 6.86 0 0 0 2.266 4.23c.16.005.313.009.442.009.717 0 1.828-.087 1.828-.087.37-.022.414.521.044.565 0 0-.371.044-.785.065l2.5 7.434 1.5-4.506-1.07-2.929c-.369-.022-.719-.065-.719-.065-.37-.022-.326-.588.043-.566 0 0 1.134.087 1.808.087.718 0 1.83-.087 1.83-.087.37-.022.413.522.043.566 0 0-.372.043-.785.065l2.48 7.377.684-2.287.054-.173c.27-.86.469-1.495.469-2.046zM1.137 8a6.86 6.86 0 0 0 3.868 6.176L1.73 5.206A6.8 6.8 0 0 0 1.137 8" }),
			/* @__PURE__ */ (0, v.jsx)("path", { d: "M6.061 14.583 8.121 8.6l2.109 5.78q.02.05.049.094a6.85 6.85 0 0 1-4.218.109m7.96-9.876q.046.328.047.706c0 .696-.13 1.479-.522 2.458l-2.096 6.06a6.86 6.86 0 0 0 2.572-9.224z" }),
			/* @__PURE__ */ (0, v.jsx)("path", {
				fillRule: "evenodd",
				d: "M0 8c0-4.411 3.589-8 8-8s8 3.589 8 8-3.59 8-8 8-8-3.589-8-8m.367 0c0 4.209 3.424 7.633 7.633 7.633S15.632 12.209 15.632 8C15.632 3.79 12.208.367 8 .367 3.79.367.367 3.79.367 8"
			})
		]
	});
}
function sv({ version: e, pluginUrl: t, maps: n, chats: r = [], selectedChatId: a = null, onSelectChat: o, onRenameChat: s, selectedMapId: c, activeSection: l, settingsOpen: u = !1, usageOpen: d = !1, projectsOpen: f, onOpenProjects: p, onSelectMap: m, onOpenDatabase: h, onOpenSettings: g, onOpenUsage: _, onRenameMap: y, onDuplicateMap: b, duplicatingMapId: x, duplicateError: S, onDeleteMap: C }) {
	let [w, T] = (0, i.useState)(""), [E, D] = (0, i.useState)(!1), [O, k] = (0, i.useState)(!1), A = (0, i.useRef)(null), { state: j, setOpen: M } = z_(), N = j === "collapsed", ee = (0, i.useRef)(null), [te, P] = (0, i.useState)(N);
	(0, i.useLayoutEffect)(() => {
		if (!N) {
			P(!1);
			return;
		}
		let e = ee.current?.getAnimations?.().filter((e) => "transitionProperty" in e && [
			"width",
			"left",
			"right"
		].includes(String(e.transitionProperty))) ?? [];
		if (!e.length) {
			P(!0);
			return;
		}
		P(!1);
		let t = !1;
		return Promise.allSettled(e.map((e) => e.finished)).then(() => {
			t || P(!0);
		}), () => {
			t = !0;
		};
	}, [N]);
	let F = N && te, ne = `${t.replace(/\/?$/, "/")}img/logo-icon.png`, I = Q(u_((e) => Ag(n, e.mapSessions))), re = !!w.trim(), L = re ? void 0 : Wh(r), R = re ? jg(n, w) : I, ie = (0, i.useRef)(null);
	(0, i.useLayoutEffect)(() => {
		ie.current && (ie.current.scrollTop = 0);
	}, [
		c,
		a,
		L?.id,
		w
	]), (0, i.useLayoutEffect)(() => {
		if (N || !ie.current || typeof ResizeObserver > "u") return;
		let e = new ResizeObserver((e) => {
			for (let { target: t } of e) {
				let e = t;
				e.toggleAttribute("data-overflow", e.scrollWidth > e.clientWidth);
			}
		});
		for (let t of ie.current.querySelectorAll(".mapsvg-recent-title")) e.observe(t);
		return () => e.disconnect();
	}, [
		N,
		n,
		w,
		I,
		L
	]);
	let ae = (e) => {
		T(""), D(!1), m(e);
	}, { open: z, dialog: B } = Ig({
		onRenameMap: y,
		onDeleteMap: C
	});
	return /* @__PURE__ */ (0, v.jsxs)(V_, {
		ref: ee,
		collapsible: "icon",
		responsive: !1,
		className: "mapsvg-primary-sidebar border-r border-sidebar-border text-[13px]! [&_*]:text-[13px]! group-data-[collapsible=icon]:cursor-e-resize",
		"aria-label": "MapSVG navigation",
		onClick: (e) => {
			N && (e.target.closest("button,a,input,textarea,select,[role='menuitem']") || M(!0));
		},
		children: [
			/* @__PURE__ */ (0, v.jsxs)(W_, {
				className: "shrink-0 gap-1.5 pb-0",
				children: [
					/* @__PURE__ */ (0, v.jsxs)("div", {
						className: "relative flex h-9 items-center gap-1",
						children: [
							/* @__PURE__ */ (0, v.jsxs)("div", {
								className: "group/sidebar-logo relative flex size-8 shrink-0 items-center justify-center",
								children: [/* @__PURE__ */ (0, v.jsx)("img", {
									src: ne,
									alt: "",
									className: `size-6 object-contain transition-opacity ${F ? "group-hover/sidebar-logo:opacity-0" : ""}`,
									width: 24,
									height: 24
								}), F ? /* @__PURE__ */ (0, v.jsxs)(vm, { children: [/* @__PURE__ */ (0, v.jsx)(ym, {
									asChild: !0,
									children: /* @__PURE__ */ (0, v.jsx)(md, {
										type: "button",
										variant: "ghost",
										size: "icon",
										"aria-label": "Toggle sidebar",
										className: "absolute inset-0 size-8 cursor-e-resize opacity-0 transition-opacity group-hover/sidebar-logo:opacity-100",
										onClick: () => M(!0),
										children: /* @__PURE__ */ (0, v.jsx)(Hd, { className: "size-4" })
									})
								}), /* @__PURE__ */ (0, v.jsx)(bm, {
									side: "right",
									sideOffset: 8,
									children: "Toggle sidebar"
								})] }) : null]
							}),
							/* @__PURE__ */ (0, v.jsxs)("span", {
								className: "sr-only",
								children: ["MapSVG ", e || ""]
							}),
							N ? null : /* @__PURE__ */ (0, v.jsxs)("div", {
								className: "ml-auto flex items-center gap-0.5",
								children: [/* @__PURE__ */ (0, v.jsx)(t_, {
									label: "Search projects",
									children: /* @__PURE__ */ (0, v.jsx)(md, {
										type: "button",
										variant: "ghost",
										size: "icon",
										className: "size-8 cursor-pointer",
										"aria-label": "Search projects",
										onClick: () => {
											N && M(!0), D(!0), window.requestAnimationFrame(() => A.current?.focus());
										},
										children: /* @__PURE__ */ (0, v.jsx)(Gd, { className: "size-4" })
									})
								}), /* @__PURE__ */ (0, v.jsx)(t_, {
									label: "Collapse sidebar",
									children: /* @__PURE__ */ (0, v.jsx)(md, {
										type: "button",
										variant: "ghost",
										size: "icon",
										className: "size-8 cursor-pointer",
										"aria-label": "Collapse sidebar",
										onClick: () => M(!1),
										children: /* @__PURE__ */ (0, v.jsx)(Hd, { className: "size-4" })
									})
								})]
							})
						]
					}),
					/* @__PURE__ */ (0, v.jsxs)(X_, { children: [/* @__PURE__ */ (0, v.jsx)(Z_, { children: /* @__PURE__ */ (0, v.jsxs)($_, {
						className: iv,
						tooltip: "Projects",
						isActive: f,
						onClick: p,
						children: [/* @__PURE__ */ (0, v.jsx)(Nd, {}), /* @__PURE__ */ (0, v.jsx)("span", { children: "Projects" })]
					}) }), /* @__PURE__ */ (0, v.jsx)(Z_, { children: /* @__PURE__ */ (0, v.jsxs)($_, {
						className: iv,
						tooltip: "Database",
						isActive: l === "database",
						onClick: h,
						children: [/* @__PURE__ */ (0, v.jsx)(jd, {}), /* @__PURE__ */ (0, v.jsx)("span", { children: "Database" })]
					}) })] }),
					E && !N ? /* @__PURE__ */ (0, v.jsx)("div", {
						className: "relative px-0",
						children: /* @__PURE__ */ (0, v.jsx)(U_, {
							ref: A,
							placeholder: "Search projects...",
							value: w,
							onChange: (e) => T(e.target.value),
							onKeyDown: (e) => {
								e.key === "Escape" && (D(!1), T(""));
							}
						})
					}) : null
				]
			}),
			/* @__PURE__ */ (0, v.jsx)(K_, {
				ref: ie,
				className: "min-h-0 gap-0 border-t border-sidebar-border/70",
				children: /* @__PURE__ */ (0, v.jsxs)(q_, {
					className: "shrink-0 pt-1 group-data-[collapsible=icon]:hidden",
					children: [/* @__PURE__ */ (0, v.jsx)(J_, {
						asChild: !0,
						children: /* @__PURE__ */ (0, v.jsx)("h2", { children: re ? "Search results" : "Recent" })
					}), /* @__PURE__ */ (0, v.jsx)(Y_, { children: !N && /* @__PURE__ */ (0, v.jsxs)(av, {
						maps: R,
						onSelectMap: ae,
						children: [L && /* @__PURE__ */ (0, v.jsxs)(Z_, {
							"data-chat-id": L.id,
							children: [/* @__PURE__ */ (0, v.jsxs)($_, {
								tooltip: L.title,
								isActive: a === L.id,
								onClick: () => o?.(L),
								className: "cursor-pointer pr-8",
								children: [/* @__PURE__ */ (0, v.jsx)(Bd, { className: "size-4 text-muted-foreground" }), /* @__PURE__ */ (0, v.jsx)("span", {
									className: "mapsvg-recent-title min-w-0 text-clip!",
									children: L.title
								})]
							}), s && /* @__PURE__ */ (0, v.jsxs)(d_, { children: [/* @__PURE__ */ (0, v.jsx)(f_, {
								asChild: !0,
								children: /* @__PURE__ */ (0, v.jsx)(ev, {
									showOnHover: !0,
									"aria-label": `Chat actions: ${L.title}`,
									children: /* @__PURE__ */ (0, v.jsx)(Md, {})
								})
							}), /* @__PURE__ */ (0, v.jsx)(p_, {
								side: "right",
								align: "start",
								children: /* @__PURE__ */ (0, v.jsxs)(h_, {
									onSelect: () => {
										let e = window.prompt("Rename chat", L.title)?.trim();
										e && s(L, e);
									},
									children: [/* @__PURE__ */ (0, v.jsx)(Ud, {}), "Rename"]
								})
							})] })]
						}, `chat-${L.id}`), !L && R.length === 0 ? /* @__PURE__ */ (0, v.jsx)(Z_, {
							className: "px-2 py-1.5 text-muted-foreground",
							children: re ? "No matching maps" : "No recent maps"
						}) : R.map((e) => {
							let t = kg(e), n = l === "maps" && c === e.id;
							return /* @__PURE__ */ (0, v.jsxs)(Z_, {
								"data-project-id": e.id,
								className: "group-data-[collapsible=icon]:hidden",
								children: [
									/* @__PURE__ */ (0, v.jsxs)($_, {
										isActive: n,
										onClick: () => ae(e.id),
										className: "cursor-pointer pr-8 group-data-[collapsible=icon]:pr-2!",
										children: [/* @__PURE__ */ (0, v.jsx)(zd, { className: "text-muted-foreground" }), /* @__PURE__ */ (0, v.jsx)("span", {
											className: "mapsvg-recent-title min-w-0 text-clip!",
											children: t
										})]
									}),
									/* @__PURE__ */ (0, v.jsxs)(d_, { children: [/* @__PURE__ */ (0, v.jsx)(f_, {
										asChild: !0,
										children: /* @__PURE__ */ (0, v.jsx)(ev, {
											showOnHover: !0,
											"aria-label": `Map actions: ${t}`,
											className: "cursor-pointer",
											onClick: (e) => e.stopPropagation(),
											children: /* @__PURE__ */ (0, v.jsx)(Md, {})
										})
									}), /* @__PURE__ */ (0, v.jsxs)(p_, {
										side: "right",
										align: "start",
										className: "min-w-52 rounded-xl p-1.5",
										children: [
											/* @__PURE__ */ (0, v.jsxs)(h_, {
												className: "cursor-pointer",
												onSelect: () => z("rename", e),
												children: [/* @__PURE__ */ (0, v.jsx)(Ud, {}), "Rename"]
											}),
											/* @__PURE__ */ (0, v.jsxs)(h_, {
												className: "cursor-pointer",
												disabled: x != null,
												onSelect: () => void b(e.id, t),
												children: [/* @__PURE__ */ (0, v.jsx)(kd, {}), x === e.id ? "Duplicating…" : "Duplicate"]
											}),
											/* @__PURE__ */ (0, v.jsxs)(h_, {
												className: "cursor-pointer",
												onSelect: () => void Fg(e.id),
												children: [/* @__PURE__ */ (0, v.jsx)(Ad, {}), "Copy shortcode"]
											}),
											/* @__PURE__ */ (0, v.jsxs)(h_, {
												className: "cursor-pointer",
												variant: "destructive",
												onSelect: () => z("delete", e),
												children: [/* @__PURE__ */ (0, v.jsx)(qd, {}), "Delete"]
											})
										]
									})] }),
									S?.mapId === e.id ? /* @__PURE__ */ (0, v.jsx)("p", {
										role: "alert",
										className: "px-4 py-1 text-xs text-destructive",
										children: S.message
									}) : null
								]
							}, e.id);
						})]
					}) })]
				})
			}),
			/* @__PURE__ */ (0, v.jsx)(G_, {
				className: "shrink-0 border-t border-sidebar-border/70 pt-2",
				children: /* @__PURE__ */ (0, v.jsxs)(X_, { children: [
					/* @__PURE__ */ (0, v.jsx)(Z_, { children: /* @__PURE__ */ (0, v.jsxs)($_, {
						className: iv,
						tooltip: "Usage",
						isActive: d,
						onClick: _,
						children: [/* @__PURE__ */ (0, v.jsx)(Pd, {}), /* @__PURE__ */ (0, v.jsx)("span", { children: "Usage" })]
					}) }),
					/* @__PURE__ */ (0, v.jsx)(Z_, { children: /* @__PURE__ */ (0, v.jsxs)(nf, {
						open: O,
						onOpenChange: k,
						children: [/* @__PURE__ */ (0, v.jsx)(rf, {
							asChild: !0,
							"data-slot": "sidebar-menu-button",
							children: /* @__PURE__ */ (0, v.jsxs)($_, {
								className: iv,
								tooltip: "Support",
								isActive: O,
								children: [/* @__PURE__ */ (0, v.jsx)(Ld, {}), /* @__PURE__ */ (0, v.jsx)("span", { children: "Support" })]
							})
						}), /* @__PURE__ */ (0, v.jsxs)(cf, {
							className: "sm:max-w-md",
							children: [/* @__PURE__ */ (0, v.jsxs)(lf, { children: [/* @__PURE__ */ (0, v.jsx)(df, { children: "Support" }), /* @__PURE__ */ (0, v.jsx)(ff, { children: "Sign in to MapSVG Dashboard and use the built-in support chat. You’ll find the chat button in the bottom-right corner." })] }), /* @__PURE__ */ (0, v.jsx)(uf, { children: /* @__PURE__ */ (0, v.jsx)(md, {
								asChild: !0,
								children: /* @__PURE__ */ (0, v.jsx)("a", {
									href: "https://mapsvg.com/dashboard",
									target: "_blank",
									rel: "noopener noreferrer",
									children: "Open MapSVG Dashboard"
								})
							}) })]
						})]
					}) }),
					g ? /* @__PURE__ */ (0, v.jsx)(Z_, { children: /* @__PURE__ */ (0, v.jsxs)($_, {
						className: iv,
						tooltip: "Settings",
						isActive: u,
						onClick: g,
						children: [/* @__PURE__ */ (0, v.jsx)(Kd, {}), /* @__PURE__ */ (0, v.jsx)("span", { children: "Settings" })]
					}) }) : null,
					/* @__PURE__ */ (0, v.jsx)(Z_, { children: /* @__PURE__ */ (0, v.jsx)($_, {
						asChild: !0,
						className: iv,
						tooltip: "Go back to WordPress",
						children: /* @__PURE__ */ (0, v.jsxs)("a", {
							href: "index.php",
							"aria-label": "Go back to WordPress",
							children: [N ? /* @__PURE__ */ (0, v.jsx)(ov, {}) : /* @__PURE__ */ (0, v.jsx)(Td, { "aria-hidden": "true" }), /* @__PURE__ */ (0, v.jsx)("span", { children: "Go back to WordPress" })]
						})
					}) })
				] })
			}),
			B
		]
	});
}
//#endregion
//#region src/lib/create-map-api.ts
async function cv(e, t, n) {
	let { apiUrl: r, nonce: i } = Sm(), a = await Am(Hm(r, e), {
		method: "POST",
		credentials: "same-origin",
		headers: {
			Accept: "application/json",
			"X-WP-Nonce": i
		},
		body: t,
		signal: n
	}), o = await a.json().catch(() => null);
	if (!a.ok) {
		let e = o?.error ?? o?.data?.error ?? o?.message;
		throw Error(typeof e == "string" ? e : `Request failed (${a.status}).`);
	}
	if (!o || typeof o != "object") throw Error("The server returned an invalid response.");
	return o;
}
function lv(e) {
	let t = e.file;
	if (!t || typeof t.relativeUrl != "string" || !t.relativeUrl || typeof t.name != "string" || typeof t.pathShort != "string") throw Error("The server did not return the uploaded SVG file.");
	return t;
}
async function uv(e, t = !1, n) {
	if (!/\.svg$/i.test(e.name)) throw Error("Choose an SVG file.");
	let r = new FormData();
	return r.append("file", new Blob([e], { type: "image/svg+xml" }), e.name), r.append("createNew", "true"), t && r.append("requireGoogleOverlay", "true"), lv(await cv("/svgfile", r, n));
}
async function dv(e) {
	if (!/\.(?:png|jpe?g|gif|webp)$/i.test(e.name)) throw Error("Choose a PNG, JPEG, GIF or WebP image.");
	let t = new FormData();
	t.append("file", e, e.name);
	let n = (await cv("/imagefile", t)).file;
	if (!n || typeof n.name != "string" || typeof n.relativeUrl != "string" || !n.relativeUrl || typeof n.pathShort != "string" || n.origin !== "uploads" || !Number.isSafeInteger(n.width) || !Number.isSafeInteger(n.height) || (n.width ?? 0) <= 0 || (n.height ?? 0) <= 0 || ![
		"image/png",
		"image/jpeg",
		"image/gif",
		"image/webp"
	].includes(n.mimeType ?? "")) throw Error("The server did not return the uploaded image.");
	return n;
}
async function fv(e) {
	if (!e.relativeUrl) throw Error("Choose an image.");
	return lv(await cv("/imagefile/svg", new URLSearchParams({ source: e.relativeUrl })));
}
async function pv(e, t) {
	if (!e.trim() || !t.source) throw Error("Enter a title and choose a map file.");
	let n = new URLSearchParams();
	n.set("map[options]", JSON.stringify({
		...t,
		title: e.trim()
	}));
	let r = (await cv("/maps", n)).map, i = Number(r?.id);
	if (!Number.isSafeInteger(i) || i <= 0) throw Error("The server did not return the created map.");
	return {
		id: i,
		title: typeof r?.title == "string" && r.title.trim() ? r.title : e.trim()
	};
}
async function mv(e, t) {
	return pv(e, { source: t });
}
async function hv(e, t) {
	let n = Sm().options;
	if (typeof n?.google_api_key != "string" || !n.google_api_key.trim()) throw Error("Add a Google Maps API key in Settings → General.");
	return pv(e, {
		source: t,
		googleMaps: { on: !0 }
	});
}
async function gv(e) {
	let t = Sm(), n = t.options && typeof t.options == "object" ? t.options : {};
	if (typeof n.google_api_key != "string" || !n.google_api_key.trim()) throw Error("Add a Google Maps API key in Settings → General.");
	if (!t.pluginUrl) throw Error("The Google Map source is unavailable.");
	let r = new URL(`${t.pluginUrl.replace(/\/?$/, "/")}maps/geo-calibrated/empty.svg`, window.location.href).pathname;
	return pv(e, {
		source: r,
		viewBox: [
			-1766.3868973306835,
			146.6496453220534,
			23928.888888888887,
			13460
		],
		googleMaps: {
			on: !0,
			zoom: 1,
			center: {
				lat: 41.99585227532726,
				lng: 10.688006500000029
			}
		}
	});
}
async function _v(e, t) {
	if (!Number.isSafeInteger(e) || e <= 0 || !t.trim()) throw Error("Choose a map to duplicate.");
	let n = new URLSearchParams();
	n.set("options", JSON.stringify({ title: t.trim() }));
	let r = (await cv(`/maps/${e}/copy`, n)).map, i = Number(r?.id);
	if (!Number.isSafeInteger(i) || i <= 0 || i === e) throw Error("The server did not return the duplicated map.");
	return {
		id: i,
		title: typeof r?.title == "string" && r.title.trim() ? r.title : t.trim()
	};
}
//#endregion
//#region src/lib/database-navigation.ts
var vv = "mapsvg:open-database-query";
function yv(e) {
	e.trim() && window.dispatchEvent(new CustomEvent(vv, { detail: { queryId: e } }));
}
//#endregion
//#region src/lib/license-upgrade-navigation.ts
var bv = "mapsvg:open-upgrade";
function xv() {
	window.dispatchEvent(new Event(bv));
}
//#endregion
//#region src/components/WorkspaceTabs.tsx
var Sv = 110, Cv = 90;
function wv({ tabs: e, activeTabId: t, onActivate: n, onClose: r }) {
	let a = Q((e) => e.mapDrafts), o = (0, i.useRef)(null), s = (0, i.useRef)(/* @__PURE__ */ new Map()), c = (0, i.useRef)(null), l = (0, i.useRef)(null), u = (0, i.useRef)(null), [d, f] = (0, i.useState)(null), [p, m] = (0, i.useState)(null), [h, g] = (0, i.useState)(!1), [_, y] = (0, i.useState)(8), [b, x] = (0, i.useState)(0), [S, C] = (0, i.useState)({
		width: 256,
		height: 68
	}), w = e.find((e) => e.id === t)?.title;
	(0, i.useEffect)(() => {
		let e = () => {
			t && s.current.get(t)?.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			});
		};
		if (e(), typeof ResizeObserver > "u" || !o.current) return;
		let n = new ResizeObserver(e);
		return n.observe(o.current), () => n.disconnect();
	}, [
		t,
		e.length,
		w
	]);
	let T = e.find((e) => e.id === p) ?? null, E = () => {
		l.current != null && (window.clearTimeout(l.current), l.current = null);
	}, D = () => {
		u.current != null && (window.clearTimeout(u.current), u.current = null);
	}, O = (e) => {
		let t = o.current, n = s.current.get(e);
		if (!t || !n) return;
		let r = t.getBoundingClientRect(), i = n.getBoundingClientRect();
		y(i.left - r.left), x(r.width);
	}, k = (e) => {
		D(), E(), f(e), m(e), O(e), !h && (l.current = window.setTimeout(() => {
			l.current = null, g(!0), O(e);
		}, Sv));
	}, A = () => {
		f(null), E(), D(), u.current = window.setTimeout(() => {
			u.current = null, g(!1);
		}, Cv);
	};
	if ((0, i.useEffect)(() => () => {
		E(), D();
	}, []), (0, i.useLayoutEffect)(() => {
		if (!T || !c.current) return;
		let e = window.requestAnimationFrame(() => {
			let e = c.current?.getBoundingClientRect();
			e && (C({
				width: Math.ceil(e.width),
				height: Math.ceil(e.height)
			}), O(T.id));
		});
		return () => window.cancelAnimationFrame(e);
	}, [T]), e.length === 0) return null;
	let j = Lf(T?.resource) ? a[String(Lf(T?.resource))] : void 0, M = Lf(T?.resource) ? zd : T?.resource.kind === "chat" ? Bd : jd, N = b > 0 ? Math.max(8, b - S.width - 8) : _, ee = Math.min(Math.max(_, 8), N);
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		ref: o,
		"data-slot": "workspace-tabs",
		className: "relative flex h-11 shrink-0 items-end bg-[#f3f3f3]",
		children: [/* @__PURE__ */ (0, v.jsx)("div", {
			className: "relative z-10 flex min-w-0 flex-1 items-end gap-1 overflow-x-auto px-2 pt-1",
			role: "tablist",
			"aria-label": "Open workspaces",
			children: e.map((i, o) => {
				let c = i.id === t, l = e[o - 1]?.id === t, u = Lf(i.resource) ? zd : i.resource.kind === "chat" ? Bd : jd, f = Lf(i.resource) ? a[String(Lf(i.resource))] : void 0, p = e[o - 1], m = o > 0 && !c && !l && d !== i.id && d !== p?.id;
				return /* @__PURE__ */ (0, v.jsxs)("div", {
					ref: (e) => {
						e ? s.current.set(i.id, e) : s.current.delete(i.id);
					},
					className: Z("group/tab relative flex h-[34px] w-[215px] min-w-0 shrink-0 items-center transition-colors duration-[120ms] ease-out", c ? "z-20 rounded-t-[10px] bg-background text-foreground" : "z-10 text-muted-foreground hover:text-foreground"),
					onMouseEnter: () => k(i.id),
					onMouseLeave: A,
					children: [
						c ? /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [/* @__PURE__ */ (0, v.jsx)("span", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute -left-[10px] bottom-0 z-0 size-[10px] rounded-br-[8px] shadow-[5px_5px_0_5px_var(--background)]"
						}), /* @__PURE__ */ (0, v.jsx)("span", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute -right-[10px] bottom-0 z-0 size-[10px] rounded-bl-[8px] shadow-[-5px_5px_0_5px_var(--background)]"
						})] }) : /* @__PURE__ */ (0, v.jsx)("span", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute inset-x-0 top-px bottom-[5px] rounded-[8px] bg-transparent transition-colors duration-[120ms] ease-out group-hover/tab:bg-foreground/[0.06]"
						}),
						m ? /* @__PURE__ */ (0, v.jsx)("span", {
							"aria-hidden": "true",
							className: "pointer-events-none absolute -left-0.5 top-1/2 z-20 h-5 w-px -translate-y-1/2 bg-foreground/15 transition-opacity duration-100"
						}) : null,
						/* @__PURE__ */ (0, v.jsxs)("button", {
							type: "button",
							role: "tab",
							"aria-selected": c,
							className: "relative z-10 flex h-full min-w-0 flex-1 items-center gap-2 rounded-[inherit] px-3 text-sm outline-none",
							onClick: () => n(i.id),
							children: [
								/* @__PURE__ */ (0, v.jsx)(u, { className: "size-3.5 shrink-0" }),
								/* @__PURE__ */ (0, v.jsx)("span", {
									className: Z("truncate", c && "font-medium"),
									children: i.title
								}),
								f?.conflicted ? /* @__PURE__ */ (0, v.jsx)("span", {
									className: "shrink-0 text-[10px] text-destructive",
									"aria-label": "Draft conflict",
									children: "●"
								}) : null
							]
						}),
						/* @__PURE__ */ (0, v.jsx)(md, {
							type: "button",
							variant: "ghost",
							size: "icon-xs",
							className: Z("relative z-10 mr-1 size-5 shrink-0 rounded-full hover:bg-foreground/10 hover:opacity-100", c ? "opacity-60" : "opacity-0 group-hover/tab:opacity-70"),
							"aria-label": `Close ${i.title}`,
							onClick: (e) => {
								e.stopPropagation(), r(i.id);
							},
							children: /* @__PURE__ */ (0, v.jsx)(Yd, { className: "size-3.5" })
						})
					]
				}, i.id);
			})
		}), T ? /* @__PURE__ */ (0, v.jsx)("div", {
			className: Z("absolute left-0 top-full z-50 overflow-hidden rounded-xl bg-popover text-popover-foreground shadow-lg", "transition-[transform,width,height,opacity] duration-150 ease-out will-change-transform", h ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0"),
			style: {
				width: S.width,
				height: S.height,
				transform: `translate3d(${ee}px, 7px, 0)`
			},
			onMouseEnter: D,
			onMouseLeave: A,
			children: /* @__PURE__ */ (0, v.jsxs)("div", {
				ref: c,
				className: "absolute left-0 top-0 w-max min-w-56 max-w-80 p-3",
				children: [
					/* @__PURE__ */ (0, v.jsxs)("div", {
						className: "flex min-w-0 items-center gap-2",
						children: [/* @__PURE__ */ (0, v.jsx)(M, { className: "size-4 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, v.jsx)("span", {
							className: "max-w-64 truncate text-sm font-medium",
							children: T.title
						})]
					}),
					/* @__PURE__ */ (0, v.jsx)("div", {
						className: "mt-1 text-xs text-muted-foreground",
						children: Lf(T.resource) ? `Map · ID ${Lf(T.resource)}` : zf(T.resource)?.kind === "db-table" ? `Collection · ${T.title}` : zf(T.resource)?.kind === "db-query" ? `Query · ${T.title}` : T.resource.kind === "database" ? "Database" : "Conversation"
					}),
					j?.conflicted ? /* @__PURE__ */ (0, v.jsx)("div", {
						className: "mt-2 text-xs text-destructive",
						children: "Draft conflict"
					}) : null
				]
			})
		}) : null]
	});
}
//#endregion
//#region src/components/WordPressAuthCheckBridge.tsx
function Tv() {
	let [e, t] = (0, i.useState)(null);
	return (0, i.useLayoutEffect)(() => {
		let e = null, n = () => {
			t(e && !e.hidden && !e.classList.contains("hidden") && getComputedStyle(e).display !== "none" ? e : null);
		}, r = new MutationObserver(n), i = () => {
			let t = document.getElementById("wp-auth-check-wrap");
			t !== e && (r.disconnect(), e = t, e && r.observe(e, {
				attributes: !0,
				attributeFilter: [
					"class",
					"style",
					"hidden"
				]
			})), n();
		}, a = new MutationObserver(i);
		return a.observe(document.body, { childList: !0 }), i(), () => {
			r.disconnect(), a.disconnect();
		};
	}, []), e;
}
function Ev({ element: e, ref: t }) {
	return (0, i.useImperativeHandle)(t, () => e, [e]), null;
}
function Dv({ wrap: e }) {
	return (0, i.useLayoutEffect)(() => {
		let t = e.style.getPropertyValue("pointer-events"), n = e.style.getPropertyPriority("pointer-events");
		e.style.setProperty("pointer-events", "auto");
		let r = () => {
			e.getAttribute("aria-hidden") === "true" && e.removeAttribute("aria-hidden");
		}, i = new MutationObserver(r);
		i.observe(e, {
			attributes: !0,
			attributeFilter: ["aria-hidden"]
		}), r();
		let a = (e) => e.stopPropagation();
		return e.addEventListener("wheel", a), e.addEventListener("touchmove", a), () => {
			i.disconnect(), e.style.setProperty("pointer-events", t, n), e.removeEventListener("wheel", a), e.removeEventListener("touchmove", a);
		};
	}, [e]), /* @__PURE__ */ (0, v.jsx)(Tt, {
		asChild: !0,
		onMountAutoFocus: (t) => {
			t.preventDefault(), e.querySelector("#wp-auth-check-frame, .wp-auth-fallback-expired")?.focus();
		},
		onUnmountAutoFocus: (e) => e.preventDefault(),
		children: /* @__PURE__ */ (0, v.jsx)(ft, {
			asChild: !0,
			disableOutsidePointerEvents: !0,
			onEscapeKeyDown: (e) => e.preventDefault(),
			children: /* @__PURE__ */ (0, v.jsx)(pt, {
				asChild: !0,
				children: /* @__PURE__ */ (0, v.jsx)(Ev, { element: e })
			})
		})
	});
}
function Ov() {
	let e = Tv();
	return e ? /* @__PURE__ */ (0, v.jsx)(Dv, { wrap: e }, e.id) : null;
}
//#endregion
//#region src/components/ui/alert-dialog.tsx
function kv({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(Gr, {
		"data-slot": "alert-dialog",
		...e
	});
}
function Av({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(Kr, {
		"data-slot": "alert-dialog-portal",
		...e
	});
}
function jv({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(qr, {
		"data-slot": "alert-dialog-overlay",
		className: Z("fixed inset-0 z-50 bg-black/50 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0", e),
		...t
	});
}
function Mv({ className: e, size: t = "default", ...n }) {
	return /* @__PURE__ */ (0, v.jsxs)(Av, {
		container: tf(),
		children: [/* @__PURE__ */ (0, v.jsx)(jv, {}), /* @__PURE__ */ (0, v.jsx)(Xr, {
			"data-slot": "alert-dialog-content",
			"data-size": t,
			className: Z("group/alert-dialog-content fixed top-[50%] left-[50%] z-50 grid w-full max-w-[calc(100%-2rem)] translate-x-[-50%] translate-y-[-50%] gap-4 rounded-lg border bg-background p-6 shadow-lg duration-200 data-[size=sm]:max-w-xs data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95 data-[size=default]:sm:max-w-lg", e),
			...n
		})]
	});
}
function Nv({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "alert-dialog-header",
		className: Z("grid grid-rows-[auto_1fr] place-items-center gap-1.5 text-center has-data-[slot=alert-dialog-media]:grid-rows-[auto_auto_1fr] has-data-[slot=alert-dialog-media]:gap-x-6 sm:group-data-[size=default]/alert-dialog-content:place-items-start sm:group-data-[size=default]/alert-dialog-content:text-left sm:group-data-[size=default]/alert-dialog-content:has-data-[slot=alert-dialog-media]:grid-rows-[auto_1fr]", e),
		...t
	});
}
function Pv({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)("div", {
		"data-slot": "alert-dialog-footer",
		className: Z("flex flex-col-reverse gap-2 group-data-[size=sm]/alert-dialog-content:grid group-data-[size=sm]/alert-dialog-content:grid-cols-2 sm:flex-row sm:justify-end", e),
		...t
	});
}
function Fv({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Zr, {
		"data-slot": "alert-dialog-title",
		className: Z("text-lg font-semibold sm:group-data-[size=default]/alert-dialog-content:group-has-data-[slot=alert-dialog-media]/alert-dialog-content:col-start-2", e),
		...t
	});
}
function Iv({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Qr, {
		"data-slot": "alert-dialog-description",
		className: Z("text-sm text-muted-foreground", e),
		...t
	});
}
function Lv({ className: e, variant: t = "default", size: n = "default", ...r }) {
	return /* @__PURE__ */ (0, v.jsx)(md, {
		variant: t,
		size: n,
		asChild: !0,
		children: /* @__PURE__ */ (0, v.jsx)($r, {
			"data-slot": "alert-dialog-action",
			className: Z(e),
			...r
		})
	});
}
function Rv({ className: e, variant: t = "outline", size: n = "default", ...r }) {
	return /* @__PURE__ */ (0, v.jsx)(md, {
		variant: t,
		size: n,
		asChild: !0,
		children: /* @__PURE__ */ (0, v.jsx)(ti, {
			"data-slot": "alert-dialog-cancel",
			className: Z(e),
			...r
		})
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/react-resizable-panels@4.12.2_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/react-resizable-panels/dist/react-resizable-panels.js
function zv(e, t) {
	let n = getComputedStyle(e);
	return t * parseFloat(n.fontSize);
}
function Bv(e, t) {
	let n = getComputedStyle(e.ownerDocument.documentElement);
	return t * parseFloat(n.fontSize);
}
function Vv(e) {
	return e / 100 * window.innerHeight;
}
function Hv(e) {
	return e / 100 * window.innerWidth;
}
function Uv(e) {
	switch (typeof e) {
		case "number": return [e, "px"];
		case "string": {
			let t = parseFloat(e);
			return e.endsWith("%") ? [t, "%"] : e.endsWith("px") ? [t, "px"] : e.endsWith("rem") ? [t, "rem"] : e.endsWith("em") ? [t, "em"] : e.endsWith("vh") ? [t, "vh"] : e.endsWith("vw") ? [t, "vw"] : [t, "%"];
		}
	}
}
function Wv({ groupSize: e, panelElement: t, styleProp: n }) {
	let r, [i, a] = Uv(n);
	switch (a) {
		case "%":
			r = i / 100 * e;
			break;
		case "px":
			r = i;
			break;
		case "rem":
			r = Bv(t, i);
			break;
		case "em":
			r = zv(t, i);
			break;
		case "vh":
			r = Vv(i);
			break;
		case "vw":
			r = Hv(i);
			break;
	}
	return r;
}
function Gv(e) {
	return parseFloat(e.toFixed(3));
}
function Kv({ group: e }) {
	let { orientation: t, panels: n } = e;
	return n.reduce((e, n) => (e += t === "horizontal" ? n.element.offsetWidth : n.element.offsetHeight, e), 0);
}
function qv(e) {
	let { panels: t } = e, n = Kv({ group: e });
	return n === 0 ? t.map((e) => ({
		groupResizeBehavior: e.panelConstraints.groupResizeBehavior,
		collapsedSize: 0,
		collapsible: e.panelConstraints.collapsible === !0,
		defaultSize: void 0,
		disabled: e.panelConstraints.disabled,
		minSize: 0,
		maxSize: 100,
		panelId: e.id
	})) : t.map((e) => {
		let { element: t, panelConstraints: r } = e, i = 0;
		r.collapsedSize !== void 0 && (i = Gv(Wv({
			groupSize: n,
			panelElement: t,
			styleProp: r.collapsedSize
		}) / n * 100));
		let a;
		r.defaultSize !== void 0 && (a = Gv(Wv({
			groupSize: n,
			panelElement: t,
			styleProp: r.defaultSize
		}) / n * 100));
		let o = 0;
		r.minSize !== void 0 && (o = Gv(Wv({
			groupSize: n,
			panelElement: t,
			styleProp: r.minSize
		}) / n * 100));
		let s = 100;
		return r.maxSize !== void 0 && (s = Gv(Wv({
			groupSize: n,
			panelElement: t,
			styleProp: r.maxSize
		}) / n * 100)), {
			groupResizeBehavior: r.groupResizeBehavior,
			collapsedSize: i,
			collapsible: r.collapsible === !0,
			defaultSize: a,
			disabled: r.disabled,
			minSize: o,
			maxSize: s,
			panelId: e.id
		};
	});
}
function $(e, t = "Assertion error") {
	if (!e) throw Error(t);
}
function Jv(e, t) {
	return Array.from(t).sort(e === "horizontal" ? Yv : Xv);
}
function Yv(e, t) {
	let n = e.element.offsetLeft - t.element.offsetLeft;
	return n === 0 ? e.element.offsetWidth - t.element.offsetWidth : n;
}
function Xv(e, t) {
	let n = e.element.offsetTop - t.element.offsetTop;
	return n === 0 ? e.element.offsetHeight - t.element.offsetHeight : n;
}
function Zv(e) {
	return typeof e == "object" && !!e && "nodeType" in e && e.nodeType === Node.ELEMENT_NODE;
}
function Qv(e, t) {
	return {
		x: e.x >= t.left && e.x <= t.right ? 0 : Math.min(Math.abs(e.x - t.left), Math.abs(e.x - t.right)),
		y: e.y >= t.top && e.y <= t.bottom ? 0 : Math.min(Math.abs(e.y - t.top), Math.abs(e.y - t.bottom))
	};
}
function $v({ orientation: e, rects: t, targetRect: n }) {
	let r = {
		x: n.x + n.width / 2,
		y: n.y + n.height / 2
	}, i, a = Number.MAX_VALUE;
	for (let n of t) {
		let { x: t, y: o } = Qv(r, n), s = e === "horizontal" ? t : o;
		s < a && (a = s, i = n);
	}
	return $(i, "No rect found"), i;
}
var ey;
function ty() {
	return ey === void 0 && (ey = typeof matchMedia == "function" && !!matchMedia("(pointer:coarse)").matches), ey;
}
function ny(e) {
	let { element: t, orientation: n, panels: r, separators: i } = e, a = Jv(n, Array.from(t.children).filter(Zv).map((e) => ({ element: e }))).map(({ element: e }) => e), o = [], s = !1, c = !1, l = -1, u = -1, d = 0, f, p = [];
	{
		let e = -1;
		for (let t of a) t.hasAttribute("data-panel") && (e++, t.hasAttribute("data-disabled") || (d++, l === -1 && (l = e), u = e));
	}
	if (d > 1) {
		let t = -1;
		for (let d of a) if (d.hasAttribute("data-panel")) {
			t++;
			let i = r.find((e) => e.element === d);
			if (i) {
				if (f) {
					let r = f.element.getBoundingClientRect(), a = d.getBoundingClientRect(), m;
					if (c) {
						let e = n === "horizontal" ? new DOMRect(r.right, r.top, 0, r.height) : new DOMRect(r.left, r.bottom, r.width, 0), t = n === "horizontal" ? new DOMRect(a.left, a.top, 0, a.height) : new DOMRect(a.left, a.top, a.width, 0);
						switch (p.length) {
							case 0:
								m = [e, t];
								break;
							case 1: {
								let i = p[0];
								m = [i, $v({
									orientation: n,
									rects: [r, a],
									targetRect: i.element.getBoundingClientRect()
								}) === r ? t : e];
								break;
							}
							default:
								m = p;
								break;
						}
					} else m = p.length ? p : [n === "horizontal" ? new DOMRect(r.right, a.top, a.left - r.right, a.height) : new DOMRect(a.left, r.bottom, a.width, a.top - r.bottom)];
					for (let n of m) {
						let r = "width" in n ? n : n.element.getBoundingClientRect(), a = ty() ? e.resizeTargetMinimumSize.coarse : e.resizeTargetMinimumSize.fine;
						if (r.width < a) {
							let e = a - r.width;
							r = new DOMRect(r.x - e / 2, r.y, r.width + e, r.height);
						}
						if (r.height < a) {
							let e = a - r.height;
							r = new DOMRect(r.x, r.y - e / 2, r.width, r.height + e);
						}
						!s && !(t <= l || t > u) && o.push({
							group: e,
							groupSize: Kv({ group: e }),
							panels: [f, i],
							separator: "width" in n ? void 0 : n,
							rect: r
						}), s = !1;
					}
				}
				c = !1, f = i, p = [];
			}
		} else if (d.hasAttribute("data-separator")) {
			d.ariaDisabled !== null && (s = !0);
			let e = i.find((e) => e.element === d);
			e ? p.push(e) : (f = void 0, p = []);
		} else c = !0;
	}
	return o;
}
var ry = class {
	#e = {};
	addListener(e, t) {
		let n = this.#e[e];
		return n === void 0 ? this.#e[e] = [t] : n.includes(t) || n.push(t), () => {
			this.removeListener(e, t);
		};
	}
	emit(e, t) {
		let n = this.#e[e];
		if (n !== void 0) if (n.length === 1) n[0].call(null, t);
		else {
			let e = !1, r = null, i = Array.from(n);
			for (let n = 0; n < i.length; n++) {
				let a = i[n];
				try {
					a.call(null, t);
				} catch (t) {
					r === null && (e = !0, r = t);
				}
			}
			if (e) throw r;
		}
	}
	removeAllListeners() {
		this.#e = {};
	}
	removeListener(e, t) {
		let n = this.#e[e];
		if (n !== void 0) {
			let e = n.indexOf(t);
			e >= 0 && n.splice(e, 1);
		}
	}
}, iy = {
	cursorFlags: 0,
	state: "inactive"
}, ay = new ry();
function oy() {
	return iy;
}
function sy(e) {
	return ay.addListener("change", e);
}
function cy(e) {
	let t = iy, n = { ...iy };
	n.cursorFlags = e, iy = n, ay.emit("change", {
		prev: t,
		next: n
	});
}
function ly(e) {
	let t = iy;
	iy = e, ay.emit("change", {
		prev: t,
		next: e
	});
}
var uy = (e) => e, dy = () => {}, fy = 1, py = 2, my = 4, hy = 8, gy = 3, _y = 12, vy;
function yy() {
	return vy === void 0 && (vy = !1, typeof window < "u" && (window.navigator.userAgent.includes("Chrome") || window.navigator.userAgent.includes("Firefox")) && (vy = !0)), vy;
}
function by({ cursorFlags: e, groups: t, state: n }) {
	let r = 0, i = 0;
	switch (n) {
		case "active":
		case "hover": t.forEach((e) => {
			if (!e.mutableState.disableCursor) switch (e.orientation) {
				case "horizontal":
					r++;
					break;
				case "vertical":
					i++;
					break;
			}
		});
	}
	if (!(r === 0 && i === 0)) {
		switch (n) {
			case "active":
				if (e && yy()) {
					let t = (e & fy) !== 0, n = (e & py) !== 0, r = (e & my) !== 0, i = (e & hy) !== 0;
					if (t) return r ? "se-resize" : i ? "ne-resize" : "e-resize";
					if (n) return r ? "sw-resize" : i ? "nw-resize" : "w-resize";
					if (r) return "s-resize";
					if (i) return "n-resize";
				}
				break;
		}
		return yy() ? r > 0 && i > 0 ? "move" : r > 0 ? "ew-resize" : "ns-resize" : r > 0 && i > 0 ? "grab" : r > 0 ? "col-resize" : "row-resize";
	}
}
var xy = /* @__PURE__ */ new WeakMap();
function Sy(e) {
	if (e.defaultView === null || e.defaultView === void 0) return;
	let { prevStyle: t, styleSheet: n } = xy.get(e) ?? {};
	n === void 0 && (n = new e.defaultView.CSSStyleSheet(), e.adoptedStyleSheets && (Object.isExtensible(e.adoptedStyleSheets) ? e.adoptedStyleSheets.push(n) : e.adoptedStyleSheets = [...e.adoptedStyleSheets, n]));
	let r = oy();
	switch (r.state) {
		case "active":
		case "hover": {
			let e = by({
				cursorFlags: r.cursorFlags,
				groups: r.hitRegions.map((e) => e.group),
				state: r.state
			}), i = `*, *:hover {cursor: ${e} !important; }`;
			if (t === i) return;
			t = i, e ? n.cssRules.length === 0 ? n.insertRule(i) : n.replaceSync(i) : n.cssRules.length === 1 && n.deleteRule(0);
			break;
		}
		case "inactive":
			t = void 0, n.cssRules.length === 1 && n.deleteRule(0);
			break;
	}
	xy.set(e, {
		prevStyle: t,
		styleSheet: n
	});
}
var Cy = /* @__PURE__ */ new Map(), wy = new ry();
function Ty(e) {
	Cy = new Map(Cy), Cy.delete(e);
}
function Ey(e, t) {
	for (let [t] of Cy) if (t.id === e) return t;
}
function Dy(e, t) {
	for (let [t, n] of Cy) if (t.id === e) return n;
	if (t) throw Error(`Could not find data for Group with id ${e}`);
}
function Oy() {
	return Cy;
}
function ky(e, t) {
	return wy.addListener("groupChange", (n) => {
		n.group.id === e && t(n);
	});
}
function Ay(e, t, n) {
	let r = Cy.get(e);
	Cy = new Map(Cy), Cy.set(e, t), wy.emit("groupChange", {
		group: e,
		isUserInteraction: n?.isUserInteraction === !0,
		prev: r,
		next: t
	});
}
function jy(e) {
	let t = oy(), n = !1;
	switch (t.state) {
		case "active": ly({
			cursorFlags: 0,
			state: "inactive"
		}), t.hitRegions.length > 0 && (Sy(e), n = !0, t.hitRegions.forEach((e) => {
			let t = Dy(e.group.id, !0);
			Ay(e.group, t, { isUserInteraction: !0 });
		}));
	}
	return n;
}
function My(e) {
	e.defaultPrevented || jy(e.currentTarget);
}
function Ny(e, t, n) {
	let r, i = {
		x: Infinity,
		y: Infinity
	};
	for (let a of t) {
		let t = Qv(n, a.rect);
		switch (e) {
			case "horizontal":
				t.x <= i.x && (r = a, i = t);
				break;
			case "vertical":
				t.y <= i.y && (r = a, i = t);
				break;
		}
	}
	return r ? {
		distance: i,
		hitRegion: r
	} : void 0;
}
function Py(e) {
	return typeof e == "object" && !!e && "nodeType" in e && e.nodeType === Node.DOCUMENT_FRAGMENT_NODE;
}
function Fy(e, t) {
	if (e === t) throw Error("Cannot compare node with itself");
	let n = {
		a: Vy(e),
		b: Vy(t)
	}, r;
	for (; n.a.at(-1) === n.b.at(-1);) r = n.a.pop(), n.b.pop();
	$(r, "Stacking order can only be calculated for elements with a common ancestor");
	let i = {
		a: By(zy(n.a)),
		b: By(zy(n.b))
	};
	if (i.a === i.b) {
		let e = r.childNodes, t = {
			a: n.a.at(-1),
			b: n.b.at(-1)
		}, i = e.length;
		for (; i--;) {
			let n = e[i];
			if (n === t.a) return 1;
			if (n === t.b) return -1;
		}
	}
	return Math.sign(i.a - i.b);
}
var Iy = /\b(?:position|zIndex|opacity|transform|webkitTransform|mixBlendMode|filter|webkitFilter|isolation)\b/;
function Ly(e) {
	let t = getComputedStyle(Hy(e) ?? e).display;
	return t === "flex" || t === "inline-flex";
}
function Ry(e) {
	let t = getComputedStyle(e);
	return !!(t.position === "fixed" || t.zIndex !== "auto" && (t.position !== "static" || Ly(e)) || +t.opacity < 1 || "transform" in t && t.transform !== "none" || "webkitTransform" in t && t.webkitTransform !== "none" || "mixBlendMode" in t && t.mixBlendMode !== "normal" || "filter" in t && t.filter !== "none" || "webkitFilter" in t && t.webkitFilter !== "none" || "isolation" in t && t.isolation === "isolate" || Iy.test(t.willChange) || t.webkitOverflowScrolling === "touch");
}
function zy(e) {
	let t = e.length;
	for (; t--;) {
		let n = e[t];
		if ($(n, "Missing node"), Ry(n)) return n;
	}
	return null;
}
function By(e) {
	return e && Number(getComputedStyle(e).zIndex) || 0;
}
function Vy(e) {
	let t = [];
	for (; e;) t.push(e), e = Hy(e);
	return t;
}
function Hy(e) {
	let { parentNode: t } = e;
	return Py(t) ? t.host : t;
}
function Uy(e, t) {
	return e.x < t.x + t.width && e.x + e.width > t.x && e.y < t.y + t.height && e.y + e.height > t.y;
}
function Wy({ groupElement: e, hitRegion: t, pointerEventTarget: n }) {
	if (!Zv(n) || n.contains(e) || e.contains(n)) return !0;
	if (Fy(n, e) > 0) {
		let r = n;
		for (; r;) {
			if (r.contains(e)) return !0;
			if (Uy(r.getBoundingClientRect(), t)) return !1;
			r = r.parentElement;
		}
	}
	return !0;
}
function Gy(e, t) {
	let n = [];
	return t.forEach((t, r) => {
		if (r.disabled) return;
		let i = ny(r), a = Ny(r.orientation, i, {
			x: e.clientX,
			y: e.clientY
		});
		a && a.distance.x <= 0 && a.distance.y <= 0 && Wy({
			groupElement: r.element,
			hitRegion: a.hitRegion.rect,
			pointerEventTarget: e.target
		}) && n.push(a.hitRegion);
	}), n;
}
function Ky(e, t) {
	if (e.length !== t.length) return !1;
	for (let n = 0; n < e.length; n++) if (e[n] != t[n]) return !1;
	return !0;
}
function qy(e, t, n = 0) {
	return Math.abs(Gv(e) - Gv(t)) <= n;
}
function Jy(e, t) {
	return qy(e, t) ? 0 : e > t ? 1 : -1;
}
function Yy({ overrideDisabledPanels: e, panelConstraints: t, prevSize: n, size: r }) {
	let { collapsedSize: i = 0, collapsible: a, disabled: o, maxSize: s = 100, minSize: c = 0 } = t;
	if (o && !e) return n;
	if (Jy(r, c) < 0) if (a) {
		let e = (i + c) / 2;
		r = Jy(r, e) < 0 ? i : c;
	} else r = c;
	return r = Math.min(s, r), r = Gv(r), r;
}
function Xy({ delta: e, initialLayout: t, panelConstraints: n, pivotIndices: r, prevLayout: i, trigger: a }) {
	if (qy(e, 0)) return t;
	let o = a === "imperative-api", s = Object.values(t), c = Object.values(i), l = [...s], [u, d] = r;
	$(u != null, "Invalid first pivot index"), $(d != null, "Invalid second pivot index");
	let f = 0;
	switch (a) {
		case "keyboard":
			{
				let t = e < 0 ? d : u, r = n[t];
				$(r, `Panel constraints not found for index ${t}`);
				let { collapsedSize: i = 0, collapsible: a, minSize: o = 0 } = r;
				if (a) {
					let n = s[t];
					if ($(n != null, `Previous layout not found for panel index ${t}`), qy(n, i)) {
						let t = o - n;
						Jy(t, Math.abs(e)) > 0 && (e = e < 0 ? 0 - t : t);
					}
				}
			}
			{
				let t = e < 0 ? u : d, r = n[t];
				$(r, `No panel constraints found for index ${t}`);
				let { collapsedSize: i = 0, collapsible: a, minSize: o = 0 } = r;
				if (a) {
					let n = s[t];
					if ($(n != null, `Previous layout not found for panel index ${t}`), qy(n, o)) {
						let t = n - i;
						Jy(t, Math.abs(e)) > 0 && (e = e < 0 ? 0 - t : t);
					}
				}
			}
			break;
		default: {
			let t = e < 0 ? d : u, r = n[t];
			$(r, `Panel constraints not found for index ${t}`);
			let i = s[t], { collapsible: a, collapsedSize: o, minSize: c } = r;
			if (a && Jy(i, c) < 0) if (e > 0) {
				let t = c - o, n = t / 2;
				Jy(i + e, c) < 0 && (e = Jy(e, n) <= 0 ? 0 : t);
			} else {
				let t = c - o, n = 100 - t / 2;
				Jy(i - e, c) < 0 && (e = Jy(100 + e, n) > 0 ? 0 : -t);
			}
			break;
		}
	}
	{
		let t = e < 0 ? 1 : -1, r = e < 0 ? d : u, i = 0;
		for (;;) {
			let e = s[r];
			$(e != null, `Previous layout not found for panel index ${r}`);
			let a = Yy({
				overrideDisabledPanels: o,
				panelConstraints: n[r],
				prevSize: e,
				size: 100
			}) - e;
			if (i += a, r += t, r < 0 || r >= n.length) break;
		}
		let a = Math.min(Math.abs(e), Math.abs(i));
		e = e < 0 ? 0 - a : a;
	}
	{
		let t = e < 0 ? u : d;
		for (; t >= 0 && t < n.length;) {
			let r = Math.abs(e) - Math.abs(f), i = s[t];
			$(i != null, `Previous layout not found for panel index ${t}`);
			let a = i - r, c = Yy({
				overrideDisabledPanels: o,
				panelConstraints: n[t],
				prevSize: i,
				size: a
			});
			if (!qy(i, c) && (f += i - c, l[t] = c, f.toFixed(3).localeCompare(Math.abs(e).toFixed(3), void 0, { numeric: !0 }) >= 0)) break;
			e < 0 ? t-- : t++;
		}
	}
	if (Ky(c, l)) return i;
	{
		let t = e < 0 ? d : u, r = s[t];
		$(r != null, `Previous layout not found for panel index ${t}`);
		let i = r + f, a = Yy({
			overrideDisabledPanels: o,
			panelConstraints: n[t],
			prevSize: r,
			size: i
		});
		if (l[t] = a, !qy(a, i)) {
			let t = i - a, r = e < 0 ? d : u;
			for (; r >= 0 && r < n.length;) {
				let i = l[r];
				$(i != null, `Previous layout not found for panel index ${r}`);
				let a = i + t, s = Yy({
					overrideDisabledPanels: o,
					panelConstraints: n[r],
					prevSize: i,
					size: a
				});
				if (qy(i, s) || (t -= s - i, l[r] = s), qy(t, 0)) break;
				e > 0 ? r-- : r++;
			}
		}
	}
	if (!qy(Object.values(l).reduce((e, t) => t + e, 0), 100, .1)) return i;
	let p = Object.keys(i);
	return l.reduce((e, t, n) => (e[p[n]] = t, e), {});
}
function Zy(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let n in e) if (t[n] === void 0 || Jy(e[n], t[n]) !== 0) return !1;
	return !0;
}
function Qy({ layout: e, panelConstraints: t }) {
	let n = Object.values(e), r = [...n], i = r.reduce((e, t) => e + t, 0);
	if (r.length !== t.length) throw Error(`Invalid ${t.length} panel layout: ${r.map((e) => `${e}%`).join(", ")}`);
	if (!qy(i, 100) && r.length > 0) for (let e = 0; e < t.length; e++) {
		let t = r[e];
		$(t != null, `No layout data found for index ${e}`), r[e] = 100 / i * t;
	}
	let a = 0;
	for (let e = 0; e < t.length; e++) {
		let i = n[e];
		$(i != null, `No layout data found for index ${e}`);
		let o = r[e];
		$(o != null, `No layout data found for index ${e}`);
		let s = Yy({
			overrideDisabledPanels: !0,
			panelConstraints: t[e],
			prevSize: i,
			size: o
		});
		o != s && (a += o - s, r[e] = s);
	}
	if (!qy(a, 0)) for (let e = 0; e < t.length; e++) {
		let n = r[e];
		$(n != null, `No layout data found for index ${e}`);
		let i = n + a, o = Yy({
			overrideDisabledPanels: !0,
			panelConstraints: t[e],
			prevSize: n,
			size: i
		});
		if (n !== o && (a -= o - n, r[e] = o, qy(a, 0))) break;
	}
	let o = Object.keys(e);
	return r.reduce((e, t, n) => (e[o[n]] = t, e), {});
}
function $y({ groupId: e, panelId: t }) {
	let n = () => {
		let t = Oy();
		for (let [n, { defaultLayoutDeferred: r, derivedPanelConstraints: i, layout: a, groupSize: o, separatorToPanels: s }] of t) if (n.id === e) return {
			defaultLayoutDeferred: r,
			derivedPanelConstraints: i,
			group: n,
			groupSize: o,
			layout: a,
			separatorToPanels: s
		};
		throw Error(`Group ${e} not found`);
	}, r = () => {
		let e = n().derivedPanelConstraints.find((e) => e.panelId === t);
		if (e !== void 0) return e;
		throw Error(`Panel constraints not found for Panel ${t}`);
	}, i = () => {
		let e = n().group.panels.find((e) => e.id === t);
		if (e !== void 0) return e;
		throw Error(`Layout not found for Panel ${t}`);
	}, a = () => {
		let e = n().layout[t];
		if (e !== void 0) return e;
		throw Error(`Layout not found for Panel ${t}`);
	}, o = ({ nextSize: e, panels: n, prevLayout: r, derivedPanelConstraints: i }) => {
		let o = a(), s = n.findIndex((e) => e.id === t), c = s === 0, l = s === n.length - 1;
		if (l && e < o && (c || n.slice(0, s).every((e, t) => {
			let n = i[t];
			return n?.collapsible && qy(n.collapsedSize, r[n.panelId]);
		}))) {
			let e = n.slice(0, s).reduce((e, t) => e + r[t.id], 0);
			return {
				...r,
				[t]: Gv(100 - e)
			};
		}
		return Xy({
			delta: l ? o - e : e - o,
			initialLayout: r,
			panelConstraints: i,
			pivotIndices: l ? [s - 1, s] : [s, s + 1],
			prevLayout: r,
			trigger: "imperative-api"
		});
	}, s = (e) => {
		if (e === a()) return;
		let { defaultLayoutDeferred: t, derivedPanelConstraints: r, group: i, groupSize: s, layout: c, separatorToPanels: l } = n(), u = Qy({
			layout: o({
				nextSize: e,
				panels: i.panels,
				prevLayout: c,
				derivedPanelConstraints: r
			}),
			panelConstraints: r
		});
		Zy(c, u) || Ay(i, {
			defaultLayoutDeferred: t,
			derivedPanelConstraints: r,
			groupSize: s,
			layout: u,
			separatorToPanels: l
		});
	};
	return {
		collapse: () => {
			let { collapsible: e, collapsedSize: t } = r(), { mutableValues: n } = i(), o = a();
			e && o !== t && (n.expandToSize = o, s(t));
		},
		expand: () => {
			let { collapsible: e, collapsedSize: t, minSize: n } = r(), { mutableValues: o } = i(), c = a();
			if (e && c === t) {
				let e = o.expandToSize ?? n;
				e === 0 && (e = 1), s(e);
			}
		},
		getSize: () => {
			let { group: e } = n(), t = a(), { element: r } = i();
			return {
				asPercentage: t,
				inPixels: e.orientation === "horizontal" ? r.offsetWidth : r.offsetHeight
			};
		},
		isCollapsed: () => {
			let { collapsible: e, collapsedSize: t } = r(), n = a();
			return e && qy(t, n);
		},
		resize: (e) => {
			let { group: t } = n(), { element: r } = i(), a = Kv({ group: t }), o = Gv(Wv({
				groupSize: a,
				panelElement: r,
				styleProp: e
			}) / a * 100);
			s(o);
		}
	};
}
function eb(e) {
	e.defaultPrevented || Gy(e, Oy()).forEach((t) => {
		if (t.separator && !t.separator.disableDoubleClick) {
			let n = t.panels.find((e) => e.panelConstraints.defaultSize !== void 0);
			if (n) {
				let r = n.panelConstraints.defaultSize, i = $y({
					groupId: t.group.id,
					panelId: n.id
				});
				i && r !== void 0 && (i.resize(r), e.preventDefault());
			}
		}
	});
}
function tb(e) {
	let t = Oy();
	for (let [n] of t) if (n.separators.some((t) => t.element === e)) return n;
	throw Error("Could not find parent Group for separator element");
}
function nb({ groupId: e }) {
	let t = () => {
		let t = Oy();
		for (let [n, r] of t) if (n.id === e) return {
			group: n,
			...r
		};
		throw Error(`Could not find Group with id "${e}"`);
	};
	return {
		getLayout() {
			let { defaultLayoutDeferred: e, layout: n } = t();
			return e ? {} : n;
		},
		setLayout(e) {
			let { defaultLayoutDeferred: n, derivedPanelConstraints: r, group: i, groupSize: a, layout: o, separatorToPanels: s } = t(), c = Qy({
				layout: e,
				panelConstraints: r
			});
			return n ? o : (Zy(o, c) || Ay(i, {
				defaultLayoutDeferred: n,
				derivedPanelConstraints: r,
				groupSize: a,
				layout: c,
				separatorToPanels: s
			}), c);
		}
	};
}
function rb(e, t) {
	let n = tb(e), r = Dy(n.id, !0), i = n.separators.find((t) => t.element === e);
	$(i, "Matching separator not found");
	let a = r.separatorToPanels.get(i);
	$(a, "Matching panels not found");
	let o = a.map((e) => n.panels.indexOf(e)), s = nb({ groupId: n.id }).getLayout(), c = Qy({
		layout: Xy({
			delta: t,
			initialLayout: s,
			panelConstraints: r.derivedPanelConstraints,
			pivotIndices: o,
			prevLayout: s,
			trigger: "keyboard"
		}),
		panelConstraints: r.derivedPanelConstraints
	});
	Zy(s, c) || Ay(n, {
		defaultLayoutDeferred: r.defaultLayoutDeferred,
		derivedPanelConstraints: r.derivedPanelConstraints,
		groupSize: r.groupSize,
		layout: c,
		separatorToPanels: r.separatorToPanels
	}, { isUserInteraction: !0 });
}
function ib(e) {
	if (e.defaultPrevented) return;
	let t = e.currentTarget, n = tb(t);
	if (!n.disabled) switch (e.key) {
		case "ArrowDown":
			e.preventDefault(), n.orientation === "vertical" && rb(t, 5);
			break;
		case "ArrowLeft":
			e.preventDefault(), n.orientation === "horizontal" && rb(t, -5);
			break;
		case "ArrowRight":
			e.preventDefault(), n.orientation === "horizontal" && rb(t, 5);
			break;
		case "ArrowUp":
			e.preventDefault(), n.orientation === "vertical" && rb(t, -5);
			break;
		case "End":
			e.preventDefault(), rb(t, 100);
			break;
		case "Enter": {
			e.preventDefault();
			let n = tb(t), { derivedPanelConstraints: r, layout: i, separatorToPanels: a } = Dy(n.id, !0), o = n.separators.find((e) => e.element === t);
			$(o, "Matching separator not found");
			let s = a.get(o);
			$(s, "Matching panels not found");
			let c = s[0], l = r.find((e) => e.panelId === c.id);
			if ($(l, "Panel metadata not found"), l.collapsible) {
				let e = i[c.id];
				rb(t, (l.collapsedSize === e ? n.mutableState.expandedPanelSizes[c.id] ?? l.minSize : l.collapsedSize) - e);
			}
			break;
		}
		case "F6": {
			e.preventDefault();
			let n = tb(t).separators.map((e) => e.element), r = Array.from(n).findIndex((t) => t === e.currentTarget);
			$(r !== null, "Index not found"), n[e.shiftKey ? r > 0 ? r - 1 : n.length - 1 : r + 1 < n.length ? r + 1 : 0].focus({ preventScroll: !0 });
			break;
		}
		case "Home":
			e.preventDefault(), rb(t, -100);
			break;
	}
}
function ab(e) {
	if (e.defaultPrevented || e.pointerType === "mouse" && e.button > 0) return;
	let t = Oy(), n = Gy(e, t), r = /* @__PURE__ */ new Map(), i = !1;
	n.forEach((e) => {
		e.separator && (i || (i = !0, e.separator.element.focus({
			focusVisible: !1,
			preventScroll: !0
		})));
		let n = t.get(e.group);
		n && r.set(e.group, n.layout);
	}), ly({
		cursorFlags: 0,
		hitRegions: n,
		initialLayoutMap: r,
		pointerDownAtPoint: {
			x: e.clientX,
			y: e.clientY
		},
		state: "active"
	}), n.length && e.preventDefault();
}
function ob({ document: e, event: t, hitRegions: n, initialLayoutMap: r, mountedGroups: i, pointerDownAtPoint: a, prevCursorFlags: o }) {
	let s = 0;
	n.forEach((e) => {
		let { group: n, groupSize: o } = e, { orientation: c, panels: l } = n, { disableCursor: u } = n.mutableState, d = 0;
		d = a ? c === "horizontal" ? (t.clientX - a.x) / o * 100 : (t.clientY - a.y) / o * 100 : c === "horizontal" ? t.clientX < 0 ? -100 : 100 : t.clientY < 0 ? -100 : 100;
		let f = r.get(n), p = i.get(n);
		if (!f || !p) return;
		let { defaultLayoutDeferred: m, derivedPanelConstraints: h, groupSize: g, layout: _, separatorToPanels: v } = p;
		if (h && _ && v) {
			let t = Xy({
				delta: d,
				initialLayout: f,
				panelConstraints: h,
				pivotIndices: e.panels.map((e) => l.indexOf(e)),
				prevLayout: _,
				trigger: "mouse-or-touch"
			});
			if (Zy(t, _)) {
				if (d !== 0 && !u) switch (c) {
					case "horizontal":
						s |= d < 0 ? fy : py;
						break;
					case "vertical":
						s |= d < 0 ? my : hy;
						break;
				}
			} else Ay(e.group, {
				defaultLayoutDeferred: m,
				derivedPanelConstraints: h,
				groupSize: g,
				layout: t,
				separatorToPanels: v
			});
		}
	});
	let c = 0;
	t.movementX === 0 ? c |= o & gy : c |= s & gy, t.movementY === 0 ? c |= o & _y : c |= s & _y, cy(c), Sy(e);
}
function sb(e) {
	let t = Oy(), n = oy();
	switch (n.state) {
		case "active": ob({
			document: e.currentTarget,
			event: e,
			hitRegions: n.hitRegions,
			initialLayoutMap: n.initialLayoutMap,
			mountedGroups: t,
			prevCursorFlags: n.cursorFlags
		});
	}
}
function cb(e) {
	if (e.defaultPrevented) return;
	let t = oy(), n = Oy();
	switch (t.state) {
		case "active":
			if (e.buttons === 0) {
				ly({
					cursorFlags: 0,
					state: "inactive"
				}), t.hitRegions.forEach((e) => {
					let t = Dy(e.group.id, !0);
					Ay(e.group, t, { isUserInteraction: !0 });
				});
				return;
			}
			for (let n of t.hitRegions) if (n.separator) {
				let { element: t } = n.separator;
				t.hasPointerCapture?.(e.pointerId) || t.setPointerCapture?.(e.pointerId);
			}
			ob({
				document: e.currentTarget,
				event: e,
				hitRegions: t.hitRegions,
				initialLayoutMap: t.initialLayoutMap,
				mountedGroups: n,
				pointerDownAtPoint: t.pointerDownAtPoint,
				prevCursorFlags: t.cursorFlags
			});
			break;
		default: {
			let r = Gy(e, n);
			r.length === 0 ? t.state !== "inactive" && ly({
				cursorFlags: 0,
				state: "inactive"
			}) : ly({
				cursorFlags: 0,
				hitRegions: r,
				state: "hover"
			}), Sy(e.currentTarget);
			break;
		}
	}
}
function lb(e) {
	if (e.relatedTarget instanceof HTMLIFrameElement) switch (oy().state) {
		case "hover": ly({
			cursorFlags: 0,
			state: "inactive"
		});
	}
}
function ub(e) {
	e.defaultPrevented || e.pointerType === "mouse" && e.button > 0 || jy(e.currentTarget) && e.preventDefault();
}
function db(e) {
	let t = 0, n = 0, r = {};
	for (let i of e) if (i.defaultSize !== void 0) {
		t++;
		let e = Gv(i.defaultSize);
		n += e, r[i.panelId] = e;
	} else r[i.panelId] = void 0;
	let i = e.length - t;
	if (i !== 0) {
		let t = Gv((100 - n) / i);
		for (let n of e) n.defaultSize === void 0 && (r[n.panelId] = t);
	}
	return r;
}
function fb(e, t, n) {
	if (!n[0]) return;
	let r = e.panels.find((e) => e.element === t);
	if (!r || !r.onResize) return;
	let i = Kv({ group: e }), a = e.orientation === "horizontal" ? r.element.offsetWidth : r.element.offsetHeight, o = r.mutableValues.prevSize, s = {
		asPercentage: Gv(a / i * 100),
		inPixels: a
	};
	r.mutableValues.prevSize = s, r.onResize(s, r.id, o);
}
function pb(e, t) {
	if (Object.keys(e).length !== Object.keys(t).length) return !1;
	for (let n in e) if (e[n] !== t[n]) return !1;
	return !0;
}
function mb({ group: e, nextGroupSize: t, prevGroupSize: n, prevLayout: r }) {
	if (n <= 0 || t <= 0 || n === t) return r;
	let i = 0, a = 0, o = !1, s = /* @__PURE__ */ new Map(), c = [];
	for (let l of e.panels) {
		let e = r[l.id] ?? 0;
		switch (l.panelConstraints.groupResizeBehavior) {
			case "preserve-pixel-size": {
				o = !0;
				let r = Gv(e / 100 * n / t * 100);
				s.set(l.id, r), i += r;
				break;
			}
			default:
				c.push(l.id), a += e;
				break;
		}
	}
	if (!o || c.length === 0) return r;
	let l = 100 - i, u = { ...r };
	if (s.forEach((e, t) => {
		u[t] = e;
	}), a > 0) for (let e of c) u[e] = Gv((r[e] ?? 0) / a * l);
	else {
		let e = Gv(l / c.length);
		for (let t of c) u[t] = e;
	}
	return u;
}
function hb(e, t) {
	let n = e.map((e) => e.id), r = Object.keys(t);
	if (n.length !== r.length) return !1;
	for (let e of n) if (!r.includes(e)) return !1;
	return !0;
}
var gb = /* @__PURE__ */ new Map();
function _b(e) {
	let t = !0;
	$(e.element.ownerDocument.defaultView, "Cannot register an unmounted Group");
	let n = e.element.ownerDocument.defaultView.ResizeObserver, r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = new n((n) => {
		for (let r of n) {
			let { borderBoxSize: n, target: i } = r;
			if (i === e.element) {
				if (t) {
					let t = Kv({ group: e });
					if (t === 0) return;
					let n = Dy(e.id);
					if (!n) return;
					let r = qv(e), i = n.defaultLayoutDeferred ? db(r) : n.layout, a = Qy({
						layout: mb({
							group: e,
							nextGroupSize: t,
							prevGroupSize: n.groupSize,
							prevLayout: i
						}),
						panelConstraints: r
					});
					if (!n.defaultLayoutDeferred && Zy(n.layout, a) && pb(n.derivedPanelConstraints, r) && n.groupSize === t) return;
					Ay(e, {
						defaultLayoutDeferred: !1,
						derivedPanelConstraints: r,
						groupSize: t,
						layout: a,
						separatorToPanels: n.separatorToPanels
					});
				}
			} else fb(e, i, n);
		}
	});
	a.observe(e.element), e.panels.forEach((e) => {
		$(!r.has(e.id), `Panel ids must be unique; id "${e.id}" was used more than once`), r.add(e.id), e.onResize && a.observe(e.element);
	});
	let o = Kv({ group: e }), s = qv(e), c = e.panels.map(({ id: e }) => e).join(","), l = e.mutableState.defaultLayout;
	l && (hb(e.panels, l) || (l = void 0));
	let u = Qy({
		layout: e.mutableState.layouts[c] ?? l ?? db(s),
		panelConstraints: s
	}), d = e.element.ownerDocument;
	gb.set(d, (gb.get(d) ?? 0) + 1);
	let f = /* @__PURE__ */ new Map();
	return ny(e).forEach((e) => {
		e.separator && f.set(e.separator, e.panels);
	}), Ay(e, {
		defaultLayoutDeferred: o === 0,
		derivedPanelConstraints: s,
		groupSize: o,
		layout: u,
		separatorToPanels: f
	}), e.separators.forEach((e) => {
		$(!i.has(e.id), `Separator ids must be unique; id "${e.id}" was used more than once`), i.add(e.id), e.element.addEventListener("keydown", ib);
	}), gb.get(d) === 1 && (d.addEventListener("contextmenu", My, !0), d.addEventListener("dblclick", eb, !0), d.addEventListener("pointerdown", ab, !0), d.addEventListener("pointerleave", sb), d.addEventListener("pointermove", cb), d.addEventListener("pointerout", lb), d.addEventListener("pointerup", ub, !0)), function() {
		t = !1, gb.set(d, Math.max(0, (gb.get(d) ?? 0) - 1)), Ty(e), e.separators.forEach((e) => {
			e.element.removeEventListener("keydown", ib);
		}), gb.get(d) || (d.removeEventListener("contextmenu", My, !0), d.removeEventListener("dblclick", eb, !0), d.removeEventListener("pointerdown", ab, !0), d.removeEventListener("pointerleave", sb), d.removeEventListener("pointermove", cb), d.removeEventListener("pointerout", lb), d.removeEventListener("pointerup", ub, !0)), a.disconnect();
	};
}
function vb() {
	let [e, t] = (0, i.useState)({});
	return [e, (0, i.useCallback)(() => t({}), [])];
}
function yb(e) {
	let t = (0, i.useId)();
	return `${e ?? t}`;
}
var bb = typeof window < "u" ? i.useLayoutEffect : i.useEffect;
function xb(e) {
	let t = (0, i.useRef)(e);
	return bb(() => {
		t.current = e;
	}, [e]), (0, i.useCallback)((...e) => t.current?.(...e), [t]);
}
function Sb(...e) {
	return xb((t) => {
		e.forEach((e) => {
			if (e) switch (typeof e) {
				case "function":
					e(t);
					break;
				case "object":
					e.current = t;
					break;
			}
		});
	});
}
function Cb(e) {
	let t = (0, i.useRef)({ ...e });
	return bb(() => {
		for (let n in e) t.current[n] = e[n];
	}, [e]), t.current;
}
var wb = (0, i.createContext)(null);
function Tb(e, t) {
	let n = (0, i.useRef)({
		getLayout: () => ({}),
		setLayout: uy
	});
	(0, i.useImperativeHandle)(t, () => n.current, []), bb(() => {
		Object.assign(n.current, nb({ groupId: e }));
	});
}
function Eb({ children: e, className: t, defaultLayout: n, disableCursor: r, disabled: a, elementRef: o, groupRef: s, id: c, onLayoutChange: l, onLayoutChanged: u, orientation: d = "horizontal", resizeTargetMinimumSize: f = {
	coarse: 20,
	fine: 10
}, style: p, ...m }) {
	let h = (0, i.useRef)({
		onLayoutChange: {},
		onLayoutChanged: {}
	}), g = xb((e) => {
		Zy(h.current.onLayoutChange, e) || (h.current.onLayoutChange = e, l?.(e));
	}), _ = xb((e, t) => {
		Zy(h.current.onLayoutChanged, e) || (h.current.onLayoutChanged = e, u?.(e, { isUserInteraction: t }));
	}), y = yb(c), b = (0, i.useRef)(null), [x, S] = vb(), C = (0, i.useRef)({
		lastExpandedPanelSizes: {},
		layouts: {},
		panels: [],
		resizeTargetMinimumSize: f,
		separators: []
	}), w = Sb(b, o);
	Tb(y, s);
	let T = xb((e, t) => {
		let r = oy(), i = Ey(e), a = Dy(e);
		if (a) {
			let e = !1;
			switch (r.state) {
				case "active":
					e = r.hitRegions.some((e) => e.group === i);
					break;
			}
			return {
				flexGrow: a.layout[t] ?? 1,
				pointerEvents: e ? "none" : void 0
			};
		}
		if (n?.[t]) return { flexGrow: n?.[t] };
	}), E = Cb({
		defaultLayout: n,
		disableCursor: r
	}), D = (0, i.useMemo)(() => ({
		get disableCursor() {
			return !!E.disableCursor;
		},
		getPanelStyles: T,
		id: y,
		orientation: d,
		registerPanel: (e) => {
			let t = C.current;
			return t.panels = Jv(d, [...t.panels, e]), S(), () => {
				t.panels = t.panels.filter((t) => t !== e), S();
			};
		},
		registerSeparator: (e) => {
			let t = C.current;
			return t.separators = Jv(d, [...t.separators, e]), S(), () => {
				t.separators = t.separators.filter((t) => t !== e), S();
			};
		},
		updatePanelProps: (e, { disabled: t }) => {
			let n = C.current.panels.find((t) => t.id === e);
			n && (n.panelConstraints.disabled = t);
			let r = Ey(y), i = Dy(y);
			r && i && Ay(r, {
				...i,
				derivedPanelConstraints: qv(r)
			});
		},
		updateSeparatorProps: (e, { disabled: t, disableDoubleClick: n }) => {
			let r = C.current.separators.find((t) => t.id === e);
			r && (r.disabled = t, r.disableDoubleClick = n);
		}
	}), [
		T,
		y,
		S,
		d,
		E
	]), O = (0, i.useRef)(null);
	return bb(() => {
		let e = b.current;
		if (e === null) return;
		let t = C.current, n;
		if (E.defaultLayout !== void 0 && Object.keys(E.defaultLayout).length === t.panels.length) {
			n = {};
			for (let e of t.panels) {
				let t = E.defaultLayout[e.id];
				t !== void 0 && (n[e.id] = t);
			}
		}
		let r = {
			disabled: !!a,
			element: e,
			id: y,
			mutableState: {
				defaultLayout: n,
				disableCursor: !!E.disableCursor,
				expandedPanelSizes: C.current.lastExpandedPanelSizes,
				layouts: C.current.layouts
			},
			orientation: d,
			panels: t.panels,
			resizeTargetMinimumSize: t.resizeTargetMinimumSize,
			separators: t.separators
		};
		O.current = r;
		let i = _b(r), { defaultLayoutDeferred: o, derivedPanelConstraints: s, layout: c } = Dy(r.id, !0);
		!o && s.length > 0 && (g(c), _(c, !1));
		let l = ky(y, (e) => {
			let { defaultLayoutDeferred: t, derivedPanelConstraints: n, layout: i } = e.next;
			if (t || n.length === 0) return;
			let a = r.panels.map(({ id: e }) => e).join(",");
			r.mutableState.layouts[a] = i, n.forEach((t) => {
				if (t.collapsible) {
					let { layout: n } = e.prev ?? {};
					if (n) {
						let e = qy(t.collapsedSize, i[t.panelId]), a = qy(t.collapsedSize, n[t.panelId]);
						e && !a && (r.mutableState.expandedPanelSizes[t.panelId] = n[t.panelId]);
					}
				}
			});
			let o = oy().state !== "active";
			g(i), o && _(i, e.isUserInteraction);
		});
		return () => {
			O.current = null, i(), l();
		};
	}, [
		a,
		y,
		_,
		g,
		d,
		x,
		E
	]), (0, i.useEffect)(() => {
		let e = O.current;
		e && (e.mutableState.defaultLayout = n, e.mutableState.disableCursor = !!r);
	}), /* @__PURE__ */ (0, v.jsx)(wb.Provider, {
		value: D,
		children: /* @__PURE__ */ (0, v.jsx)("div", {
			...m,
			className: t,
			"data-group": !0,
			"data-testid": y,
			id: y,
			ref: w,
			style: {
				height: "100%",
				width: "100%",
				overflow: "hidden",
				...p,
				display: "flex",
				flexDirection: d === "horizontal" ? "row" : "column",
				flexWrap: "nowrap",
				touchAction: d === "horizontal" ? "pan-y" : "pan-x"
			},
			children: e
		})
	});
}
Eb.displayName = "Group";
function Db() {
	let e = (0, i.useContext)(wb);
	return $(e, "Group Context not found; did you render a Panel or Separator outside of a Group?"), e;
}
function Ob(e, t) {
	let { id: n } = Db(), r = (0, i.useRef)({
		collapse: dy,
		expand: dy,
		getSize: () => ({
			asPercentage: 0,
			inPixels: 0
		}),
		isCollapsed: () => !1,
		resize: dy
	});
	(0, i.useImperativeHandle)(t, () => r.current, []), bb(() => {
		Object.assign(r.current, $y({
			groupId: n,
			panelId: e
		}));
	});
}
function kb({ children: e, className: t, collapsedSize: n = "0%", collapsible: r = !1, defaultSize: a, disabled: o, elementRef: s, groupResizeBehavior: c = "preserve-relative-size", id: l, maxSize: u = "100%", minSize: d = "0%", onResize: f, panelRef: p, style: m, ...h }) {
	let g = !!l, _ = yb(l), y = Cb({ disabled: o }), b = (0, i.useRef)(null), x = Sb(b, s), { getPanelStyles: S, id: C, orientation: w, registerPanel: T, updatePanelProps: E } = Db(), D = f !== null, O = xb((e, t, n) => {
		f?.(e, l, n);
	});
	bb(() => {
		let e = b.current;
		if (e !== null) {
			let t = {
				element: e,
				id: _,
				idIsStable: g,
				mutableValues: {
					expandToSize: void 0,
					prevSize: void 0
				},
				onResize: D ? O : void 0,
				panelConstraints: {
					groupResizeBehavior: c,
					collapsedSize: n,
					collapsible: r,
					defaultSize: a,
					disabled: y.disabled,
					maxSize: u,
					minSize: d
				}
			};
			return T(t);
		}
	}, [
		c,
		n,
		r,
		a,
		D,
		_,
		g,
		u,
		d,
		O,
		T,
		y
	]), (0, i.useEffect)(() => {
		E(_, { disabled: o });
	}, [
		o,
		_,
		E
	]), Ob(_, p);
	let k = () => {
		let e = S(C, _);
		if (e) return JSON.stringify(e);
	}, A = (0, i.useSyncExternalStore)((e) => ky(C, e), k, k), j;
	return j = A ? JSON.parse(A) : a === void 0 ? { flexGrow: 1 } : {
		flexGrow: void 0,
		flexShrink: void 0,
		flexBasis: a
	}, /* @__PURE__ */ (0, v.jsx)("div", {
		...h,
		"data-disabled": o || void 0,
		"data-panel": !0,
		"data-testid": _,
		id: _,
		ref: x,
		style: {
			...Ab,
			display: "flex",
			flexBasis: 0,
			flexShrink: 1,
			overflow: "visible",
			...j
		},
		children: /* @__PURE__ */ (0, v.jsx)("div", {
			className: t,
			style: {
				maxHeight: "100%",
				maxWidth: "100%",
				flexGrow: 1,
				overflow: "auto",
				...m,
				touchAction: w === "horizontal" ? "pan-y" : "pan-x"
			},
			children: e
		})
	});
}
kb.displayName = "Panel";
var Ab = {
	minHeight: 0,
	maxHeight: "100%",
	height: "auto",
	minWidth: 0,
	maxWidth: "100%",
	width: "auto",
	border: "none",
	borderWidth: 0,
	padding: 0,
	margin: 0
};
function jb() {
	return (0, i.useRef)(null);
}
function Mb({ layout: e, panelConstraints: t, panelId: n, panelIndex: r }) {
	let i, a, o = e[n], s = t.find((e) => e.panelId === n);
	if (s) {
		let c = s.maxSize, l = s.collapsible ? s.collapsedSize : s.minSize, u = [r, r + 1];
		a = Qy({
			layout: Xy({
				delta: l - o,
				initialLayout: e,
				panelConstraints: t,
				pivotIndices: u,
				prevLayout: e
			}),
			panelConstraints: t
		})[n], i = Qy({
			layout: Xy({
				delta: c - o,
				initialLayout: e,
				panelConstraints: t,
				pivotIndices: u,
				prevLayout: e
			}),
			panelConstraints: t
		})[n];
	}
	return {
		valueControls: n,
		valueMax: i,
		valueMin: a,
		valueNow: o
	};
}
function Nb({ children: e, className: t, disabled: n, disableDoubleClick: r, elementRef: a, id: o, style: s, ...c }) {
	let l = yb(o), u = Cb({
		disabled: n,
		disableDoubleClick: r
	}), [d, f] = (0, i.useState)({}), [p, m] = (0, i.useState)("inactive"), [h, g] = (0, i.useState)(!1), _ = (0, i.useRef)(null), y = Sb(_, a), { disableCursor: b, id: x, orientation: S, registerSeparator: C, updateSeparatorProps: w } = Db(), T = S === "horizontal" ? "vertical" : "horizontal";
	bb(() => {
		let e = _.current;
		if (e !== null) {
			let t = {
				disabled: u.disabled,
				disableDoubleClick: u.disableDoubleClick,
				element: e,
				id: l
			}, n = C(t), r = sy((e) => {
				m(e.next.state !== "inactive" && e.next.hitRegions.some((e) => e.separator === t) ? e.next.state : "inactive");
			}), i = ky(x, (e) => {
				let { derivedPanelConstraints: n, layout: r, separatorToPanels: i } = e.next, a = i.get(t);
				if (a) {
					let e = a[0], t = a.indexOf(e);
					f(Mb({
						layout: r,
						panelConstraints: n,
						panelId: e.id,
						panelIndex: t
					}));
				}
			});
			return () => {
				r(), i(), n();
			};
		}
	}, [
		x,
		l,
		C,
		u
	]), (0, i.useEffect)(() => {
		w(l, {
			disabled: n,
			disableDoubleClick: r
		});
	}, [
		n,
		r,
		l,
		w
	]);
	let E;
	n && !b && (E = "not-allowed");
	let D;
	if (n) D = "disabled";
	else switch (p) {
		case "active":
			D = "active";
			break;
		default: D = h ? "focus" : p;
	}
	return /* @__PURE__ */ (0, v.jsx)("div", {
		...c,
		"aria-controls": d.valueControls,
		"aria-disabled": n || void 0,
		"aria-orientation": T,
		"aria-valuemax": d.valueMax,
		"aria-valuemin": d.valueMin,
		"aria-valuenow": d.valueNow,
		children: e,
		className: t,
		"data-separator": D,
		"data-testid": l,
		id: l,
		onBlur: () => g(!1),
		onFocus: () => g(!0),
		ref: y,
		role: "separator",
		style: {
			flexBasis: "auto",
			cursor: E,
			...s,
			flexGrow: 0,
			flexShrink: 0,
			touchAction: "none"
		},
		tabIndex: n ? void 0 : 0
	});
}
Nb.displayName = "Separator";
//#endregion
//#region src/components/ui/resizable.tsx
function Pb({ className: e, ...t }) {
	return /* @__PURE__ */ (0, v.jsx)(Eb, {
		"data-slot": "resizable-panel-group",
		className: Z("flex h-full w-full aria-[orientation=vertical]:flex-col", e),
		...t
	});
}
function Fb({ ...e }) {
	return /* @__PURE__ */ (0, v.jsx)(kb, {
		"data-slot": "resizable-panel",
		...e
	});
}
function Ib({ withHandle: e, className: t, ...n }) {
	return /* @__PURE__ */ (0, v.jsx)(Nb, {
		"data-slot": "resizable-handle",
		className: Z("relative flex w-px items-center justify-center bg-border after:absolute after:inset-y-0 after:left-1/2 after:w-1 after:-translate-x-1/2 focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:outline-hidden aria-[orientation=horizontal]:h-px aria-[orientation=horizontal]:w-full aria-[orientation=horizontal]:after:left-0 aria-[orientation=horizontal]:after:h-1 aria-[orientation=horizontal]:after:w-full aria-[orientation=horizontal]:after:translate-x-0 aria-[orientation=horizontal]:after:-translate-y-1/2 [&[aria-orientation=horizontal]>div]:rotate-90", t),
		...n,
		children: e && /* @__PURE__ */ (0, v.jsx)("div", {
			className: "z-10 flex h-4 w-3 items-center justify-center rounded-xs border bg-border",
			children: /* @__PURE__ */ (0, v.jsx)(Fd, { className: "size-2.5" })
		})
	});
}
//#endregion
//#region src/lib/admin-panels-layout.ts
var Lb = "map-preview", Rb = "settings", zb = "admin_panels_layout", Bb = "mapsvg-admin-panels-left-width", Vb = {
	[Lb]: 50,
	[Rb]: 50
};
function Hb(e) {
	return Math.min(80, Math.max(20, e));
}
function Ub(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return null;
	let t = e, n = Number(t[Lb]), r = Number(t[Rb]);
	if (!Number.isFinite(n) || !Number.isFinite(r)) return null;
	let i = Hb(n);
	return {
		[Lb]: i,
		[Rb]: Hb(100 - i)
	};
}
function Wb(e) {
	if (typeof e == "string") {
		let t = e.trim();
		if (!t) return null;
		if (/^\d+(\.\d+)?$/.test(t)) {
			let e = Hb(parseFloat(t));
			return {
				[Lb]: e,
				[Rb]: Hb(100 - e)
			};
		}
		try {
			return Ub(JSON.parse(t));
		} catch {
			return null;
		}
	}
	return Ub(e);
}
function Gb() {
	try {
		let e = localStorage.getItem(Bb);
		if (e === null) return null;
		let t = parseFloat(e);
		if (!Number.isFinite(t)) return null;
		let n = Hb(t);
		return {
			[Lb]: n,
			[Rb]: Hb(100 - n)
		};
	} catch {
		return null;
	}
}
function Kb(e) {
	return Wb((e && typeof e == "object" && !Array.isArray(e) ? e : Sm().options)?.[zb]) || Gb() || { ...Vb };
}
function qb() {
	let e = Sm();
	return {
		base: e.apiUrl.replace(/\/?$/, ""),
		nonce: e.nonce
	};
}
async function Jb(e) {
	let t = Ub(e) ?? Vb, n = JSON.stringify(t), { base: r, nonce: i } = qb(), a = window.mapsvgReactAdminParams;
	a && typeof a.options == "object" && a.options && (a.options[zb] = n);
	try {
		localStorage.setItem(Bb, String(t[Lb]));
	} catch {}
	let o = await Am(`${r}/admin/preferences`, {
		method: "POST",
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			"X-WP-Nonce": i
		},
		credentials: "same-origin",
		body: JSON.stringify({
			name: "panels_layout",
			value: t
		})
	});
	if (!o.ok) throw Error(`Failed to save panel layout (${o.status})`);
}
//#endregion
//#region src/lib/ai-draft-actions.ts
var Yb = "mapsvg:ai-draft-action-request", Xb = "mapsvg:apply-prepared-svg", Zb = /* @__PURE__ */ new Map(), Qb = /* @__PURE__ */ new Set();
function $b(e) {
	Zb.delete(e.mapId);
	try {
		e.map.destroy();
	} catch {}
}
function ex(e) {
	Zb.has(e) && Qb.add(e);
}
function tx(e) {
	Qb.delete(e);
	let t = Zb.get(e);
	t && $b(t);
}
//#endregion
//#region src/lib/map-draft.ts
var nx = /* @__PURE__ */ new Set();
function rx(e) {
	nx.add(e);
}
function ix(e) {
	nx.delete(e);
}
function ax(e) {
	return nx.has(e);
}
function ox(e) {
	let t = e && typeof e == "object" && typeof e.getData == "function" ? e.getData().options : e?.options;
	return !t || typeof t != "object" ? {} : JSON.parse(JSON.stringify(t));
}
function sx(e) {
	if (typeof e != "object" || !e) return JSON.stringify(e) ?? "null";
	if (Array.isArray(e)) return `[${e.map((e) => sx(e)).join(",")}]`;
	let t = e;
	return `{${Object.keys(t).sort().map((e) => `${JSON.stringify(e)}:${sx(t[e])}`).join(",")}}`;
}
function cx(e) {
	let t = sx(e), n = 2166136261;
	for (let e = 0; e < t.length; e += 1) n ^= t.charCodeAt(e), n = Math.imul(n, 16777619);
	return `${(n >>> 0).toString(16)}:${t.length}`;
}
function lx(e) {
	let t = { ...e };
	return delete t.title, t.useShadowRoot === !0 && delete t.useShadowRoot, cx(t);
}
function ux(e) {
	return typeof e.title == "string" ? e.title : "";
}
function dx(e, t, n) {
	return lx(e) === t && (n === void 0 || ux(e) === n);
}
function fx(e, t, n = e.baselineFingerprint) {
	let r = {
		...e.options,
		title: t
	};
	return dx(r, e.baselineOptionsFingerprint, t) ? null : {
		...e,
		options: r,
		baselineTitle: t,
		baselineFingerprint: n,
		draftFingerprint: lx(r),
		conflicted: !1,
		updatedAt: Date.now()
	};
}
//#endregion
//#region src/lib/map-svg-operations.ts
function px(e) {
	return {
		map: e,
		source: typeof e.options.source == "string" ? e.options.source : "",
		draftId: nh(e.id).activeId
	};
}
function mx(e) {
	return Pp() === e.map && e.map.options.source === e.source && (e.draftId === void 0 || e.draftId === nh(e.map.id).activeId);
}
function hx(e, t) {
	if (t.signal?.aborted || !mx(e)) throw Error("This SVG editor is no longer active.");
	if (!Number.isSafeInteger(e.map.id) || e.map.id <= 0 || !e.source) throw Error("Choose a saved map with an SVG file.");
	if (Q.getState().mapDrafts[String(e.map.id)]?.conflicted) throw Error("Resolve the map draft conflict before editing its SVG file.");
}
async function gx(e, t) {
	let { apiUrl: n, nonce: r } = Sm(), i = await Am(Hm(n, e), {
		method: "POST",
		credentials: "same-origin",
		headers: {
			Accept: "application/json",
			"X-WP-Nonce": r
		},
		body: t
	}), a = await i.json().catch(() => null);
	if (!i.ok || !a || typeof a != "object" || a.error) {
		let e = a?.error ?? a?.message;
		throw Error(typeof e == "string" ? e : `SVG operation failed (${i.status}).`);
	}
	return a;
}
function _x(e) {
	if (typeof e != "number" && (typeof e != "string" || !/^\d+$/.test(e))) return 0;
	let t = Number(e);
	return Number.isSafeInteger(t) && t > 0 ? t : 0;
}
function vx(e) {
	return Math.max(_x(e.map.svgFileLastChanged), _x(e.map.getData?.().svgFileLastChanged));
}
function yx(e) {
	let t = _x(e);
	if (!t) throw Error("The server did not return the saved SVG revision.");
	return t;
}
function bx(e, t) {
	mx(e) && (t !== void 0 && (e.map.svgFileLastChanged = t), window.dispatchEvent(new CustomEvent("mapsvg:options-replace", { detail: {
		mapId: e.map.id,
		options: ox(e.map)
	} })));
}
function xx(e, t, n) {
	let r = Q.getState(), i = e.map.id, a = String(i), o = Pp();
	if (Number(t?.id) !== i || !t.options || typeof t.options.source != "string") throw Error("The server did not return the saved SVG source.");
	let s = t.svgFileLastChanged === void 0 ? void 0 : yx(t.svgFileLastChanged);
	if (o?.id === i && !mx(e) || o?.id !== i && !r.mapSessions[a] && !r.mapDrafts[a] && !r.mapServerBaselines[a]) return;
	let c = o?.id === i ? ox(o) : r.mapDrafts[a]?.options ?? ox(e.map), l = { ...c };
	if (c.source === e.source || c.source === t.options.source) for (let e of n ? [
		"source",
		"width",
		"height",
		"viewBox"
	] : ["source"]) Object.prototype.hasOwnProperty.call(t.options, e) ? l[e] = structuredClone(t.options[e]) : delete l[e];
	let u = lx(t.options), d = ux(t.options);
	r.setMapServerBaseline(i, u), r.setMapBaseline(i, u), r.setMapTitleBaseline(i, d), dx(l, u, d) ? r.clearMapDraft(i) : r.setMapDraft(i, {
		options: l,
		baselineFingerprint: u,
		baselineOptionsFingerprint: u,
		baselineTitle: d,
		draftFingerprint: lx(l),
		updatedAt: Date.now()
	}), o?.id === i ? (l.source === t.options.source && s !== void 0 && (o.svgFileLastChanged = s), window.dispatchEvent(new CustomEvent("mapsvg:options-replace", { detail: {
		mapId: i,
		options: l
	} }))) : tx(i);
}
async function Sx(e, t, n, r = vx(e)) {
	let i = nh(e.map.id);
	if (i.ready && i.activeId != null) {
		let r = xp(e.map);
		i.capture({
			...i.active.snapshot,
			options: ox(e.map)
		});
		let { options: a } = await i.replaceSvg(e.source, t, r.activePageId() ?? "", r.activeId, e.draftId);
		hx(e, {});
		let o = {
			...ox(e.map),
			source: a.source
		};
		if (n) for (let e of [
			"width",
			"height",
			"viewBox"
		]) o[e] = a[e];
		a.svgAsset ? o.svgAsset = a.svgAsset : delete o.svgAsset, window.dispatchEvent(new CustomEvent("mapsvg:options-replace", { detail: {
			mapId: e.map.id,
			options: o
		} }));
		return;
	}
	xx(e, (await gx("/svgfile/map-source", new URLSearchParams({
		mapId: String(e.map.id),
		source: t,
		expectedSource: e.source,
		resetGeometry: String(n),
		svgFileLastChanged: String(r)
	}))).map, n);
}
async function Cx(e, t, n = {}) {
	hx(e, n), !(!t || t === e.source) && (n.onSubmitted?.(), await Sx(e, t, !0));
}
async function wx(e, t, n = {}) {
	if (hx(e, n), n.onSubmitted?.(), nh(e.map.id).ready) {
		if (t) throw Error("Region titles are shared Database records. Edit them in Database; draft reload preserves shared titles.");
		bx(e);
		return;
	}
	let r = await gx("/svgfile/reload", new URLSearchParams({
		"file[relativeUrl]": e.source,
		updateTitles: String(t)
	}));
	n.signal?.aborted || bx(e, yx(r.regionSync?.svgFileLastChanged));
}
function Tx(e) {
	let t = window, n = t.mapsvgFrontendParams?.routes?.uploads ?? t.mapsvg?.routes?.uploads;
	if (!n) return !1;
	let r = new URL(e, window.location.href), i = new URL(n, window.location.href);
	return r.origin === i.origin && r.pathname.startsWith(i.pathname.replace(/\/$/, "") + "/");
}
async function Ex(e, t, n = {}) {
	if (hx(e, n), !t.trim()) throw Error("The drawing editor returned an empty SVG.");
	n.onSubmitted?.();
	let r = nh(e.map.id);
	if (r.ready) {
		r.capture({
			...r.active.snapshot,
			options: ox(e.map)
		});
		let i = await r.saveSvg(e.source, t, n.resetGeometry === !0, e.draftId);
		hx(e, n);
		let a = {
			...ox(e.map),
			source: i.options.source
		};
		if (i.options.svgAsset ? a.svgAsset = structuredClone(i.options.svgAsset) : delete a.svgAsset, n.resetGeometry) for (let e of [
			"width",
			"height",
			"viewBox"
		]) a[e] = i.options[e];
		e.map.svgFileLastChanged = Number(i.svgFileLastChanged), window.dispatchEvent(new CustomEvent("mapsvg:options-replace", { detail: {
			mapId: e.map.id,
			options: a,
			preserveWorkspace: n.preserveWorkspace === !0
		} }));
		return;
	}
	let i = e.source;
	if (!Tx(i)) {
		if (!e.pendingSource) {
			let t = await gx("/svgfile/copy", new URLSearchParams({ "file[path]": i }));
			if (typeof t.file?.relativeUrl != "string" || !t.file.relativeUrl) throw Error("The server did not return a writable SVG copy.");
			e.pendingSource = t.file.relativeUrl;
		}
		i = e.pendingSource;
	}
	hx(e, n);
	let a = new URL(i, window.location.href).pathname.split("/").pop(), o = a ? decodeURIComponent(a) : "";
	if (!o || !/\.svg$/i.test(o)) throw Error("The SVG file has an invalid filename.");
	let s = new FormData();
	s.append("file", new Blob([t], { type: "image/svg+xml" }), o), s.append("path", i);
	let c = Math.max(vx(e), i === e.pendingSource ? e.pendingSvgFileLastChanged ?? 0 : 0);
	s.append("svgFileLastChanged", String(c));
	let l = yx((await gx("/svgfile/update", s)).svgFileLastChanged);
	if (l <= c) throw Error("The server did not advance the saved SVG revision.");
	i === e.source ? n.signal?.aborted || (n.resetGeometry ? await Sx(e, i, !0, l) : bx(e, l)) : (e.pendingSvgFileLastChanged = l, hx(e, n), await Sx(e, i, n.resetGeometry === !0, l));
}
//#endregion
//#region ../mapsvg/Map/pageBindings.ts
function Dx(e, t) {
	return typeof e.perPage == "number" ? e.perPage : e.perPage === null ? t ?? 50 : e.pagination.on ? e.pagination.perpage : t ?? 5e3;
}
function Ox(e, { pagination: t, ...n }) {
	let { on: r, perpage: i, showIn: a } = t;
	return JSON.stringify([
		e,
		n,
		r,
		i,
		a
	]);
}
function kx(e, t, n = Ax(e)) {
	let r = t === "map" ? e?.showPagination : e?.menu?.showPagination;
	if (typeof r == "boolean") return r;
	let i = jx(e, Nx(e, "directory"), n).pagination;
	return !!i.on && i.perpage !== 0 && [t, "both"].includes(i.showIn);
}
function Ax(e) {
	let t = e?.scenes ?? [], n = e?.stateGraph?.defaultStateId;
	return e?.stateGraph?.states?.find((e) => e.id === n)?.sceneId ?? t.find((e) => `scene:${e.id}` === n)?.id ?? t[0]?.id ?? "scene-1";
}
function jx(e, t, n = Ax(e)) {
	let r = (e?.scenes?.find((e) => e.id === n))?.dataBindings?.[t] ?? {}, i = t === "objects" ? "getObjects" : "getRegions", a = r.queryId || i, o = (e?.menu?.source === "regions" ? "regions" : "objects") === t, s = t === "objects" ? e?.database?.pagination : { on: !1 }, c = o && a === i && e?.menu?.sortBy ? [{ [e.menu.sortBy]: e.menu.sortDirection === "asc" ? "asc" : "desc" }] : void 0, l = o && e?.menu?.filterout?.field ? { [e.menu.filterout.field]: e.menu.filterout.val } : void 0;
	return {
		...r,
		queryId: a,
		orderBy: r.orderBy ?? c,
		filterout: r.filterout ?? l,
		disableOn: {
			initialLoad: t === "objects" && e?.database?.loadOnStart === !1,
			emptyFilters: t === "objects" && e?.database?.noFiltersNoLoad === !0,
			...r.disableOn
		},
		pagination: {
			on: !1,
			perpage: 30,
			showIn: "both",
			next: "Next",
			prev: "Prev.",
			...s,
			...r.pagination
		},
		refetch: {
			on: !1,
			value: 5,
			unit: "s",
			...t === "objects" ? e?.database?.autoRefetch : e?.database?.regionsAutoRefetch,
			...r.refetch
		}
	};
}
function Mx(e) {
	let t = (e) => e == null ? !1 : typeof e == "string" ? e.trim().length > 0 : typeof e != "object" || Object.values(e).some(t);
	return !!e.search?.trim() || Object.entries(e.filters ?? {}).some(([e, n]) => e !== "includeOrphans" && t(n));
}
function Nx(e, t) {
	let n = e?.[t === "directory" ? "menu" : "filters"];
	return n?.binding === "regions" || !n?.binding && n?.source === "regions" ? "regions" : "objects";
}
//#endregion
//#region src/lib/region-svg-sync.ts
function Px(e) {
	let t = xp(e), n = t.activePageId();
	if (!n) throw Error("Select a Page with a Regions Query first.");
	return {
		...px(e),
		pageId: n,
		stateId: t.activeId,
		prefix: String(e.options.regionPrefix ?? ""),
		binding: JSON.stringify(jx(e.options, "regions", n))
	};
}
function Fx(e) {
	if (!mx(e) || String(e.map.options.regionPrefix ?? "") !== e.prefix) return !1;
	let t = xp(e.map);
	return t.activePageId() === e.pageId && t.activeId === e.stateId && JSON.stringify(jx(e.map.options, "regions", e.pageId)) === e.binding;
}
function Ix(e) {
	if (!Fx(e)) throw Error("The draft, SVG or Regions binding changed. Open synchronization again.");
	let t = nh(e.map.id);
	if (!t.ready || e.draftId == null || t.activeId !== e.draftId || !t.active) throw Error("Open a saved draft before synchronizing Regions.");
	if (t.active.conflicted) throw Error("Resolve the draft conflict before synchronizing Regions.");
	if (t.offline) throw Error("Connect to the server before synchronizing Regions.");
	return {
		session: t,
		copy: t.active
	};
}
async function Lx(e, t) {
	let { session: n } = Ix(e), r = e.map.getData?.();
	r && n.capture(r), await n.flush(e.draftId);
	let { copy: i } = Ix(e);
	if (i.dirty) throw Error("The draft changed while saving. Review the changes again.");
	let a = await qm(`/apps/${e.map.id}/drafts/${e.draftId}/regions-${t}/preview`, "POST", {
		revision: i.revision,
		pageId: e.pageId,
		stateId: e.stateId
	});
	return Ix(e), a;
}
var Rx = (e) => Lx(e, "sync"), zx = (e) => Lx(e, "cleanup"), Bx = (e, t) => Hx(e, t, "sync"), Vx = async (e, t) => (await Hx(e, t, "cleanup")).deleted;
async function Hx(e, t, n) {
	let { copy: r } = Ix(e);
	if (r.dirty || r.revision !== t.revision) throw Error("The draft changed after this preview. Review the changes again.");
	let i = await qm(`/apps/${e.map.id}/drafts/${e.draftId}/regions-${n}`, "POST", {
		revision: t.revision,
		pageId: e.pageId,
		stateId: e.stateId,
		token: t.token
	});
	return Fx(e) && e.map.regionsRepository?.reload?.({ automatic: !0 }), i;
}
//#endregion
//#region src/lib/prepared-svg-operation.ts
async function Ux(e) {
	let t = Pp(), n = nh(e.mapId);
	if (!t || t.id !== e.mapId || n.activeId !== e.draftId || !n.ready || !n.active || n.active.conflicted || n.offline || n.busy || n.transitioning) throw Error("Keep the same ready online draft open to apply detected zones");
	let r = px(t), i = Px(t), a = await e.prepare();
	if (a.draftId !== e.draftId || a.source !== r.source || typeof a.svg != "string") throw Error("The proposal source changed");
	a.alreadyApplied || await Ex(r, a.svg, { preserveWorkspace: !0 });
	let o = Pp();
	for (let e = 0; e < 200 && (!o || !a.alreadyApplied && o === t); e++) await new Promise((e) => setTimeout(e, 50)), o = Pp();
	if (!o || o.id !== e.mapId || n.activeId !== e.draftId) throw Error("The active App/draft changed after SVG save");
	let s = Px(o);
	if (s.pageId !== i.pageId || s.stateId !== i.stateId || s.binding !== i.binding || s.prefix !== i.prefix) throw Error("The Page, Scene or Regions binding changed after detection");
	if (a.syncRegions !== !1) {
		let e = await Rx(s);
		e.additions.length && await Bx(s, e);
	}
	return await e.complete(s.pageId, s.stateId), { count: a.regionIds.length };
}
//#endregion
//#region src/lib/ai-publish.ts
var Wx = "mapsvg:ai-publish-request";
//#endregion
//#region src/lib/bound-runtime-collections.ts
function Gx(e) {
	let t = e, n = e.options.database?.schemas;
	return [...new Set(["objects", "regions"].flatMap((e) => {
		let r = (e === "objects" ? t.objectsRepository : t.regionsRepository)?.getSchema?.()?.name || n?.[e]?.name;
		return typeof r == "string" && r ? [r] : [];
	}))];
}
//#endregion
//#region src/lib/table-images.ts
function Kx(e) {
	let t = e.split(/[?#]/, 1)[0].split("/").pop() ?? "";
	try {
		return decodeURIComponent(t);
	} catch {
		return t;
	}
}
function qx(...e) {
	return e.find((e) => typeof e == "string" && !!e.trim())?.trim() ?? "";
}
function Jx(e) {
	let t = e && typeof e == "object" ? e : {}, n = t.sizes && typeof t.sizes == "object" ? t.sizes : {}, r = (e) => {
		let t = n[e];
		return t && typeof t == "object" && "url" in t ? t.url : void 0;
	}, i = qx(e, t.full, t.url, t.src, r("full")), a = qx(t.thumbnail, r("thumbnail"), t.medium, r("medium"), t.large, i), o = qx(t.filename, t.name, Kx(i || a), t.title);
	if (!a && !o) return null;
	try {
		let { protocol: e } = new URL(a, "https://example.invalid/");
		if (e === "http:" || e === "https:") return {
			src: a,
			name: o
		};
	} catch {}
	return o ? {
		src: "",
		name: o
	} : null;
}
function Yx(e) {
	let t = e;
	if (typeof e == "string" && /^\s*[[{]/.test(e)) try {
		t = JSON.parse(e);
	} catch {
		return [];
	}
	return (Array.isArray(t) ? t : [t]).map(Jx).filter((e) => e !== null);
}
//#endregion
//#region src/components/form-builder/location-field/value.ts
function Xx(e) {
	if (typeof e == "function") return Number(e());
	if (typeof e == "number") return Number(e);
}
function Zx(e) {
	return e && typeof e == "object" ? { ...e } : null;
}
function Qx(e) {
	let t = Zx(e)?.address, n = t && (t.formatted || t.address_formatted || t.formatted_address);
	return typeof n == "string" ? n : "";
}
function $x(e) {
	let t = Zx(e);
	return t ? Qx(t) || (t.geoPoint ? `${t.geoPoint.lat},${t.geoPoint.lng}` : t.svgPoint ? `${t.svgPoint.x},${t.svgPoint.y}` : "") : "";
}
function eS(e, t) {
	let n = Xx(e.geometry?.location?.lat), r = Xx(e.geometry?.location?.lng);
	if (n == null || r == null || Number.isNaN(n) || Number.isNaN(r)) return null;
	let i = { formatted: e.formatted_address };
	return (e.address_components ?? []).forEach((e) => {
		let t = e.types?.[0];
		t && (i[t] = e.long_name, e.short_name && e.short_name !== e.long_name && (i[`${t}_short`] = e.short_name));
	}), {
		address: i,
		geoPoint: {
			lat: n,
			lng: r
		},
		img: t,
		imagePath: t,
		markerImagePath: t
	};
}
function tS(e, t) {
	let n = e.trim().match(/^([-+]?(?:\d+(?:\.\d+)?)),\s*([-+]?(?:\d+(?:\.\d+)?))$/);
	if (!n) return null;
	let r = Number(n[1]), i = Number(n[2]);
	return Number.isNaN(r) || Number.isNaN(i) || r < -90 || r > 90 || i < -180 || i > 180 ? null : {
		address: { formatted: `${r},${i}` },
		geoPoint: {
			lat: r,
			lng: i
		},
		img: t,
		imagePath: t,
		markerImagePath: t
	};
}
function nS(e, t) {
	let n = Zx(e);
	return n ? {
		...n,
		img: t,
		imagePath: t,
		markerImagePath: t
	} : null;
}
function rS(e, t = "") {
	let n = Zx(e), r = n?.markerImagePath || n?.imagePath || n?.img;
	return typeof r == "string" && r ? r : t;
}
function iS(e) {
	return e.relativeUrl || e.url || "";
}
//#endregion
//#region src/lib/collection-field-flags.ts
function aS(e) {
	return e === !0 || e === 1 || typeof e == "string" && [
		"1",
		"true",
		"on",
		"yes"
	].includes(e.trim().toLowerCase());
}
function oS(e) {
	return e.type?.toLowerCase() === "id" && (e.auto_increment == null || aS(e.auto_increment));
}
//#endregion
//#region src/lib/mapsvg-api.ts
async function sS(e, t) {
	return (await hS(`/schemas/${encodeURIComponent(String(e))}/editor-defaults`, void 0, t)).defaults;
}
async function cS(e, t) {
	await gS("PATCH", `/schemas/${encodeURIComponent(String(e))}/editor-defaults`, t);
}
async function lS(e) {
	return (await hS("/location-picker/maps", void 0, e)).items;
}
async function uS(e, t) {
	return (await hS(`/location-picker/maps/${e}`, void 0, t)).map;
}
var dS = class extends Error {
	status;
	code;
	issues;
	constructor(e, t, n) {
		super(e), this.name = "MapSvgApiError", this.status = t, this.code = n?.code, this.issues = n?.issues;
	}
};
function fS(e) {
	if (!e || typeof e != "object" || Array.isArray(e)) return {};
	let t = e, n = t.error && typeof t.error == "object" && !Array.isArray(t.error) ? t.error : null, r = t.data && typeof t.data == "object" && !Array.isArray(t.data) ? t.data : null;
	return {
		message: typeof t.error == "string" ? t.error : typeof n?.message == "string" ? n.message : typeof r?.error == "string" ? r.error : void 0,
		code: typeof t.code == "string" ? t.code : typeof n?.code == "string" ? n.code : void 0,
		issues: Array.isArray(t.issues) ? t.issues : Array.isArray(n?.issues) ? n.issues : void 0
	};
}
function pS() {
	let e = Sm();
	return {
		base: e.apiUrl,
		nonce: e.nonce
	};
}
function mS(e, t, n) {
	let r = Hm(e, t.startsWith("/") ? t : `/${t}`);
	if (!n) return r;
	let i = r.indexOf("?"), a = i < 0 ? r : r.slice(0, i), o = new URLSearchParams(i < 0 ? "" : r.slice(i + 1));
	for (let [e, t] of Object.entries(n)) o.set(e, String(t));
	return a + (o.size ? "?" + o.toString() : "");
}
async function hS(e, t, n) {
	let { base: r, nonce: i } = pS(), a = await Am(mS(r, e, t), {
		headers: {
			Accept: "application/json",
			"X-WP-Nonce": i
		},
		credentials: "same-origin",
		...n ? { signal: n } : {}
	});
	if (!a.ok) throw Error(`API ${a.status}: ${e}`);
	return await a.json();
}
async function gS(e, t, n, r) {
	let { base: i, nonce: a } = pS(), o = await Am(mS(i, t), {
		method: e,
		headers: {
			Accept: "application/json",
			"Content-Type": "application/json",
			"X-WP-Nonce": a
		},
		credentials: "same-origin",
		body: n === void 0 ? void 0 : JSON.stringify(n),
		...r ? { signal: r } : {}
	});
	if (!o.ok) {
		let e = fS(await o.json().catch(() => null));
		throw new dS(e.message || `API ${o.status}: ${t}`, o.status, {
			code: e.code,
			issues: e.issues
		});
	}
	return await o.json().catch(() => ({}));
}
async function _S(e, t, n) {
	return gS("POST", e, t, n);
}
async function vS(e, t) {
	return gS("PUT", e, t);
}
function yS(e) {
	return e.bindings?.svg || e.type === "region" ? !0 : !!(e.name && String(e.name).startsWith("regions_"));
}
function bS(e) {
	return !e.remote && e.type !== "api" && (e.type === "region" || !!e.bindings?.svg) && !!e.fields?.some((e) => e.name === "orphaned");
}
function xS(e) {
	return e.title?.trim() || e.name || `Schema #${e.id}`;
}
async function SS() {
	let e = await hS("/schemas", { perpage: 9999 });
	return Array.isArray(e) ? e : Array.isArray(e.items) ? e.items : [];
}
async function CS(e) {
	let t = await hS("/post-types", void 0, e);
	if (!Array.isArray(t) || t.some((e) => typeof e != "string" || !e)) throw Error("MapSVG returned an invalid post type catalog.");
	return [...new Set(t)].sort((e, t) => e.localeCompare(t));
}
async function wS(e) {
	let t = await _S("/schemas", { schema: {
		type: e.type,
		title: e.title.trim(),
		objectNameSingular: e.objectNameSingular.trim(),
		objectNamePlural: e.objectNamePlural.trim(),
		...e.type === "post" ? {
			postType: e.postType,
			markerSupport: +!!e.markerSupport,
			regionSupport: +!!e.regionSupport
		} : {}
	} });
	if (!t.schema?.id || !t.schema.name || t.schema.type !== e.type) throw Error("MapSVG returned an invalid created Collection.");
	return t.schema;
}
async function TS(e, t) {
	await vS(`/schemas/${encodeURIComponent(String(e.id))}`, { schema: {
		title: t.title.trim(),
		objectNameSingular: t.objectNameSingular.trim(),
		objectNamePlural: t.objectNamePlural.trim(),
		...e.type === "post" ? {
			type: "post",
			markerSupport: +!!t.markerSupport,
			regionSupport: +!!t.regionSupport
		} : {}
	} });
}
async function ES(e) {
	await gS("DELETE", `/collection/${encodeURIComponent(e.name)}`);
}
async function DS(e) {
	await gS("DELETE", `/schemas/${encodeURIComponent(String(e.id))}`);
}
async function OS(e) {
	let t = await hS(`/maps/${e}`), n = t.map && typeof t.map == "object" ? t.map : t, r = (n.options ?? n).database ?? {}, i = r.schemas ?? {}, a = i.objects, o = i.regions, s = [];
	return a?.id != null && s.push(String(a.id)), o?.id != null && s.push(String(o.id)), {
		objectsSchemaId: a?.id == null ? null : String(a.id),
		regionsSchemaId: o?.id == null ? null : String(o.id),
		objectsTableName: typeof r.objectsTableName == "string" ? r.objectsTableName : a?.name ?? null,
		regionsTableName: typeof r.regionsTableName == "string" ? r.regionsTableName : o?.name ?? null,
		connectedSchemaIds: s
	};
}
function kS(e) {
	return e.objectNameSingular ? e.objectNameSingular : yS(e) ? "region" : e.type === "post" ? "post" : "object";
}
function AS(e, t, n) {
	let r = { ...t };
	bS(e) && delete r.orphaned;
	for (let t of e.fields ?? []) n === "update" && t.name === "id" || (aS(t.readonly) || n === "create" && oS(t)) && delete r[t.name];
	return r;
}
async function jS(e, t) {
	let n = kS(e), r = (await _S(`/collection/${encodeURIComponent(e.name)}`, { [n]: AS(e, t, "create") }))[n];
	if (!r || typeof r != "object" || Array.isArray(r)) throw Error("MapSVG returned an invalid created row.");
	return r;
}
async function MS(e, t, n) {
	if (typeof t != "string" && typeof t != "number" || t === "" || typeof t == "number" && !Number.isFinite(t)) throw Error("Cannot load a row without an id.");
	let r = (await hS(`/collection/${encodeURIComponent(e.name)}/${encodeURIComponent(String(t))}`, void 0, n))?.[kS(e)];
	if (!r || typeof r != "object" || Array.isArray(r) || !["string", "number"].includes(typeof r.id) || String(r.id) !== String(t)) throw Error("MapSVG returned an invalid source row.");
	return r;
}
async function NS(e, t) {
	let n = t.id;
	if (n == null || n === "") throw Error("Cannot update a row without an id.");
	let r = kS(e);
	await vS(`/collection/${encodeURIComponent(e.name)}/${encodeURIComponent(String(n))}`, { [r]: AS(e, t, "update") });
}
async function PS(e, t) {
	if (typeof t != "string" && typeof t != "number" || t === "" || typeof t == "number" && !Number.isFinite(t)) throw Error("Cannot delete a row without an id.");
	await gS("DELETE", `/collection/${encodeURIComponent(e.name)}/${encodeURIComponent(String(t))}`);
}
async function FS(e, t, n) {
	let r = await hS(`/collection/${encodeURIComponent(e.name)}`, {
		includeCollectionInfo: "true",
		page: t.page,
		perpage: t.perpage,
		search: t.search,
		...bS(e) ? { includeOrphans: 1 } : {}
	}, n), i = r?.capabilities;
	if (!Array.isArray(r?.items) || r.count !== null && (!Number.isSafeInteger(r.count) || r.count < 0) || !Number.isInteger(r.page) || r.page < 1 || !Number.isInteger(r.perpage) || r.perpage < 1 || typeof r.hasMore != "boolean" || !i || typeof i.canCreate != "boolean" || typeof i.canEdit != "boolean" || typeof i.canDelete != "boolean" || i.reason !== null && typeof i.reason != "string") throw Error("MapSVG returned an invalid Collection page.");
	return r;
}
async function IS(e, t, n = e.zodSettings) {
	let { bindings: r, ...i } = e;
	await vS(`/schemas/${encodeURIComponent(String(e.id))}`, { schema: {
		...i,
		fields: t,
		...n === void 0 ? {} : { zodSettings: n }
	} });
}
async function LS(e, t) {
	let n = yS(e) ? "regions" : "objects", r = { perpage: t?.perpage ?? 50 };
	t?.search && (r.search = t.search);
	let i = await hS(`/${n}/${e.name}`, r);
	return Array.isArray(i) ? i : Array.isArray(i.items) ? i.items : [];
}
async function RS(e, t, n) {
	let r = await _S(`/maps/${e}/data-query`, {
		sourceRole: t,
		query: n
	});
	if (!Array.isArray(r.rows) || !Number.isSafeInteger(r.count) || r.count < 0) throw Error("MapSVG returned an invalid data-query response.");
	return r;
}
async function zS() {
	let e = await hS("/query-folders");
	return Array.isArray(e.items) ? e.items : [];
}
async function BS(e) {
	return _S("/query-folders", { title: e });
}
async function VS(e, t) {
	return gS("PUT", `/query-folders/${e}`, { title: t });
}
async function HS(e) {
	await gS("DELETE", `/query-folders/${e}`);
}
async function US() {
	let e = await hS("/queries");
	return Array.isArray(e.items) ? e.items : [];
}
async function WS(e) {
	return e.id ? gS("PUT", `/queries/${encodeURIComponent(e.id)}`, e) : _S("/queries", e);
}
async function GS(e) {
	await gS("DELETE", `/queries/${encodeURIComponent(e)}`);
}
async function KS(e, t, n) {
	let r = await _S("/rpc", {
		queryId: e,
		...t
	}, n);
	if (!Array.isArray(r.rows) || !Number.isSafeInteger(r.count) || r.count < 0) throw Error("MapSVG returned an invalid RPC response.");
	return r;
}
function qS(e) {
	return (e.fields ?? []).filter((e) => e.visible !== !1);
}
function JS(e, t) {
	let n = e[t.name];
	if (n == null || n === "") return [];
	let r = Array.isArray(t.options) ? t.options : [], i = t.type === "status" ? e[`${t.name}_text`] : void 0;
	return (Array.isArray(n) ? n : [n]).map((e) => {
		let t = e && typeof e == "object" ? e : null, n = t ? t.value : e, a = t?.label ?? r.find((e) => String(e?.value) === String(n))?.label ?? (typeof i == "string" && i ? i : n);
		return a == null ? "" : typeof a == "object" ? JSON.stringify(a) : String(a);
	}).filter(Boolean);
}
function YS(e, t = !1) {
	return e.map((e) => {
		if (e == null) return "";
		if (typeof e != "object") return String(e);
		let n = "id" in e && e.id != null ? String(e.id) : "", r = "title" in e && typeof e.title == "string" ? e.title : "";
		return t && r && n && r !== n ? `${r} (${n})` : r || n;
	}).filter(Boolean);
}
function XS(e, t) {
	let n = e[t.name];
	if (n == null || n === "") return "";
	if (t.type === "location") return Qx(n);
	if (t.type === "image" || t.type === "images") return Yx(n).map((e) => e.name).filter(Boolean).join(", ");
	if (t.type === "select" || t.type === "radio" || t.type === "status") return JS(e, t).join(", ");
	if (typeof n == "boolean") return n ? "true" : "false";
	if (typeof n == "number" || typeof n == "string") return String(n);
	if (t.type === "post" && typeof n == "object") {
		let e = n;
		return e.post_title || e.title || JSON.stringify(n);
	}
	if ((t.type === "region" || t.type === "relation") && Array.isArray(n)) return YS(n, !0).join(", ");
	if (Array.isArray(n)) return n.map(String).join(", ");
	try {
		return JSON.stringify(n);
	} catch {
		return String(n);
	}
}
//#endregion
//#region src/lib/admin-read-flight.ts
var ZS = /* @__PURE__ */ new Map();
function QS() {
	let e = Sm();
	return JSON.stringify([
		e.apiUrl,
		e.homeUrl,
		e.user?.id,
		e.nonce
	]);
}
function $S(e, t, n) {
	let r = JSON.stringify([
		QS(),
		e,
		t
	]), i = ZS.get(r);
	if (i) return i.promise;
	let a = Promise.resolve().then(n), o = {
		family: e,
		promise: a
	};
	ZS.set(r, o);
	let s = () => {
		ZS.get(r) === o && ZS.delete(r);
	};
	return a.then(s, s), a;
}
function eC(e) {
	for (let [t, n] of ZS) n.family === e && ZS.delete(t);
}
//#endregion
//#region src/lib/workspace-persistence.ts
function tC(e = "") {
	let t = Sm();
	return {
		url: Hm(t.apiUrl, `/admin-workspace${e}`),
		nonce: t.nonce
	};
}
function nC(e, t = !1) {
	return {
		Accept: "application/json",
		...t ? { "Content-Type": "application/json" } : {},
		"X-WP-Nonce": e
	};
}
var rC = "admin-workspace", iC = null;
async function aC(e, t) {
	let n = new AbortController(), r = setTimeout(() => n.abort(), 8e3);
	try {
		let r = await Am(e, {
			method: "GET",
			signal: n.signal,
			headers: nC(t),
			credentials: "same-origin"
		});
		if (!r.ok) throw Error(`Failed to load admin workspace (${r.status})`);
		return (await r.json()).workspace ?? null;
	} finally {
		clearTimeout(r);
	}
}
function oC(e = {}) {
	let t = QS();
	if (iC && iC.context !== t && (iC = null), e.metadataOnly && iC) return iC.promise;
	let { url: n, nonce: r } = tC(), i = n;
	if (e.metadataOnly) {
		let e = new URL(n, Sm().homeUrl || void 0);
		e.searchParams.set("projection", "startup"), i = e.href;
	}
	return $S(rC, i, () => aC(i, r));
}
function sC() {
	let e = QS();
	if (iC?.context === e) return;
	iC = null;
	let t = oC({ metadataOnly: !0 });
	iC = {
		context: e,
		promise: t
	}, t.catch(() => {});
}
function cC() {
	iC = null;
}
function lC() {
	iC = null, eC(rC);
}
async function uC(e, t = {}) {
	lC();
	try {
		let { mapDrafts: n, ...r } = e, { url: i, nonce: a } = tC(), o = await Am(i, {
			method: "POST",
			headers: nC(a, !0),
			credentials: "same-origin",
			keepalive: t.keepalive,
			body: JSON.stringify({ workspace: r })
		});
		if (!o.ok) throw Error(`Failed to save admin workspace (${o.status})`);
	} finally {
		lC();
	}
}
//#endregion
//#region src/lib/workspace-route.ts
var dC = "mapsvg_workspace";
function fC(e) {
	if (!e || e === "start") return {
		type: "surface",
		surface: "start"
	};
	if (e === "settings") return {
		type: "surface",
		surface: "settings"
	};
	if (e === "database") return {
		type: "surface",
		surface: "database-index"
	};
	if (e.startsWith("database-tab:")) {
		let t = /^database-tab:([a-zA-Z0-9-]{1,80})(?::(collection|query):(.+))?$/.exec(e);
		if (!t || t[2] && !t[3].trim()) return {
			type: "surface",
			surface: "start"
		};
		let n = t[2] === "collection" ? {
			kind: "db-table",
			schemaId: t[3],
			tableName: ""
		} : t[2] === "query" ? {
			kind: "db-query",
			queryId: t[3]
		} : null;
		return {
			type: "resource",
			resource: {
				kind: "database",
				sessionId: t[1],
				selection: n
			}
		};
	}
	for (let [t, n] of [
		["database:collection:", "db-table"],
		["database:query:", "db-query"],
		["db-query:", "db-query"]
	]) if (e.startsWith(t)) {
		let r = e.slice(t.length).trim();
		if (!r) return {
			type: "surface",
			surface: "start"
		};
		let i = n === "db-query" ? {
			kind: n,
			queryId: r
		} : {
			kind: n,
			schemaId: r,
			tableName: ""
		};
		return t === "db-query:" ? {
			type: "resource",
			resource: i
		} : {
			type: "database-browse",
			resource: i
		};
	}
	if (e.startsWith("map:")) {
		let t = Number(e.slice(4));
		if (Number.isInteger(t) && t > 0) return {
			type: "resource",
			resource: {
				kind: "map",
				mapId: t
			}
		};
	}
	if (e.startsWith("chat:")) {
		let t = e.slice(5), n = t.startsWith("new:"), r = n ? t.slice(4) : t, i = n ? null : Number(t);
		if (/^[a-zA-Z0-9-]{1,80}$/.test(r) && (n || Number.isSafeInteger(i) && i > 0)) return {
			type: "resource",
			resource: {
				kind: "chat",
				sessionId: r,
				chatId: i,
				mapId: null
			}
		};
	}
	if (e.startsWith("db-table:")) {
		let t = e.slice(9).trim();
		if (t) return {
			type: "resource",
			resource: {
				kind: "db-table",
				schemaId: t,
				tableName: ""
			}
		};
	}
	return {
		type: "surface",
		surface: "start"
	};
}
function pC(e) {
	if (e.type === "database-browse") return e.resource.kind === "db-query" ? `database:query:${e.resource.queryId}` : `database:collection:${e.resource.schemaId}`;
	if (e.type === "surface") return e.surface === "start" ? "start" : e.surface === "settings" ? "settings" : "database";
	if (e.resource.kind === "map") return `map:${e.resource.mapId}`;
	if (e.resource.kind === "chat") return `chat:${e.resource.chatId ?? "new:" + e.resource.sessionId}`;
	if (e.resource.kind === "database") {
		let t = e.resource.selection;
		return `database-tab:${e.resource.sessionId}${t?.kind === "db-table" ? `:collection:${t.schemaId}` : t?.kind === "db-query" ? `:query:${t.queryId}` : ""}`;
	}
	return e.resource.kind === "db-query" ? `db-query:${e.resource.queryId}` : `db-table:${e.resource.schemaId}`;
}
function mC() {
	let e = new URL(window.location.href).searchParams.get(dC);
	return e === null ? null : fC(e);
}
function hC(e, t = "push") {
	let n = new URL(window.location.href), r = pC(e);
	n.searchParams.set(dC, r);
	let i = n.toString();
	i !== window.location.href && (t === "replace" ? window.history.replaceState(window.history.state, "", i) : window.history.pushState(window.history.state, "", i));
}
//#endregion
//#region src/lib/local-map-drafts.ts
var gC = "drafts", _C = 1;
function vC() {
	let e = Sm();
	return `mapsvg-admin-drafts-v1:${e.homeUrl}:${e.user.id}`;
}
function yC() {
	return typeof indexedDB > "u" ? Promise.resolve(null) : new Promise((e, t) => {
		let n = indexedDB.open(vC(), _C);
		n.onupgradeneeded = () => {
			let e = n.result;
			e.objectStoreNames.contains(gC) || e.createObjectStore(gC, { keyPath: "mapId" });
		}, n.onsuccess = () => e(n.result), n.onerror = () => t(n.error ?? /* @__PURE__ */ Error("Failed to open draft database"));
	});
}
async function bC() {
	let e = await yC();
	if (!e) return {};
	try {
		return await new Promise((t, n) => {
			let r = e.transaction(gC, "readonly").objectStore(gC).getAll();
			r.onsuccess = () => {
				let e = {};
				for (let t of r.result) t?.mapId && t.draft && (e[t.mapId] = t.draft);
				t(e);
			}, r.onerror = () => n(r.error ?? /* @__PURE__ */ Error("Failed to load map drafts"));
		});
	} finally {
		e.close();
	}
}
//#endregion
//#region src/App.tsx
var xC = dm(() => import("./AppWorkspaceActions-DTDVbcBZ.js").then((e) => ({ default: e.AppWorkspaceActions }))), SC = dm(() => import("./AppVersions-C0DwjfOS.js").then((e) => e.n).then((e) => ({ default: e.AppDraftConflictActions }))), CC = dm(() => import("./CreateMapDialog-DdbhtGXW.js").then((e) => ({ default: e.CreateMapDialog }))), wC = dm(() => import("./GoogleMapDrawDialog-AwDvX9AH.js").then((e) => ({ default: e.GoogleMapDrawDialog }))), TC = dm(() => import("./GlobalSettingsDialog-mMH38iJ-.js").then((e) => ({ default: e.GlobalSettingsDialog }))), EC = dm(() => import("./UsageDialog-Dfkq8X5L.js").then((e) => ({ default: e.UsageDialog }))), DC = dm(() => import("./UpgradeDialog-CJwZXS63.js").then((e) => ({ default: e.UpgradeDialog }))), OC = dm(() => import("./MapPreviewPanel-9VWJnIlT.js").then((e) => ({ default: e.MapPreviewPanel }))), kC = dm(() => import("./SettingsPanel-DNlSdNJr.js").then((e) => ({ default: e.SettingsPanel }))), AC = dm(() => import("./DeferredDatabaseWorkspace-BNLUjgKh.js").then((e) => ({ default: e.DeferredDatabaseWorkspace })));
function jC(e) {
	return e && typeof e.done == "function" && typeof e.fail == "function" ? new Promise((t, n) => {
		e.done((e) => t(e)), e.fail((e) => n(e));
	}) : Promise.resolve(e);
}
function MC() {
	let e = window.mapsvg;
	if (!e?.useRepository) throw Error("Maps repository is unavailable");
	return e.useRepository("maps");
}
function NC() {
	return window.innerWidth >= 580;
}
function PC(e) {
	let [t, n] = (0, i.useState)(e);
	return (0, i.useEffect)(() => {
		e && n(!0);
	}, [e]), e || t;
}
function FC() {
	let e = (0, i.useMemo)(() => Sm(), []), [t, n] = (0, i.useState)(() => e.maps.map((t) => Bm(t, e))), [r, a] = (0, i.useState)(() => e.svgFiles), [o, s] = (0, i.useState)(() => e.imageFiles ?? []), [c, l] = (0, i.useState)(!1), [u, d] = (0, i.useState)(!1), [f, p] = (0, i.useState)(!1), [m, h] = (0, i.useState)(!1), [g, _] = (0, i.useState)(!1), y = PC(c), b = PC(u), x = PC(f), S = PC(m), C = PC(g), [w, T] = (0, i.useState)("usage"), [E, D] = (0, i.useState)([]), O = (0, i.useMemo)(() => zh("ai-start-screen"), []), k = O?.projectChats, [A, j] = (0, i.useState)(!1), [M, N] = (0, i.useState)(null), ee = (0, i.useRef)(!1), te = (0, i.useRef)(0), P = (0, i.useRef)(!0), F = (0, i.useRef)(!1), [ne, I] = (0, i.useState)(null), [re, L] = (0, i.useState)(null);
	(0, i.useEffect)(() => (P.current = !0, () => {
		P.current = !1;
	}), []);
	let R = (0, i.useCallback)((e) => {
		te.current += 1, ee.current = e, l(e), d(!1), p(!1), h(!1);
	}, []), ie = (0, i.useRef)(t);
	ie.current = t;
	let ae = (0, i.useRef)(/* @__PURE__ */ new Set()), [z, B] = (0, i.useState)(NC), [oe, se] = (0, i.useState)(!1), ce = (0, i.useRef)(!1), [le, V] = (0, i.useState)(null), [ue, de] = (0, i.useState)(null), [fe, pe] = (0, i.useState)(!1), [me, he] = (0, i.useState)(null), [ge, _e] = (0, i.useState)(null), ve = (0, i.useRef)(!1), [ye, be] = (0, i.useState)(null), [xe, Se] = (0, i.useState)(!1), [Ce, H] = (0, i.useState)(!1), [we, Te] = (0, i.useState)(!1), [Ee, De] = (0, i.useState)(0), [Oe, ke] = (0, i.useState)(0), Ae = Q((e) => e.tabs), je = Q((e) => e.uiTheme), Me = Q((e) => e.activeTabId), Ne = Q((e) => e.openResource), Pe = Q((e) => e.activateTab), Fe = Q((e) => e.closeTab), Ie = Q((e) => e.closeResource), Le = Q((e) => e.renameResource), Re = Q((e) => e.hydrateRemote), ze = Q((e) => e.hydrateLocalDrafts), Be = Q((e) => e.mapDrafts), Ve = Q((e) => e.setMapBaseline), He = Q((e) => e.setMapServerBaseline), Ue = Q((e) => e.setMapTitleBaseline), We = Q((e) => e.setMapDraft), Ge = Q((e) => e.clearMapDraft), Ke = Q((e) => e.clearMapWorkspaceState), [U, qe] = (0, i.useState)("start"), Je = Qg(t, U === "start" && we);
	(0, i.useEffect)(() => {
		if (U !== "start") return;
		let e = () => {
			NC() || B(!1);
		};
		return window.addEventListener("resize", e), () => window.removeEventListener("resize", e);
	}, [U]);
	let W = Vp(), Ye = (0, i.useMemo)(() => Kb(e.options), [e.options]), Xe = (0, i.useMemo)(() => {
		if (typeof navigator > "u") return "ctrl";
		let e = navigator.platform || "", t = navigator.userAgent || "";
		return /Mac|iPhone|iPad|iPod/i.test(e + " " + t) ? "cmd" : "ctrl";
	}, []);
	(0, i.useEffect)(() => {
		let e = document.getElementById("mapsvg-admin-react-root")?.shadowRoot;
		e?.querySelector("#mapsvg-admin-react-app")?.setAttribute("data-ui-theme", je), e?.querySelector("#mapsvg-admin-react-portal")?.setAttribute("data-ui-theme", je);
	}, [je]);
	let Ze = Ae.find((e) => e.id === Me) ?? null, G = U === "workspace" ? Lf(Ze?.resource) : null, Qe = U === "workspace" ? zf(Ze?.resource) : null, $e = Qe?.kind === "db-table" ? Qe.schemaId : null, et = Qe?.kind === "db-query" ? Qe.queryId : null, tt = U === "database-index" || U === "workspace" && Rf(Ze?.resource) ? "database" : "maps";
	(0, i.useEffect)(() => {
		!we || G == null || Q.getState().patchMapSession(G, { lastOpenedAt: Date.now() });
	}, [we, G]);
	let K = Kh(G), nt = (G == null ? void 0 : Be[String(G)]) != null, rt = (0, i.useCallback)((e, t, n = "push") => {
		R(!1), j(!1);
		let r = {
			kind: "database",
			sessionId: Df(),
			selection: e
		};
		Ne(r, t), hC({
			type: "resource",
			resource: r
		}, n), qe("workspace"), B(!1);
	}, [R, Ne]), it = (0, i.useCallback)((t) => {
		if (R(!1), j(!1), t.type === "database-browse") {
			let e = t.resource;
			rt(e, e.kind === "db-table" ? `Collection #${e.schemaId}` : `Query #${e.queryId}`, "replace");
			return;
		}
		if (t.type === "surface") {
			if (t.surface === "database-index") {
				rt(null, "Database", "replace");
				return;
			}
			if (t.surface === "settings") {
				let t = Q.getState(), n = t.tabs.find((e) => e.id === t.activeTabId), r = n ? {
					type: "resource",
					resource: n.resource
				} : {
					type: "surface",
					surface: "start"
				};
				qe(n ? "workspace" : "start"), B(!n && NC()), hC(r, "replace"), p(e.user.isAdmin);
				return;
			}
			qe(t.surface), B(t.surface === "start" && NC());
			return;
		}
		if (t.resource.kind === "map") {
			let e = t.resource, n = ie.current.find((t) => t.id === e.mapId);
			Ne(e, n?.title?.trim() || `Map #${e.mapId}`);
		} else if (t.resource.kind === "chat") Ne(t.resource, "New project");
		else if (t.resource.kind === "database") {
			let e = t.resource, n = Q.getState(), r = n.tabs.find((t) => t.resource.kind === "database" && t.resource.sessionId === e.sessionId), i = zf(r?.resource), a = i && e.selection ? Vf(i) === Vf(e.selection) : i === e.selection, o = e.selection ? a && r ? r.title : e.selection.kind === "db-table" ? `Collection #${e.selection.schemaId}` : `Query #${e.selection.queryId}` : "Database";
			r ? (n.updateDatabaseTab(r.id, e.selection, o), n.activateTab(r.id)) : Ne(e, o);
		} else if (t.resource.kind === "db-query") {
			let e = t.resource, n = Q.getState().tabs.find((t) => t.resource.kind === "db-query" && t.resource.queryId === e.queryId);
			Ne(e, n?.title || `Query #${e.queryId}`);
		} else {
			let e = t.resource, n = Q.getState().tabs.find((t) => t.resource.kind === "db-table" && t.resource.schemaId === e.schemaId), r = n?.resource.kind === "db-table" ? n.resource : e;
			Ne(r, n?.title || `Table #${e.schemaId}`);
		}
		qe("workspace"), B(!1);
	}, [
		R,
		rt,
		Ne,
		e.user.isAdmin
	]);
	(0, i.useEffect)(() => {
		let e = new Map(t.map((e) => [e.id, e]));
		for (let t of Ae) {
			let n = Lf(t.resource);
			if (!n) continue;
			let r = e.get(n);
			if (!r) continue;
			let i = r.title?.trim() || `Map #${r.id}`;
			t.title !== i && Le(t.resource, i);
		}
	}, [
		t,
		Le,
		Ae
	]), (0, i.useEffect)(() => {
		if (!Ce) return;
		let e = new Set(t.map((e) => e.id)), n = !1;
		for (let t of Ae) {
			let r = Lf(t.resource);
			if (!r || e.has(r) || ae.current.has(r)) continue;
			let i = MC();
			ae.current.add(r), jC(i.findById(r, !0)).then((e) => {
				if (n) return;
				if (!e) {
					Lf(Ae.find((e) => e.id === Me)?.resource) === r ? ex(r) : tx(r), Ie({
						kind: "map",
						mapId: r
					});
					return;
				}
				let t = typeof e.title == "string" && e.title.trim() || typeof e.options?.title == "string" && e.options.title.trim() || `Map #${r}`;
				Le({
					kind: "map",
					mapId: r
				}, t);
			}).catch((e) => {
				n || ((e && typeof e == "object" && "status" in e ? Number(e.status) : null) === 404 ? (Lf(Ae.find((e) => e.id === Me)?.resource) === r ? ex(r) : tx(r), Ie({
					kind: "map",
					mapId: r
				})) : ae.current.delete(r));
			});
		}
		return () => {
			n = !0;
		};
	}, [
		Me,
		Ie,
		t,
		Le,
		Ae,
		Ce
	]), (0, i.useEffect)(() => {
		let e = (e) => {
			let t = e.detail;
			n((e) => e.map((e) => e.id === t.id ? {
				...e,
				...t
			} : e));
		};
		return window.addEventListener(Rm, e), () => window.removeEventListener(Rm, e);
	}, []);
	let at = (0, i.useCallback)((t) => {
		!e.previewScripts?.length || e.maps.some((e) => !e.previewKey) || qm(`/apps/${t.id}/project`).then(({ project: e }) => {
			e?.id === t.id && n((n) => n.map((n) => n === t ? e : n));
		}).catch(() => {});
	}, [e]), ot = (0, i.useCallback)((t) => {
		let r = e.maps.some((e) => !e.previewKey) ? Bm(t, e) : t;
		n((e) => [r, ...e.filter((e) => e.id !== r.id)]), r.previewKey || at(r);
	}, [e, at]), st = (0, i.useCallback)(() => {
		R(!1), hC({
			type: "surface",
			surface: "start"
		}, "push"), qe("start"), B(NC());
	}, [R]), ct = (0, i.useCallback)(() => {
		R(!1);
		let e = {
			kind: "chat",
			sessionId: Df(),
			chatId: null,
			mapId: null
		};
		Ne(e, "New chat"), hC({
			type: "resource",
			resource: e
		}, "push"), qe("workspace");
	}, [R, Ne]), lt = (0, i.useCallback)((e) => {
		R(!1);
		let n = t.find((t) => t.id === e), r = E.find((t) => t.mapId === e), i = r ? {
			kind: "chat",
			sessionId: String(r.id),
			chatId: r.id,
			mapId: e
		} : {
			kind: "map",
			mapId: e
		};
		hC({
			type: "resource",
			resource: i
		}, "push"), Ne(i, n?.title?.trim() || `Map #${e}`), qe("workspace"), B(!1);
	}, [
		R,
		t,
		Ne,
		E
	]), ut = (0, i.useCallback)((e) => {
		let t = {
			kind: "chat",
			sessionId: String(e.id),
			chatId: e.id,
			mapId: e.mapId
		};
		Ne(t, e.title), qe("workspace"), R(!1), hC({
			type: "resource",
			resource: t
		}, "push");
	}, [Ne, R]), dt = (0, i.useCallback)((e) => {
		let t = Q.getState();
		if (Ze?.resource.kind !== "chat") return;
		let n = Ze.id;
		t.updateChatTab(n, e);
		let r = Q.getState().tabs.find((e) => e.id === n);
		r && Q.getState().activeTabId === n && hC({
			type: "resource",
			resource: r.resource
		}, "replace");
	}, [Ze]);
	(0, i.useEffect)(() => {
		let e = !1, t = /* @__PURE__ */ new Set(), n = (e) => {
			D((t) => [e, ...t.filter((t) => t.id !== e.id)]), Q.getState().updateChatTab("", e);
		}, r = (e) => {
			let r = e.detail;
			r && Number.isSafeInteger(r.id) && r.id > 0 && typeof r.title == "string" && (t.add(r.id), n(r));
		};
		return window.addEventListener(Gh, r), k?.list().then((n) => {
			if (!e) {
				D((e) => [...e, ...n.filter((t) => !e.some((e) => e.id === t.id))]);
				for (let e of n) t.has(e.id) || Q.getState().updateChatTab("", e);
			}
		}).catch((e) => console.error("Could not load projects", e)), () => {
			e = !0, window.removeEventListener(Gh, r);
		};
	}, [k]);
	let ft = (0, i.useCallback)(() => {
		rt(null, "Database");
	}, [rt]);
	(0, i.useEffect)(() => {
		let e = (e) => {
			let t = e.detail?.queryId;
			typeof t != "string" || !t.trim() || (rt({
				kind: "db-query",
				queryId: t
			}, `Query #${t}`), j(!0));
		};
		return window.addEventListener(vv, e), () => window.removeEventListener(vv, e);
	}, [rt]);
	let pt = (0, i.useCallback)(() => {
		R(!1), p(!0);
	}, [R]), mt = (0, i.useCallback)((e) => {
		R(!1), T(e instanceof CustomEvent && e.detail?.screen === "packs" ? "packs" : "usage"), h(!0);
	}, [R]);
	(0, i.useEffect)(() => (window.addEventListener("mapsvg:open-usage", mt), () => window.removeEventListener("mapsvg:open-usage", mt)), [mt]), (0, i.useEffect)(() => {
		let e = () => {
			R(!1), h(!1), p(!1), _(!0);
		};
		return window.addEventListener(bv, e), () => window.removeEventListener(bv, e);
	}, [R]);
	let ht = (0, i.useCallback)(async () => {
		uh();
		let e = Q.getState(), t = Lf(e.tabs.find((t) => t.id === e.activeTabId)?.resource), n = Pp();
		if (n?.id === t && t && n.getData) {
			let e = nh(t);
			e.ready && e.active && e.capture(n.getData());
		}
		await ah(), uh(), await uC(Gf()), window.location.reload();
	}, []), gt = (0, i.useCallback)((e) => {
		R(!1), j(!1);
		let t = Ae.find((t) => t.id === e);
		t && hC({
			type: "resource",
			resource: t.resource
		}, "push"), Pe(e), qe("workspace"), B(!1);
	}, [
		Pe,
		R,
		Ae
	]), _t = (0, i.useCallback)((e) => {
		R(!1);
		let t = U === "workspace" && Me === e, n = Ae.find((t) => t.id === e), r = Ae.filter((t) => t.id !== e), i = Lf(n?.resource);
		i && (t && G === i ? ex(i) : tx(i)), Fe(e), t && r.length === 0 && (qe("start"), B(NC()));
	}, [
		Me,
		R,
		Fe,
		G,
		U,
		Ae
	]), vt = (0, i.useCallback)((e, t) => {
		R(!1), j(!1);
		let n = Q.getState(), r = n.tabs.find((e) => e.id === n.activeTabId);
		if (!r || !Rf(r.resource)) {
			rt(e, t);
			return;
		}
		n.updateDatabaseTab(r.id, e, t), hC({
			type: "resource",
			resource: Q.getState().tabs.find((e) => e.id === r.id).resource
		}, "push"), qe("workspace"), B(!1);
	}, [R, rt]), yt = (0, i.useCallback)((e, t) => {
		rt(e, t);
	}, [rt]), bt = (0, i.useCallback)((e) => {
		vt({
			kind: "db-table",
			schemaId: String(e.id),
			tableName: e.name
		}, xS(e));
	}, [vt]), xt = (0, i.useCallback)((e) => {
		vt({
			kind: "db-query",
			queryId: e.id
		}, e.name);
	}, [vt]), St = (0, i.useCallback)((e) => {
		yt({
			kind: "db-table",
			schemaId: String(e.id),
			tableName: e.name
		}, xS(e));
	}, [yt]), Ct = (0, i.useCallback)((e) => {
		yt({
			kind: "db-query",
			queryId: e.id
		}, e.name);
	}, [yt]), wt = (0, i.useCallback)((e) => {
		let t = new Map(e.map((e) => [String(e.id), e]));
		for (let e of Ae) {
			let n = zf(e.resource);
			if (n?.kind !== "db-table") continue;
			let r = t.get(n.schemaId);
			if (!r) {
				e.resource.kind === "database" ? Q.getState().updateDatabaseTab(e.id, null, "Database") : Fe(e.id);
				continue;
			}
			let i = xS(r);
			e.title !== i && Le(e.resource, i);
		}
	}, [
		Fe,
		Le,
		Ae
	]), Tt = (0, i.useCallback)((e) => {
		let t = new Map(e.map((e) => [e.id, e]));
		for (let e of Ae) {
			let n = zf(e.resource);
			if (n?.kind !== "db-query") continue;
			let r = t.get(n.queryId);
			r ? e.title !== r.name && Le(e.resource, r.name) : e.resource.kind === "database" ? Q.getState().updateDatabaseTab(e.id, null, "Database") : Fe(e.id);
		}
	}, [
		Ae,
		Fe,
		Le
	]), Et = (0, i.useCallback)(async (e, t) => {
		let r = nh(e);
		if (await r.initialize(), !r.active) throw Error("Choose an App draft");
		W?.id === e ? (W.update({ title: t }), r.capture(W.getData())) : (r.capture({
			...r.active.snapshot,
			options: {
				...r.active.snapshot.options,
				title: t
			}
		}), tx(e)), await r.flush(), n((n) => n.map((n) => n.id === e ? {
			...n,
			title: t
		} : n)), Le({
			kind: "map",
			mapId: e
		}, t);
	}, [W, Le]), Dt = (0, i.useCallback)(async (e) => {
		await jC(MC().delete(e)), n((t) => t.filter((t) => t.id !== e)), G === e ? (rx(e), ex(e)) : tx(e), Ie({
			kind: "map",
			mapId: e
		}), Ke(e), sh(e), G === e && Ae.length <= 1 && (qe("start"), B(NC()));
	}, [
		Ke,
		Ie,
		G,
		Ae.length
	]), Ot = (0, i.useCallback)(async (e, t) => {
		if (F.current) return;
		F.current = !0, I(e), L(null);
		let n = te.current;
		try {
			let r = await _v(e, `${t} - copy`);
			if (!P.current || (ot(r), te.current !== n || !ie.current.some((t) => t.id === e))) return;
			let i = {
				kind: "map",
				mapId: r.id
			};
			hC({
				type: "resource",
				resource: i
			}, "push"), Ne(i, r.title), qe("workspace"), B(!1);
		} catch (t) {
			P.current && te.current === n && L({
				mapId: e,
				message: t instanceof Error ? t.message : "Could not duplicate map. Please retry."
			});
		} finally {
			F.current = !1, P.current && I(null);
		}
	}, [ot, Ne]);
	(0, i.useEffect)(() => {
		let e = (e) => {
			let t = e.detail, r = Number(t?.map?.mapId);
			if (!Number.isFinite(r) || r <= 0) return;
			let i = t?.map?.title?.trim() || `Map #${r}`;
			if (t.action === "created" || t.action === "duplicated") {
				ie.current.some((e) => e.id === r) || ot({
					id: r,
					title: i
				});
				return;
			}
			if (t.action === "renamed") {
				n((e) => e.map((e) => e.id === r ? {
					...e,
					title: i
				} : e)), Le({
					kind: "map",
					mapId: r
				}, i), W && Number(W.id) === r ? (W.title = i, W.options && typeof W.options == "object" && (W.options.title = i)) : tx(r), Ue(r, i);
				let e = Q.getState().mapDrafts[String(r)];
				if (e) {
					let t = fx(e, i);
					t ? We(r, t) : Ge(r);
				}
				return;
			}
			if (t.action === "published") {
				let e = ie.current.find((e) => e.id === r);
				if (e && at(e), G === r && W && Number(W.id) === r) {
					let e = Q.getState().mapDrafts[String(r)]?.options ?? ox(W), t = lx(e);
					Ve(r, t), He(r, t), Ue(r, ux(e)), Ge(r);
				}
				return;
			}
			t.action === "deleted" && (n((e) => e.filter((e) => e.id !== r)), G === r ? (rx(r), ex(r)) : tx(r), Ie({
				kind: "map",
				mapId: r
			}), Ke(r), G === r && Ae.length <= 1 && (qe("start"), B(NC())));
		};
		return window.addEventListener("mapsvg:map-mutation", e), () => window.removeEventListener("mapsvg:map-mutation", e);
	}, [
		ot,
		at,
		Ge,
		Ke,
		Ie,
		W,
		Le,
		G,
		Ve,
		He,
		Ue,
		We,
		Ae.length
	]), (0, i.useEffect)(() => {
		let e = (e) => {
			let t = e.detail, n = Number(t?.mapId);
			if (!Number.isFinite(n) || n <= 0) return;
			R(!1);
			let r = t?.title?.trim() || `Map #${n}`, i = Q.getState(), a = t?.chatId ? i.tabs.find((e) => e.resource.kind === "chat" && e.resource.chatId === t.chatId) : null;
			if (a && t.chatId) {
				if (i.updateChatTab(a.id, {
					id: t.chatId,
					mapId: n,
					title: r
				}), i.activeTabId !== a.id) return;
				hC({
					type: "resource",
					resource: Q.getState().tabs.find((e) => e.id === a.id).resource
				}, "replace");
			} else {
				let e = {
					kind: "map",
					mapId: n
				};
				hC({
					type: "resource",
					resource: e
				}, "push"), Ne(e, r);
			}
			qe("workspace"), B(!1);
		};
		return window.addEventListener("mapsvg:open-map", e), () => window.removeEventListener("mapsvg:open-map", e);
	}, [R, Ne]), (0, i.useEffect)(() => {
		let e = (e) => {
			let t = e.detail, n = Number(t?.mapId), r = t?.options;
			if (!Number.isFinite(n) || n <= 0 || n !== G || !r || typeof r != "object" || Array.isArray(r)) return;
			let i = nh(n);
			i.ready && i.active && i.capture({
				...i.active.snapshot,
				id: n,
				options: r
			});
			let a = Q.getState(), o = a.mapDrafts[String(n)], s = W && Number(W.id) === n ? lx(ox(W)) : lx(r), c = a.mapBaselines[String(n)] ?? o?.baselineOptionsFingerprint ?? s, l = a.mapServerBaselines[String(n)] ?? o?.baselineFingerprint ?? c, u = lx(r), d = a.mapTitleBaselines[String(n)] ?? o?.baselineTitle ?? ux(W?.id === n ? ox(W) : r);
			rx(n), ex(n), dx(r, c, d) ? Ge(n) : We(n, {
				options: r,
				baselineFingerprint: l,
				baselineOptionsFingerprint: c,
				baselineTitle: d,
				draftFingerprint: u,
				conflicted: !1,
				updatedAt: Date.now()
			}), t.preserveWorkspace === !0 ? ke((e) => e + 1) : De((e) => e + 1);
		};
		return window.addEventListener("mapsvg:options-replace", e), () => window.removeEventListener("mapsvg:options-replace", e);
	}, [
		Ge,
		W,
		G,
		We
	]), (0, i.useEffect)(() => {
		if (!W || G == null) return;
		let e = () => {
			let e = Q.getState(), t = ox(W), n = lx(t), r = e.mapBaselines[String(G)] ?? n, i = e.mapDrafts[String(G)], a = e.mapServerBaselines[String(G)] ?? i?.baselineFingerprint ?? r, o = e.mapTitleBaselines[String(G)] ?? i?.baselineTitle ?? ux(t);
			dx(t, r, o) || e.setMapDraft(G, {
				options: t,
				baselineFingerprint: a,
				baselineOptionsFingerprint: r,
				baselineTitle: o,
				draftFingerprint: n,
				conflicted: !1,
				updatedAt: Date.now()
			}), ex(G), De((e) => e + 1);
		}, t = (t) => {
			Gx(W).includes(t) && e();
		}, n = (t) => {
			(Array.isArray(W.options?.scenes) ? W.options.scenes : []).some((e) => ["objects", "regions"].some((n) => e?.dataBindings?.[n]?.queryId === t)) && e();
		}, r = (e) => {
			let n = e.detail;
			n?.schema && t(n.schema);
		}, i = (e) => {
			let n = e.detail;
			n?.schema?.name && t(n.schema.name);
		}, a = (e) => {
			let t = e.detail, r = typeof t?.query?.id == "string" ? t.query.id : "";
			r && n(r);
		};
		return window.addEventListener("mapsvg:repository-mutation", r), window.addEventListener("mapsvg:schema-mutation", i), window.addEventListener("mapsvg:query-mutation", a), () => {
			window.removeEventListener("mapsvg:repository-mutation", r), window.removeEventListener("mapsvg:schema-mutation", i), window.removeEventListener("mapsvg:query-mutation", a);
		};
	}, [W, G]);
	let kt = (0, i.useCallback)((e, t) => {
		t.isUserInteraction && Jb({
			[Lb]: e["map-preview"] ?? Ye["map-preview"],
			[Rb]: e.settings ?? Ye.settings
		});
	}, [Ye]), At = (0, i.useCallback)(async () => {
		if (!W || ce.current || G == null || W.id !== G || !nh(G).ready || !nh(G).active || nh(G).transitioning || nh(G).active?.conflicted) return { status: "rejected" };
		let e = G, t = () => {
			let t = Q.getState(), n = t.mapDrafts[String(e)], r = Pp(), i = r?.id === e ? ox(r) : n?.options ?? ox(W), a = nh(e);
			a.ready && a.active && a.capture({
				...a.active.snapshot,
				options: i
			});
			let o = lx(i), s = t.mapBaselines[String(e)] ?? o, c = t.mapTitleBaselines[String(e)] ?? n?.baselineTitle ?? ux(i);
			dx(i, s, c) && !n?.conflicted ? t.clearMapDraft(e) : t.setMapDraft(e, {
				options: i,
				baselineFingerprint: t.mapServerBaselines[String(e)] ?? n?.baselineFingerprint ?? s,
				baselineOptionsFingerprint: s,
				baselineTitle: c,
				draftFingerprint: o,
				updatedAt: Date.now(),
				...n?.conflicted ? { conflicted: !0 } : {}
			});
		};
		ce.current = !0, se(!0), V(null);
		try {
			let n = JSON.parse(JSON.stringify(W.getData())), r = lx(n.options);
			t();
			let i = {
				status: "completed",
				versionId: await nh(e).publish(n)
			};
			return ie.current.some((t) => t.id === e) ? (Ve(e, r), He(e, r), Ue(e, ux(n.options)), t(), i) : i;
		} catch (n) {
			if (!ie.current.some((t) => t.id === e)) return { status: "failed" };
			t();
			let r = n, i = r?.responseJSON?.error, a = n instanceof Error ? n.message : typeof i == "string" ? i : i?.message ?? r?.responseJSON?.message ?? r?.message ?? "The server could not confirm the save.";
			return V({
				mapId: e,
				message: `Publish failed: ${a} Your edits are retained.`
			}), {
				status: "failed",
				message: a
			};
		} finally {
			ce.current = !1, se(!1);
		}
	}, [
		W,
		G,
		Ve,
		He,
		Ue
	]), jt = (0, i.useCallback)(() => {
		if (!W || G == null || W.id !== G || ce.current) return !1;
		let e = nh(G);
		return !e.ready || !e.active || e.offline || e.transitioning || e.active.conflicted ? !1 : (be({
			mapId: G,
			draftId: e.active.draft.id
		}), !0);
	}, [W, G]);
	(0, i.useEffect)(() => {
		let e = (e) => {
			let t = e.detail;
			if (U !== "workspace" || !t || typeof t.respond != "function" || t.mapId !== G || W?.id !== t.mapId || Pp() !== W || ce.current || fe || ye || ue) return;
			let n = nh(t.mapId);
			!n.ready || !n.active || n.activeId !== t.draftId || n.offline || n.transitioning || n.active.conflicted || (e.preventDefault(), At().then(t.respond, () => t.respond({ status: "failed" })));
		};
		return window.addEventListener(Wx, e), () => window.removeEventListener(Wx, e);
	}, [
		At,
		G,
		U,
		W,
		fe,
		ye,
		ue
	]), (0, i.useEffect)(() => {
		ye && (U !== "workspace" || ye.mapId !== G || ye.draftId !== K?.activeId) && be(null);
	}, [
		ye,
		G,
		K?.activeId,
		U
	]);
	let Mt = (0, i.useCallback)(() => {
		K?.publishedVersionId && K.restore(K.publishedVersionId).then(() => {
			let e = K.active?.snapshot.options;
			e && window.dispatchEvent(new CustomEvent("mapsvg:options-replace", { detail: {
				mapId: K.mapId,
				options: e
			} }));
		}).catch((e) => V({
			mapId: K.mapId,
			message: String(e)
		}));
	}, [K]);
	(0, i.useEffect)(() => {
		let e = !1, t = !1, n = null, r = null, i = () => {
			r = Q.subscribe((e, t) => {
				e.updatedAt !== t.updatedAt && (n != null && window.clearTimeout(n), n = window.setTimeout(() => {
					n = null, uC(Gf()).catch((e) => {
						console.warn("[mapsvg-admin-react] Failed to persist remote workspace", e);
					});
				}, 1200));
			});
		};
		(async () => {
			let [n, r] = await Promise.allSettled([bC(), oC({ metadataOnly: !0 })]);
			if (!e) {
				if (n.status === "fulfilled" ? ze(n.value) : console.warn("[mapsvg-admin-react] Failed to load local map drafts", n.reason), r.status === "fulfilled" && r.value) {
					let e = r.value;
					Re({
						...e,
						mapDrafts: {}
					});
				} else r.status === "rejected" && console.warn("[mapsvg-admin-react] Failed to load remote workspace", r.reason);
				e || (cC(), t = !0, H(!0), i());
			}
		})();
		let a = () => {
			t && (uC(Gf(), { keepalive: !0 }).catch(() => {}), ih());
		};
		return window.addEventListener("pagehide", a), () => {
			e = !0, r?.(), window.removeEventListener("pagehide", a), n != null && window.clearTimeout(n);
		};
	}, [ze, Re]), (0, i.useEffect)(() => {
		let e = window.setInterval(() => {
			ih();
		}, 5e3), t = () => {
			ih();
		};
		return window.addEventListener("storage", oh), window.addEventListener("online", t), () => {
			window.clearInterval(e), window.removeEventListener("storage", oh), window.removeEventListener("online", t);
		};
	}, []);
	let Nt = (0, i.useCallback)(() => {
		if (G == null || !K) return;
		if (!K.active) {
			Q.getState().clearMapDraft(G);
			return;
		}
		let e = K.active.snapshot.options;
		window.dispatchEvent(new CustomEvent("mapsvg:options-replace", { detail: {
			mapId: G,
			options: e
		} }));
	}, [G, K]);
	(0, i.useEffect)(() => {
		if (!Ce) return;
		let e = () => {
			let e = mC();
			e ? it(e) : (R(!1), qe("start"), B(NC())), Te(!0);
		};
		return e(), window.addEventListener("popstate", e), () => window.removeEventListener("popstate", e);
	}, [
		it,
		R,
		Ce
	]), (0, i.useEffect)(() => {
		if (we) {
			if (U === "workspace" && Ze) {
				hC({
					type: "resource",
					resource: Ze.resource
				}, "replace");
				return;
			}
			hC({
				type: "surface",
				surface: U === "workspace" ? "start" : U
			}, "replace");
		}
	}, [
		Ze,
		we,
		U
	]), (0, i.useEffect)(() => {
		let e = (e) => {
			if (f || m || g || !(e.metaKey || e.ctrlKey) || G == null) return;
			let t = e.key.toLowerCase();
			if (t === "s") {
				e.preventDefault(), jt();
				return;
			}
			t === "z" && nt && K?.publishedVersionId && !K?.active?.conflicted && !oe && (e.preventDefault(), Se(!0));
		};
		return window.addEventListener("keydown", e), () => window.removeEventListener("keydown", e);
	}, [
		K?.publishedVersionId,
		K?.active?.conflicted,
		f,
		m,
		g,
		nt,
		jt,
		oe,
		G
	]);
	let Pt = (0, i.useCallback)((e) => {
		let t = e.id, n = Q.getState(), r = lx(e.options), i = ux(e.options);
		n.setMapBaseline(t, r), n.setMapServerBaseline(t, r), n.setMapTitleBaseline(t, i);
		let a = Pp(), o = a?.id === t ? ox(a) : nh(t).active?.snapshot.options;
		o && (dx(o, r, i) && !n.mapDrafts[String(t)]?.conflicted ? n.clearMapDraft(t) : n.setMapDraft(t, {
			options: o,
			baselineFingerprint: r,
			baselineOptionsFingerprint: r,
			baselineTitle: i,
			draftFingerprint: lx(o),
			updatedAt: Date.now(),
			...n.mapDrafts[String(t)]?.conflicted ? { conflicted: !0 } : {}
		}));
	}, []), Ft = (0, i.useCallback)(async () => {
		let e = K;
		if (!e?.active || e.offline || e.busy || e.transitioning) return null;
		let t = Pp();
		t?.id === e.mapId && e.capture(t.getData()), he(null), e.setTransitioning(!0);
		try {
			await e.create();
			let t = Q.getState(), n = t.tabs.find((e) => e.id === t.activeTabId)?.resource;
			return Lf(n) === e.mapId && Nt(), e.activeId;
		} catch (t) {
			return he({
				mapId: e.mapId,
				message: t instanceof Error ? t.message : String(t)
			}), null;
		} finally {
			e.setTransitioning(!1);
		}
	}, [K, Nt]), It = (0, i.useCallback)(() => !K?.active || K.offline || K.busy || K.transitioning ? !1 : (_e(null), de({
		mapId: K.mapId,
		draftId: K.active.draft.id,
		title: K.active.draft.title
	}), !0), [K]);
	(0, i.useEffect)(() => {
		ue && (U !== "workspace" || ue.mapId !== G || ue.draftId !== K?.activeId) && de(null);
	}, [
		ue,
		G,
		K?.activeId,
		U
	]);
	let Lt = async () => {
		let e = ue, t = K;
		if (!(ve.current || !e || !t || e.mapId !== t.mapId || e.draftId !== t.activeId)) {
			ve.current = !0, pe(!0), _e(null), t.setTransitioning(!0);
			try {
				await t.pull(e.draftId);
				let n = Q.getState(), r = n.tabs.find((e) => e.id === n.activeTabId)?.resource;
				Lf(r) === e.mapId && t.activeId === e.draftId && Nt(), de(null);
			} catch (e) {
				_e(e instanceof Error ? e.message : String(e));
			} finally {
				ve.current = !1, pe(!1), t.setTransitioning(!1);
			}
		}
	};
	(0, i.useEffect)(() => {
		let e = (e) => {
			let t = e.detail, n = K;
			U !== "workspace" || !t || typeof t.respond != "function" || !n?.ready || !n.active || W?.id !== t.mapId || G !== t.mapId || n.mapId !== t.mapId || n.activeId !== t.draftId || n.offline || n.busy || n.transitioning || ce.current || fe || ye || ue || (t.action === "pull_changes" ? It() && (e.preventDefault(), t.respond({ status: "confirmation_required" })) : t.action === "branch" && (e.preventDefault(), Ft().then((e) => t.respond(e ? {
				status: "completed",
				draftId: e
			} : { status: "failed" }), () => t.respond({ status: "failed" }))));
		};
		return window.addEventListener(Yb, e), () => window.removeEventListener(Yb, e);
	}, [
		U,
		G,
		W,
		K,
		fe,
		ye,
		ue,
		It,
		Ft
	]), (0, i.useEffect)(() => {
		let e = (e) => {
			let t = e.detail, n = K;
			U !== "workspace" || !t || typeof t.respond != "function" || typeof t.prepare != "function" || typeof t.complete != "function" || W?.id !== t.mapId || G !== t.mapId || n?.activeId !== t.draftId || !n.ready || !n.active || n.offline || n.busy || n.transitioning || n.active.conflicted || ce.current || fe || ye || ue || (e.preventDefault(), Ux(t).then((e) => t.respond({
				ok: !0,
				...e
			}), (e) => t.respond({
				ok: !1,
				message: e instanceof Error ? e.message : String(e)
			})));
		};
		return window.addEventListener(Xb, e), () => window.removeEventListener(Xb, e);
	}, [
		U,
		G,
		W,
		K,
		fe,
		ye,
		ue
	]);
	let Rt = U === "workspace" && G != null ? /* @__PURE__ */ (0, v.jsx)(xC, {
		session: K,
		disabled: oe || W?.id !== G,
		onReplace: Nt,
		onCheckout: Pt,
		onPull: It,
		onRevert: nt && !K?.active?.conflicted ? () => Se(!0) : void 0,
		publishing: oe,
		osShortcut: Xe,
		onPublish: jt,
		publishDisabled: oe || !K?.ready || K.offline || !K.active || K.transitioning || !!K?.active?.conflicted || W?.id !== G
	}) : null, zt = /* @__PURE__ */ (0, v.jsx)(wv, {
		tabs: Ae,
		activeTabId: U === "workspace" ? Me : null,
		onActivate: gt,
		onClose: _t
	}), Bt = Ce && we && tt !== "database" && U === "workspace" && G != null, Vt = /* @__PURE__ */ (0, v.jsxs)(B_, {
		"data-ui-theme": je,
		open: z,
		onOpenChange: B,
		className: "h-full min-h-0 !min-h-0",
		style: { "--sidebar-width": "260px" },
		children: [
			/* @__PURE__ */ (0, v.jsx)(sv, {
				version: e.version,
				pluginUrl: e.pluginUrl,
				maps: t,
				chats: E,
				selectedChatId: U === "workspace" && Ze?.resource.kind === "chat" ? Ze.resource.chatId : null,
				onSelectChat: ut,
				onRenameChat: (e, t) => {
					k?.rename(e.id, t);
				},
				selectedMapId: G,
				activeSection: tt,
				settingsOpen: f,
				usageOpen: m,
				projectsOpen: U === "start",
				onOpenProjects: st,
				onSelectMap: lt,
				onOpenDatabase: ft,
				onOpenSettings: e.user.isAdmin ? pt : void 0,
				onOpenUsage: mt,
				onRenameMap: Et,
				onDuplicateMap: Ot,
				duplicatingMapId: ne,
				duplicateError: re,
				onDeleteMap: Dt
			}),
			y ? /* @__PURE__ */ (0, v.jsx)(lm, {
				open: c,
				children: /* @__PURE__ */ (0, v.jsx)(CC, {
					open: c,
					onOpenChange: R,
					onCreateWithAI: O?.Panel && U === "start" ? ct : void 0,
					svgFiles: r,
					imageFiles: o,
					onUploaded: (e) => a((t) => t.some((t) => t.relativeUrl === e.relativeUrl) ? t : [...t, e]),
					onImageUploaded: (e) => s((t) => t.some((t) => t.relativeUrl === e.relativeUrl) ? t : [...t, e]),
					onDownloadGoogleOverlay: () => d(!0),
					onCreated: async (e, t) => {
						if (ot(e), !t || !ee.current) return;
						let n = Q.getState(), r = n.tabs.find((e) => e.id === n.activeTabId);
						if (U === "workspace" && r?.resource.kind === "chat" && !r.resource.mapId) {
							if (k) try {
								let t = await k.attachMap(r.resource.chatId, e.id);
								Q.getState().updateChatTab(r.id, t);
							} catch (t) {
								console.error("Map saved; could not attach its chat", t), Q.getState().attachMapTab(r.id, e.id, e.title);
							}
							else n.attachMapTab(r.id, e.id, e.title);
							let t = Q.getState(), i = t.tabs.find((e) => e.id === r.id);
							if (!i || t.activeTabId !== r.id) return;
							hC({
								type: "resource",
								resource: i.resource
							}, "replace");
						} else {
							let t = {
								kind: "map",
								mapId: e.id
							};
							hC({
								type: "resource",
								resource: t
							}, "push"), Ne(t, e.title);
						}
						qe("workspace"), B(!1);
					}
				})
			}) : null,
			b ? /* @__PURE__ */ (0, v.jsx)(lm, {
				open: u,
				children: /* @__PURE__ */ (0, v.jsx)(wC, {
					open: u,
					onOpenChange: d
				})
			}) : null,
			x ? /* @__PURE__ */ (0, v.jsx)(lm, {
				open: f,
				children: /* @__PURE__ */ (0, v.jsx)(TC, {
					open: f,
					onOpenChange: p
				})
			}) : null,
			S ? /* @__PURE__ */ (0, v.jsx)(lm, {
				open: m,
				children: /* @__PURE__ */ (0, v.jsx)(EC, {
					open: m,
					onOpenChange: h,
					initialScreen: w
				})
			}) : null,
			C ? /* @__PURE__ */ (0, v.jsx)(lm, {
				open: g,
				children: /* @__PURE__ */ (0, v.jsx)(DC, {
					open: g,
					onOpenChange: _,
					onReloadEditor: ht
				})
			}) : null,
			/* @__PURE__ */ (0, v.jsxs)(H_, {
				className: "min-h-0 min-w-0 overflow-hidden",
				children: [
					Bt ? null : zt,
					/* @__PURE__ */ (0, v.jsx)(om, {
						mapId: G,
						children: !Ce || !we ? /* @__PURE__ */ (0, v.jsx)("div", {
							className: "flex min-h-0 flex-1 items-center justify-center p-6",
							children: /* @__PURE__ */ (0, v.jsx)("p", {
								className: "text-sm text-muted-foreground",
								children: "Restoring workspace…"
							})
						}) : tt === "database" ? /* @__PURE__ */ (0, v.jsx)(AC, {
							initialQueryId: et,
							initialQuerySettings: A,
							selectedSchemaId: $e,
							onSelectSchema: bt,
							onSelectQuery: xt,
							onOpenSchemaTab: St,
							onOpenQueryTab: Ct,
							onOpenQueries: () => j(!1),
							onCatalogReady: wt,
							onQueryCatalogReady: Tt
						}, Ze?.id) : U === "start" || !Ze ? /* @__PURE__ */ (0, v.jsx)(i_, {
							maps: t,
							onCreate: () => R(!0),
							onSelectMap: lt,
							onRenameMap: Et,
							onDuplicateMap: Ot,
							onDeleteMap: Dt,
							duplicatingMapId: ne,
							duplicateError: re
						}) : G == null ? /* @__PURE__ */ (0, v.jsx)("div", {
							className: "min-h-0 flex-1 overflow-hidden",
							children: /* @__PURE__ */ (0, v.jsx)(Zh, {
								chatId: Ze?.resource.kind === "chat" ? Ze.resource.chatId : null,
								onChatSaved: dt,
								onNewMap: () => R(!0)
							}, Ze.id)
						}) : ((e) => {
							if (!e || G == null) return null;
							let t = !!(K?.ready && !K.active);
							return /* @__PURE__ */ (0, v.jsxs)(Pb, {
								id: "admin-main-panels",
								orientation: "horizontal",
								className: "min-h-0 flex-1",
								defaultLayout: Ye,
								onLayoutChanged: kt,
								children: [
									/* @__PURE__ */ (0, v.jsxs)(Fb, {
										id: Lb,
										minSize: "20%",
										className: "flex min-h-0 min-w-0 flex-col overflow-hidden",
										children: [
											zt,
											le?.mapId === G ? /* @__PURE__ */ (0, v.jsxs)("div", {
												role: "alert",
												className: "flex shrink-0 items-center gap-3 border-b border-destructive/30 bg-destructive/10 px-3 py-2 text-sm",
												children: [/* @__PURE__ */ (0, v.jsx)("span", {
													className: "min-w-0 flex-1",
													children: le.message
												}), /* @__PURE__ */ (0, v.jsx)(md, {
													type: "button",
													size: "xs",
													variant: "outline",
													disabled: oe || W?.id !== G,
													onClick: () => void At(),
													children: "Retry Publish"
												})]
											}) : null,
											K?.active?.conflicted ? /* @__PURE__ */ (0, v.jsxs)("div", {
												role: "alert",
												className: "flex shrink-0 flex-wrap items-center gap-3 border-b border-amber-500/30 bg-amber-500/10 px-3 py-2 text-xs",
												children: [/* @__PURE__ */ (0, v.jsxs)("div", {
													className: "min-w-0 flex-1 basis-56",
													children: [/* @__PURE__ */ (0, v.jsx)("p", { children: "The server has a newer version of this draft. Your local copy is retained. Pull changes replaces local edits with the server copy. Branch into a new draft keeps your local changes in a separate draft." }), me?.mapId === G ? /* @__PURE__ */ (0, v.jsx)("p", {
														className: "mt-1 text-destructive",
														children: me.message
													}) : null]
												}), /* @__PURE__ */ (0, v.jsx)(SC, {
													disabled: oe || K.busy || K.offline || K.transitioning || W?.id !== G,
													onPull: It,
													onBranch: () => void Ft()
												})]
											}) : null,
											K?.ready && !K.active ? /* @__PURE__ */ (0, v.jsx)("div", {
												role: "status",
												className: "border-b px-3 py-2 text-sm text-muted-foreground",
												children: "Create a draft in Versions to start editing."
											}) : null,
											/* @__PURE__ */ (0, v.jsxs)("div", {
												className: "relative flex min-h-0 min-w-0 flex-1 flex-col",
												inert: t,
												children: [t ? /* @__PURE__ */ (0, v.jsx)("div", {
													className: "absolute inset-0 z-20 bg-background/40",
													"aria-label": "No draft selected"
												}) : null, /* @__PURE__ */ (0, v.jsx)(OC, {
													mapId: G,
													locationToolbarRef: N
												}, Oe)]
											})
										]
									}),
									/* @__PURE__ */ (0, v.jsx)(Ib, { withHandle: !0 }),
									/* @__PURE__ */ (0, v.jsx)(Fb, {
										id: Rb,
										minSize: "20%",
										className: "min-h-0 min-w-0 overflow-hidden",
										children: /* @__PURE__ */ (0, v.jsx)(kC, {
											mapId: G,
											headerActions: Rt,
											contentInert: t,
											locationToolbar: M
										})
									})
								]
							}, `map-workspace-${G}-${Ee}`);
						})(Ze)
					}),
					/* @__PURE__ */ (0, v.jsx)(kv, {
						open: ue !== null,
						onOpenChange: (e) => {
							!e && !fe && de(null);
						},
						children: /* @__PURE__ */ (0, v.jsxs)(Mv, { children: [
							/* @__PURE__ */ (0, v.jsxs)(Nv, { children: [/* @__PURE__ */ (0, v.jsx)(Fv, { children: "Pull changes?" }), /* @__PURE__ */ (0, v.jsxs)(Iv, { children: [
								"This will replace the local copy of “",
								ue?.title,
								"” with the latest server draft. Local changes will be discarded. To keep them, cancel and choose “Branch into a new draft”. The published map will not change."
							] })] }),
							ge ? /* @__PURE__ */ (0, v.jsx)("p", {
								role: "alert",
								className: "text-xs text-destructive",
								children: ge
							}) : null,
							/* @__PURE__ */ (0, v.jsxs)(Pv, { children: [/* @__PURE__ */ (0, v.jsx)(Rv, {
								size: "sm",
								disabled: fe,
								children: "Cancel"
							}), /* @__PURE__ */ (0, v.jsx)(Lv, {
								size: "sm",
								variant: "destructive",
								disabled: fe || K?.offline,
								onClick: (e) => {
									e.preventDefault(), Lt();
								},
								children: fe ? "Pulling…" : "Pull changes"
							})] })
						] })
					}),
					/* @__PURE__ */ (0, v.jsx)(kv, {
						open: ye !== null,
						onOpenChange: (e) => {
							e || be(null);
						},
						children: /* @__PURE__ */ (0, v.jsxs)(Mv, {
							"data-publish-draft-dialog": "",
							children: [/* @__PURE__ */ (0, v.jsxs)(Nv, { children: [/* @__PURE__ */ (0, v.jsx)(Fv, { children: "Publish draft?" }), /* @__PURE__ */ (0, v.jsx)(Iv, {
								asChild: !0,
								children: /* @__PURE__ */ (0, v.jsxs)("div", {
									className: "space-y-3",
									children: [/* @__PURE__ */ (0, v.jsxs)("p", { children: [
										"You’re editing a draft. ",
										/* @__PURE__ */ (0, v.jsx)("strong", {
											className: "font-medium text-foreground",
											children: "No action is needed to save your draft."
										}),
										" Changes are saved automatically on this device, even when you’re offline, and synced with the server when a connection is available."
									] }), /* @__PURE__ */ (0, v.jsx)("p", { children: "Publish makes the current draft live and updates the map on the front-end page." })]
								})
							})] }), /* @__PURE__ */ (0, v.jsxs)(Pv, { children: [/* @__PURE__ */ (0, v.jsx)(Rv, {
								size: "sm",
								children: "Cancel"
							}), /* @__PURE__ */ (0, v.jsx)(Lv, {
								size: "sm",
								disabled: oe || K?.offline || !K?.active || K.transitioning || !!K?.active?.conflicted || W?.id !== G,
								onClick: () => {
									ye?.mapId !== G || ye?.draftId !== K?.activeId || (be(null), At());
								},
								children: "Publish"
							})] })]
						})
					}),
					/* @__PURE__ */ (0, v.jsx)(kv, {
						open: xe,
						onOpenChange: Se,
						children: /* @__PURE__ */ (0, v.jsxs)(Mv, { children: [/* @__PURE__ */ (0, v.jsxs)(Nv, { children: [/* @__PURE__ */ (0, v.jsx)(Fv, { children: "Revert unpublished changes?" }), /* @__PURE__ */ (0, v.jsx)(Iv, { children: "This will discard all unpublished changes to this map and restore the last published version. This action cannot be undone." })] }), /* @__PURE__ */ (0, v.jsxs)(Pv, { children: [/* @__PURE__ */ (0, v.jsx)(Rv, { children: "Cancel" }), /* @__PURE__ */ (0, v.jsx)(Lv, {
							variant: "destructive",
							onClick: () => {
								Mt(), Se(!1);
							},
							children: "Revert changes"
						})] })] })
					})
				]
			}),
			/* @__PURE__ */ (0, v.jsx)(Ov, {})
		]
	});
	return /* @__PURE__ */ (0, v.jsx)(Zg.Provider, {
		value: Je,
		children: Vt
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/next-themes@0.4.6_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/next-themes/dist/index.mjs
var IC = (e, t, n, r, i, a, o, s) => {
	let c = document.documentElement, l = ["light", "dark"];
	function u(t) {
		(Array.isArray(e) ? e : [e]).forEach((e) => {
			let n = e === "class", r = n && a ? i.map((e) => a[e] || e) : i;
			n ? (c.classList.remove(...r), c.classList.add(a && a[t] ? a[t] : t)) : c.setAttribute(e, t);
		}), d(t);
	}
	function d(e) {
		s && l.includes(e) && (c.style.colorScheme = e);
	}
	function f() {
		return window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
	}
	if (r) u(r);
	else try {
		let e = localStorage.getItem(t) || n;
		u(o && e === "system" ? f() : e);
	} catch {}
}, LC = i.createContext(void 0), RC = {
	setTheme: (e) => {},
	themes: []
}, zC = () => i.useContext(LC) ?? RC;
i.memo(({ forcedTheme: e, storageKey: t, attribute: n, enableSystem: r, enableColorScheme: a, defaultTheme: o, value: s, themes: c, nonce: l, scriptProps: u }) => {
	let d = JSON.stringify([
		n,
		t,
		o,
		e,
		c,
		s,
		r,
		a
	]).slice(1, -1);
	return i.createElement("script", {
		...u,
		suppressHydrationWarning: !0,
		nonce: typeof window > "u" ? l : "",
		dangerouslySetInnerHTML: { __html: `(${IC.toString()})(${d})` }
	});
});
//#endregion
//#region src/components/ui/sonner.tsx
var BC = ({ ...e }) => {
	let { theme: t = "system" } = zC();
	return /* @__PURE__ */ (0, v.jsx)(Og, {
		theme: t,
		className: "toaster group",
		icons: {
			success: /* @__PURE__ */ (0, v.jsx)(Dd, { className: "size-4" }),
			info: /* @__PURE__ */ (0, v.jsx)(Id, { className: "size-4" }),
			warning: /* @__PURE__ */ (0, v.jsx)(Jd, { className: "size-4" }),
			error: /* @__PURE__ */ (0, v.jsx)(Vd, { className: "size-4" }),
			loading: /* @__PURE__ */ (0, v.jsx)(Rd, { className: "size-4 animate-spin" })
		},
		style: {
			"--normal-bg": "var(--popover)",
			"--normal-text": "var(--popover-foreground)",
			"--normal-border": "var(--border)",
			"--border-radius": "var(--radius)"
		},
		...e
	});
}, VC = "mapsvg-admin-react-css-properties", HC = /@property\s+[^{]+\{[^}]*\}/g;
function UC(e, t, n = "app") {
	let r = [], i = t.replace(HC, (e) => (r.push(e), ""));
	if (i = i.replace(/:root\b/g, ":host"), i = WC(i), r.length > 0 && !document.getElementById(VC)) {
		let e = document.createElement("style");
		e.id = VC, e.textContent = r.join("\n"), document.head.appendChild(e);
	}
	let a = document.createElement("style");
	return a.setAttribute("data-mapsvg-admin-react", n), a.textContent = i, e.appendChild(a), a;
}
function WC(e) {
	let t = "@layer properties{", n = e.indexOf(t);
	if (n < 0) return e;
	let r = n + 18;
	if (!e.startsWith("@supports", r)) return e;
	let i = r + 9;
	for (; i < e.length && e[i] !== "{";) i++;
	if (e[i] !== "{") return e;
	let a = 0, o = -1;
	for (let t = i; t < e.length; t++) {
		let n = e[t];
		if (n === "{") a++;
		else if (n === "}" && (a--, a === 0)) {
			o = t;
			break;
		}
	}
	if (o < 0) return e;
	let s = e.slice(i + 1, o), c = o + 1;
	for (; c < e.length && /\s/.test(e[c]);) c++;
	return e[c] === "}" ? e.slice(0, n) + t + s + "}" + e.slice(c + 1) : e;
}
async function GC(e) {
	let t = await fetch(e, { credentials: "same-origin" });
	if (!t.ok) throw Error(`Failed to load CSS (${t.status}): ${e}`);
	return t.text();
}
//#endregion
export { Px as $, ur as $i, Jp as $n, Rd as $r, b_ as $t, qS as A, Yi as Ai, xh as An, _f as Ar, Pv as At, aS as B, pi as Bi, Sm as Bn, df as Br, uv as Bt, OS as C, r as Ca, fo as Ci, Ih as Cn, Zf as Cr, Pb as Ct, XS as D, so as Di, wh as Dn, Kf as Dr, Rv as Dt, CS as E, mo as Ei, Ah as En, Jf as Er, Lv as Et, JS as F, fa as Fi, qm as Fn, of as Fr, gv as Ft, eS as G, ji as Gi, ym as Gn, qd as Gr, d_ as Gt, Qx as H, hi as Hi, vm as Hn, $d as Hr, X_ as Ht, YS as I, Qi as Ii, nh as In, cf as Ir, hv as It, rS as J, ii as Ji, dm as Jn, Wd as Jr, m_ as Jt, Zx as K, mi as Ki, fm as Kn, Kd as Kr, g_ as Kt, NS as L, na as Li, Hm as Ln, ff as Lr, fv as Lt, cS as M, Xi as Mi, gh as Mn, Ef as Mr, Fv as Mt, WS as N, $i as Ni, _h as Nn, gf as Nr, xv as Nt, bS as O, qa as Oi, Ch as On, Q as Or, Mv as Ot, xS as P, ea as Pi, vh as Pn, nf as Pr, yv as Pt, Bx as Q, wr as Qi, qp as Qn, zd as Qr, v_ as Qt, TS as R, ta as Ri, Lm as Rn, uf as Rr, mv as Rt, lS as S, l as Sa, ho as Si, Rh as Sn, tp as Sr, Fb as St, SS as T, uo as Ti, Mh as Tn, qf as Tr, kv as Tt, $x as U, yi as Ui, bm as Un, tf as Ur, Z_ as Ut, oS as V, li as Vi, Cm as Vn, rf as Vr, q_ as Vt, tS as W, _i as Wi, _m as Wn, Yd as Wr, j_ as Wt, Yx as X, Ar as Xi, Hp as Xn, Hd as Xr, y_ as Xt, nS as Y, vr as Yi, sm as Yn, Ud as Yr, h_ as Yt, Vx as Z, Er as Zi, Qp as Zn, Bd as Zr, __ as Zt, FS as _, w as _a, Eo as _i, zh as _n, vp as _r, ax as _t, sC as a, it as aa, Ad as ai, Hg as an, Up as ar, Nx as at, US as b, h as ba, Co as bi, Hh as bn, xp as br, ix as bt, jS as c, Ge as ca, Ed as ci, Gg as cn, Xp as cr, jx as ct, PS as d, H as da, md as di, Qh as dn, Np as dr, Cx as dt, tr as ea, Id as ei, x_ as en, rm as er, Fx as et, GS as f, ue as fa, pd as fi, qh as fn, Ip as fr, mx as ft, sS as g, T as ga, ns as gi, Kh as gn, Op as gr, lx as gt, RS as h, I as ha, cs as hi, Yh as hn, wp as hr, ox as ht, FC as i, ft as ia, jd as ii, Bg as in, Kp as ir, Dx as it, VS as j, ha as ji, bh as jn, xf as jr, Nv as jt, yS as k, pa as ki, yh as kn, Df as kr, Iv as kt, BS as l, Le as la, Td as li, Lg as ln, Vp as lr, kx as lt, KS as m, ie as ma, as as mi, Jh as mn, Dp as mr, Ex as mt, GC as n, Rt as na, Nd as ni, t_ as nn, nm as nr, Rx as nt, ES as o, K as oa, kd as oi, Wg as on, em as or, Mx as ot, HS as p, se as pa, Z as pi, Xh as pn, Ep as pr, wx as pt, iS as q, vi as qi, pm as qn, Gd as qr, p_ as qt, BC as r, Tt as ra, Md as ri, Rg as rn, Gp as rr, Ox as rt, wS as s, Qe as sa, Od as si, Ug as sn, tm as sr, Ax as st, UC as t, Wt as ta, Fd as ti, f_ as tn, Wp as tr, zx as tt, DS as u, Oe as ua, wd as ui, pg as un, Pp as ur, px as ut, MS as v, g as va, Oo as vi, Vh as vn, Cp as vr, dx as vt, zS as w, lo as wi, Fh as wn, Xf as wr, jb as wt, uS as x, u as xa, po as xi, Lh as xn, ep as xr, Ib as xt, LS as y, m as ya, Mo as yi, Uh as yn, Sp as yr, ux as yt, IS as z, fi as zi, Am as zn, lf as zr, dv as zt };

//# sourceMappingURL=admin-startup-_-9Ux1Go.js.map