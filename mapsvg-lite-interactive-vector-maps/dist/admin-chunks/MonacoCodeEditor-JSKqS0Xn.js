import { r as e, t } from "./rolldown-runtime-Dqa2HsxW.js";
import { Ai as n, Bi as r, Ca as i, Ci as a, Di as o, Ei as s, Fi as c, Gi as l, Hi as u, Ii as d, Ki as f, Li as p, Mi as m, Ni as h, Oi as g, Pi as _, Qi as v, Ri as y, Si as b, Ti as x, Ui as S, Ur as C, Vi as w, Wi as T, Wr as E, Xi as D, Yi as O, Zi as k, ci as A, di as j, ha as M, ji as N, ki as P, pi as F, qi as I, qr as L, sa as R, ui as z, va as ee, wi as te, xa as ne, xi as re, ya as ie, zi as B } from "./admin-startup-_-9Ux1Go.js";
import { i as V, r as ae, t as oe } from "./popover-6AiVsLfH.js";
import { r as se, t as ce } from "./radio-group-DMn_yefp.js";
var le = z("chevrons-up-down", [["path", {
	d: "m7 15 5 5 5-5",
	key: "1hf1tw"
}], ["path", {
	d: "m7 9 5-5 5 5",
	key: "sgt6xg"
}]]), ue = /* @__PURE__ */ e(ne(), 1), H = ee(), U = /* @__PURE__ */ e(i(), 1);
function de({ controlled: e, default: t, name: n, state: r = "value" }) {
	let { current: i } = U.useRef(e !== void 0), [a, o] = U.useState(t);
	return [i ? e : a, U.useCallback((e) => {
		i || o(e);
	}, [])];
}
var W = typeof document < "u" ? U.useLayoutEffect : () => {};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useOnFirstRender.mjs
function fe(e) {
	let t = U.useRef(!0);
	t.current && (t.current = !1, e());
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/safeReact.mjs
var pe = { ...U }, me = {};
function he(e, t) {
	let n = U.useRef(me);
	return n.current === me && (n.current = e(t)), n;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useStableCallback.mjs
var ge = pe.useInsertionEffect, _e = ge && ge !== pe.useLayoutEffect ? ge : (e) => e();
function G(e) {
	let t = he(ve).current;
	return t.next = e, _e(t.effect), t.trampoline;
}
function ve() {
	let e = {
		next: void 0,
		callback: ye,
		trampoline: (...t) => e.callback?.(...t),
		effect: () => {
			e.callback = e.next;
		}
	};
	return e;
}
function ye() {}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useMergedRefs.mjs
function be(e, t, n, r) {
	let i = he(Se).current;
	return Ce(i, e, t, n, r) && Te(i, [
		e,
		t,
		n,
		r
	]), i.callback;
}
function xe(e) {
	let t = he(Se).current;
	return we(t, e) && Te(t, e), t.callback;
}
function Se() {
	return {
		callback: null,
		cleanup: null,
		refs: []
	};
}
function Ce(e, t, n, r, i) {
	return e.refs[0] !== t || e.refs[1] !== n || e.refs[2] !== r || e.refs[3] !== i;
}
function we(e, t) {
	return e.refs.length !== t.length || e.refs.some((e, n) => e !== t[n]);
}
function Te(e, t) {
	if (e.refs = t, t.every((e) => e == null)) {
		e.callback = null;
		return;
	}
	e.callback = (n) => {
		if (e.cleanup &&= (e.cleanup(), null), n != null) {
			let r = Array(t.length).fill(null);
			for (let e = 0; e < t.length; e += 1) {
				let i = t[e];
				if (i != null) switch (typeof i) {
					case "function": {
						let t = i(n);
						typeof t == "function" && (r[e] = t);
						break;
					}
					case "object":
						i.current = n;
						break;
					default:
				}
			}
			e.cleanup = () => {
				for (let e = 0; e < t.length; e += 1) {
					let n = t[e];
					if (n != null) switch (typeof n) {
						case "function": {
							let t = r[e];
							typeof t == "function" ? t() : n(null);
							break;
						}
						case "object":
							n.current = null;
							break;
						default:
					}
				}
			};
		}
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useValueAsRef.mjs
function Ee(e) {
	let t = he(De, e).current;
	return t.next = e, W(t.effect), t;
}
function De(e) {
	let t = {
		current: e,
		next: e,
		effect: () => {
			t.current = t.next;
		}
	};
	return t;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/visuallyHidden.mjs
var Oe = {
	clipPath: "inset(50%)",
	overflow: "hidden",
	whiteSpace: "nowrap",
	border: 0,
	padding: 0,
	width: 1,
	height: 1,
	margin: -1
}, ke = {
	...Oe,
	position: "fixed",
	top: 0,
	left: 0
}, Ae = {
	...Oe,
	position: "absolute"
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/formatErrorMessage.mjs
function je(e, t) {
	return function(n, ...r) {
		let i = new URL(e);
		return i.searchParams.set("code", n.toString()), r.forEach((e) => i.searchParams.append("args[]", e)), `${t} error #${n}; visit ${i} for the full message.`;
	};
}
var Me = je("https://base-ui.com/production-error", "Base UI"), K = (e, t, n, r, i, a, ...o) => {
	if (o.length > 0) throw Error(Me(1));
	let s;
	if (e && t && n && r && i && a) s = (o, s, c, l) => a(e(o, s, c, l), t(o, s, c, l), n(o, s, c, l), r(o, s, c, l), i(o, s, c, l), s, c, l);
	else if (e && t && n && r && i) s = (a, o, s, c) => i(e(a, o, s, c), t(a, o, s, c), n(a, o, s, c), r(a, o, s, c), o, s, c);
	else if (e && t && n && r) s = (i, a, o, s) => r(e(i, a, o, s), t(i, a, o, s), n(i, a, o, s), a, o, s);
	else if (e && t && n) s = (r, i, a, o) => n(e(r, i, a, o), t(r, i, a, o), i, a, o);
	else if (e && t) s = (n, r, i, a) => t(e(n, r, i, a), r, i, a);
	else if (e) s = e;
	else throw Error("Missing arguments");
	return s;
}, Ne = /* @__PURE__ */ t(((e) => {
	var t = i();
	function n(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var r = typeof Object.is == "function" ? Object.is : n, a = t.useState, o = t.useEffect, s = t.useLayoutEffect, c = t.useDebugValue;
	function l(e, t) {
		var n = t(), r = a({ inst: {
			value: n,
			getSnapshot: t
		} }), i = r[0].inst, l = r[1];
		return s(function() {
			i.value = n, i.getSnapshot = t, u(i) && l({ inst: i });
		}, [
			e,
			n,
			t
		]), o(function() {
			return u(i) && l({ inst: i }), e(function() {
				u(i) && l({ inst: i });
			});
		}, [e]), c(n), n;
	}
	function u(e) {
		var t = e.getSnapshot;
		e = e.value;
		try {
			var n = t();
			return !r(e, n);
		} catch {
			return !0;
		}
	}
	function d(e, t) {
		return t();
	}
	var f = typeof window > "u" || window.document === void 0 || window.document.createElement === void 0 ? d : l;
	e.useSyncExternalStore = t.useSyncExternalStore === void 0 ? f : t.useSyncExternalStore;
})), Pe = /* @__PURE__ */ t(((e, t) => {
	t.exports = Ne();
})), Fe = /* @__PURE__ */ t(((e) => {
	var t = i(), n = Pe();
	function r(e, t) {
		return e === t && (e !== 0 || 1 / e == 1 / t) || e !== e && t !== t;
	}
	var a = typeof Object.is == "function" ? Object.is : r, o = n.useSyncExternalStore, s = t.useRef, c = t.useEffect, l = t.useMemo, u = t.useDebugValue;
	e.useSyncExternalStoreWithSelector = function(e, t, n, r, i) {
		var d = s(null);
		if (d.current === null) {
			var f = {
				hasValue: !1,
				value: null
			};
			d.current = f;
		} else f = d.current;
		d = l(function() {
			function e(e) {
				if (!o) {
					if (o = !0, s = e, e = r(e), i !== void 0 && f.hasValue) {
						var t = f.value;
						if (i(t, e)) return c = t;
					}
					return c = e;
				}
				if (t = c, a(s, e)) return t;
				var n = r(e);
				return i !== void 0 && i(t, n) ? (s = e, t) : (s = e, c = n);
			}
			var o = !1, s, c, l = n === void 0 ? null : n;
			return [function() {
				return e(t());
			}, l === null ? void 0 : function() {
				return e(l());
			}];
		}, [
			t,
			n,
			r,
			i
		]);
		var p = o(e, d[0], d[1]);
		return c(function() {
			f.hasValue = !0, f.value = p;
		}, [p]), u(p), p;
	};
})), Ie = /* @__PURE__ */ t(((e, t) => {
	t.exports = Fe();
})), Le = Pe(), Re = Ie(), ze = parseInt(U.version, 10);
function Be(e) {
	return ze >= e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/fastHooks.mjs
var Ve = [], He = void 0;
function Ue() {
	return He;
}
function q(e) {
	Ve.push(e);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/store/useStore.mjs
var We = Be(19) ? Ke : qe;
function J(e, t, n, r, i) {
	return We(e, t, n, r, i);
}
function Ge(e, t, n, r, i) {
	let a = U.useCallback(() => t(e.getSnapshot(), n, r, i), [
		e,
		t,
		n,
		r,
		i
	]);
	return (0, Le.useSyncExternalStore)(e.subscribe, a, a);
}
q({
	before(e) {
		e.syncIndex = 0, e.didInitialize || (e.syncTick = 1, e.syncHooks = [], e.didChangeStore = !0, e.getSnapshot = () => {
			let t = !1;
			for (let n = 0; n < e.syncHooks.length; n += 1) {
				let r = e.syncHooks[n], i = r.selector(r.store.state, r.a1, r.a2, r.a3);
				Object.is(r.value, i) || (t = !0, r.value = i);
			}
			return t && (e.syncTick += 1), e.syncTick;
		});
	},
	after(e) {
		e.syncHooks.length > 0 && (e.didChangeStore && (e.didChangeStore = !1, e.subscribe = (t) => {
			let n = /* @__PURE__ */ new Set();
			for (let t of e.syncHooks) n.add(t.store);
			let r = [];
			for (let e of n) r.push(e.subscribe(t));
			return () => {
				for (let e of r) e();
			};
		}), (0, Le.useSyncExternalStore)(e.subscribe, e.getSnapshot, e.getSnapshot));
	}
});
function Ke(e, t, n, r, i) {
	let a = Ue();
	if (!a) return Ge(e, t, n, r, i);
	let o = a.syncIndex;
	a.syncIndex += 1;
	let s;
	return a.didInitialize ? (s = a.syncHooks[o], (s.store !== e || s.selector !== t || !Object.is(s.a1, n) || !Object.is(s.a2, r) || !Object.is(s.a3, i)) && (s.store !== e && (a.didChangeStore = !0), s.store = e, s.selector = t, s.a1 = n, s.a2 = r, s.a3 = i, s.value = t(e.getSnapshot(), n, r, i))) : (s = {
		store: e,
		selector: t,
		a1: n,
		a2: r,
		a3: i,
		value: t(e.getSnapshot(), n, r, i)
	}, a.syncHooks.push(s)), s.value;
}
function qe(e, t, n, r, i) {
	return (0, Re.useSyncExternalStoreWithSelector)(e.subscribe, e.getSnapshot, e.getSnapshot, (e) => t(e, n, r, i));
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/store/Store.mjs
var Je = class {
	constructor(e) {
		this.state = e, this.listeners = /* @__PURE__ */ new Set(), this.updateTick = 0;
	}
	subscribe = (e) => (this.listeners.add(e), () => {
		this.listeners.delete(e);
	});
	getSnapshot = () => this.state;
	setState(e) {
		if (this.state === e) return;
		this.state = e, this.updateTick += 1;
		let t = this.updateTick;
		for (let n of this.listeners) {
			if (t !== this.updateTick) return;
			n(e);
		}
	}
	update(e) {
		for (let t in e) if (!Object.is(this.state[t], e[t])) {
			this.setState({
				...this.state,
				...e
			});
			return;
		}
	}
	set(e, t) {
		Object.is(this.state[e], t) || this.setState({
			...this.state,
			[e]: t
		});
	}
	notifyAll() {
		let e = { ...this.state };
		this.setState(e);
	}
	use(e, t, n, r) {
		return J(this, e, t, n, r);
	}
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/empty.mjs
function Ye() {}
var Xe = Object.freeze([]), Ze = Object.freeze({}), Qe = class extends Je {
	constructor(e, t = {}, n) {
		super(e), this.context = t, this.selectors = n;
	}
	useSyncedValue(e, t) {
		U.useDebugValue(e);
		let n = this;
		W(() => {
			n.state[e] !== t && n.set(e, t);
		}, [
			n,
			e,
			t
		]);
	}
	useSyncedValueWithCleanup(e, t) {
		let n = this;
		W(() => (n.state[e] !== t && n.set(e, t), () => {
			n.set(e, void 0);
		}), [
			n,
			e,
			t
		]);
	}
	useSyncedValues(e) {
		let t = this;
		W(() => {
			t.update(e);
		}, [t, ...Object.values(e)]);
	}
	useControlledProp(e, t) {
		U.useDebugValue(e);
		let n = this, r = t !== void 0;
		W(() => {
			r && !Object.is(n.state[e], t) && n.setState({
				...n.state,
				[e]: t
			});
		}, [
			n,
			e,
			t,
			r
		]);
	}
	select(e, t, n, r) {
		let i = this.selectors[e];
		return i(this.state, t, n, r);
	}
	useState(e, t, n, r) {
		return U.useDebugValue(e), J(this, this.selectors[e], t, n, r);
	}
	useContextCallback(e, t) {
		U.useDebugValue(e);
		let n = G(t ?? Ye);
		this.context[e] = n;
	}
	useStateSetter(e) {
		let t = U.useRef(void 0);
		return t.current === void 0 && (t.current = (t) => {
			this.set(e, t);
		}), t.current;
	}
	observe(e, t) {
		let n;
		n = typeof e == "function" ? e : this.selectors[e];
		let r = n(this.state);
		return t(r, r, this), this.subscribe((e) => {
			let i = n(e);
			if (!Object.is(r, i)) {
				let e = r;
				r = i, t(i, e, this);
			}
		});
	}
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/mergeCleanups.mjs
function $e(...e) {
	return () => {
		for (let t = 0; t < e.length; t += 1) {
			let n = e[t];
			n && n();
		}
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/owner.mjs
function et(e) {
	return e?.ownerDocument || document;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/addEventListener.mjs
function Y(e, t, n, r) {
	return e.addEventListener(t, n, r), () => {
		e.removeEventListener(t, n, r);
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useOnMount.mjs
var tt = [];
function nt(e) {
	U.useEffect(e, tt);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useAnimationFrame.mjs
var rt = null;
globalThis.requestAnimationFrame;
var it = new class {
	callbacks = [];
	callbacksCount = 0;
	nextId = 1;
	startId = 1;
	isScheduled = !1;
	tick = (e) => {
		this.isScheduled = !1;
		let t = this.callbacks, n = this.callbacksCount;
		if (this.callbacks = [], this.callbacksCount = 0, this.startId = this.nextId, n > 0) for (let n = 0; n < t.length; n += 1) t[n]?.(e);
	};
	request(e) {
		let t = this.nextId;
		return this.nextId += 1, this.callbacks.push(e), this.callbacksCount += 1, this.isScheduled ||= (requestAnimationFrame(this.tick), !0), t;
	}
	cancel(e) {
		let t = e - this.startId;
		t < 0 || t >= this.callbacks.length || (this.callbacks[t] = null, --this.callbacksCount);
	}
}(), at = class e {
	static create() {
		return new e();
	}
	static request(e) {
		return it.request(e);
	}
	static cancel(e) {
		return it.cancel(e);
	}
	currentId = rt;
	request(e) {
		this.cancel(), this.currentId = it.request(() => {
			this.currentId = rt, e();
		});
	}
	cancel = () => {
		this.currentId !== rt && (it.cancel(this.currentId), this.currentId = rt);
	};
	disposeEffect = () => this.cancel;
};
function ot() {
	let e = he(at.create).current;
	return nt(e.disposeEffect), e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useTimeout.mjs
var st = 0, ct = class e {
	static create() {
		return new e();
	}
	currentId = st;
	start(e, t) {
		this.clear(), this.currentId = setTimeout(() => {
			this.currentId = st, t();
		}, e);
	}
	isStarted() {
		return this.currentId !== st;
	}
	clear = () => {
		this.currentId !== st && (clearTimeout(this.currentId), this.currentId = st);
	};
	disposeEffect = () => this.clear;
};
function X() {
	let e = he(ct.create).current;
	return nt(e.disposeEffect), e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/platform/shared.mjs
function lt() {
	return typeof navigator > "u" ? {
		userAgent: "",
		platform: "",
		maxTouchPoints: 0
	} : {
		userAgent: navigator.userAgent,
		platform: navigator.platform ?? "",
		maxTouchPoints: navigator.maxTouchPoints ?? 0
	};
}
var { userAgent: ut, platform: dt, maxTouchPoints: ft } = lt(), pt = ut.toLowerCase(), mt = dt.toLowerCase(), ht = /^i(os$|p)/.test(mt) || mt === "macintel" && ft > 1, gt = "android", _t = mt === gt || pt.includes(gt), vt = !ht && mt.startsWith("mac");
mt.startsWith("win"), !_t && /^(linux|chrome os)/.test(mt);
var yt = vt || ht, bt = typeof CSS < "u" && !!CSS.supports?.("-webkit-backdrop-filter:none"), xt = !bt && pt.includes("firefox");
!bt && pt.includes("chrom");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/platform/screen-reader.mjs
var St = yt, Ct = /jsdom|happydom/.test(pt);
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/event.mjs
function wt(e) {
	e.preventDefault(), e.stopPropagation();
}
function Tt(e) {
	return "nativeEvent" in e;
}
function Et(e) {
	return e.pointerType === "" && e.isTrusted ? !0 : _t && e.pointerType ? e.type === "click" && e.buttons === 1 : e.detail === 0 && !e.pointerType;
}
function Dt(e) {
	return Ct ? !1 : !_t && e.width === 0 && e.height === 0 || _t && e.width === 1 && e.height === 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "mouse" || e.width < 1 && e.height < 1 && e.pressure === 0 && e.detail === 0 && e.pointerType === "touch";
}
function Ot(e, t) {
	let n = ["mouse", "pen"];
	return t || n.push("", void 0), n.includes(e);
}
function kt(e) {
	let t = e.type;
	return t === "click" || t === "mousedown" || t === "keydown" || t === "keyup";
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/constants.mjs
var At = "data-base-ui-focusable", jt = "input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])", Mt = "ArrowLeft", Nt = "ArrowRight", Pt = "ArrowUp", Ft = "ArrowDown";
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/shadowDom.mjs
function It(e) {
	let t = e.activeElement;
	for (; t?.shadowRoot?.activeElement != null;) t = t.shadowRoot.activeElement;
	return t;
}
function Z(e, t) {
	if (!e || !t) return !1;
	let n = t.getRootNode?.();
	if (e.contains(t)) return !0;
	if (n && y(n)) {
		let n = t;
		for (; n;) {
			if (e === n) return !0;
			n = n.parentNode || n.host;
		}
	}
	return !1;
}
function Lt(e) {
	return "composedPath" in e ? e.composedPath()[0] : e.target;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/element.mjs
function Rt(e, t) {
	if (t == null) return !1;
	if ("composedPath" in e) return e.composedPath().includes(t);
	let n = e;
	return n.target != null && t.contains(n.target);
}
function zt(e) {
	return e.matches("html,body");
}
function Bt(e) {
	return _(e) && e.matches("input:not([type='hidden']):not([disabled]),[contenteditable]:not([contenteditable='false']),textarea:not([disabled])");
}
function Vt(e) {
	return e?.closest(`button,a[href],[role="button"],select,[tabindex]:not([tabindex="-1"]),${jt}`) != null;
}
function Ht(e) {
	return e ? e.getAttribute("role") === "combobox" && Bt(e) : !1;
}
function Ut(e) {
	return e ? e.hasAttribute("data-base-ui-focusable") ? e : e.querySelector("[data-base-ui-focusable]") || e : null;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/reason-parts.mjs
var Wt = "none", Gt = "trigger-press", Kt = "outside-press", qt = "item-press", Jt = "close-press", Yt = "chip-remove-press", Xt = "input-change", Zt = "input-clear", Qt = "input-press", $t = "focus-out", en = "escape-key", tn = "list-navigation";
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/createBaseUIEventDetails.mjs
function Q(e, t, n, r) {
	let i = !1, a = !1, o = r ?? Ze;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		cancel() {
			i = !0;
		},
		allowPropagation() {
			a = !0;
		},
		get isCanceled() {
			return i;
		},
		get isPropagationAllowed() {
			return a;
		},
		trigger: n,
		...o
	};
}
function nn(e, t, n) {
	let r = n ?? Ze;
	return {
		reason: e,
		event: t ?? new Event("base-ui"),
		...r
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/FocusGuard.mjs
var rn = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let [n, r] = U.useState();
	W(() => {
		St && bt && r("button");
	}, []);
	let i = {
		tabIndex: 0,
		role: n
	};
	return /*#__PURE__*/ (0, H.jsx)("span", {
		...e,
		ref: t,
		style: ke,
		"aria-hidden": !n || void 0,
		...i,
		"data-base-ui-focus-guard": ""
	});
});
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/composite.mjs
function an(e, t, n) {
	return Math.floor(e / t) !== n;
}
function on(e, t) {
	return t < 0 || t >= e.length;
}
function sn(e, t) {
	return ln(e.current, { disabledIndices: t });
}
function cn(e, t) {
	return ln(e.current, {
		decrement: !0,
		startingIndex: e.current.length,
		disabledIndices: t
	});
}
function ln(e, { startingIndex: t = -1, decrement: n = !1, disabledIndices: r, amount: i = 1 } = {}) {
	let a = t;
	do
		a += n ? -i : i;
	while (a >= 0 && a <= e.length - 1 && dn(e, a, r));
	return a;
}
function un(e, { event: t, orientation: n, loopFocus: r, onLoop: i, rtl: a, cols: o, disabledIndices: s, minIndex: c, maxIndex: l, prevIndex: u, stopEvent: d = !1 }) {
	let f = u, p;
	if (t.key === "ArrowUp" ? p = "up" : t.key === "ArrowDown" && (p = "down"), p) {
		let n = [], a = [], m = !1, h = 0;
		{
			let t = null, r = -1;
			e.forEach((e, i) => {
				if (e == null) return;
				h += 1;
				let o = e.closest("[role=\"row\"]");
				o && (m = !0), (o !== t || r === -1) && (t = o, r += 1, n[r] = []), n[r].push(i), a[i] = r;
			});
		}
		let g = !1, _ = 0;
		if (m) for (let e of n) {
			let t = e.length;
			t > _ && (_ = t), t !== o && (g = !0);
		}
		let v = g && h < e.length, y = _ || o, b = (o) => {
			if (!g || u === -1) return;
			let c = a[u];
			if (c == null) return;
			let l = n[c].indexOf(u), d = o === "up" ? -1 : 1;
			for (let o = c + d, f = 0; f < n.length; f += 1, o += d) {
				if (o < 0 || o >= n.length) {
					if (!r || v) return;
					if (o = o < 0 ? n.length - 1 : 0, i) {
						let e = Math.min(l, n[o].length - 1), r = i(t, u, n[o][e] ?? n[o][0]);
						o = a[r] ?? o;
					}
				}
				let c = n[o];
				for (let t = Math.min(l, c.length - 1); t >= 0; --t) {
					let n = c[t];
					if (!dn(e, n, s)) return n;
				}
			}
		}, x = (t) => {
			if (!v || u === -1) return;
			let n = u % y, i = t === "up" ? -y : y, a = l - l % y, o = w(l / y) + 1;
			for (let t = u - n + i, c = 0; c < o; c += 1, t += i) {
				if (t < 0 || t > l) {
					if (!r) return;
					t = t < 0 ? a : 0;
				}
				let i = Math.min(t + y - 1, l);
				for (let r = Math.min(t + n, i); r >= t; --r) if (!dn(e, r, s)) return r;
			}
		};
		d && wt(t);
		let S = b(p) ?? x(p);
		if (S !== void 0) f = S;
		else if (u === -1) f = p === "up" ? l : c;
		else if (f = ln(e, {
			startingIndex: u,
			amount: y,
			decrement: p === "up",
			disabledIndices: s
		}), r) {
			if (p === "up" && (u - y < c || f < 0)) {
				let e = u % y, n = l % y, r = l - (n - e);
				f = n === e ? l : n > e ? r : r - y, i && (f = i(t, u, f));
			}
			p === "down" && u + y > l && (f = ln(e, {
				startingIndex: u % y - y,
				amount: y,
				disabledIndices: s
			}), i && (f = i(t, u, f)));
		}
		on(e, f) && (f = u);
	}
	if (n === "both") {
		let n = w(u / o);
		t.key === (a ? "ArrowLeft" : "ArrowRight") && (d && wt(t), u % o === o - 1 ? r && (f = ln(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = ln(e, {
			startingIndex: u,
			disabledIndices: s
		}), r && an(f, o, n) && (f = ln(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), an(f, o, n) && (f = u)), t.key === (a ? "ArrowRight" : "ArrowLeft") && (d && wt(t), u % o === 0 ? r && (f = ln(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : (f = ln(e, {
			startingIndex: u,
			decrement: !0,
			disabledIndices: s
		}), r && an(f, o, n) && (f = ln(e, {
			startingIndex: u + (o - u % o),
			decrement: !0,
			disabledIndices: s
		}), i && (f = i(t, u, f)))), an(f, o, n) && (f = u));
		let c = w(l / o) === n;
		on(e, f) && (r && c ? (f = t.key === (a ? "ArrowRight" : "ArrowLeft") ? l : ln(e, {
			startingIndex: u - u % o - 1,
			disabledIndices: s
		}), i && (f = i(t, u, f))) : f = u);
	}
	return f;
}
function dn(e, t, n) {
	if (typeof n == "function" ? n(t) : n?.includes(t) ?? !1) return !0;
	let r = e[t];
	return r ? !pn(r) || !n && (r.hasAttribute("disabled") || r.getAttribute("aria-disabled") === "true") : !1;
}
function fn(e) {
	return e.visibility === "hidden" || e.visibility === "collapse";
}
function pn(e, t = e ? P(e) : null) {
	return !e || !e.isConnected || !t || fn(t) ? !1 : typeof e.checkVisibility == "function" ? e.checkVisibility() : t.display !== "none" && t.display !== "contents";
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/tabbable.mjs
var mn = "a[href],button,input,select,textarea,summary,details,iframe,object,embed,[tabindex],[contenteditable]:not([contenteditable=\"false\"]),audio[controls],video[controls]";
function hn(e) {
	let t = e.assignedSlot;
	if (t) return t;
	if (e.parentElement) return e.parentElement;
	let n = e.getRootNode();
	return y(n) ? n.host : null;
}
function gn(e) {
	for (let t of Array.from(e.children)) if (n(t) === "summary") return t;
	return null;
}
function _n(e, t) {
	let n = gn(t);
	return !!n && (e === n || Z(n, e));
}
function vn(e) {
	let t = e ? n(e) : "";
	return e != null && e.matches(mn) && (t !== "summary" || e.parentElement != null && n(e.parentElement) === "details" && gn(e.parentElement) === e) && (t !== "details" || gn(e) == null) && (t !== "input" || e.type !== "hidden");
}
function yn(e) {
	if (!vn(e) || !e.isConnected || e.matches(":disabled")) return !1;
	for (let t = e; t; t = hn(t)) {
		let r = t !== e, i = n(t) === "slot";
		if (t.hasAttribute("inert") || r && n(t) === "details" && !t.open && !_n(e, t) || t.hasAttribute("hidden") || !i && !bn(t, r)) return !1;
	}
	return !0;
}
function bn(e, t) {
	let n = P(e);
	return t ? n.display !== "none" : pn(e, n);
}
function xn(e) {
	let t = e.tabIndex;
	if (t < 0) {
		let t = n(e);
		if (t === "details" || t === "audio" || t === "video" || _(e) && e.isContentEditable) return 0;
	}
	return t;
}
function Sn(e) {
	if (n(e) !== "input") return null;
	let t = e;
	return t.type === "radio" && t.name !== "" ? t : null;
}
function Cn(e, t) {
	let n = Sn(e);
	if (!n) return !0;
	let r = t.find((e) => {
		let t = Sn(e);
		return t?.name === n.name && t.form === n.form && t.checked;
	});
	return r ? r === n : t.find((e) => {
		let t = Sn(e);
		return t?.name === n.name && t.form === n.form;
	}) === n;
}
function wn(e) {
	if (_(e) && n(e) === "slot") {
		let t = e.assignedElements({ flatten: !0 });
		if (t.length > 0) return t;
	}
	return _(e) && e.shadowRoot ? Array.from(e.shadowRoot.children) : Array.from(e.children);
}
function Tn(e, t) {
	wn(e).forEach((e) => {
		vn(e) && t.push(e), Tn(e, t);
	});
}
function En(e, t, n) {
	wn(e).forEach((e) => {
		_(e) && e.matches(t) && n.push(e), En(e, t, n);
	});
}
function Dn(e) {
	return yn(e) && xn(e) >= 0;
}
function On(e) {
	let t = [];
	return Tn(e, t), t.filter(yn);
}
function kn(e) {
	let t = On(e);
	return t.filter((e) => xn(e) >= 0 && Cn(e, t));
}
function An(e, t) {
	let n = kn(e), r = n.length;
	if (r === 0) return;
	let i = It(et(e)), a = n.indexOf(i);
	return n[a === -1 ? t === 1 ? 0 : r - 1 : a + t];
}
function jn(e) {
	return An(et(e).body, 1) || e;
}
function Mn(e) {
	return An(et(e).body, -1) || e;
}
function Nn(e, t) {
	let n = t || e.currentTarget, r = e.relatedTarget;
	return !r || !Z(n, r);
}
function Pn(e) {
	kn(e).forEach((e) => {
		e.dataset.tabindex = e.getAttribute("tabindex") || "", e.setAttribute("tabindex", "-1");
	});
}
function Fn(e) {
	let t = [];
	En(e, "[data-tabindex]", t), t.forEach((e) => {
		let t = e.dataset.tabindex;
		delete e.dataset.tabindex, t ? e.setAttribute("tabindex", t) : e.removeAttribute("tabindex");
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/nodes.mjs
function In(e, t, n = !0) {
	return e.filter((e) => e.parentId === t).flatMap((t) => [...!n || t.context?.open ? [t] : [], ...In(e, t.id, n)]);
}
function Ln(e, t) {
	let n = [], r = e.find((e) => e.id === t)?.parentId;
	for (; r;) {
		let t = e.find((e) => e.id === r);
		r = t?.parentId, t && (n = n.concat(t));
	}
	return n;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/createAttribute.mjs
function Rn(e) {
	return `data-base-ui-${e}`;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/enqueueFocus.mjs
var zn = 0;
function Bn(e, t = {}) {
	let { preventScroll: n = !1, sync: r = !1, shouldFocus: i } = t;
	cancelAnimationFrame(zn);
	function a() {
		i && !i() || e?.focus({ preventScroll: n });
	}
	if (r) return a(), Ye;
	let o = requestAnimationFrame(a);
	return zn = o, () => {
		zn === o && (cancelAnimationFrame(o), zn = 0);
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/markOthers.mjs
var Vn = {
	inert: /* @__PURE__ */ new WeakMap(),
	"aria-hidden": /* @__PURE__ */ new WeakMap()
}, Hn = "data-base-ui-inert", Un = {
	inert: /* @__PURE__ */ new WeakSet(),
	"aria-hidden": /* @__PURE__ */ new WeakSet()
}, Wn = /* @__PURE__ */ new WeakMap(), Gn = 0;
function Kn(e) {
	return Un[e];
}
function qn(e) {
	return e ? y(e) ? e.host : qn(e.parentNode) : null;
}
var Jn = (e, t) => t.map((t) => {
	if (e.contains(t)) return t;
	let n = qn(t);
	return e.contains(n) ? n : null;
}).filter((e) => e != null), Yn = (e) => {
	let t = /* @__PURE__ */ new Set();
	return e.forEach((e) => {
		let n = e;
		for (; n && !t.has(n);) t.add(n), n = n.parentNode;
	}), t;
}, Xn = (e, t, r) => {
	let i = [], a = (e) => {
		!e || r.has(e) || Array.from(e.children).forEach((e) => {
			n(e) !== "script" && (t.has(e) ? a(e) : i.push(e));
		});
	};
	return a(e), i;
};
function Zn(e, t, n, r, { mark: i = !0 }) {
	let a = null;
	r ? a = "inert" : n && (a = "aria-hidden");
	let o = null, s = null, c = Jn(t, e), l = i ? Xn(t, Yn(c), new Set(c)) : [], u = [], d = [];
	if (a) {
		let e = Vn[a], n = Kn(a);
		s = n, o = e;
		let r = Jn(t, Array.from(t.querySelectorAll("[aria-live]"))), i = c.concat(r);
		Xn(t, Yn(i), new Set(i)).forEach((t) => {
			let r = t.getAttribute(a), i = r !== null && r !== "false", o = (e.get(t) || 0) + 1;
			e.set(t, o), u.push(t), o === 1 && i && n.add(t), i || t.setAttribute(a, a === "inert" ? "" : "true");
		});
	}
	return i && l.forEach((e) => {
		let t = (Wn.get(e) || 0) + 1;
		Wn.set(e, t), d.push(e), t === 1 && e.setAttribute(Hn, "");
	}), Gn += 1, () => {
		o && u.forEach((e) => {
			let t = (o.get(e) || 0) - 1;
			o.set(e, t), t || (!s?.has(e) && a && e.removeAttribute(a), s?.delete(e));
		}), i && d.forEach((e) => {
			let t = (Wn.get(e) || 0) - 1;
			Wn.set(e, t), t || e.removeAttribute(Hn);
		}), --Gn, Gn || (Vn.inert = /* @__PURE__ */ new WeakMap(), Vn["aria-hidden"] = /* @__PURE__ */ new WeakMap(), Un.inert = /* @__PURE__ */ new WeakSet(), Un["aria-hidden"] = /* @__PURE__ */ new WeakSet(), Wn = /* @__PURE__ */ new WeakMap());
	};
}
function Qn(e, t = {}) {
	let { ariaHidden: n = !1, inert: r = !1, mark: i = !0 } = t, a = et(e[0]).body;
	return Zn(e, a, n, r, { mark: i });
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useId.mjs
var $n = 0;
function er(e, t = "mui") {
	let [n, r] = U.useState(e), i = e || n;
	return U.useEffect(() => {
		n ?? ($n += 1, r(`${t}-${$n}`));
	}, [n, t]), i;
}
var tr = pe.useId;
function nr(e, t) {
	if (tr !== void 0) {
		let n = tr();
		return e ?? (t ? `${t}-${n}` : n);
	}
	return er(e, t);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/getReactElementRef.mjs
function rr(e) {
	if (!/*#__PURE__*/ U.isValidElement(e)) return null;
	let t = e, n = t.props;
	return (Be(19) ? n?.ref : t.ref) ?? null;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/mergeObjects.mjs
function ir(e, t) {
	if (e && !t) return e;
	if (!e && t) return t;
	if (e || t) return {
		...e,
		...t
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/getStateAttributesProps.mjs
function ar(e, t) {
	let n = {};
	for (let r in e) {
		let i = e[r];
		if (t?.hasOwnProperty(r)) {
			let e = t[r](i);
			e != null && Object.assign(n, e);
			continue;
		}
		i === !0 ? n[`data-${r.toLowerCase()}`] = "" : i && (n[`data-${r.toLowerCase()}`] = i.toString());
	}
	return n;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/resolveClassName.mjs
function or(e, t) {
	return typeof e == "function" ? e(t) : e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/resolveStyle.mjs
function sr(e, t) {
	return typeof e == "function" ? e(t) : e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/merge-props/mergeProps.mjs
var cr = {};
function lr(e, t, n, r, i) {
	if (!n && !r && !i && !e) return dr(t);
	let a = dr(e);
	return t && (a = fr(a, t)), n && (a = fr(a, n)), r && (a = fr(a, r)), i && (a = fr(a, i)), a;
}
function ur(e) {
	if (e.length === 0) return cr;
	if (e.length === 1) return dr(e[0]);
	let t = dr(e[0]);
	for (let n = 1; n < e.length; n += 1) t = fr(t, e[n]);
	return t;
}
function dr(e) {
	return gr(e) ? { ..._r(e, cr) } : pr(e);
}
function fr(e, t) {
	return gr(t) ? _r(t, e) : mr(e, t);
}
function pr(e) {
	let t = { ...e };
	for (let e in t) {
		let n = t[e];
		hr(e, n) && (t[e] = yr(n));
	}
	return t;
}
function mr(e, t) {
	if (!t) return e;
	for (let n in t) {
		let r = t[n];
		switch (n) {
			case "style":
				e[n] = ir(e.style, r);
				break;
			case "className":
				e[n] = xr(e.className, r);
				break;
			default: hr(n, r) ? e[n] = vr(e[n], r) : e[n] = r;
		}
	}
	return e;
}
function hr(e, t) {
	let n = e.charCodeAt(0), r = e.charCodeAt(1), i = e.charCodeAt(2);
	return n === 111 && r === 110 && i >= 65 && i <= 90 && (typeof t == "function" || t === void 0);
}
function gr(e) {
	return typeof e == "function";
}
function _r(e, t) {
	return gr(e) ? e(t) : e ?? cr;
}
function vr(e, t) {
	return t ? e ? (...n) => {
		let r = n[0];
		if (Sr(r)) {
			let i = r;
			br(i);
			let a = t(...n);
			return i.baseUIHandlerPrevented || e?.(...n), a;
		}
		let i = t(...n);
		return e?.(...n), i;
	} : yr(t) : e;
}
function yr(e) {
	return e && ((...t) => {
		let n = t[0];
		return Sr(n) && br(n), e(...t);
	});
}
function br(e) {
	return e.preventBaseUIHandler = () => {
		e.baseUIHandlerPrevented = !0;
	}, e;
}
function xr(e, t) {
	return t ? e ? t + " " + e : t : e;
}
function Sr(e) {
	return typeof e == "object" && !!e && "nativeEvent" in e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/useRenderElement.mjs
function Cr(e, t, n = {}) {
	let r = t.render, i = wr(t, n);
	return n.enabled === !1 ? null : Dr(e, r, i, n.state ?? Ze);
}
function wr(e, t = {}) {
	let { className: n, style: r, render: i } = e, { state: a = Ze, ref: o, props: s, stateAttributesMapping: c, enabled: l = !0 } = t, u = l ? or(n, a) : void 0, d = l ? sr(r, a) : void 0, f = l ? ar(a, c) : Ze, p = l && s ? Tr(s) : void 0, m = l ? ir(f, p) ?? {} : Ze;
	return typeof document < "u" && (l ? Array.isArray(o) ? m.ref = xe([
		m.ref,
		rr(i),
		...o
	]) : m.ref = be(m.ref, rr(i), o) : be(null, null)), l ? (u !== void 0 && (m.className = xr(m.className, u)), d !== void 0 && (m.style = ir(m.style, d)), m) : Ze;
}
function Tr(e) {
	return Array.isArray(e) ? ur(e) : lr(void 0, e);
}
var Er = Symbol.for("react.lazy");
function Dr(e, t, n, r) {
	if (t) {
		if (typeof t == "function") return t(n, r);
		let e = lr(n, t.props);
		e.ref = n.ref;
		let i = t;
		return i?.$$typeof === Er && (i = U.Children.toArray(t)[0]), /*#__PURE__*/ U.cloneElement(i, e);
	}
	if (e && typeof e == "string") return Or(e, n);
	throw Error(Me(8));
}
function Or(e, t) {
	return e === "button" ? /*#__PURE__*/ (0, U.createElement)("button", {
		type: "button",
		...t,
		key: t.key
	}) : e === "img" ? /*#__PURE__*/ (0, U.createElement)("img", {
		alt: "",
		...t,
		key: t.key
	}) : /*#__PURE__*/ U.createElement(e, t);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/constants.mjs
var kr = { style: { transition: "none" } }, Ar = { fallbackAxisSide: "none" }, jr = {
	clipPath: "inset(50%)",
	position: "fixed",
	top: 0,
	left: 0
}, Mr = /*#__PURE__*/ U.createContext(null), Nr = () => U.useContext(Mr), Pr = Rn("portal");
function Fr(e = {}) {
	let { ref: t, container: n, componentProps: r = Ze, elementProps: i } = e, a = nr(), o = Nr()?.portalNode, [s, c] = U.useState(null), [l, u] = U.useState(null), f = G((e) => {
		e !== null && u(e);
	}), p = U.useRef(null);
	W(() => {
		if (n === null) {
			p.current && (p.current = null, u(null), c(null));
			return;
		}
		if (a == null) return;
		let e = (n && (d(n) ? n : n.current)) ?? o ?? document.body;
		if (e == null) {
			p.current && (p.current = null, u(null), c(null));
			return;
		}
		p.current !== e && (p.current = e, u(null), c(e));
	}, [
		n,
		o,
		a
	]);
	let m = Cr("div", r, {
		ref: [t, f],
		props: [{
			id: a,
			[Pr]: ""
		}, i]
	});
	return {
		portalNode: l,
		portalSubtree: s && m ? /*#__PURE__*/ ue.createPortal(m, s) : null
	};
}
var Ir = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, container: o, renderGuards: s, ...c } = e, { portalNode: l, portalSubtree: u } = Fr({
		container: o,
		ref: t,
		componentProps: e,
		elementProps: c
	}), d = U.useRef(null), f = U.useRef(null), p = U.useRef(null), m = U.useRef(null), [h, g] = U.useState(null), _ = U.useRef(!1), v = h?.modal, y = h?.open, b = typeof s == "boolean" ? s : !!h && !h.modal && h.open && !!l;
	U.useEffect(() => {
		if (!l || v) return;
		function e(e) {
			l && e.relatedTarget && Nn(e) && (e.type === "focusin" ? _.current &&= (Fn(l), !1) : (Pn(l), _.current = !0));
		}
		return $e(Y(l, "focusin", e, !0), Y(l, "focusout", e, !0));
	}, [l, v]), W(() => {
		!l || y !== !0 || !_.current || (Fn(l), _.current = !1);
	}, [y, l]);
	let x = U.useMemo(() => ({
		beforeOutsideRef: d,
		afterOutsideRef: f,
		beforeInsideRef: p,
		afterInsideRef: m,
		portalNode: l,
		setFocusManagerState: g
	}), [l]);
	return /*#__PURE__*/ (0, H.jsxs)(U.Fragment, { children: [u, /*#__PURE__*/ (0, H.jsxs)(Mr.Provider, {
		value: x,
		children: [
			b && l && /*#__PURE__*/ (0, H.jsx)(rn, {
				"data-type": "outside",
				ref: d,
				onFocus: (e) => {
					Nn(e, l) ? p.current?.focus() : Mn(h ? h.domReference : null)?.focus();
				}
			}),
			b && l && /*#__PURE__*/ (0, H.jsx)("span", {
				"aria-owns": l.id,
				style: jr
			}),
			l && /*#__PURE__*/ ue.createPortal(a, l),
			b && l && /*#__PURE__*/ (0, H.jsx)(rn, {
				"data-type": "outside",
				ref: f,
				onFocus: (e) => {
					Nn(e, l) ? m.current?.focus() : (jn(h ? h.domReference : null)?.focus(), h?.closeOnFocusOut && h?.onOpenChange(!1, Q("focus-out", e.nativeEvent)));
				}
			})
		]
	})] });
});
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/utils/createEventEmitter.mjs
function Lr() {
	let e = /* @__PURE__ */ new Map();
	return {
		emit(t, n) {
			e.get(t)?.forEach((e) => e(n));
		},
		on(t, n) {
			e.has(t) || e.set(t, /* @__PURE__ */ new Set()), e.get(t).add(n);
		},
		off(t, n) {
			e.get(t)?.delete(n);
		}
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/components/FloatingTree.mjs
var Rr = /*#__PURE__*/ U.createContext(null), zr = /*#__PURE__*/ U.createContext(null), Br = () => U.useContext(Rr)?.id || null, Vr = (e) => {
	let t = U.useContext(zr);
	return e ?? t;
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/resolveRef.mjs
function Hr(e) {
	return e == null ? e : "current" in e ? e.current : e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/components/FloatingFocusManager.mjs
function Ur(e, t) {
	let n = m(Lt(e));
	return e instanceof n.KeyboardEvent ? "keyboard" : e instanceof n.FocusEvent ? t || "keyboard" : "pointerType" in e ? e.pointerType || "keyboard" : "touches" in e ? "touch" : e instanceof n.MouseEvent ? t || (e.detail === 0 ? "keyboard" : "mouse") : "";
}
var Wr = 20, Gr = [];
function Kr() {
	Gr = Gr.filter((e) => e.deref()?.isConnected);
}
function qr(e) {
	Kr(), e && n(e) !== "body" && (Gr.push(new WeakRef(e)), Gr.length > Wr && (Gr = Gr.slice(-20)));
}
function Jr() {
	return Kr(), Gr[Gr.length - 1]?.deref();
}
function Yr(e) {
	return e ? Dn(e) ? e : kn(e)[0] || e : null;
}
function Xr(e) {
	if (e.hasAttribute("tabindex") && !e.hasAttribute("data-tabindex") || !e.getAttribute("role")?.includes("dialog")) return;
	let t = On(e).filter((e) => {
		let t = e.getAttribute("data-tabindex") || "";
		return Dn(e) || e.hasAttribute("data-tabindex") && !t.startsWith("-");
	}), n = e.getAttribute("tabindex");
	t.length === 0 ? n !== "0" && (e.setAttribute("tabindex", "0"), e.setAttribute("data-tabindex", "0")) : (n !== "-1" || e.hasAttribute("data-tabindex") && e.getAttribute("data-tabindex") !== "-1") && (e.setAttribute("tabindex", "-1"), e.setAttribute("data-tabindex", "-1"));
}
function Zr(e) {
	let { context: t, children: r, disabled: i = !1, initialFocus: a = !0, returnFocus: o = !0, restoreFocus: s = !1, modal: c = !0, closeOnFocusOut: l = !0, openInteractionType: u = "", nextFocusableElement: d, previousFocusableElement: f, beforeContentFocusGuardRef: p, externalTree: m, getInsideElements: h } = e, g = "rootStore" in t ? t.rootStore : t, v = g.useState("open"), y = g.useState("domReferenceElement"), b = g.useState("floatingElement"), { events: x, dataRef: S } = g.context, C = G(() => S.current.floatingContext?.nodeId), w = a === !1, T = Ht(y) && w, E = Ee(a), D = Ee(o), O = Ee(u), k = Ee(v), A = Vr(m), j = Nr(), M = U.useRef(!1), N = U.useRef(!1), P = U.useRef(!1), F = U.useRef(null), I = U.useRef(""), L = U.useRef(""), R = U.useRef(null), z = U.useRef(null), ee = be(R, p, j?.beforeInsideRef), te = be(z, j?.afterInsideRef), ne = X(), re = X(), ie = ot(), B = j != null, V = Ut(b), ae = G((e = V) => e ? kn(e) : []), oe = G(() => h?.().filter((e) => e != null) ?? []);
	U.useEffect(() => {
		if (i || !c) return;
		function e(e) {
			e.key === "Tab" && Z(V, It(et(V))) && ae().length === 0 && !T && wt(e);
		}
		return Y(et(V), "keydown", e);
	}, [
		i,
		V,
		c,
		T,
		ae
	]), U.useEffect(() => {
		if (i || !v) return;
		let e = et(V);
		function t() {
			P.current = !1;
		}
		function n(e) {
			let t = Lt(e), n = oe(), r = Z(b, t) || Z(y, t) || Z(j?.portalNode, t) || n.some((e) => e === t || Z(e, t));
			P.current = !r, L.current = e.pointerType || "keyboard", t?.closest("[data-base-ui-click-trigger]") && (N.current = !0, re.start(0, () => {
				N.current = !1;
			}));
		}
		function r() {
			L.current = "keyboard";
		}
		return $e(Y(e, "pointerdown", n, !0), Y(e, "pointerup", t, !0), Y(e, "pointercancel", t, !0), Y(e, "keydown", r, !0), t);
	}, [
		i,
		b,
		y,
		V,
		v,
		j,
		re,
		oe
	]), U.useEffect(() => {
		if (i || !l) return;
		let e = et(V);
		function t() {
			N.current = !0, re.start(0, () => {
				N.current = !1;
			});
		}
		function n(e) {
			let t = Lt(e);
			Dn(t) && (F.current = t);
		}
		function r(t) {
			let n = t.relatedTarget, r = t.currentTarget, i = Lt(t);
			c && n == null && i != null && Z(b, i) && qr(i), queueMicrotask(() => {
				let a = C(), o = g.context.triggerElements, l = oe(), u = n?.hasAttribute(Rn("focus-guard")) && [
					R.current,
					z.current,
					j?.beforeInsideRef.current,
					j?.afterInsideRef.current,
					j?.beforeOutsideRef.current,
					j?.afterOutsideRef.current,
					Hr(f),
					Hr(d)
				].includes(n), p = !(Z(y, n) || Z(b, n) || Z(n, b) || Z(j?.portalNode, n) || l.some((e) => e === n || Z(e, n)) || n != null && o.hasElement(n) || o.hasMatchingElement((e) => Z(e, n)) || u || A && (In(A.nodesRef.current, a).find((e) => Z(e.context?.elements.floating, n) || Z(e.context?.elements.domReference, n)) || Ln(A.nodesRef.current, a).find((e) => [e.context?.elements.floating, Ut(e.context?.elements.floating)].includes(n) || e.context?.elements.domReference === n)));
				if (r === y && V && Xr(V), s && r !== y && !pn(i) && It(e) === e.body) {
					if (_(V) && (V.focus(), s === "popup")) {
						ie.request(() => {
							V.focus();
						});
						return;
					}
					let e = ae(), t = F.current, n = (t && e.includes(t) ? t : null) || e[e.length - 1] || V;
					_(n) && n.focus();
				}
				if (S.current.insideReactTree) {
					S.current.insideReactTree = !1;
					return;
				}
				(T || !c) && n && p && !N.current && (T || n !== Jr()) && (M.current = !0, g.setOpen(!1, Q($t, t)));
			});
		}
		function a() {
			P.current || (S.current.insideReactTree = !0, ne.start(0, () => {
				S.current.insideReactTree = !1;
			}));
		}
		let o = _(y) ? y : null;
		if (!(!b && !o)) return $e(o && Y(o, "focusout", r), o && Y(o, "pointerdown", t), b && Y(b, "focusin", n), b && Y(b, "focusout", r), b && j && Y(b, "focusout", a, !0));
	}, [
		i,
		y,
		b,
		V,
		c,
		A,
		j,
		g,
		l,
		s,
		ae,
		T,
		C,
		S,
		ne,
		re,
		ie,
		d,
		f,
		oe
	]), U.useEffect(() => {
		if (i || !b || !v) return;
		let e = Array.from(j?.portalNode?.querySelectorAll(`[${Rn("portal")}]`) || []), t = (A ? Ln(A.nodesRef.current, C()) : []).find((e) => Ht(e.context?.elements.domReference || null))?.context?.elements.domReference, n = Qn([
			b,
			...e,
			R.current,
			z.current,
			j?.beforeOutsideRef.current,
			j?.afterOutsideRef.current,
			...oe(),
			t,
			Hr(f),
			Hr(d),
			T ? y : null
		].filter((e) => e != null), {
			ariaHidden: c || T,
			mark: !1
		}), r = Qn([b, ...e].filter((e) => e != null));
		return () => {
			r(), n();
		};
	}, [
		v,
		i,
		y,
		b,
		c,
		j,
		T,
		A,
		C,
		d,
		f,
		oe
	]), W(() => {
		if (!v || i || !_(V)) return;
		let e = et(V), t = It(e);
		queueMicrotask(() => {
			let n = E.current, r = typeof n == "function" ? n(O.current || "") : n;
			if (r === void 0 || r === !1 || Z(V, t)) return;
			let i = null, a = () => (i ??= ae(V), i[0] || V), o;
			o = r === !0 || r === null ? a() : Hr(r), o ||= a();
			let s = Z(V, It(e));
			Bn(o, {
				preventScroll: o === V,
				shouldFocus() {
					if (!k.current) return !1;
					if (s) return !0;
					let t = It(e);
					return !(t !== o && Z(V, t));
				}
			});
		});
	}, [
		i,
		v,
		V,
		ae,
		E,
		O,
		k
	]), W(() => {
		if (i || !V) return;
		let e = et(V), t = It(e), r = O.current == null;
		qr(t);
		function a(e) {
			if (e.open || (I.current = Ur(e.nativeEvent, L.current)), e.reason === "trigger-hover" && e.nativeEvent.type === "mouseleave" && (M.current = !0), e.reason === "outside-press") if (e.nested) M.current = !1;
			else if (Et(e.nativeEvent) || Dt(e.nativeEvent)) M.current = !1;
			else {
				let e = !1;
				et(V).createElement("div").focus({ get preventScroll() {
					return e = !0, !1;
				} }), e ? M.current = !1 : M.current = !0;
			}
		}
		x.on("openchange", a);
		function o() {
			let e = D.current, i = typeof e == "function" ? e(I.current) : e;
			if (i === void 0 || i === !1) return null;
			i === null && (i = !0);
			let a = y?.isConnected ? y : null, o = t?.isConnected && n(t) !== "body" ? t : null, s = r ? o || a : a || o;
			return s ||= Jr() || null, typeof i == "boolean" ? s : Hr(i) || s || null;
		}
		return () => {
			x.off("openchange", a);
			let t = It(e), n = oe(), r = Z(b, t) || n.some((e) => e === t || Z(e, t)) || A && In(A.nodesRef.current, C(), !1).some((e) => Z(e.context?.elements.floating, t)), i = D.current, s = o();
			queueMicrotask(() => {
				let n = Yr(s), a = typeof i != "boolean";
				i && !M.current && _(n) && (!(!a && n !== t && t !== e.body) || r) && n.focus({ preventScroll: !0 }), M.current = !1;
			});
		};
	}, [
		i,
		b,
		V,
		D,
		O,
		x,
		A,
		y,
		C,
		oe
	]), W(() => {
		if (!bt || v || !b) return;
		let e = It(et(b));
		!_(e) || !Bt(e) || Z(b, e) && e.blur();
	}, [v, b]), W(() => {
		if (!(i || !j)) return j.setFocusManagerState({
			modal: c,
			closeOnFocusOut: l,
			open: v,
			onOpenChange: g.setOpen,
			domReference: y
		}), () => {
			j.setFocusManagerState(null);
		};
	}, [
		i,
		j,
		c,
		v,
		g,
		l,
		y
	]), W(() => {
		if (!(i || !V)) return Xr(V), () => {
			queueMicrotask(Kr);
		};
	}, [i, V]);
	let se = !i && (!c || !T) && (B || c);
	return /*#__PURE__*/ (0, H.jsxs)(U.Fragment, { children: [
		se && /*#__PURE__*/ (0, H.jsx)(rn, {
			"data-type": "inside",
			ref: ee,
			onFocus: (e) => {
				if (c) {
					let e = ae();
					Bn(e[e.length - 1]);
				} else j?.portalNode && (M.current = !1, Nn(e, j.portalNode) ? jn(y)?.focus() : Hr(f ?? j.beforeOutsideRef)?.focus());
			}
		}),
		r,
		se && /*#__PURE__*/ (0, H.jsx)(rn, {
			"data-type": "inside",
			ref: te,
			onFocus: (e) => {
				c ? Bn(ae()[0]) : j?.portalNode && (l && (M.current = !0), Nn(e, j.portalNode) ? Mn(y)?.focus() : Hr(d ?? j.afterOutsideRef)?.focus());
			}
		})
	] });
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/hooks/useClick.mjs
function Qr(e, t = {}) {
	let { enabled: n = !0, event: r = "click", toggle: i = !0, ignoreMouse: a = !1, stickIfOpen: o = !0, touchOpenDelay: s = 0, reason: c = Gt } = t, l = "rootStore" in e ? e.rootStore : e, u = l.context.dataRef, d = U.useRef(void 0), f = ot(), p = X(), m = U.useMemo(() => {
		function e(e, t, n, r) {
			let i = Q(c, t, n);
			e && r === "touch" && s > 0 ? p.start(s, () => {
				l.setOpen(!0, i);
			}) : l.setOpen(e, i);
		}
		function t(e, t, n) {
			let r = u.current.openEvent, a = l.select("domReferenceElement") !== t;
			return e && a || !e || !i ? !0 : r && o ? !n(r.type) : !1;
		}
		return {
			onPointerDown(e) {
				d.current = e.pointerType;
			},
			onMouseDown(n) {
				let i = d.current, o = n.nativeEvent, s = l.select("open");
				if (n.button !== 0 || r === "click" || Ot(i, !0) && a) return;
				let c = t(s, n.currentTarget, (e) => e === "click" || e === "mousedown"), u = Lt(o);
				if (Bt(u)) {
					e(c, o, u, i);
					return;
				}
				let p = n.currentTarget;
				f.request(() => {
					e(c, o, p, i);
				});
			},
			onClick(n) {
				if (r === "mousedown-only") return;
				let i = d.current;
				if (r === "mousedown" && i) {
					d.current = void 0;
					return;
				}
				Ot(i, !0) && a || e(t(l.select("open"), n.currentTarget, (e) => e === "click" || e === "mousedown" || e === "keydown" || e === "keyup"), n.nativeEvent, n.currentTarget, i);
			},
			onKeyDown() {
				d.current = void 0;
			}
		};
	}, [
		u,
		r,
		a,
		c,
		l,
		o,
		i,
		f,
		p,
		s
	]);
	return U.useMemo(() => n ? { reference: m } : Ze, [n, m]);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/hooks/useDismiss.mjs
function $r() {
	return !1;
}
function ei(e) {
	return {
		escapeKey: typeof e == "boolean" ? e : e?.escapeKey ?? !1,
		outsidePress: typeof e == "boolean" ? e : e?.outsidePress ?? !0
	};
}
function ti(e, t = {}) {
	let { enabled: n = !0, escapeKey: r = !0, outsidePress: i = !0, outsidePressEvent: a = "sloppy", referencePress: o = $r, bubbles: s, externalTree: l } = t, u = "rootStore" in e ? e.rootStore : e, d = u.useState("open"), f = u.useState("floatingElement"), { dataRef: p } = u.context, m = Vr(l), g = G(typeof i == "function" ? i : () => !1), v = typeof i == "function" ? g : i, b = v !== !1, x = G(() => a), { escapeKey: S, outsidePress: C } = ei(s), w = U.useRef(!1), T = U.useRef(!1), E = U.useRef(!1), D = U.useRef(!1), O = U.useRef(""), k = U.useRef(null), A = X(), j = X(), M = G(() => {
		j.clear(), p.current.insideReactTree = !1;
	}), F = G((e) => {
		let t = p.current.floatingContext?.nodeId;
		return (m ? In(m.nodesRef.current, t) : []).some((t) => t.context?.open && !t.context.dataRef.current[e]);
	}), I = G((e) => Rt(e, u.select("floatingElement")) || Rt(e, u.select("domReferenceElement"))), L = G((e) => {
		o() && u.setOpen(!1, Q(Gt, e.nativeEvent));
	}), R = G((e) => {
		if (!d || !n || !r || e.key !== "Escape" || D.current || !S && F("__escapeKeyBubbles")) return;
		let t = Q(en, Tt(e) ? e.nativeEvent : e);
		u.setOpen(!1, t), t.isCanceled || e.preventDefault(), !S && !t.isPropagationAllowed && e.stopPropagation();
	}), z = G(() => {
		p.current.insideReactTree = !0, j.start(0, M);
	}), ee = G((e) => {
		if (!d || !n || e.button !== 0) return;
		let t = Lt(e.nativeEvent);
		Z(u.select("floatingElement"), t) && (w.current || (w.current = !0, T.current = !1));
	}), te = G((e) => {
		!d || !n || (e.defaultPrevented || e.nativeEvent.defaultPrevented) && w.current && (T.current = !0);
	});
	U.useEffect(() => {
		if (!d || !n) return;
		p.current.__escapeKeyBubbles = S, p.current.__outsidePressBubbles = C;
		let e = new ct(), t = new ct();
		function i() {
			e.clear(), D.current = !0;
		}
		function a() {
			e.start(bt ? 5 : 0, () => {
				D.current = !1;
			});
		}
		function o() {
			E.current = !0, t.start(0, () => {
				E.current = !1;
			});
		}
		function s() {
			w.current = !1, T.current = !1;
		}
		function l() {
			let e = O.current, t = e === "pen" || !e ? "mouse" : e, n = x(), r = typeof n == "function" ? n() : n;
			return typeof r == "string" ? r : r[t];
		}
		function g(e) {
			let t = l();
			return t === "intentional" && e.type !== "click" || t === "sloppy" && e.type === "click";
		}
		function j(e) {
			let t = p.current.floatingContext?.nodeId, n = m && In(m.nodesRef.current, t).some((t) => Rt(e, t.context?.elements.floating));
			return I(e) || n;
		}
		function L(e) {
			if (g(e)) {
				e.type !== "click" && !I(e) && (t.clear(), E.current = !1), M();
				return;
			}
			if (p.current.insideReactTree) {
				M();
				return;
			}
			let n = Lt(e), r = `[${Rn("inert")}]`, i = h(n) ? n.getRootNode() : null, a = Array.from((y(i) ? i : et(u.select("floatingElement"))).querySelectorAll(r)), o = u.context.triggerElements;
			if (n && (o.hasElement(n) || o.hasMatchingElement((e) => Z(e, n)))) return;
			let s = h(n) ? n : null;
			for (; s && !c(s);) {
				let e = N(s);
				if (c(e) || !h(e)) break;
				s = e;
			}
			if (!(a.length && h(n) && !zt(n) && !Z(n, u.select("floatingElement")) && a.every((e) => !Z(s, e)))) {
				if (_(n) && !("touches" in e)) {
					let t = c(n), r = P(n), i = /auto|scroll/, a = t || i.test(r.overflowX), o = t || i.test(r.overflowY), s = a && n.clientWidth > 0 && n.scrollWidth > n.clientWidth, l = o && n.clientHeight > 0 && n.scrollHeight > n.clientHeight, u = r.direction === "rtl", d = l && (u ? e.offsetX <= n.offsetWidth - n.clientWidth : e.offsetX > n.clientWidth), f = s && e.offsetY > n.clientHeight;
					if (d || f) return;
				}
				if (!j(e)) {
					if (l() === "intentional" && E.current) {
						t.clear(), E.current = !1;
						return;
					}
					typeof v == "function" && !v(e) || F("__outsidePressBubbles") || (u.setOpen(!1, Q(Kt, e)), M());
				}
			}
		}
		function z(e) {
			l() !== "sloppy" || e.pointerType === "touch" || !u.select("open") || !n || I(e) || L(e);
		}
		function ee(e) {
			if (l() !== "sloppy" || !u.select("open") || !n || I(e)) return;
			let t = e.touches[0];
			t && (k.current = {
				startTime: Date.now(),
				startX: t.clientX,
				startY: t.clientY,
				dismissOnTouchEnd: !1,
				dismissOnMouseDown: !0
			}, A.start(1e3, () => {
				k.current && (k.current.dismissOnTouchEnd = !1, k.current.dismissOnMouseDown = !1);
			}));
		}
		function te(e, t) {
			let n = Lt(e);
			if (!n) return;
			let r = Y(n, e.type, () => {
				t(e), r();
			});
		}
		function ne(e) {
			O.current = "touch", te(e, ee);
		}
		function re(e) {
			A.clear(), e.type === "pointerdown" && (O.current = e.pointerType), !(e.type === "mousedown" && k.current && !k.current.dismissOnMouseDown) && te(e, (e) => {
				e.type === "pointerdown" ? z(e) : L(e);
			});
		}
		function ie(e) {
			if (!w.current) return;
			let n = T.current;
			if (s(), l() === "intentional") {
				if (e.type === "pointercancel") {
					n && o();
					return;
				}
				if (!j(e)) {
					if (n) {
						o();
						return;
					}
					typeof v == "function" && !v(e) || (t.clear(), E.current = !0, M());
				}
			}
		}
		function B(e) {
			if (l() !== "sloppy" || !k.current || I(e)) return;
			let t = e.touches[0];
			if (!t) return;
			let n = Math.abs(t.clientX - k.current.startX), r = Math.abs(t.clientY - k.current.startY), i = Math.sqrt(n * n + r * r);
			i > 5 && (k.current.dismissOnTouchEnd = !0), i > 10 && (L(e), A.clear(), k.current = null);
		}
		function V(e) {
			te(e, B);
		}
		function ae(e) {
			l() !== "sloppy" || !k.current || I(e) || (k.current.dismissOnTouchEnd && L(e), A.clear(), k.current = null);
		}
		function oe(e) {
			te(e, ae);
		}
		let se = et(f), ce = $e(r && $e(Y(se, "keydown", R), Y(se, "compositionstart", i), Y(se, "compositionend", a)), b && $e(Y(se, "click", re, !0), Y(se, "pointerdown", re, !0), Y(se, "pointerup", ie, !0), Y(se, "pointercancel", ie, !0), Y(se, "mousedown", re, !0), Y(se, "mouseup", ie, !0), Y(se, "touchstart", ne, !0), Y(se, "touchmove", V, !0), Y(se, "touchend", oe, !0)));
		return () => {
			ce(), e.clear(), t.clear(), s(), E.current = !1;
		};
	}, [
		p,
		f,
		r,
		b,
		v,
		d,
		n,
		S,
		C,
		R,
		M,
		x,
		F,
		I,
		m,
		u,
		A
	]), U.useEffect(M, [v, M]);
	let ne = U.useMemo(() => ({
		onKeyDown: R,
		onPointerDown: L,
		onClick: L
	}), [R, L]), re = U.useMemo(() => ({
		onKeyDown: R,
		onPointerDown: te,
		onMouseDown: te,
		onClickCapture: z,
		onMouseDownCapture(e) {
			z(), ee(e);
		},
		onPointerDownCapture(e) {
			z(), ee(e);
		},
		onMouseUpCapture: z,
		onTouchEndCapture: z,
		onTouchMoveCapture: z
	}), [
		R,
		z,
		ee,
		te
	]);
	return U.useMemo(() => n ? {
		reference: ne,
		floating: re,
		trigger: ne
	} : {}, [
		n,
		ne,
		re
	]);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/components/FloatingRootStore.mjs
var ni = {
	open: K((e) => e.open),
	transitionStatus: K((e) => e.transitionStatus),
	domReferenceElement: K((e) => e.domReferenceElement),
	referenceElement: K((e) => e.positionReference ?? e.referenceElement),
	floatingElement: K((e) => e.floatingElement),
	floatingId: K((e) => e.floatingId)
}, ri = class extends Qe {
	constructor(e) {
		let { syncOnly: t, nested: n, onOpenChange: r, triggerElements: i, ...a } = e;
		super({
			...a,
			positionReference: a.referenceElement,
			domReferenceElement: a.referenceElement
		}, {
			onOpenChange: r,
			dataRef: { current: {} },
			events: Lr(),
			nested: n,
			triggerElements: i
		}, ni), this.syncOnly = t;
	}
	syncOpenEvent = (e, t) => {
		(!e || !this.state.open || t != null && kt(t)) && (this.context.dataRef.current.openEvent = e ? t : void 0);
	};
	dispatchOpenChange = (e, t) => {
		this.syncOpenEvent(e, t.event);
		let n = {
			open: e,
			reason: t.reason,
			nativeEvent: t.event,
			nested: this.context.nested,
			triggerElement: t.trigger
		};
		this.context.events.emit("openchange", n);
	};
	setOpen = (e, t) => {
		if (this.syncOnly) {
			this.context.onOpenChange?.(e, t);
			return;
		}
		this.dispatchOpenChange(e, t), this.context.onOpenChange?.(e, t);
	};
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/useTransitionStatus.mjs
function ii(e, t = !1, n = !1) {
	let [r, i] = U.useState(e && t ? "idle" : void 0), [a, o] = U.useState(e);
	return e && !a && (o(!0), i("starting")), !e && a && r !== "ending" && !n && i("ending"), !e && !a && r === "ending" && i(void 0), W(() => {
		if (!e && a && r !== "ending" && n) {
			let e = at.request(() => {
				i("ending");
			});
			return () => {
				at.cancel(e);
			};
		}
	}, [
		e,
		a,
		r,
		n
	]), W(() => {
		if (!e || t) return;
		let n = at.request(() => {
			i(void 0);
		});
		return () => {
			at.cancel(n);
		};
	}, [t, e]), W(() => {
		if (!e || !t) return;
		e && a && r !== "idle" && i("starting");
		let n = at.request(() => {
			i("idle");
		});
		return () => {
			at.cancel(n);
		};
	}, [
		t,
		e,
		a,
		r
	]), {
		mounted: a,
		setMounted: o,
		transitionStatus: r
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/stateAttributesMapping.mjs
var ai = /*#__PURE__*/ function(e) {
	return e.startingStyle = "data-starting-style", e.endingStyle = "data-ending-style", e;
}({}), oi = { [ai.startingStyle]: "" }, si = { [ai.endingStyle]: "" }, ci = { transitionStatus(e) {
	return e === "starting" ? oi : e === "ending" ? si : null;
} };
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/useAnimationsFinished.mjs
function li(e, t = !1, n = !0) {
	let r = ot();
	return G((i, a = null) => {
		r.cancel();
		let o = Hr(e);
		if (o == null) return;
		let s = o, c = () => {
			ue.flushSync(i);
		};
		if (typeof s.getAnimations != "function" || globalThis.BASE_UI_ANIMATIONS_DISABLED) {
			i();
			return;
		}
		function l() {
			Promise.all(s.getAnimations().map((e) => e.finished)).then(() => {
				a?.aborted || c();
			}).catch(() => {
				if (n) {
					a?.aborted || c();
					return;
				}
				let e = s.getAnimations();
				!a?.aborted && e.length > 0 && e.some((e) => e.pending || e.playState !== "finished") && l();
			});
		}
		if (t) {
			let e = ai.startingStyle;
			if (!s.hasAttribute(e)) {
				r.request(l);
				return;
			}
			let t = new MutationObserver(() => {
				s.hasAttribute(e) || (t.disconnect(), l());
			});
			t.observe(s, {
				attributes: !0,
				attributeFilter: [e]
			}), a?.addEventListener("abort", () => t.disconnect(), { once: !0 });
			return;
		}
		r.request(l);
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/useOpenChangeComplete.mjs
function ui(e) {
	let { enabled: t = !0, open: n, ref: r, onComplete: i } = e, a = G(i), o = li(r, n, !1);
	U.useEffect(() => {
		if (!t) return;
		let e = new AbortController();
		return o(a, e.signal), () => {
			e.abort();
		};
	}, [
		t,
		n,
		a,
		o
	]);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/popups/popupStoreUtils.mjs
var di = {
	tabIndex: -1,
	[At]: ""
}, fi = class {
	constructor() {
		this.elementsSet = /* @__PURE__ */ new Set(), this.idMap = /* @__PURE__ */ new Map();
	}
	add(e, t) {
		let n = this.idMap.get(e);
		n !== t && (n !== void 0 && this.elementsSet.delete(n), this.elementsSet.add(t), this.idMap.set(e, t));
	}
	delete(e) {
		let t = this.idMap.get(e);
		t && (this.elementsSet.delete(t), this.idMap.delete(e));
	}
	hasElement(e) {
		return this.elementsSet.has(e);
	}
	hasMatchingElement(e) {
		for (let t of this.elementsSet) if (e(t)) return !0;
		return !1;
	}
	getById(e) {
		return this.idMap.get(e);
	}
	entries() {
		return this.idMap.entries();
	}
	elements() {
		return this.elementsSet.values();
	}
	get size() {
		return this.idMap.size;
	}
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/hooks/useFloatingRootContext.mjs
function pi(e) {
	let { open: t = !1, onOpenChange: n, elements: r = {} } = e, i = nr(), a = Br() != null, o = he(() => new ri({
		open: t,
		transitionStatus: void 0,
		onOpenChange: n,
		referenceElement: r.reference ?? null,
		floatingElement: r.floating ?? null,
		triggerElements: new fi(),
		floatingId: i,
		syncOnly: !1,
		nested: a
	})).current;
	return W(() => {
		let e = {
			open: t,
			floatingId: i
		};
		r.reference !== void 0 && (e.referenceElement = r.reference, e.domReferenceElement = h(r.reference) ? r.reference : null), r.floating !== void 0 && (e.floatingElement = r.floating), o.update(e);
	}, [
		t,
		i,
		r.reference,
		r.floating,
		o
	]), o.context.onOpenChange = n, o.context.nested = a, o;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/hooks/useFloating.mjs
function mi(e = {}) {
	let { nodeId: t, externalTree: n } = e, r = pi(e), i = e.rootContext || r, a = i.useState("referenceElement"), s = i.useState("floatingElement"), c = i.useState("domReferenceElement"), l = i.useState("open"), u = i.useState("floatingId"), [d, f] = U.useState(null), [p, m] = U.useState(void 0), [g, _] = U.useState(void 0), v = U.useRef(null), y = Vr(n), b = U.useMemo(() => ({
		reference: a,
		floating: s,
		domReference: c
	}), [
		a,
		s,
		c
	]), x = o({
		...e,
		elements: {
			...b,
			...d && { reference: d }
		}
	}), S = h(p) ? p : null, C = g === void 0 ? i.state.floatingElement : g;
	i.useSyncedValue("referenceElement", p ?? null), i.useSyncedValue("domReferenceElement", p === void 0 ? c : S), i.useSyncedValue("floatingElement", C);
	let w = U.useCallback((e) => {
		let t = h(e) ? {
			getBoundingClientRect: () => e.getBoundingClientRect(),
			getClientRects: () => e.getClientRects(),
			contextElement: e
		} : e;
		f(t), x.refs.setReference(t);
	}, [x.refs]), T = U.useCallback((e) => {
		(h(e) || e === null) && (v.current = e, m(e)), (h(x.refs.reference.current) || x.refs.reference.current === null || e !== null && !h(e)) && x.refs.setReference(e);
	}, [x.refs, m]), E = U.useCallback((e) => {
		_(e), x.refs.setFloating(e);
	}, [x.refs]), D = U.useMemo(() => ({
		...x.refs,
		setReference: T,
		setFloating: E,
		setPositionReference: w,
		domReference: v
	}), [
		x.refs,
		T,
		E,
		w
	]), O = U.useMemo(() => ({
		...x.elements,
		domReference: c
	}), [x.elements, c]), k = U.useMemo(() => ({
		...x,
		dataRef: i.context.dataRef,
		open: l,
		onOpenChange: i.setOpen,
		events: i.context.events,
		floatingId: u,
		refs: D,
		elements: O,
		nodeId: t,
		rootStore: i
	}), [
		x,
		D,
		O,
		t,
		i,
		l,
		u
	]);
	return W(() => {
		c && (v.current = c);
	}, [c]), W(() => {
		i.context.dataRef.current.floatingContext = k;
		let e = y?.nodesRef.current.find((e) => e.id === t);
		e && (e.context = k);
	}), U.useMemo(() => ({
		...x,
		context: k,
		refs: D,
		elements: O,
		rootStore: i
	}), [
		x,
		D,
		O,
		k,
		i
	]);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/hooks/useListNavigation.mjs
var hi = "Escape";
function gi(e, t, n) {
	switch (e) {
		case "vertical": return t;
		case "horizontal": return n;
		default: return t || n;
	}
}
function _i(e, t) {
	return gi(t, e === "ArrowUp" || e === "ArrowDown", e === "ArrowLeft" || e === "ArrowRight");
}
function vi(e, t, n) {
	return gi(t, e === "ArrowDown", n ? e === "ArrowLeft" : e === "ArrowRight") || e === "Enter" || e === " " || e === "";
}
function yi(e, t, n) {
	return gi(t, n ? e === Mt : e === Nt, e === Ft);
}
function bi(e, t, n, r) {
	return t === "both" || t === "horizontal" && r ? e === hi : gi(t, n ? e === Nt : e === Mt, e === Pt);
}
function xi(e, t) {
	let { listRef: n, activeIndex: r, onNavigate: i = () => {}, enabled: a = !0, selectedIndex: o = null, allowEscape: s = !1, loopFocus: c = !1, nested: l = !1, rtl: u = !1, virtual: d = !1, focusItemOnOpen: f = "auto", focusItemOnHover: p = !0, openOnArrowKeyDown: m = !0, disabledIndices: h = void 0, orientation: g = "vertical", parentOrientation: v, id: y, resetOnPointerLeave: b = !0, externalTree: x, grid: S } = t, C = S != null, w = "rootStore" in e ? e.rootStore : e, T = w.useState("open"), E = w.useState("floatingElement"), D = w.useState("domReferenceElement"), O = w.context.dataRef, k = Ut(E), A = Ht(D), j = Ee(k), M = Br(), N = Vr(x), P = U.useRef(f), F = U.useRef(o ?? -1), I = U.useRef(null), L = U.useRef(!0), R = G((e) => {
		i(F.current === -1 ? null : F.current, e);
	}), z = U.useRef(!!E), ee = U.useRef(T), te = U.useRef(!1), ne = U.useRef(!1), re = U.useRef(null), ie = Ee(h), B = Ee(T), V = Ee(o), ae = Ee(b), oe = ot(), se = ot(), ce = G(() => {
		function e(e) {
			d ? N?.events.emit("virtualfocus", e) : re.current = Bn(e, {
				sync: te.current,
				preventScroll: !0
			});
		}
		let t = n.current[F.current], r = ne.current;
		t && e(t), (te.current ? (e) => e() : (e) => oe.request(e))(() => {
			let i = n.current[F.current] || t;
			i && (t || e(i), pe && (r || !L.current) && i.scrollIntoView?.({
				block: "nearest",
				inline: "nearest"
			}));
		});
	});
	W(() => {
		O.current.orientation = g;
	}, [O, g]), W(() => {
		a && (T && E ? (F.current = o ?? -1, P.current && o != null && (ne.current = !0, R())) : z.current && (F.current = -1, R()));
	}, [
		a,
		T,
		E,
		o,
		R
	]), W(() => {
		if (a) {
			if (!T) {
				te.current = !1;
				return;
			}
			if (E) if (r == null) {
				if (te.current = !1, V.current != null) return;
				if (z.current && (F.current = -1, ce()), (!ee.current || !z.current) && P.current && (I.current != null || P.current === !0 && I.current == null)) {
					let e = 0, t = () => {
						n.current[0] == null ? (e < 2 && (e ? (e) => se.request(e) : queueMicrotask)(t), e += 1) : (F.current = I.current == null || vi(I.current, g, u) || l ? sn(n) : cn(n), I.current = null, R());
					};
					t();
				}
			} else on(n.current, r) || (F.current = r, ce(), ne.current = !1);
		}
	}, [
		a,
		T,
		E,
		r,
		V,
		l,
		n,
		g,
		u,
		R,
		ce,
		se
	]), W(() => {
		if (!a || E || !N || d || !z.current) return;
		let e = N.nodesRef.current, t = e.find((e) => e.id === M)?.context?.elements.floating, n = It(et(D ?? t ?? null)), r = e.some((e) => e.context && Z(e.context.elements.floating, n));
		t && !r && L.current && t.focus({ preventScroll: !0 });
	}, [
		a,
		E,
		D,
		N,
		M,
		d
	]), W(() => {
		ee.current = T, z.current = !!E;
	}), W(() => {
		T || (I.current = null, P.current = f);
	}, [T, f]);
	let le = r != null, ue = G((e) => {
		if (!B.current) return;
		let t = n.current.indexOf(e.currentTarget);
		t !== -1 && (F.current !== t || r !== t) && (F.current = t, R(e));
	}), H = G(() => v ?? N?.nodesRef.current.find((e) => e.id === M)?.context?.dataRef?.current.orientation), de = G(() => sn(n, ie.current)), fe = G((e) => {
		if (L.current = !1, te.current = !0, e.which === 229 || !B.current && e.currentTarget === j.current) return;
		if (l && bi(e.key, g, u, C)) {
			_i(e.key, H()) || wt(e), w.setOpen(!1, Q(tn, e.nativeEvent)), _(D) && (d ? N?.events.emit("virtualfocus", D) : D.focus());
			return;
		}
		let t = F.current, r = sn(n, h), i = cn(n, h);
		if (A || (e.key === "Home" && (wt(e), F.current = r, R(e)), e.key === "End" && (wt(e), F.current = i, R(e))), S != null) {
			let t = S(e, F.current, n, g, c, u, h, r, i);
			if (t != null && (F.current = t, R(e)), g === "both") return;
		}
		if (_i(e.key, g)) {
			if (wt(e), T && !d && It(e.currentTarget.ownerDocument) === e.currentTarget) {
				F.current = vi(e.key, g, u) ? r : i, R(e);
				return;
			}
			vi(e.key, g, u) ? c ? t >= i ? s && t !== n.current.length ? F.current = -1 : (te.current = !1, F.current = r) : F.current = ln(n.current, {
				startingIndex: t,
				disabledIndices: h
			}) : F.current = Math.min(i, ln(n.current, {
				startingIndex: t,
				disabledIndices: h
			})) : c ? t <= r ? s && t !== -1 ? F.current = n.current.length : (te.current = !1, F.current = i) : F.current = ln(n.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: h
			}) : F.current = Math.max(r, ln(n.current, {
				startingIndex: t,
				decrement: !0,
				disabledIndices: h
			})), on(n.current, F.current) && (F.current = -1), R(e);
		}
	}), pe = U.useMemo(() => ({
		onFocus(e) {
			te.current = !0, ue(e);
		},
		onClick: ({ currentTarget: e }) => e.focus({ preventScroll: !0 }),
		onMouseMove(e) {
			te.current = !0, ne.current = !1, p && ue(e);
		},
		onPointerLeave(e) {
			if (!B.current || !L.current || e.pointerType === "touch") return;
			te.current = !0;
			let t = e.relatedTarget;
			if (!(!p || n.current.includes(t)) && ae.current && (re.current?.(), re.current = null, F.current = -1, R(e), !d)) {
				let e = j.current, t = It(et(e));
				e && Z(e, t) && e.focus({ preventScroll: !0 });
			}
		}
	}), [
		ue,
		B,
		j,
		p,
		n,
		R,
		ae,
		d
	]), me = U.useMemo(() => d && T && le && { "aria-activedescendant": `${y}-${r}` }, [
		d,
		T,
		le,
		y,
		r
	]), he = U.useMemo(() => ({
		"aria-orientation": g === "both" ? void 0 : g,
		...A ? {} : me,
		onKeyDown(e) {
			if (e.key === "Tab" && e.shiftKey && T && !d) {
				let t = Lt(e.nativeEvent);
				if (t && !Z(j.current, t)) return;
				wt(e), w.setOpen(!1, Q($t, e.nativeEvent)), _(D) && D.focus();
				return;
			}
			fe(e);
		},
		onPointerMove() {
			L.current = !0;
		}
	}), [
		me,
		fe,
		j,
		g,
		A,
		w,
		T,
		d,
		D
	]), ge = U.useMemo(() => {
		function e(e) {
			w.setOpen(!0, Q(tn, e.nativeEvent, e.currentTarget));
		}
		function t(e) {
			f === "auto" && Et(e.nativeEvent) && (P.current = !d);
		}
		function n(e) {
			P.current = f, f === "auto" && Dt(e.nativeEvent) && (P.current = !0);
		}
		return {
			onKeyDown(t) {
				let n = w.select("open");
				L.current = !1;
				let r = t.key.startsWith("Arrow"), i = yi(t.key, H(), u), a = _i(t.key, g), o = (l ? i : a) || t.key === "Enter" || t.key.trim() === "";
				if (d && n) return fe(t);
				if (!(!n && !m && r)) {
					if (o) {
						let e = _i(t.key, H());
						I.current = l && e ? null : t.key;
					}
					if (l) {
						i && (wt(t), n ? (F.current = de(), R(t)) : e(t));
						return;
					}
					a && (V.current != null && (F.current = V.current), wt(t), !n && m ? e(t) : fe(t), n && R(t));
				}
			},
			onFocus(e) {
				w.select("open") && !d && (F.current = -1, R(e));
			},
			onPointerDown: n,
			onPointerEnter: n,
			onMouseDown: t,
			onClick: t
		};
	}, [
		fe,
		f,
		de,
		l,
		R,
		w,
		m,
		g,
		H,
		u,
		V,
		d
	]), _e = U.useMemo(() => ({
		...me,
		...ge
	}), [me, ge]);
	return U.useMemo(() => a ? {
		reference: _e,
		floating: he,
		item: pe,
		trigger: ge
	} : {}, [
		a,
		_e,
		he,
		ge,
		pe
	]);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/hooks/gridNavigation.mjs
function Si(e, t, n, r, i, a, o, s, c, l = 2) {
	let u = un(n.current, {
		event: e,
		orientation: r,
		loopFocus: i,
		rtl: a,
		cols: l,
		disabledIndices: o,
		minIndex: s,
		maxIndex: c,
		prevIndex: t > c ? s : t,
		stopEvent: !0
	});
	return on(n.current, u) ? void 0 : u;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/root/ComboboxRootContext.mjs
var Ci = /*#__PURE__*/ U.createContext(void 0), wi = /*#__PURE__*/ U.createContext(void 0), Ti = /*#__PURE__*/ U.createContext(void 0), Ei = /*#__PURE__*/ U.createContext(!1), Di = /*#__PURE__*/ U.createContext("");
function Oi() {
	let e = U.useContext(Ci);
	if (!e) throw Error(Me(22));
	return e;
}
function ki() {
	let e = U.useContext(wi);
	if (!e) throw Error(Me(23));
	return e;
}
function Ai() {
	let e = U.useContext(Ti);
	if (!e) throw Error(Me(24));
	return e;
}
function ji() {
	return U.useContext(Di);
}
function Mi() {
	return U.useContext(Ei);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/itemEquality.mjs
var Ni = (e, t) => Object.is(e, t);
function Pi(e, t, n) {
	return e == null || t == null ? Object.is(e, t) : n(e, t);
}
function Fi(e, t, n) {
	return !e || e.length === 0 ? !1 : e.some((e) => e !== void 0 && Pi(t, e, n));
}
function Ii(e, t, n) {
	return !e || e.length === 0 ? -1 : e.findIndex((e) => e !== void 0 && Pi(e, t, n));
}
function Li(e, t, n) {
	return e.filter((e) => !Pi(t, e, n));
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/serializeValue.mjs
function Ri(e) {
	if (e == null) return "";
	if (typeof e == "string") return e;
	try {
		return JSON.stringify(e);
	} catch {
		return String(e);
	}
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/resolveValueLabel.mjs
function zi(e) {
	return e != null && e.length > 0 && typeof e[0] == "object" && e[0] != null && "items" in e[0];
}
function Bi(e) {
	if (!Array.isArray(e)) return e != null && "null" in e;
	let t = e;
	if (zi(t)) {
		for (let e of t) for (let t of e.items) if (t && t.value == null && t.label != null) return !0;
		return !1;
	}
	for (let e of t) if (e && e.value == null && e.label != null) return !0;
	return !1;
}
function Vi(e, t) {
	if (t && e != null) return t(e) ?? "";
	if (e && typeof e == "object") {
		if ("label" in e && e.label != null) return String(e.label);
		if ("value" in e) return String(e.value);
	}
	return Ri(e);
}
function Hi(e, t) {
	return t && e != null ? t(e) ?? "" : e && typeof e == "object" && "value" in e && "label" in e ? Ri(e.value) : Ri(e);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/store.mjs
var $ = {
	id: K((e) => e.id),
	labelId: K((e) => e.labelId),
	items: K((e) => e.items),
	selectedValue: K((e) => e.selectedValue),
	hasSelectionChips: K((e) => {
		let t = e.selectedValue;
		return Array.isArray(t) && t.length > 0;
	}),
	hasSelectedValue: K((e) => {
		let { selectedValue: t, selectionMode: n } = e;
		return t == null ? !1 : n === "multiple" && Array.isArray(t) ? t.length > 0 : !0;
	}),
	hasNullItemLabel: K((e, t) => t ? Bi(e.items) : !1),
	open: K((e) => e.open),
	mounted: K((e) => e.mounted),
	forceMounted: K((e) => e.forceMounted),
	inline: K((e) => e.inline),
	activeIndex: K((e) => e.activeIndex),
	selectedIndex: K((e) => e.selectedIndex),
	isActive: K((e, t) => e.activeIndex === t),
	isSelected: K((e, t) => {
		let n = e.isItemEqualToValue, r = e.selectedValue;
		return Array.isArray(r) ? r.some((e) => Pi(t, e, n)) : Pi(t, r, n);
	}),
	transitionStatus: K((e) => e.transitionStatus),
	popupProps: K((e) => e.popupProps),
	inputProps: K((e) => e.inputProps),
	triggerProps: K((e) => e.triggerProps),
	itemProps: K((e) => e.itemProps),
	positionerElement: K((e) => e.positionerElement),
	listElement: K((e) => e.listElement),
	popupId: K((e) => e.popupId),
	triggerElement: K((e) => e.triggerElement),
	inputElement: K((e) => e.inputElement),
	inputGroupElement: K((e) => e.inputGroupElement),
	popupSide: K((e) => e.popupSide),
	openMethod: K((e) => e.openMethod),
	inputInsidePopup: K((e) => e.inputInsidePopup),
	inputOwnsFormValue: K((e) => e.inputOwnsFormValue),
	selectionMode: K((e) => e.selectionMode),
	name: K((e) => e.name),
	form: K((e) => e.form),
	disabled: K((e) => e.disabled),
	readOnly: K((e) => e.readOnly),
	required: K((e) => e.required),
	grid: K((e) => e.grid),
	virtualized: K((e) => e.virtualized),
	itemToStringLabel: K((e) => e.itemToStringLabel),
	isItemEqualToValue: K((e) => e.isItemEqualToValue),
	modal: K((e) => e.modal),
	autoHighlight: K((e) => e.autoHighlight),
	submitOnItemClick: K((e) => e.submitOnItemClick)
}, Ui = /*#__PURE__*/ function(e) {
	return e.disabled = "data-disabled", e.valid = "data-valid", e.invalid = "data-invalid", e.touched = "data-touched", e.dirty = "data-dirty", e.filled = "data-filled", e.focused = "data-focused", e;
}({}), Wi = {
	badInput: !1,
	customError: !1,
	patternMismatch: !1,
	rangeOverflow: !1,
	rangeUnderflow: !1,
	stepMismatch: !1,
	tooLong: !1,
	tooShort: !1,
	typeMismatch: !1,
	valid: null,
	valueMissing: !1
}, Gi = {
	valid: null,
	touched: !1,
	dirty: !1,
	filled: !1,
	focused: !1
}, Ki = {
	disabled: !1,
	...Gi
}, qi = { valid(e) {
	return e === null ? null : e ? { [Ui.valid]: "" } : { [Ui.invalid]: "" };
} }, Ji = {
	invalid: void 0,
	name: void 0,
	validityData: {
		state: Wi,
		errors: [],
		error: "",
		value: "",
		initialValue: null
	},
	setValidityData: Ye,
	disabled: void 0,
	touched: Gi.touched,
	setTouched: Ye,
	dirty: Gi.dirty,
	setDirty: Ye,
	filled: Gi.filled,
	setFilled: Ye,
	focused: Gi.focused,
	setFocused: Ye,
	validate: () => null,
	validationMode: "onSubmit",
	validationDebounceTime: 0,
	shouldValidateOnChange: () => !1,
	state: Ki,
	markedDirtyRef: { current: !1 },
	registerFieldControl: Ye,
	validation: {
		getValidationProps: (e, t = Ze) => t,
		inputRef: { current: null },
		registerInput: Ye,
		commit: async () => {},
		change: Ye
	}
}, Yi = /*#__PURE__*/ U.createContext(Ji);
function Xi(e = !0) {
	let t = U.useContext(Yi);
	if (t.setValidityData === Ye && !e) throw Error(Me(28));
	return t;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/field-register-control/useRegisterFieldControl.mjs
function Zi(e, t, n, r, i = !0, a) {
	let { registerFieldControl: o } = Xi(), s = U.useRef(null);
	s.current ||= Symbol(), W(() => {
		let c = s.current;
		if (!(!c || !i)) return o(c, {
			controlRef: e,
			getValue: r,
			id: t,
			name: a,
			value: n
		}), () => {
			o(c, void 0);
		};
	}, [
		e,
		i,
		r,
		t,
		a,
		o,
		n
	]);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/form-context/FormContext.mjs
var Qi = /*#__PURE__*/ U.createContext({
	formRef: { current: { fields: /* @__PURE__ */ new Map() } },
	errors: {},
	clearErrors: Ye,
	validationMode: "onSubmit",
	submitAttemptedRef: { current: !1 }
});
function $i() {
	return U.useContext(Qi);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/useBaseUiId.mjs
function ea(e) {
	return nr(e, "base-ui");
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/labelable-provider/LabelableContext.mjs
var ta = /*#__PURE__*/ U.createContext({
	controlId: void 0,
	registerControlId: Ye,
	labelId: void 0,
	setLabelId: Ye,
	messageIds: [],
	setMessageIds: Ye,
	getDescriptionProps: (e) => e
});
function na() {
	return U.useContext(ta);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/labelable-provider/useLabelableId.mjs
function ra(e = {}) {
	let { id: t, implicit: n = !1, controlRef: r } = e, { controlId: i, registerControlId: a } = na(), o = ea(t), s = n ? i : void 0, c = he(() => Symbol("labelable-control")), l = U.useRef(!1), u = U.useRef(t != null), d = G(() => {
		!l.current || a === Ye || (l.current = !1, a(c.current, void 0));
	});
	return W(() => {
		if (a === Ye) return;
		let e;
		if (n) {
			let n = r?.current;
			e = h(n) && n.closest("label") != null ? t ?? null : s ?? o;
		} else if (t != null) u.current = !0, e = t;
		else if (u.current) e = o;
		else {
			d();
			return;
		}
		if (e === void 0) {
			d();
			return;
		}
		l.current = !0, a(c.current, e);
	}, [
		t,
		r,
		s,
		a,
		n,
		o,
		c,
		d
	]), U.useEffect(() => d, [d]), i ?? o;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/root/utils/index.mjs
function ia(e) {
	return e == null ? void 0 : `${e}-popup`;
}
function aa(e, t) {
	return (n, r) => {
		if (n == null) return !1;
		let i = Vi(n, t);
		return e.contains(i, r);
	};
}
function oa(e, t, n) {
	return (r, i) => {
		if (r == null) return !1;
		if (!i) return !0;
		let a = Vi(r, t), o = n == null ? "" : Vi(n, t);
		return o && e.contains(o, i) && o.length === i.length ? !0 : e.contains(a, i);
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/stringifyLocale.mjs
function sa(e) {
	return Array.isArray(e) ? e.map((e) => sa(e)).join(",") : e == null ? "" : String(e);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/filter.mjs
var ca = /* @__PURE__ */ new Map();
function la(e = {}) {
	let t = {
		usage: "search",
		sensitivity: "base",
		ignorePunctuation: !0,
		...e
	}, n = `${sa(e.locale)}|${JSON.stringify(t)}`, r = ca.get(n);
	if (r) return r;
	let i = new Intl.Collator(e.locale, t), a = {
		contains(e, t, n) {
			if (!t) return !0;
			let r = Vi(e, n);
			for (let e = 0; e <= r.length - t.length; e += 1) if (i.compare(r.slice(e, e + t.length), t) === 0) return !0;
			return !1;
		},
		startsWith(e, t, n) {
			if (!t) return !0;
			let r = Vi(e, n);
			return i.compare(r.slice(0, t.length), t) === 0;
		},
		endsWith(e, t, n) {
			if (!t) return !0;
			let r = Vi(e, n), a = t.length;
			return r.length >= a && i.compare(r.slice(r.length - a), t) === 0;
		}
	};
	return ca.set(n, a), a;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/root/utils/useFilter.mjs
var ua = la;
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useEnhancedClickHandler.mjs
function da(e) {
	let t = U.useRef(""), n = U.useCallback((n) => {
		n.defaultPrevented || (t.current = n.pointerType, e(n, n.pointerType));
	}, [e]);
	return {
		onClick: U.useCallback((n) => {
			if (n.detail === 0) {
				e(n, "keyboard");
				return;
			}
			"pointerType" in n ? e(n, n.pointerType) : e(n, t.current), t.current = "";
		}, [e]),
		onPointerDown: n
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/useValueChanged.mjs
function fa(e, t) {
	let n = U.useRef(e), r = G(t);
	W(() => {
		n.current !== e && r(n.current);
	}, [e, r]), W(() => {
		n.current = e;
	}, [e]);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/useOpenInteractionType.mjs
function pa(e, t) {
	let { onClick: n, onPointerDown: r } = da(G((n, r) => {
		(typeof e == "function" ? e() : e) || t(r || (ht ? "touch" : ""));
	}));
	return U.useMemo(() => ({
		onClick: n,
		onPointerDown: r
	}), [n, r]);
}
function ma(e) {
	let [t, n] = U.useState(null), r = pa(e, n);
	return fa(e, (t) => {
		t && !e && n(null);
	}), U.useMemo(() => ({
		openMethod: t,
		triggerProps: r
	}), [t, r]);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/areArraysEqual.mjs
function ha(e, t, n = (e, t) => e === t) {
	return e.length === t.length && e.every((e, r) => n(e, t[r]));
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/root/utils/constants.mjs
var ga = Symbol("none"), _a = {
	value: ga,
	index: -1
}, va = /*#__PURE__*/ U.createContext(void 0);
function ya() {
	return U.useContext(va)?.direction ?? "ltr";
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/root/AriaCombobox.mjs
function ba(e) {
	let { id: t, onOpenChangeComplete: n, defaultSelectedValue: r = null, selectedValue: i, onSelectedValueChange: a, defaultInputValue: o, inputValue: s, open: c, defaultOpen: l = !1, selectionMode: u = "none", onItemHighlighted: d, name: f, form: p, disabled: m = !1, readOnly: h = !1, required: g = !1, inputRef: _, grid: v = !1, items: y, filteredItems: b, filter: x, openOnInputClick: S = !0, autoHighlight: C = !1, keepHighlight: w = !1, highlightItemOnHover: T = !0, loopFocus: E = !0, itemToStringLabel: D, itemToStringValue: O, isItemEqualToValue: k = Ni, virtualized: A = !1, inline: j = !1, fillInputOnItemPress: M = !0, modal: N = !1, limit: P = -1, autoComplete: F = "list", formAutoComplete: I, locale: L, submitOnItemClick: R = !1 } = e, { clearErrors: z } = $i(), { setDirty: ee, validityData: te, setFilled: ne, name: re, disabled: ie, setTouched: B, setFocused: V, validationMode: ae, validation: oe } = Xi(), se = ya(), ce = ra({ id: t }), le = ua({ locale: L }), [ue, pe] = U.useState(!1), [me, ge] = U.useState(null), _e = U.useRef([]), ve = U.useRef([]), ye = U.useRef(null), xe = U.useRef(null), Se = U.useRef(null), Ce = U.useRef(null), we = U.useRef(null), Te = U.useRef(!0), De = U.useRef(!1), Oe = U.useRef(null), je = U.useRef(null), Me = U.useRef(null), K = U.useRef(_a), Ne = U.useRef(null), Pe = U.useRef([]), Fe = U.useRef([]), Ie = ie || m, Le = re ?? f, Re = u === "multiple", ze = u === "single", Be = s !== void 0 || o !== void 0, Ve = y !== void 0, He = b !== void 0, Ue;
	Ue = C === "always" ? "always" : C ? "input-change" : !1;
	let [q, We] = de({
		controlled: i,
		default: Re ? r ?? Xe : r,
		name: "Combobox",
		state: "selectedValue"
	}), Ge = U.useMemo(() => x === null ? () => !0 : x === void 0 ? ze && !ue ? oa(le, D, q) : aa(le, D) : x, [
		x,
		ze,
		q,
		ue,
		le,
		D
	]), Ke = he(() => Be ? o ?? "" : ze ? Vi(q, D) : "").current, [qe, Qe] = de({
		controlled: s,
		default: Ke,
		name: "Combobox",
		state: "inputValue"
	}), [$e, et] = de({
		controlled: c,
		default: l,
		name: "Combobox",
		state: "open"
	}), Y = zi(y), tt = me ?? (qe === "" ? "" : String(qe).trim()), nt = ze ? Vi(q, D) : "", rt = ze && !ue && tt !== "" && nt !== "" && nt.length === tt.length && le.contains(nt, tt), it = rt ? "" : tt, at = Ve && He && rt, ot = U.useMemo(() => y ? Y ? y.flatMap((e) => e.items) : y : Xe, [y, Y]), st = U.useMemo(() => {
		if (b && !at) return b;
		if (!y) return Xe;
		if (Y) {
			let e = y, t = [], n = 0;
			for (let r of e) {
				if (P > -1 && n >= P) break;
				let e = it === "" ? r.items : r.items.filter((e) => Ge(e, it, D));
				if (e.length === 0) continue;
				let i = P > -1 ? P - n : Infinity, a = e.slice(0, i);
				if (a.length > 0) {
					let e = {
						...r,
						items: a
					};
					t.push(e), n += a.length;
				}
			}
			return t;
		}
		if (it === "") return P > -1 ? ot.slice(0, P) : ot;
		let e = [];
		for (let t of ot) {
			if (P > -1 && e.length >= P) break;
			Ge(t, it, D) && e.push(t);
		}
		return e;
	}, [
		b,
		at,
		y,
		Y,
		it,
		P,
		Ge,
		D,
		ot
	]), ct = U.useMemo(() => Y ? st.flatMap((e) => e.items) : st, [st, Y]), X = he(() => new Je({
		id: ce,
		labelId: void 0,
		selectedValue: q,
		open: $e,
		filter: Ge,
		query: tt,
		items: y,
		selectionMode: u,
		listRef: _e,
		labelsRef: ve,
		popupRef: ye,
		emptyRef: we,
		inputRef: xe,
		startDismissRef: Se,
		endDismissRef: Ce,
		keyboardActiveRef: Te,
		chipsContainerRef: Oe,
		clearRef: je,
		valuesRef: Pe,
		allValuesRef: Fe,
		selectionEventRef: Me,
		name: Le,
		form: p,
		disabled: Ie,
		readOnly: h,
		required: g,
		grid: v,
		isGrouped: Y,
		virtualized: A,
		openOnInputClick: S,
		itemToStringLabel: D,
		isItemEqualToValue: k,
		modal: N,
		autoHighlight: Ue,
		submitOnItemClick: R,
		hasInputValue: Be,
		mounted: !1,
		forceMounted: !1,
		transitionStatus: "idle",
		inline: j,
		activeIndex: null,
		selectedIndex: null,
		popupProps: {},
		inputProps: {},
		triggerProps: {},
		itemProps: Ze,
		positionerElement: null,
		listElement: null,
		popupId: void 0,
		triggerElement: null,
		inputElement: null,
		inputGroupElement: null,
		popupSide: null,
		openMethod: null,
		inputInsidePopup: !0,
		inputOwnsFormValue: u === "none",
		onOpenChangeComplete: n || Ye,
		setOpen: Ye,
		setInputValue: Ye,
		setSelectedValue: Ye,
		setIndices: Ye,
		onItemHighlighted: Ye,
		handleSelection: Ye,
		forceMount: Ye,
		requestSubmit: Ye
	})).current, lt = u === "none" ? qe : q, ut = U.useMemo(() => u === "none" ? lt : Array.isArray(q) ? q.map((e) => Hi(e, O)) : Hi(q, O), [
		lt,
		O,
		u,
		q
	]), dt = G(d), ft = G(n), pt = J(X, $.activeIndex), mt = J(X, $.selectedIndex), ht = J(X, $.positionerElement), gt = J(X, $.listElement), _t = J(X, $.triggerElement), vt = J(X, $.inputElement), yt = J(X, $.inputGroupElement), bt = J(X, $.inline), xt = J(X, $.inputInsidePopup), St = J(X, $.inputOwnsFormValue), Ct = Ee(_t), { mounted: wt, setMounted: Tt, transitionStatus: Et } = ii($e), { openMethod: Dt, triggerProps: Ot } = ma($e), kt = G(() => ut);
	Zi(xt ? Ct : xe, ce, lt, kt, !Ie, f);
	let At = G(() => {
		y ? ve.current = ct.map((e) => Vi(e, D)) : X.set("forceMounted", !0);
	}), jt = U.useRef(q);
	W(() => {
		q !== jt.current && At();
	}, [At, q]);
	let Mt = G((e) => {
		X.update(e);
		let t = e.type || "none";
		if (e.activeIndex !== void 0) if (e.activeIndex === null) K.current !== _a && (K.current = _a, dt(void 0, nn(t, void 0, { index: -1 })));
		else {
			let n = Pe.current[e.activeIndex];
			K.current = {
				value: n,
				index: e.activeIndex
			}, dt(n, nn(t, void 0, { index: e.activeIndex }));
		}
	}), Nt = G((t, n) => {
		if (De.current = n.reason === Zt, e.onInputValueChange?.(t, n), !n.isCanceled) {
			if (n.reason === "input-change") {
				let e = n.event, r = e.inputType;
				if (e.type === "compositionend" || r != null && r !== "" && r !== "insertReplacementText") {
					let e = t.trim() !== "";
					e && pe(!0), Ne.current = { hasQuery: e }, e && Ue && X.state.activeIndex == null && X.set("activeIndex", 0);
				}
			}
			Qe(t);
		}
	}), Pt = G((t, n) => {
		if ($e !== t && (n.reason === "escape-key" && Ve && ct.length === 0 && !X.state.emptyRef.current && n.allowPropagation(), e.onOpenChange?.(t, n), !n.isCanceled && (t && Re && xt && !bt && me !== null && (pe(!1), ge(null), qe !== "" && Nt("", Q(Zt, n.event))), !t && ue && (ze ? (bt || ge(tt), tt === "" && pe(!1)) : Re && (bt || ge(tt), xt && Mt({ activeIndex: null }), (!xt || bt) && Nt("", Q(Zt, n.event)))), et(t), !t && xt && (n.reason === "focus-out" || n.reason === "outside-press") && (B(!0), V(!1), ae === "onBlur")))) {
			let e = u === "none" ? qe : q;
			oe.commit(e);
		}
	}), Ft = G((e, t) => {
		a?.(e, t), !t.isCanceled && (We(e), (u === "none" && ye.current && M || ze && !X.state.inputInsidePopup) && Nt(Vi(e, D), Q(t.reason, t.event)), ze && e != null && t.reason !== "input-change" && ue && !bt && ge(tt));
	}), It = G((e, t) => {
		let n = t;
		if (n === void 0) {
			if (pt === null) return;
			n = Pe.current[pt];
		}
		let r = Lt(e), i = Me.current ?? e;
		Me.current = null;
		let a = Q(qt, i), o = r?.closest("a")?.getAttribute("href");
		if (o) {
			o.startsWith("#") && Pt(!1, a);
			return;
		}
		if (Re) {
			let e = Array.isArray(q) ? q : [], t = Fi(e, n, X.state.isItemEqualToValue) ? Li(e, n, X.state.isItemEqualToValue) : [...e, n];
			if (Ft(t, a), a.isCanceled || !(xe.current && xe.current.value.trim() !== "")) return;
			X.state.inputInsidePopup ? Nt("", Q(Zt, a.event)) : Pt(!1, a);
		} else {
			if (Ft(n, a), a.isCanceled) return;
			Pt(!1, a);
		}
	}), Rt = G(() => {
		if (!X.state.submitOnItemClick) return;
		let e = oe.inputRef.current?.form ?? X.state.inputElement?.form;
		e && typeof e.requestSubmit == "function" && e.requestSubmit();
	}), zt = G(() => {
		if (Tt(!1), ft?.(!1), pe(!1), ge(null), Mt(u === "none" ? {
			activeIndex: null,
			selectedIndex: null
		} : { activeIndex: null }), Re && xe.current && xe.current.value !== "" && !De.current && Nt("", Q(Zt)), ze) if (X.state.inputInsidePopup) xe.current && xe.current.value !== "" && Nt("", Q(Zt));
		else {
			let e = Vi(q, D);
			xe.current && xe.current.value !== e && Nt(e, Q(e === "" ? Zt : Wt));
		}
	}), Bt = U.useMemo(() => bt && ht ? { current: ht.closest("[role=\"dialog\"]") } : ye, [bt, ht]);
	ui({
		enabled: !e.actionsRef,
		open: $e,
		ref: Bt,
		onComplete() {
			$e || zt();
		}
	}), U.useImperativeHandle(e.actionsRef, () => ({ unmount: zt }), [zt]), W(function() {
		if ($e || u === "none") return;
		let e = y ? ot : Fe.current;
		if (Re) {
			let t = Array.isArray(q) ? q : [], n = t[t.length - 1], r = Ii(e, n, k);
			Mt({ selectedIndex: r === -1 ? null : r });
		} else {
			let t = Ii(e, q, k);
			Mt({ selectedIndex: t === -1 ? null : t });
		}
	}, [
		$e,
		q,
		y,
		u,
		ot,
		Re,
		k,
		Mt
	]), W(() => {
		y && (Pe.current = ct, _e.current.length = ct.length);
	}, [y, ct]), W(() => {
		let e = Ne.current;
		if (e && (e.hasQuery ? Ue && X.set("activeIndex", 0) : Ue === "always" && X.set("activeIndex", 0), Ne.current = null), !$e && !bt) return;
		let t = Ve || He ? ct : Pe.current, n = X.state.activeIndex;
		if (n == null) {
			if (Ue === "always" && t.length > 0) {
				X.set("activeIndex", 0);
				return;
			}
			K.current !== _a && (K.current = _a, X.state.onItemHighlighted(void 0, nn(Wt, void 0, { index: -1 })));
			return;
		}
		if (n >= t.length) {
			K.current !== _a && (K.current = _a, X.state.onItemHighlighted(void 0, nn(Wt, void 0, { index: -1 }))), X.set("activeIndex", null);
			return;
		}
		let r = t[n], i = K.current.value, a = i !== ga && Pi(r, i, X.state.isItemEqualToValue);
		(K.current.index !== n || !a) && (K.current = {
			value: r,
			index: n
		}, X.state.onItemHighlighted(r, nn(Wt, void 0, { index: n })));
	}, [
		pt,
		Ue,
		He,
		Ve,
		ct,
		bt,
		$e,
		X
	]), W(() => {
		if (u === "none") {
			ne(String(qe) !== "");
			return;
		}
		ne(Re ? Array.isArray(q) && q.length > 0 : q != null);
	}, [
		ne,
		u,
		qe,
		q,
		Re
	]), U.useEffect(() => {
		Ve && Ue && ct.length === 0 && Mt({ activeIndex: null });
	}, [
		Ve,
		Ue,
		ct.length,
		Mt
	]);
	function Vt(e) {
		let t = te.initialValue;
		return Array.isArray(e) && Array.isArray(t) ? !ha(e, t, (e, t) => Pi(e, t, k)) : e !== t;
	}
	fa(tt, () => {
		!$e || tt === "" || tt === String(Ke) || pe(!0);
	}), fa(q, () => {
		if (u !== "none" && (z(Le), ee(Vt(q)), oe.change(q), ze && !Be && !xt)) {
			let e = Vi(q, D);
			qe !== e && Nt(e, Q(Wt));
		}
	}), fa(qe, () => {
		u === "none" && (z(Le), ee(qe !== te.initialValue), oe.change(qe));
	}), fa(y, () => {
		if (!ze || Be || xt || ue) return;
		let e = Vi(q, D);
		qe !== e && Nt(e, Q(Wt));
	});
	let Ht = pi({
		open: bt ? !0 : $e,
		onOpenChange: Pt,
		elements: {
			reference: xt ? _t : vt,
			floating: ht
		}
	}), Ut, Gt;
	bt || (Ut = v ? "grid" : "listbox", Gt = $e ? "true" : "false");
	let Kt = U.useMemo(() => {
		let e = vt?.tagName === "INPUT", t = vt == null || e, n = t || $e, r = t ? {
			autoComplete: "off",
			spellCheck: "false",
			autoCorrect: "off",
			autoCapitalize: "none"
		} : {};
		return n && (r.role = "combobox", r["aria-expanded"] = Gt, r["aria-haspopup"] = Ut, r["aria-controls"] = $e ? gt?.id : void 0, r["aria-autocomplete"] = F), {
			reference: r,
			floating: { role: "presentation" }
		};
	}, [
		vt,
		$e,
		Gt,
		Ut,
		gt?.id,
		F
	]), Jt = Qr(Ht, {
		enabled: !h && !Ie && S,
		event: "mousedown-only",
		toggle: !1,
		touchOpenDelay: xt ? 0 : 100,
		reason: Qt
	}), Yt = ti(Ht, {
		enabled: !h && !Ie && !bt,
		outsidePressEvent: {
			mouse: "sloppy",
			touch: "intentional"
		},
		bubbles: bt ? !0 : void 0,
		outsidePress(e) {
			let t = Lt(e);
			return !Z(_t, t) && !Z(je.current, t) && !Z(Oe.current, t) && !Z(yt, t);
		}
	}), Xt = xi(Ht, {
		enabled: !h && !Ie,
		id: ce,
		listRef: _e,
		activeIndex: pt,
		selectedIndex: mt,
		virtual: !0,
		loopFocus: E,
		allowEscape: E && !Ue,
		focusItemOnOpen: ue || u === "none" && !Ue ? !1 : "auto",
		focusItemOnHover: T,
		resetOnPointerLeave: !w,
		orientation: v ? "horizontal" : void 0,
		rtl: se === "rtl",
		disabledIndices: Xe,
		grid: v ? Si : void 0,
		onNavigate(e, t) {
			!t && !$e || Et === "ending" || Mt(t ? {
				activeIndex: e,
				type: Te.current ? "keyboard" : "pointer"
			} : { activeIndex: e });
		}
	}), $t = U.useMemo(() => lr(Xt.reference, { onKeyDown(e) {
		v && X.state.activeIndex == null && (e.key === "ArrowLeft" || e.key === "ArrowRight") && e.preventBaseUIHandler();
	} }, Yt.reference, Jt.reference, Kt.reference), [
		Xt.reference,
		Yt.reference,
		Jt.reference,
		Kt.reference,
		v,
		X
	]), en = U.useMemo(() => lr(di, Xt.floating, Yt.floating, Kt.floating), [
		Xt.floating,
		Yt.floating,
		Kt.floating
	]), tn = U.useMemo(() => {
		let e = Xt.item;
		return e ? {
			...e,
			onFocus: void 0
		} : Ze;
	}, [Xt.item]);
	fe(() => {
		X.update({
			inline: j,
			popupProps: en,
			inputProps: $t,
			triggerProps: Ot,
			itemProps: tn,
			setOpen: Pt,
			setInputValue: Nt,
			setSelectedValue: Ft,
			setIndices: Mt,
			onItemHighlighted: dt,
			handleSelection: It,
			forceMount: At,
			requestSubmit: Rt
		});
	}), W(() => {
		X.update({
			id: ce,
			selectedValue: q,
			open: $e,
			mounted: wt,
			transitionStatus: Et,
			items: y,
			inline: j,
			popupProps: en,
			inputProps: $t,
			triggerProps: Ot,
			openMethod: Dt,
			itemProps: tn,
			selectionMode: u,
			name: Le,
			form: p,
			disabled: Ie,
			readOnly: h,
			required: g,
			grid: v,
			isGrouped: Y,
			virtualized: A,
			onOpenChangeComplete: ft,
			openOnInputClick: S,
			itemToStringLabel: D,
			modal: N,
			autoHighlight: Ue,
			isItemEqualToValue: k,
			submitOnItemClick: R,
			hasInputValue: Be,
			requestSubmit: Rt,
			inputOwnsFormValue: u === "none" && (j || !X.state.inputInsidePopup)
		});
	}, [
		X,
		ce,
		q,
		$e,
		wt,
		Et,
		y,
		en,
		$t,
		tn,
		Dt,
		Ot,
		u,
		Le,
		Ie,
		h,
		g,
		oe,
		v,
		Y,
		A,
		ft,
		S,
		D,
		N,
		k,
		R,
		Be,
		j,
		Rt,
		Ue,
		p
	]);
	let rn = be(_, oe.inputRef), an = U.useMemo(() => ({
		query: tt,
		hasItems: Ve,
		filteredItems: st,
		flatFilteredItems: ct
	}), [
		tt,
		Ve,
		st,
		ct
	]), on = U.useMemo(() => Array.isArray(lt) ? "" : Hi(lt, O), [lt, O]), sn = Re && Array.isArray(q) && q.length > 0, cn = Re || u === "none" && St ? void 0 : Le, ln = U.useMemo(() => !Re || !Array.isArray(q) || !Le ? null : q.map((e) => {
		let t = Hi(e, O);
		return /*#__PURE__*/ (0, H.jsx)("input", {
			type: "hidden",
			form: p,
			name: Le,
			value: t,
			disabled: Ie
		}, t);
	}), [
		Re,
		q,
		p,
		Le,
		O,
		Ie
	]), un = /*#__PURE__*/ (0, H.jsxs)(U.Fragment, { children: [
		e.children,
		/*#__PURE__*/ (0, H.jsx)("input", {
			...oe.getValidationProps(Ie, {
				onFocus() {
					if (xt) {
						_t?.focus();
						return;
					}
					(xe.current || _t)?.focus();
				},
				onChange(e) {
					if (e.nativeEvent.defaultPrevented || Ie || h) return;
					let t = e.currentTarget.value, n = t.toLowerCase(), r = Q(Wt, e.nativeEvent), i = () => Pe.current.findIndex((e) => Hi(e, O).toLowerCase() === n || Vi(e, D).toLowerCase() === n);
					function a() {
						if (Re) return;
						if (u === "none") {
							Nt(t, r);
							return;
						}
						let e = i();
						e === -1 && (e = Pe.current.findIndex((e, t) => {
							let r = ve.current[t];
							return r != null && r.toLowerCase() === n;
						}));
						let a = e === -1 ? void 0 : Pe.current[e];
						a != null && Ft?.(a, r);
					}
					ze && (At(), y && i() === -1 && X.set("forceMounted", !0)), queueMicrotask(a);
				}
			}),
			id: ce && cn == null ? `${ce}-hidden-input` : void 0,
			form: p,
			name: cn,
			autoComplete: I,
			disabled: Ie,
			required: g && !sn,
			readOnly: h,
			value: on,
			ref: rn,
			style: cn ? Ae : ke,
			tabIndex: -1,
			"aria-hidden": !0,
			suppressHydrationWarning: !0
		}),
		ln
	] });
	return /*#__PURE__*/ (0, H.jsx)(Ci.Provider, {
		value: X,
		children: /*#__PURE__*/ (0, H.jsx)(wi.Provider, {
			value: Ht,
			children: /*#__PURE__*/ (0, H.jsx)(Ei.Provider, {
				value: Ve,
				children: /*#__PURE__*/ (0, H.jsx)(Ti.Provider, {
					value: an,
					children: /*#__PURE__*/ (0, H.jsx)(Di.Provider, {
						value: qe,
						children: un
					})
				})
			})
		})
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/root/ComboboxRoot.mjs
function xa(e) {
	let { multiple: t = !1, defaultValue: n, value: r, onValueChange: i, autoComplete: a, ...o } = e;
	return /*#__PURE__*/ (0, H.jsx)(ba, {
		...o,
		selectionMode: t ? "multiple" : "single",
		selectedValue: r,
		defaultSelectedValue: n,
		onSelectedValueChange: i,
		formAutoComplete: a
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/resolveAriaLabelledBy.mjs
function Sa(e, t) {
	return e ?? t;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/popupStateMapping.mjs
var Ca = function(e) {
	return e.open = "data-open", e.closed = "data-closed", e[e.startingStyle = ai.startingStyle] = "startingStyle", e[e.endingStyle = ai.endingStyle] = "endingStyle", e.anchorHidden = "data-anchor-hidden", e.side = "data-side", e.align = "data-align", e;
}({}), wa = /*#__PURE__*/ function(e) {
	return e.popupOpen = "data-popup-open", e.pressed = "data-pressed", e;
}({});
wa.popupOpen;
var Ta = {
	[wa.popupOpen]: "",
	[wa.pressed]: ""
}, Ea = { [Ca.open]: "" }, Da = { [Ca.closed]: "" }, Oa = { [Ca.anchorHidden]: "" }, ka = { open(e) {
	return e ? Ta : null;
} }, Aa = {
	open(e) {
		return e ? Ea : Da;
	},
	anchorHidden(e) {
		return e ? Oa : null;
	}
}, ja = {
	...ka,
	...qi,
	popupSide: (e) => e ? { "data-popup-side": e } : null,
	listEmpty: (e) => e ? { "data-list-empty": "" } : null
}, Ma = /*#__PURE__*/ U.createContext(void 0);
function Na() {
	return U.useContext(Ma);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/positioner/ComboboxPositionerContext.mjs
var Pa = /*#__PURE__*/ U.createContext(void 0);
function Fa(e) {
	let t = U.useContext(Pa);
	if (t === void 0 && !e) throw Error(Me(21));
	return t;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/composite/root/CompositeRootContext.mjs
var Ia = /*#__PURE__*/ U.createContext(void 0);
function La(e = !1) {
	let t = U.useContext(Ia);
	if (t === void 0 && !e) throw Error(Me(16));
	return t;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/useFocusableWhenDisabled.mjs
function Ra(e) {
	let { focusableWhenDisabled: t, disabled: n, composite: r = !1, tabIndex: i = 0, isNativeButton: a } = e, o = r && t !== !1, s = r && t === !1;
	return { props: U.useMemo(() => {
		let e = { onKeyDown(e) {
			n && t && e.key !== "Tab" && e.preventDefault();
		} };
		return r || (e.tabIndex = i, !a && n && (e.tabIndex = t ? i : -1)), (a && (t || o) || !a && n) && (e["aria-disabled"] = n), a && (!t || s) && (e.disabled = n), e;
	}, [
		r,
		n,
		t,
		o,
		s,
		a,
		i
	]) };
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/use-button/useButton.mjs
function za(e = {}) {
	let { disabled: t = !1, focusableWhenDisabled: n, tabIndex: r = 0, native: i = !0, composite: a } = e, o = U.useRef(null), s = La(!0), c = a ?? s !== void 0, { props: l } = Ra({
		focusableWhenDisabled: n,
		disabled: t,
		composite: c,
		tabIndex: r,
		isNativeButton: i
	}), u = U.useCallback(() => {
		let e = o.current;
		Ba(e) && c && t && l.disabled === void 0 && e.disabled && (e.disabled = !1);
	}, [
		t,
		l.disabled,
		c
	]);
	return W(u, [u]), {
		getButtonProps: U.useCallback((e = {}) => {
			let { onClick: n, onMouseDown: r, onKeyUp: a, onKeyDown: o, onPointerDown: s, ...u } = e;
			return lr({
				onClick(e) {
					if (t) {
						e.preventDefault();
						return;
					}
					n?.(e);
				},
				onMouseDown(e) {
					t || r?.(e);
				},
				onKeyDown(e) {
					if (t || (br(e), o?.(e), e.baseUIHandlerPrevented)) return;
					let r = e.target === e.currentTarget, a = e.currentTarget, s = Ba(a), l = !i && Va(a), u = r && (i ? s : !l), d = e.key === "Enter", f = e.key === " ", p = a.getAttribute("role"), m = p?.startsWith("menuitem") || p === "option" || p === "gridcell";
					if (r && c && f) {
						if (e.defaultPrevented && m) return;
						e.preventDefault(), l || i && s ? (a.click(), e.preventBaseUIHandler()) : u && (n?.(e), e.preventBaseUIHandler());
						return;
					}
					u && (!i && (f || d) && e.preventDefault(), !i && d && n?.(e));
				},
				onKeyUp(e) {
					if (!t) {
						if (br(e), a?.(e), e.target === e.currentTarget && i && c && Ba(e.currentTarget) && e.key === " ") {
							e.preventDefault();
							return;
						}
						e.baseUIHandlerPrevented || e.target === e.currentTarget && !i && !c && e.key === " " && n?.(e);
					}
				},
				onPointerDown(e) {
					if (t) {
						e.preventDefault();
						return;
					}
					s?.(e);
				}
			}, i ? { type: "button" } : { role: "button" }, l, u);
		}, [
			t,
			l,
			c,
			i
		]),
		buttonRef: G((e) => {
			o.current = e, u();
		})
	};
}
function Ba(e) {
	return _(e) && e.tagName === "BUTTON";
}
function Va(e) {
	return !!(e?.tagName === "A" && e?.href);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/utils/ComboboxInternalDismissButton.mjs
var Ha = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let n = Oi(), { buttonRef: r, getButtonProps: i } = za({ native: !1 }), a = be(t, r);
	function o(e) {
		n.state.setOpen(!1, Q(Jt, e.nativeEvent, e.currentTarget));
	}
	return /*#__PURE__*/ (0, H.jsx)("span", {
		ref: a,
		...i({ onClick: o }),
		"aria-label": "Dismiss",
		tabIndex: void 0,
		style: Ae
	});
}), Ua = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, id: a, style: o, ...s } = e, { state: c, disabled: l, setTouched: u, setFocused: d, validationMode: f, validation: p } = Xi(), { labelId: m } = na(), h = Na(), g = !!Fa(!0), _ = Oi(), { filteredItems: v } = Ai(), y = ji(), b = ya(), x = J(_, $.required), S = J(_, $.disabled), C = J(_, $.readOnly), w = J(_, $.name), T = J(_, $.form), E = J(_, $.selectionMode), D = J(_, $.autoHighlight), O = J(_, $.inputProps), k = J(_, $.triggerProps), A = J(_, $.open), j = J(_, $.mounted), M = J(_, $.selectedValue), N = J(_, $.popupSide), P = J(_, $.positionerElement), F = J(_, $.id), I = J(_, $.inline), L = J(_, $.modal), R = !!D, z = j && P ? N : null, ee = l || S || i, te = v.length === 0, ne = g || I, re = !ne || L, ie = ea(a ?? (ne ? void 0 : F)), B = Sa(m, void 0), V = g ? Gi : c, [ae, oe] = U.useState(null), se = U.useRef(!1), ce = U.useRef(null), le = U.useRef(!1), ue = E === "none" && !g, de = G((e) => {
		let t = g || _.state.inline;
		t && !_.state.hasInputValue && _.state.setInputValue("", Q(Wt)), _.update({
			inputElement: e,
			inputInsidePopup: t,
			inputOwnsFormValue: ue
		});
	}), W = g || !p ? s : p.getValidationProps(ee, s), fe = {
		...V,
		open: A,
		disabled: ee,
		readOnly: C,
		popupSide: z,
		listEmpty: te
	};
	function pe(e) {
		if (!h) return;
		let t, { highlightedChipIndex: n } = h, r = h.chipsRef.current.length, i = b === "rtl", a = i ? "ArrowRight" : "ArrowLeft", o = i ? "ArrowLeft" : "ArrowRight";
		if (n !== void 0) {
			if (e.key === a) e.preventDefault(), t = n > 0 ? n - 1 : void 0;
			else if (e.key === o) e.preventDefault(), t = n < r - 1 ? n + 1 : void 0;
			else if (e.key === "Backspace" || e.key === "Delete") {
				e.preventDefault();
				let r = n >= M.length - 1 ? M.length - 2 : n;
				t = r >= 0 ? r : void 0, _.state.setIndices({
					activeIndex: null,
					selectedIndex: null,
					type: "keyboard"
				});
			}
			return t;
		}
		return e.key === a && (e.currentTarget.selectionStart ?? 0) === 0 && M.length > 0 ? (e.preventDefault(), t = r > 0 ? r - 1 : void 0) : e.key === "Backspace" && e.currentTarget.value === "" && M.length > 0 && (_.state.setIndices({
			activeIndex: null,
			selectedIndex: null,
			type: "keyboard"
		}), e.preventDefault()), t;
	}
	let me = Cr("input", e, {
		state: fe,
		ref: [
			t,
			_.state.inputRef,
			de
		],
		props: [
			O,
			k,
			{
				type: "text",
				value: e.value ?? ae ?? y,
				"aria-readonly": C || void 0,
				"aria-required": x || void 0,
				"aria-labelledby": B,
				disabled: ee,
				readOnly: C,
				required: E === "none" ? x : void 0,
				form: T,
				...ue && w && { name: w },
				id: ie,
				onFocus() {
					if (d(!0), !I || !le.current) return;
					le.current = !1;
					let e = ce.current;
					e == null || !Object.hasOwn(_.state.valuesRef.current, e) || _.state.setIndices({ activeIndex: e });
				},
				onBlur() {
					u(!0), d(!1);
					let e = _.state.activeIndex;
					if (I && e !== null && D !== "always" && (ce.current = e, le.current = !0, _.state.setIndices({ activeIndex: null })), f === "onBlur") {
						let e = E === "none" ? y : M;
						p.commit(e);
					}
				},
				onCompositionStart(e) {
					_t || (se.current = !0, oe(e.currentTarget.value));
				},
				onCompositionEnd(e) {
					se.current = !1;
					let t = e.currentTarget.value;
					oe(null), _.state.setInputValue(t, Q(Xt, e.nativeEvent));
				},
				onChange(e) {
					let t = e.nativeEvent.inputType, n = !t || t === "insertReplacementText", r = se.current || !n;
					if (se.current) {
						let t = e.currentTarget.value;
						oe(t), t === "" && !_.state.openOnInputClick && !_.state.inputInsidePopup && _.state.setOpen(!1, Q(Zt, e.nativeEvent));
						let n = t.trim(), i = R && n !== "";
						!C && !ee && n && r && (_.state.setOpen(!0, Q(Xt, e.nativeEvent)), R || _.state.setIndices({
							activeIndex: null,
							selectedIndex: null,
							type: _.state.keyboardActiveRef.current ? "keyboard" : "pointer"
						})), A && _.state.activeIndex !== null && !i && _.state.setIndices({
							activeIndex: null,
							selectedIndex: null,
							type: _.state.keyboardActiveRef.current ? "keyboard" : "pointer"
						});
						return;
					}
					let i = Q(Xt, e.nativeEvent);
					if (_.state.setInputValue(e.currentTarget.value, i), i.isCanceled) return;
					let a = e.currentTarget.value === "", o = Q(Zt, e.nativeEvent);
					a && !_.state.inputInsidePopup && (E === "single" && _.state.setSelectedValue(null, o), _.state.openOnInputClick || _.state.setOpen(!1, o));
					let s = e.currentTarget.value.trim();
					!C && !ee && s && r && (_.state.setOpen(!0, Q(Xt, e.nativeEvent)), R || _.state.setIndices({
						activeIndex: null,
						selectedIndex: null,
						type: _.state.keyboardActiveRef.current ? "keyboard" : "pointer"
					})), A && _.state.activeIndex !== null && !R && _.state.setIndices({
						activeIndex: null,
						selectedIndex: null,
						type: _.state.keyboardActiveRef.current ? "keyboard" : "pointer"
					});
				},
				onKeyDown(e) {
					if (ee || C || e.ctrlKey || e.shiftKey || e.altKey || e.metaKey) return;
					_.state.keyboardActiveRef.current = !0;
					let t = e.currentTarget, n = t.scrollWidth - t.clientWidth, r = b === "rtl";
					if (e.key === "Home") {
						wt(e);
						let n = xt && r ? t.value.length : 0;
						t.setSelectionRange(n, n), t.scrollLeft = 0;
						return;
					}
					if (e.key === "End") {
						wt(e);
						let i = xt && r ? 0 : t.value.length;
						t.setSelectionRange(i, i), t.scrollLeft = r ? -n : n;
						return;
					}
					if (!j && e.key === "Escape") {
						let t = E === "multiple" && Array.isArray(M) ? M.length === 0 : M === null, n = Q(en, e.nativeEvent), r = E === "multiple" ? [] : null;
						_.state.setInputValue("", n), _.state.setSelectedValue(r, n), !t && !_.state.inline && !n.isPropagationAllowed && e.stopPropagation();
						return;
					}
					if (h && e.key === "Backspace" && t.value === "" && h.highlightedChipIndex === void 0 && Array.isArray(M) && M.length > 0) {
						let t = h.chipsRef.current.length, n = t > 0 ? t - 1 : M.length - 1, r = M.filter((e, t) => t !== n);
						_.state.setIndices({
							activeIndex: null,
							selectedIndex: null,
							type: _.state.keyboardActiveRef.current ? "keyboard" : "pointer"
						}), _.state.setSelectedValue(r, Q(Wt, e.nativeEvent));
						return;
					}
					let i = h?.highlightedChipIndex !== void 0, a = pe(e);
					if (h?.setHighlightedChipIndex(a), a === void 0 ? i && _.state.inputRef.current?.focus() : h?.chipsRef.current[a]?.focus(), e.which !== 229 && e.key === "Enter" && A) {
						let t = _.state.activeIndex, n = e.nativeEvent;
						if (t === null) {
							if (I) return;
							_.state.setOpen(!1, Q(Wt, n));
							return;
						}
						wt(e);
						let r = _.state.listRef.current[t];
						r && (_.state.selectionEventRef.current = n, r.click(), _.state.selectionEventRef.current = null);
					}
				},
				onPointerMove() {
					_.state.keyboardActiveRef.current = !1;
				},
				onPointerDown() {
					_.state.keyboardActiveRef.current = !1;
				}
			},
			W
		],
		stateAttributesMapping: ja
	}), he = g ? /*#__PURE__*/ (0, H.jsx)(Yi.Provider, {
		value: Ji,
		children: me
	}) : me;
	return /*#__PURE__*/ (0, H.jsxs)(U.Fragment, { children: [A && re && /*#__PURE__*/ (0, H.jsx)(Ha, { ref: _.state.startDismissRef }), he] });
});
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/utils/handleInputPress.mjs
function Wa(e, t, n, r, i) {
	if (e.baseUIHandlerPrevented || r) return;
	let a = Lt(e.nativeEvent), o = h(a) ? a : null;
	o !== e.currentTarget && (i?.(o) || Vt(o)) || (e.preventDefault(), !n && (t.state.inputRef.current?.focus(), t.state.openOnInputClick && t.state.setOpen(!0, Q(Qt, e.nativeEvent))));
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/collection/GroupCollectionContext.mjs
var Ga = /*#__PURE__*/ U.createContext(null);
function Ka() {
	return U.useContext(Ga);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/collection/ComboboxCollection.mjs
function qa(e) {
	let { children: t } = e, { filteredItems: n } = Ai(), r = Ka(), i = r ? r.items : n;
	return i ? /*#__PURE__*/ (0, H.jsx)(U.Fragment, { children: i.map(t) }) : null;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/composite/list/CompositeListContext.mjs
var Ja = /*#__PURE__*/ U.createContext({
	register: () => {},
	unregister: () => {},
	subscribeMapChange: () => () => {},
	elementsRef: { current: [] },
	nextIndexRef: { current: 0 }
});
function Ya() {
	return U.useContext(Ja);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/internals/composite/list/CompositeList.mjs
function Xa(e) {
	let { children: t, elementsRef: n, labelsRef: r, onMapChange: i } = e, a = G(i), o = U.useRef(0), s = he(Qa).current, c = he(Za).current, [l, u] = U.useState(0), d = U.useRef(l), f = G((e, t) => {
		c.set(e, t ?? null), d.current += 1, u(d.current);
	}), p = G((e) => {
		c.delete(e), d.current += 1, u(d.current);
	}), m = U.useMemo(() => {
		let e = /* @__PURE__ */ new Map();
		return Array.from(c.keys()).filter((e) => e.isConnected).sort($a).forEach((t, n) => {
			let r = c.get(t) ?? {};
			e.set(t, {
				...r,
				index: n
			});
		}), e;
	}, [c, l]);
	W(() => {
		if (typeof MutationObserver != "function" || m.size === 0) return;
		let e = new MutationObserver((e) => {
			let t = /* @__PURE__ */ new Set(), n = (e) => t.has(e) ? t.delete(e) : t.add(e);
			e.forEach((e) => {
				e.removedNodes.forEach(n), e.addedNodes.forEach(n);
			}), t.size === 0 && (d.current += 1, u(d.current));
		});
		return m.forEach((t, n) => {
			n.parentElement && e.observe(n.parentElement, { childList: !0 });
		}), () => {
			e.disconnect();
		};
	}, [m]), W(() => {
		d.current === l && (n.current.length !== m.size && (n.current.length = m.size), r && r.current.length !== m.size && (r.current.length = m.size), o.current = m.size), a(m);
	}, [
		a,
		m,
		n,
		r,
		l
	]), W(() => () => {
		n.current = [];
	}, [n]), W(() => () => {
		r && (r.current = []);
	}, [r]);
	let h = G((e) => (s.add(e), () => {
		s.delete(e);
	}));
	W(() => {
		s.forEach((e) => e(m));
	}, [s, m]);
	let g = U.useMemo(() => ({
		register: f,
		unregister: p,
		subscribeMapChange: h,
		elementsRef: n,
		labelsRef: r,
		nextIndexRef: o
	}), [
		f,
		p,
		h,
		n,
		r,
		o
	]);
	return /*#__PURE__*/ (0, H.jsx)(Ja.Provider, {
		value: g,
		children: t
	});
}
function Za() {
	return /* @__PURE__ */ new Map();
}
function Qa() {
	return /* @__PURE__ */ new Set();
}
function $a(e, t) {
	let n = e.compareDocumentPosition(t);
	return n & Node.DOCUMENT_POSITION_FOLLOWING || n & Node.DOCUMENT_POSITION_CONTAINED_BY ? -1 : n & Node.DOCUMENT_POSITION_PRECEDING || n & Node.DOCUMENT_POSITION_CONTAINS ? 1 : 0;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/list/ComboboxList.mjs
var eo = /*#__PURE__*/ U.forwardRef(function(e, t) {
	var n;
	let { render: r, className: i, style: a, children: o, ...s } = e, c = Oi(), l = ki(), u = !!Fa(!0), { filteredItems: d, hasItems: f } = Ai(), p = J(c, $.selectionMode), m = J(c, $.grid), h = J(c, $.popupProps), g = J(c, $.virtualized), _ = J(c, $.forceMounted), v = p === "multiple", y = d.length === 0, b = G((e) => {
		c.set("positionerElement", e);
	}), x = G((e) => {
		c.set("listElement", e);
	}), S = U.useMemo(() => typeof o == "function" ? n ||= /*#__PURE__*/ (0, H.jsx)(qa, { children: o }) : o, [o]), C = { empty: y }, w = l.useState("floatingId"), T = Cr("div", e, {
		state: C,
		ref: [
			t,
			x,
			u ? null : b
		],
		props: [
			h,
			{
				children: S,
				tabIndex: -1,
				id: w,
				role: m ? "grid" : "listbox",
				"aria-multiselectable": v ? "true" : void 0,
				onKeyDown(e) {
					if (!(c.state.disabled || c.state.readOnly) && e.key === "Enter") {
						let t = c.state.activeIndex;
						if (t == null) return;
						wt(e);
						let n = e.nativeEvent, r = c.state.listRef.current[t];
						r && (c.state.selectionEventRef.current = n, r.click(), c.state.selectionEventRef.current = null);
					}
				},
				onKeyDownCapture() {
					c.state.keyboardActiveRef.current = !0;
				},
				onPointerMoveCapture() {
					c.state.keyboardActiveRef.current = !1;
				}
			},
			s
		]
	});
	if (g) return T;
	let E = f && !_ ? void 0 : c.state.labelsRef;
	return /*#__PURE__*/ (0, H.jsx)(Xa, {
		elementsRef: c.state.listRef,
		labelsRef: E,
		children: T
	});
}), to = "⁠";
function no(e) {
	let t = e.ownerDocument.createTreeWalker(e, NodeFilter.SHOW_TEXT), n = null;
	for (; t.nextNode();) {
		let e = t.currentNode;
		e.nodeValue !== "" && (n = e);
	}
	return n;
}
function ro() {
	let e = X(), t = U.useRef(null);
	return U.useEffect(() => {
		if (ht) return;
		let n = t.current;
		if (n == null) return;
		let r = no(n);
		if (r == null) return;
		let i = r.nodeValue ?? "", a = `${i}${to}`;
		return r.nodeValue = a, e.start(200, () => {
			r.nodeValue === a && (r.nodeValue = i);
		}), () => {
			e.clear(), r.nodeValue === a && (r.nodeValue = i);
		};
	}, [t, e]), t;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/portal/ComboboxPortalContext.mjs
var io = /*#__PURE__*/ U.createContext(void 0);
function ao() {
	let e = U.useContext(io);
	if (e === void 0) throw Error(Me(20));
	return e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/portal/ComboboxPortal.mjs
var oo = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { keepMounted: n = !1, ...r } = e, i = Oi(), a = J(i, $.mounted), o = J(i, $.forceMounted);
	return a || n || o ? /*#__PURE__*/ (0, H.jsx)(io.Provider, {
		value: n,
		children: /*#__PURE__*/ (0, H.jsx)(Ir, {
			ref: t,
			...r
		})
	}) : null;
});
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/inertValue.mjs
function so(e) {
	return Be(19) ? e : e ? "true" : void 0;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/floating-ui-react/middleware/arrow.mjs
var co = (e) => ({
	name: "arrow",
	options: e,
	async fn(t) {
		let { x: n, y: i, placement: a, rects: o, platform: s, elements: c, middlewareData: d } = t, { element: f, padding: p = 0, offsetParent: m = "real" } = r(e, t) || {};
		if (f == null) return {};
		let h = l(p), g = {
			x: n,
			y: i
		}, _ = S(a), v = T(_), y = await s.getDimensions(f), b = _ === "y", x = b ? "top" : "left", C = b ? "bottom" : "right", w = b ? "clientHeight" : "clientWidth", E = o.reference[v] + o.reference[_] - g[_] - o.floating[v], D = g[_] - o.reference[_], O = m === "real" ? await s.getOffsetParent?.(f) : c.floating, k = c.floating[w] || o.floating[v];
		(!k || !await s.isElement?.(O)) && (k = c.floating[w] || o.floating[v]);
		let A = E / 2 - D / 2, j = k / 2 - y[v] / 2 - 1, M = Math.min(h[x], j), N = Math.min(h[C], j), P = M, F = k - y[v] - N, I = k / 2 - y[v] / 2 + A, L = B(P, I, F), R = !d.arrow && u(a) != null && I !== L && o.reference[v] / 2 - (I < P ? M : N) - y[v] / 2 < 0, z = R ? I < P ? I - P : I - F : 0;
		return {
			[_]: g[_] + z,
			data: {
				[_]: L,
				centerOffset: I - L - z,
				...R && { alignmentOffset: z }
			},
			reset: R
		};
	}
}), lo = (e, t) => ({
	...co(e),
	options: [e, t]
}), uo = b().fn, fo = {
	name: "hide",
	async fn(e) {
		let { width: t, height: n, x: r, y: i } = e.rects.reference, a = t === 0 && n === 0 && r === 0 && i === 0;
		return { data: { referenceHidden: (await uo(e)).data?.referenceHidden || a } };
	}
}, po = {
	sideX: "left",
	sideY: "top"
};
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/useAnchorPositioning.mjs
function mo(e, t, n) {
	let r = e === "inline-start" || e === "inline-end";
	return {
		top: "top",
		right: r ? n ? "inline-start" : "inline-end" : "right",
		bottom: "bottom",
		left: r ? n ? "inline-end" : "inline-start" : "left"
	}[t];
}
function ho(e, t, n) {
	let { rects: r, placement: i } = e;
	return {
		side: mo(t, f(i), n),
		align: u(i) || "center",
		anchor: {
			width: r.reference.width,
			height: r.reference.height
		},
		positioner: {
			width: r.floating.width,
			height: r.floating.height
		}
	};
}
function go(e) {
	let { anchor: t, positionMethod: n = "absolute", side: r = "bottom", sideOffset: i = 0, align: o = "center", alignOffset: c = 0, collisionBoundary: l, collisionPadding: d = 5, sticky: p = !1, arrowPadding: h = 5, disableAnchorTracking: _ = !1, inline: v, keepMounted: y = !1, floatingRootContext: b, mounted: S, collisionAvoidance: C, shiftCrossAxis: w = !1, nodeId: T, adaptiveOrigin: E, lazyFlip: D = !1, externalTree: O } = e, [k, A] = U.useState(null);
	!S && k !== null && A(null);
	let j = C.side || "flip", M = C.align || "flip", N = C.fallbackAxisSide || "end", P = typeof t == "function" ? t : void 0, F = G(P), L = P ? F : t, R = Ee(t), z = Ee(S), ee = ya() === "rtl", ne = k || {
		top: "top",
		right: "right",
		bottom: "bottom",
		left: "left",
		"inline-end": ee ? "left" : "right",
		"inline-start": ee ? "right" : "left"
	}[r], ie = o === "center" ? ne : `${ne}-${o}`, B = d, V = +(r === "bottom"), ae = +(r === "top"), oe = +(r === "right"), se = +(r === "left");
	typeof B == "number" ? B = {
		top: B + V,
		right: B + se,
		bottom: B + ae,
		left: B + oe
	} : B &&= {
		top: (B.top || 0) + V,
		right: (B.right || 0) + se,
		bottom: (B.bottom || 0) + ae,
		left: (B.left || 0) + oe
	};
	let ce = {
		boundary: l === "clipping-ancestors" ? "clippingAncestors" : l,
		padding: B
	}, le = U.useRef(null), ue = Ee(i), H = Ee(c), de = typeof i == "function" ? 0 : i, fe = typeof c == "function" ? 0 : c, pe = [];
	v && pe.push(v), pe.push(te((e) => {
		let t = ho(e, r, ee), n = typeof ue.current == "function" ? ue.current(t) : ue.current, i = typeof H.current == "function" ? H.current(t) : H.current;
		return {
			mainAxis: n,
			crossAxis: i,
			alignmentAxis: i
		};
	}, [
		de,
		fe,
		ee,
		r
	]));
	let me = M === "none" && j !== "shift", he = !me && (p || w || j === "shift"), ge = j === "none" ? null : re({
		...ce,
		padding: {
			top: B.top + 1,
			right: B.right + 1,
			bottom: B.bottom + 1,
			left: B.left + 1
		},
		mainAxis: !w && j === "flip",
		crossAxis: M === "flip" && "alignment",
		fallbackAxisSideDirection: N
	}), _e = me ? null : x((e) => {
		let t = et(e.elements.floating).documentElement;
		return {
			...ce,
			rootBoundary: w ? {
				x: 0,
				y: 0,
				width: t.clientWidth,
				height: t.clientHeight
			} : void 0,
			mainAxis: M !== "none",
			crossAxis: he,
			limiter: p || w ? void 0 : a((e) => {
				if (!le.current) return {};
				let { width: t, height: n } = le.current.getBoundingClientRect(), r = I(f(e.placement)), i = r === "y" ? t : n, a = r === "y" ? B.left + B.right : B.top + B.bottom;
				return { offset: i / 2 + a / 2 };
			})
		};
	}, [
		ce,
		p,
		w,
		B,
		M
	]);
	j === "shift" || M === "shift" || o === "center" ? pe.push(_e, ge) : pe.push(ge, _e), pe.push(s({
		...ce,
		apply({ elements: { floating: e }, availableWidth: t, availableHeight: n, rects: r }) {
			if (!z.current) return;
			let i = e.style;
			i.setProperty("--available-width", `${t}px`), i.setProperty("--available-height", `${n}px`);
			let a = m(e).devicePixelRatio || 1, { x: o, y: s, width: c, height: l } = r.reference, u = (Math.round((o + c) * a) - Math.round(o * a)) / a, d = (Math.round((s + l) * a) - Math.round(s * a)) / a;
			i.setProperty("--anchor-width", `${u}px`), i.setProperty("--anchor-height", `${d}px`);
		}
	}), lo((e) => ({
		element: le.current || et(e.elements.floating).createElement("div"),
		padding: h,
		offsetParent: "floating"
	}), [h]), {
		name: "transformOrigin",
		fn(e) {
			let { elements: t, middlewareData: n, placement: a, rects: o, y: s } = e, c = f(a), l = I(c), u = le.current, d = n.arrow?.x || 0, p = n.arrow?.y || 0, m = u?.clientWidth || 0, h = u?.clientHeight || 0, g = d + m / 2, _ = p + h / 2, v = Math.abs(n.shift?.y || 0), y = o.reference.height / 2, b = typeof i == "function" ? i(ho(e, r, ee)) : i, x = v > b, S = {
				top: `${g}px calc(100% + ${b}px)`,
				bottom: `${g}px ${-b}px`,
				left: `calc(100% + ${b}px) ${_}px`,
				right: `${-b}px ${_}px`
			}[c], C = `${g}px ${o.reference.y + y - s}px`;
			return t.floating.style.setProperty("--transform-origin", he && l === "y" && x ? C : S), {};
		}
	}, fo, E), W(() => {
		!S && b && b.update({
			referenceElement: null,
			floatingElement: null,
			domReferenceElement: null,
			positionReference: null
		});
	}, [S, b]);
	let ve = U.useMemo(() => ({
		elementResize: !_ && typeof ResizeObserver < "u",
		layoutShift: !_ && typeof IntersectionObserver < "u"
	}), [_]), { refs: ye, elements: be, x: xe, y: Se, middlewareData: Ce, update: we, placement: Te, context: De, isPositioned: Oe, floatingStyles: ke } = mi({
		rootContext: b,
		open: y ? S : void 0,
		placement: ie,
		middleware: pe,
		strategy: n,
		whileElementsMounted: y ? void 0 : (...e) => g(...e, ve),
		nodeId: T,
		externalTree: O
	}), { sideX: Ae, sideY: je } = Ce.adaptiveOrigin || po, Me = Oe ? n : "fixed", K = U.useMemo(() => {
		let e = E ? {
			position: Me,
			[Ae]: xe,
			[je]: Se
		} : {
			position: Me,
			...ke
		};
		return Oe || (e.opacity = 0), e;
	}, [
		E,
		Me,
		Ae,
		xe,
		je,
		Se,
		ke,
		Oe
	]), Ne = U.useRef(null);
	W(() => {
		if (!S) return;
		let e = R.current, t = typeof e == "function" ? e() : e, n = (_o(t) ? t.current : t) || null;
		n !== Ne.current && (ye.setPositionReference(n), Ne.current = n);
	}, [
		S,
		ye,
		L,
		R
	]), U.useEffect(() => {
		if (!S) return;
		let e = R.current;
		typeof e != "function" && _o(e) && e.current !== Ne.current && (ye.setPositionReference(e.current), Ne.current = e.current);
	}, [
		S,
		ye,
		L,
		R
	]), U.useEffect(() => {
		if (y && S && be.reference && be.floating) return g(be.reference, be.floating, we, ve);
	}, [
		y,
		S,
		be,
		we,
		ve
	]);
	let Pe = f(Te), Fe = mo(r, Pe, ee), Ie = u(Te) || "center", Le = !!Ce.hide?.referenceHidden;
	W(() => {
		D && S && Oe && A(Pe);
	}, [
		D,
		S,
		Oe,
		Pe
	]);
	let Re = U.useMemo(() => ({
		position: "absolute",
		top: Ce.arrow?.y,
		left: Ce.arrow?.x
	}), [Ce.arrow]), ze = Ce.arrow?.centerOffset !== 0;
	return U.useMemo(() => ({
		positionerStyles: K,
		arrowStyles: Re,
		arrowRef: le,
		arrowUncentered: ze,
		side: Fe,
		align: Ie,
		physicalSide: Pe,
		anchorHidden: Le,
		refs: ye,
		context: De,
		isPositioned: Oe,
		update: we
	}), [
		K,
		Re,
		le,
		ze,
		Fe,
		Ie,
		Pe,
		Le,
		ye,
		De,
		Oe,
		we
	]);
}
function _o(e) {
	return e != null && "current" in e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/InternalBackdrop.mjs
var vo = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { cutout: n, ...r } = e, i;
	if (n) {
		let e = n.getBoundingClientRect();
		i = `polygon(0% 0%,100% 0%,100% 100%,0% 100%,0% 0%,${e.left}px ${e.top}px,${e.left}px ${e.bottom}px,${e.right}px ${e.bottom}px,${e.right}px ${e.top}px,${e.left}px ${e.top}px)`;
	}
	return /*#__PURE__*/ (0, H.jsx)("div", {
		ref: t,
		role: "presentation",
		"data-base-ui-inert": "",
		...r,
		style: {
			position: "fixed",
			inset: 0,
			userSelect: "none",
			WebkitUserSelect: "none",
			clipPath: i
		}
	});
});
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/getDisabledMountTransitionStyles.mjs
function yo(e) {
	return e === "starting" ? kr : Ze;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/usePositioner.mjs
function bo(e, t, { styles: n, transitionStatus: r, props: i, refs: a, hidden: o, inert: s = !1 }) {
	let c = { ...n };
	return s && (c.pointerEvents = "none"), Cr("div", e, {
		state: t,
		ref: a,
		props: [
			{
				role: "presentation",
				hidden: o,
				style: c
			},
			yo(r),
			i
		],
		stateAttributesMapping: Aa
	});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+utils@0.3.1_@types+react@19.2.17_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/utils/useScrollLock.mjs
var xo = {}, So = {}, Co = "";
function wo(e) {
	if (typeof document > "u") return !1;
	let t = et(e);
	return m(t).innerWidth - t.documentElement.clientWidth > 0;
}
function To(e) {
	if (!(typeof CSS < "u" && CSS.supports && CSS.supports("scrollbar-gutter", "stable")) || typeof document > "u") return !1;
	let t = et(e), n = t.documentElement, r = t.body, i = p(n) ? n : r, a = i.style.overflowY, o = n.style.scrollbarGutter;
	n.style.scrollbarGutter = "stable", i.style.overflowY = "scroll";
	let s = i.offsetWidth;
	i.style.overflowY = "hidden";
	let c = i.offsetWidth;
	return i.style.overflowY = a, n.style.scrollbarGutter = o, s === c;
}
function Eo(e) {
	let t = et(e), n = t.documentElement, r = t.body, i = p(n) ? n : r, a = {
		overflowY: i.style.overflowY,
		overflowX: i.style.overflowX
	};
	return Object.assign(i.style, {
		overflowY: "hidden",
		overflowX: "hidden"
	}), () => {
		Object.assign(i.style, a);
	};
}
function Do(e) {
	let t = et(e), n = t.documentElement, r = t.body, i = m(n), a = 0, o = 0, s = !1, c = at.create();
	if (bt && (i.visualViewport?.scale ?? 1) !== 1) return () => {};
	function l() {
		let t = i.getComputedStyle(n), c = i.getComputedStyle(r), l = (t.scrollbarGutter || "").includes("both-edges") ? "stable both-edges" : "stable";
		a = n.scrollTop, o = n.scrollLeft, xo = {
			scrollbarGutter: n.style.scrollbarGutter,
			overflowY: n.style.overflowY,
			overflowX: n.style.overflowX
		}, Co = n.style.scrollBehavior, So = {
			position: r.style.position,
			height: r.style.height,
			width: r.style.width,
			boxSizing: r.style.boxSizing,
			overflowY: r.style.overflowY,
			overflowX: r.style.overflowX,
			scrollBehavior: r.style.scrollBehavior
		};
		let u = n.scrollHeight > n.clientHeight, d = n.scrollWidth > n.clientWidth, f = t.overflowY === "scroll" || c.overflowY === "scroll", m = t.overflowX === "scroll" || c.overflowX === "scroll", h = Math.max(0, i.innerWidth - r.clientWidth), g = Math.max(0, i.innerHeight - r.clientHeight), _ = parseFloat(c.marginTop) + parseFloat(c.marginBottom), v = parseFloat(c.marginLeft) + parseFloat(c.marginRight), y = p(n) ? n : r;
		if (s = To(e), s) {
			n.style.scrollbarGutter = l, y.style.overflowY = "hidden", y.style.overflowX = "hidden";
			return;
		}
		Object.assign(n.style, {
			scrollbarGutter: l,
			overflowY: "hidden",
			overflowX: "hidden"
		}), (u || f) && (n.style.overflowY = "scroll"), (d || m) && (n.style.overflowX = "scroll"), Object.assign(r.style, {
			position: "relative",
			height: _ || g ? `calc(100dvh - ${_ + g}px)` : "100dvh",
			width: v || h ? `calc(100vw - ${v + h}px)` : "100vw",
			boxSizing: "border-box",
			overflow: "hidden",
			scrollBehavior: "unset"
		}), r.scrollTop = a, r.scrollLeft = o, n.setAttribute("data-base-ui-scroll-locked", ""), n.style.scrollBehavior = "unset";
	}
	function u() {
		Object.assign(n.style, xo), Object.assign(r.style, So), s || (n.scrollTop = a, n.scrollLeft = o, n.removeAttribute("data-base-ui-scroll-locked"), n.style.scrollBehavior = Co);
	}
	function d() {
		u(), c.request(l);
	}
	l();
	let f = Y(i, "resize", d);
	return () => {
		c.cancel(), u(), typeof i.removeEventListener == "function" && f();
	};
}
var Oo = new class {
	lockCount = 0;
	restore = null;
	timeoutLock = ct.create();
	timeoutUnlock = ct.create();
	acquire(e) {
		return this.lockCount += 1, this.lockCount === 1 && this.restore === null && this.timeoutLock.start(0, () => this.lock(e)), this.release;
	}
	release = () => {
		--this.lockCount, this.lockCount === 0 && this.restore && this.timeoutUnlock.start(0, this.unlock);
	};
	unlock = () => {
		this.lockCount === 0 && this.restore && (this.restore?.(), this.restore = null);
	};
	lock(e) {
		if (this.lockCount === 0 || this.restore !== null) return;
		let t = et(e).documentElement, n = m(t).getComputedStyle(t).overflowY;
		if (n === "hidden" || n === "clip") {
			this.restore = Ye;
			return;
		}
		let r = ht || !wo(e);
		this.restore = r ? Eo(e) : Do(e);
	}
}();
function ko(e = !0, t = null) {
	W(() => {
		if (e) return Oo.acquire(t);
	}, [e, t]);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/utils/useAnchoredPopupScrollLock.mjs
var Ao = 20;
function jo(e, t, n, r) {
	let [i, a] = U.useState(!1);
	W(() => {
		if (!e || !t || n == null) {
			a(!1);
			return;
		}
		let r = et(n).documentElement.clientWidth, i = n.offsetWidth;
		a(r > 0 && i > 0 && i >= r - Ao);
	}, [
		e,
		t,
		n
	]), ko(e && (!t || i), r);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/positioner/ComboboxPositioner.mjs
var Mo = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, anchor: i, positionMethod: a = "absolute", side: o = "bottom", align: s = "center", sideOffset: c = 0, alignOffset: l = 0, collisionBoundary: u = "clipping-ancestors", collisionPadding: d = 5, arrowPadding: f = 5, sticky: p = !1, disableAnchorTracking: m = !1, collisionAvoidance: h = Ar, style: g, ..._ } = e, v = Oi(), { filteredItems: y } = Ai(), b = ki(), x = ao(), S = J(v, $.modal), C = J(v, $.open), w = J(v, $.mounted), T = J(v, $.openMethod), E = J(v, $.positionerElement), D = J(v, $.triggerElement), O = J(v, $.inputElement), k = J(v, $.inputGroupElement), A = J(v, $.inputInsidePopup), j = J(v, $.transitionStatus), M = y.length === 0, N = go({
		anchor: i ?? (A ? D : k ?? O),
		floatingRootContext: b,
		positionMethod: a,
		mounted: w,
		side: o,
		sideOffset: c,
		align: s,
		alignOffset: l,
		arrowPadding: f,
		collisionBoundary: u,
		collisionPadding: d,
		sticky: p,
		disableAnchorTracking: m,
		keepMounted: x,
		collisionAvoidance: h,
		lazyFlip: !0
	});
	jo(C && S, T === "touch", E, D);
	let P = {
		open: C,
		side: N.side,
		align: N.align,
		anchorHidden: N.anchorHidden,
		empty: M
	};
	W(() => {
		v.set("popupSide", N.side);
	}, [v, N.side]);
	let F = G((e) => {
		v.set("positionerElement", e);
	}), I = bo(e, P, {
		styles: N.positionerStyles,
		transitionStatus: j,
		props: _,
		refs: [t, F],
		hidden: !w,
		inert: !C
	});
	return /*#__PURE__*/ (0, H.jsxs)(Pa.Provider, {
		value: N,
		children: [w && S && /*#__PURE__*/ (0, H.jsx)(vo, {
			inert: so(!C),
			cutout: k ?? O ?? D
		}), I]
	});
}), No = {
	...Aa,
	...ci
}, Po = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, initialFocus: a, finalFocus: o, ...s } = e, c = Oi(), l = Fa(), u = ki(), { filteredItems: d } = Ai(), f = J(c, $.mounted), p = J(c, $.open), m = J(c, $.openMethod), h = J(c, $.transitionStatus), g = J(c, $.inputInsidePopup), _ = J(c, $.inputElement), v = J(c, $.modal), y = J(c, $.id), b = d.length === 0, x = s.id ?? (g ? ia(y) : void 0);
	W(() => (c.set("popupId", c.state.popupRef.current?.id || x), () => {
		c.set("popupId", void 0);
	}), [c, x]), ui({
		open: p,
		ref: c.state.popupRef,
		onComplete() {
			p && c.state.onOpenChangeComplete(!0);
		}
	});
	let S = Cr("div", e, {
		state: {
			open: p,
			side: l.side,
			align: l.align,
			anchorHidden: l.anchorHidden,
			transitionStatus: h,
			empty: b
		},
		ref: [t, c.state.popupRef],
		props: [
			{
				id: x,
				role: g ? "dialog" : "presentation",
				tabIndex: -1,
				onFocus(e) {
					let t = Lt(e.nativeEvent);
					m !== "touch" && (Z(c.state.listElement, t) || t === e.currentTarget) && c.state.inputRef.current?.focus();
				}
			},
			yo(h),
			s
		],
		stateAttributesMapping: No
	}), C = a === void 0 ? g ? (e) => e === "touch" ? c.state.popupRef.current : _ : !1 : a, w;
	w = o ?? (g ? void 0 : !1);
	let T = !g || v;
	return /*#__PURE__*/ (0, H.jsx)(Zr, {
		context: u,
		disabled: !f,
		modal: T,
		openInteractionType: m,
		initialFocus: C,
		returnFocus: w,
		getInsideElements: () => [c.state.startDismissRef.current, c.state.endDismissRef.current],
		children: /*#__PURE__*/ (0, H.jsxs)(U.Fragment, { children: [S, T && /*#__PURE__*/ (0, H.jsx)(Ha, { ref: c.state.endDismissRef })] })
	});
}), Fo = /*#__PURE__*/ function(e) {
	return e[e.None = 0] = "None", e[e.GuessFromOrder = 1] = "GuessFromOrder", e;
}({});
function Io(e = {}) {
	let { label: t, metadata: n, textRef: r, indexGuessBehavior: i, index: a } = e, { register: o, unregister: s, subscribeMapChange: c, elementsRef: l, labelsRef: u, nextIndexRef: d } = Ya(), f = U.useRef(-1), [p, m] = U.useState(a ?? (i === Fo.GuessFromOrder ? () => {
		if (f.current === -1) {
			let e = d.current;
			d.current += 1, f.current = e;
		}
		return f.current;
	} : -1)), h = U.useRef(null), g = U.useCallback((e) => {
		if (h.current = e, p !== -1 && e !== null && (l.current[p] = e, u)) {
			let n = t !== void 0;
			u.current[p] = n ? t : r?.current?.textContent ?? e.textContent;
		}
	}, [
		p,
		l,
		u,
		t,
		r
	]);
	return W(() => {
		if (a != null) return;
		let e = h.current;
		if (e) return o(e, n), () => {
			s(e);
		};
	}, [
		a,
		o,
		s,
		n
	]), W(() => {
		if (a == null) return c((e) => {
			let t = h.current ? e.get(h.current)?.index : null;
			t != null && m(t);
		});
	}, [
		a,
		c,
		m
	]), {
		ref: g,
		index: p
	};
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/item/ComboboxItemContext.mjs
var Lo = /*#__PURE__*/ U.createContext(void 0);
function Ro() {
	let e = U.useContext(Lo);
	if (!e) throw Error(Me(19));
	return e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/row/ComboboxRowContext.mjs
var zo = /*#__PURE__*/ U.createContext(!1);
function Bo() {
	return U.useContext(zo);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/item/ComboboxItem.mjs
function Vo(e) {
	let { componentProps: t, forwardedRef: n, virtualized: r, indexFromFilter: i } = e, { render: a, className: o, style: s, value: c = null, index: l, disabled: u = !1, nativeButton: d = !1, ...f } = t, p = U.useRef(!1), m = U.useRef(null), h = Io({
		index: l,
		textRef: m,
		indexGuessBehavior: Fo.GuessFromOrder
	}), g = Oi(), _ = Bo(), v = Mi(), y = J(g, $.open), b = J(g, $.selectionMode), x = J(g, $.readOnly), S = J(g, $.isItemEqualToValue), C = b !== "none", w = l ?? (r ? i ?? -1 : h.index), T = h.index !== -1, E = J(g, $.id), D = J(g, $.isActive, w), O = J(g, $.isSelected, c), k = J(g, $.itemProps), A = U.useRef(null), j = E != null && T ? `${E}-${w}` : void 0, M = O && C;
	W(() => {
		if (!(T && (r || l != null))) return;
		let e = g.state.listRef.current;
		return e[w] = A.current, () => {
			delete e[w];
		};
	}, [
		T,
		r,
		w,
		l,
		g
	]), W(() => {
		if (!T || v) return;
		let e = g.state.valuesRef.current;
		return e[w] = c, b !== "none" && g.state.allValuesRef.current.push(c), () => {
			delete e[w];
		};
	}, [
		T,
		v,
		w,
		c,
		g,
		b
	]), W(() => {
		if (!y) {
			p.current = !1;
			return;
		}
		if (!T || v) return;
		let e = g.state.selectedValue, t = Array.isArray(e) ? e[e.length - 1] : e;
		Pi(c, t, S) && g.set("selectedIndex", w);
	}, [
		T,
		v,
		y,
		g,
		w,
		c,
		S
	]);
	let { getButtonProps: N, buttonRef: P } = za({
		disabled: u,
		focusableWhenDisabled: !0,
		native: d,
		composite: !0
	}), F = {
		disabled: u,
		selected: M,
		highlighted: D
	};
	function I(e) {
		function t() {
			g.state.handleSelection(e, c);
		}
		g.state.submitOnItemClick ? (ue.flushSync(t), g.state.requestSubmit()) : t();
	}
	let L = {
		id: j,
		role: _ ? "gridcell" : "option",
		"aria-selected": C ? M : void 0,
		tabIndex: void 0,
		onPointerDownCapture(e) {
			p.current = !0, e.preventDefault();
		},
		onMouseDown(e) {
			e.preventDefault();
		},
		onClick(e) {
			u || x || I(e.nativeEvent);
		},
		onMouseUp(e) {
			let t = p.current;
			p.current = !1, !(u || x || e.button !== 0 || t || !D) && I(e.nativeEvent);
		}
	}, R = Cr("div", t, {
		ref: [
			P,
			n,
			h.ref,
			A
		],
		state: F,
		props: [
			k,
			L,
			f,
			N
		]
	}), z = U.useMemo(() => ({
		selected: M,
		textRef: m
	}), [M, m]);
	return /*#__PURE__*/ (0, H.jsx)(Lo.Provider, {
		value: z,
		children: R
	});
}
function Ho(e) {
	let { componentProps: t, forwardedRef: n } = e, r = J(Oi(), $.isItemEqualToValue), { flatFilteredItems: i } = Ai();
	return /*#__PURE__*/ (0, H.jsx)(Vo, {
		componentProps: t,
		forwardedRef: n,
		virtualized: !0,
		indexFromFilter: Ii(i, t.value ?? null, r)
	});
}
var Uo = /*#__PURE__*/ U.memo(/*#__PURE__*/ U.forwardRef(function(e, t) {
	let n = J(Oi(), $.virtualized);
	return n && e.index == null ? /*#__PURE__*/ (0, H.jsx)(Ho, {
		componentProps: e,
		forwardedRef: t
	}) : /*#__PURE__*/ (0, H.jsx)(Vo, {
		componentProps: e,
		forwardedRef: t,
		virtualized: n,
		indexFromFilter: void 0
	});
})), Wo = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let n = e.keepMounted ?? !1, { selected: r } = Ro();
	return n || r ? /*#__PURE__*/ (0, H.jsx)(Go, {
		...e,
		ref: t
	}) : null;
}), Go = /*#__PURE__*/ U.memo(/*#__PURE__*/ U.forwardRef((e, t) => {
	let { render: n, className: r, style: i, keepMounted: a, ...o } = e, { selected: s } = Ro(), c = U.useRef(null), { transitionStatus: l, setMounted: u } = ii(s), d = Cr("span", e, {
		ref: [t, c],
		state: {
			selected: s,
			transitionStatus: l
		},
		props: [{
			"aria-hidden": !0,
			children: "✔️"
		}, o],
		stateAttributesMapping: ci
	});
	return ui({
		open: s,
		ref: c,
		onComplete() {
			s || u(!1);
		}
	}), d;
})), Ko = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = Oi(), s = J(o, $.open), c = J(o, $.hasSelectionChips), [l, u] = U.useState(void 0);
	s && l !== void 0 && u(void 0);
	let d = U.useRef([]), f = Cr("div", e, {
		ref: [t, o.state.chipsContainerRef],
		props: [
			c ? { role: "toolbar" } : Ze,
			{ onMouseDown(e) {
				Wa(e, o, o.state.disabled, o.state.readOnly);
			} },
			a
		]
	}), p = U.useMemo(() => ({
		highlightedChipIndex: l,
		setHighlightedChipIndex: u,
		chipsRef: d
	}), [
		l,
		u,
		d
	]);
	return /*#__PURE__*/ (0, H.jsx)(Ma.Provider, {
		value: p,
		children: /*#__PURE__*/ (0, H.jsx)(Xa, {
			elementsRef: d,
			children: f
		})
	});
}), qo = /*#__PURE__*/ U.createContext(void 0);
function Jo() {
	let e = U.useContext(qo);
	if (!e) throw Error(Me(17));
	return e;
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@base-ui+react@1.6.0_@date-fns+tz@1.5.0_@types+react@19.2.17_date-fns@4.4.0_react-dom@19.2.8_react@19.2.8__react@19.2.8/node_modules/@base-ui/react/combobox/chip/ComboboxChip.mjs
var Yo = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, ...a } = e, o = Oi(), { setHighlightedChipIndex: s, chipsRef: c } = Na(), l = ya(), u = J(o, $.disabled), d = J(o, $.readOnly), f = J(o, $.selectedValue), { ref: p, index: m } = Io();
	function h(e) {
		let t = m, n = l === "rtl", r = n ? "ArrowRight" : "ArrowLeft", i = n ? "ArrowLeft" : "ArrowRight";
		if (e.key === r) e.preventDefault(), t = m > 0 ? m - 1 : void 0;
		else if (e.key === i) e.preventDefault(), t = m < c.current.length - 1 ? m + 1 : void 0;
		else if (e.key === "Backspace" || e.key === "Delete") {
			let n = m >= f.length - 1 ? f.length - 2 : m;
			t = n >= 0 ? n : void 0, wt(e), o.state.setIndices({
				activeIndex: null,
				selectedIndex: null,
				type: "keyboard"
			}), o.state.setSelectedValue(f.filter((e, t) => t !== m), Q(Wt, e.nativeEvent));
		} else e.key === "Enter" || e.key === " " ? (wt(e), t = void 0) : e.key === "ArrowDown" || e.key === "ArrowUp" ? (wt(e), o.state.setOpen(!0, Q(tn, e.nativeEvent)), t = void 0) : e.key.length === 1 && !e.ctrlKey && !e.metaKey && !e.altKey && (t = void 0);
		return t;
	}
	let g = Cr("div", e, {
		ref: [t, p],
		state: { disabled: u },
		props: [{
			tabIndex: -1,
			"aria-disabled": u || void 0,
			"aria-readonly": d || void 0,
			onKeyDown(e) {
				if (u || d) return;
				let t = h(e);
				ue.flushSync(() => {
					s(t);
				}), t === void 0 ? o.state.inputRef.current?.focus() : c.current[t]?.focus();
			}
		}, a]
	}), _ = U.useMemo(() => ({ index: m }), [m]);
	return /*#__PURE__*/ (0, H.jsx)(qo.Provider, {
		value: _,
		children: g
	});
}), Xo = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, disabled: i = !1, nativeButton: a = !0, style: o, ...s } = e, c = Oi(), { index: l } = Jo(), u = J(c, $.disabled), d = J(c, $.readOnly), f = J(c, $.selectedValue), p = J(c, $.isItemEqualToValue), m = u || i, { buttonRef: h, getButtonProps: g } = za({
		native: a,
		disabled: m || d,
		focusableWhenDisabled: !0
	}), _ = { disabled: m };
	function v(e) {
		let t = c.state.activeIndex;
		if (t == null) return;
		let n = Ii(c.state.valuesRef.current, e, p);
		n !== -1 && t === n && c.state.setIndices({
			activeIndex: null,
			type: c.state.keyboardActiveRef.current ? "keyboard" : "pointer"
		});
	}
	function y(e) {
		let t = Q(Yt, e.nativeEvent), n = f[l];
		return v(n), c.state.setSelectedValue(f.filter((e, t) => t !== l), t), c.state.inputRef.current?.focus(), t;
	}
	return Cr("button", e, {
		ref: [t, h],
		state: _,
		props: [
			{
				tabIndex: -1,
				onMouseDown(e) {
					e.preventDefault();
				},
				onClick(e) {
					m || d || y(e).isPropagationAllowed || e.stopPropagation();
				},
				onKeyDown(e) {
					m || d || (e.key === "Enter" || e.key === " ") && (y(e).isPropagationAllowed || wt(e));
				}
			},
			s,
			g
		]
	});
}), Zo = /*#__PURE__*/ U.forwardRef(function(e, t) {
	let { render: n, className: r, style: i, children: a, ...o } = e, { filteredItems: s } = Ai(), c = Oi(), l = ro(), u = s.length === 0 ? a : null;
	return Cr("div", e, {
		ref: [
			t,
			c.state.emptyRef,
			l
		],
		props: [{
			children: u,
			role: "status",
			"aria-live": "polite",
			"aria-atomic": !0
		}, o]
	});
}), Qo = xa;
function $o({ className: e, side: t = "bottom", sideOffset: n = 6, align: r = "start", alignOffset: i = 0, anchor: a, ...o }) {
	let s = C();
	return /* @__PURE__ */ (0, H.jsx)(oo, {
		container: s,
		children: /* @__PURE__ */ (0, H.jsx)(Mo, {
			side: t,
			sideOffset: n,
			align: r,
			alignOffset: i,
			anchor: a,
			className: "isolate z-50",
			children: /* @__PURE__ */ (0, H.jsx)(Po, {
				"data-slot": "combobox-content",
				"data-chips": !!a,
				className: F("group/combobox-content relative max-h-96 w-(--anchor-width) max-w-(--available-width) min-w-[calc(var(--anchor-width)+--spacing(7))] origin-(--transform-origin) overflow-hidden rounded-md bg-popover text-popover-foreground shadow-md ring-1 ring-foreground/10 duration-100 data-[chips=true]:min-w-(--anchor-width) data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 *:data-[slot=input-group]:m-1 *:data-[slot=input-group]:mb-0 *:data-[slot=input-group]:h-8 *:data-[slot=input-group]:border-input/30 *:data-[slot=input-group]:bg-input/30 *:data-[slot=input-group]:shadow-none data-open:animate-in data-open:fade-in-0 data-open:zoom-in-95 data-closed:animate-out data-closed:fade-out-0 data-closed:zoom-out-95", e),
				...o
			})
		})
	});
}
function es({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(eo, {
		"data-slot": "combobox-list",
		className: F("max-h-[min(calc(--spacing(96)---spacing(9)),calc(var(--available-height)---spacing(9)))] scroll-py-1 overflow-y-auto p-1 data-empty:p-0", e),
		...t
	});
}
function ts({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, H.jsxs)(Uo, {
		"data-slot": "combobox-item",
		className: F("relative flex w-full cursor-default items-center gap-2 rounded-sm py-1.5 pr-8 pl-2 text-sm outline-hidden select-none data-highlighted:bg-accent data-highlighted:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", e),
		...n,
		children: [t, /* @__PURE__ */ (0, H.jsx)(Wo, {
			"data-slot": "combobox-item-indicator",
			render: /* @__PURE__ */ (0, H.jsx)("span", { className: "pointer-events-none absolute right-2 flex size-4 items-center justify-center" }),
			children: /* @__PURE__ */ (0, H.jsx)(A, { className: "pointer-events-none size-4 pointer-coarse:size-5" })
		})]
	});
}
function ns({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(Zo, {
		"data-slot": "combobox-empty",
		className: F("hidden w-full justify-center py-2 text-center text-sm text-muted-foreground group-data-empty/combobox-content:flex", e),
		...t
	});
}
function rs({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(Ko, {
		"data-slot": "combobox-chips",
		className: F("relative flex min-h-7 w-full min-w-0 flex-wrap items-center gap-1 rounded-[5px] border border-input bg-background px-2 py-0.5 text-xs shadow-xs transition-[color,box-shadow] focus-within:border-ring focus-within:ring-2 focus-within:ring-ring/35 has-aria-invalid:border-destructive has-data-[slot=combobox-chip]:pl-1 has-disabled:cursor-not-allowed has-disabled:opacity-50 dark:bg-input/30", e),
		...t
	});
}
function is({ className: e, children: t, showRemove: n = !0, removeLabel: r, ...i }) {
	return /* @__PURE__ */ (0, H.jsxs)(Yo, {
		"data-slot": "combobox-chip",
		className: F("flex h-5 max-w-full min-w-0 items-center gap-1 rounded-full bg-muted px-2 text-xs whitespace-nowrap text-foreground focus-visible:ring-2 focus-visible:ring-ring/40", n && "pr-0.5", e),
		...i,
		children: [t, n && /* @__PURE__ */ (0, H.jsx)(Xo, {
			"aria-label": r,
			className: "inline-flex size-4 shrink-0 items-center justify-center rounded-full text-muted-foreground hover:bg-foreground/10 hover:text-foreground",
			"data-slot": "combobox-chip-remove",
			children: /* @__PURE__ */ (0, H.jsx)(E, { className: "pointer-events-none size-3" })
		})]
	});
}
function as({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, H.jsx)(Ua, {
		"data-slot": "combobox-chip-input",
		className: F("min-w-0 flex-1 bg-transparent outline-none placeholder:text-muted-foreground", e),
		...n
	});
}
function os() {
	return U.useRef(null);
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/cmdk@1.1.1_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react@19.2.17_react-dom_60d538ac8b3b3d77a9a153b095ee057f/node_modules/cmdk/dist/chunk-NZJY6EH4.mjs
var ss = 1, cs = .9, ls = .8, us = .17, ds = .1, fs = .999, ps = .9999, ms = .99, hs = /[\\\/_+.#"@\[\(\{&]/, gs = /[\\\/_+.#"@\[\(\{&]/g, _s = /[\s-]/, vs = /[\s-]/g;
function ys(e, t, n, r, i, a, o) {
	if (a === t.length) return i === e.length ? ss : ms;
	var s = `${i},${a}`;
	if (o[s] !== void 0) return o[s];
	for (var c = r.charAt(a), l = n.indexOf(c, i), u = 0, d, f, p, m; l >= 0;) d = ys(e, t, n, r, l + 1, a + 1, o), d > u && (l === i ? d *= ss : hs.test(e.charAt(l - 1)) ? (d *= ls, p = e.slice(i, l - 1).match(gs), p && i > 0 && (d *= fs ** +p.length)) : _s.test(e.charAt(l - 1)) ? (d *= cs, m = e.slice(i, l - 1).match(vs), m && i > 0 && (d *= fs ** +m.length)) : (d *= us, i > 0 && (d *= fs ** +(l - i))), e.charAt(l) !== t.charAt(a) && (d *= ps)), (d < ds && n.charAt(l - 1) === r.charAt(a + 1) || r.charAt(a + 1) === r.charAt(a) && n.charAt(l - 1) !== r.charAt(a)) && (f = ys(e, t, n, r, l + 1, a + 2, o), f * ds > d && (d = f * ds)), d > u && (u = d), l = n.indexOf(c, l + 1);
	return o[s] = u, u;
}
function bs(e) {
	return e.toLowerCase().replace(vs, " ");
}
function xs(e, t, n) {
	return e = n && n.length > 0 ? `${e + " " + n.join(" ")}` : e, ys(e, t, bs(e), bs(t), 0, 0, {});
}
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/cmdk@1.1.1_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react@19.2.17_react-dom_60d538ac8b3b3d77a9a153b095ee057f/node_modules/cmdk/dist/index.mjs
var Ss = "[cmdk-group=\"\"]", Cs = "[cmdk-group-items=\"\"]", ws = "[cmdk-group-heading=\"\"]", Ts = "[cmdk-item=\"\"]", Es = `${Ts}:not([aria-disabled="true"])`, Ds = "cmdk-item-select", Os = "data-value", ks = (e, t, n) => xs(e, t, n), As = U.createContext(void 0), js = () => U.useContext(As), Ms = U.createContext(void 0), Ns = () => U.useContext(Ms), Ps = U.createContext(void 0), Fs = U.forwardRef((e, t) => {
	let n = Ys(() => ({
		search: "",
		value: e.value ?? e.defaultValue ?? "",
		selectedItemId: void 0,
		filtered: {
			count: 0,
			items: /* @__PURE__ */ new Map(),
			groups: /* @__PURE__ */ new Set()
		}
	})), r = Ys(() => /* @__PURE__ */ new Set()), i = Ys(() => /* @__PURE__ */ new Map()), a = Ys(() => /* @__PURE__ */ new Map()), o = Ys(() => /* @__PURE__ */ new Set()), s = qs(e), { label: c, children: l, value: u, onValueChange: d, filter: f, shouldFilter: p, loop: m, disablePointerSelection: h = !1, vimBindings: g = !0, ..._ } = e, v = R(), y = R(), b = R(), x = U.useRef(null), S = Qs();
	Js(() => {
		if (u !== void 0) {
			let e = u.trim();
			n.current.value = e, C.emit();
		}
	}, [u]), Js(() => {
		S(6, k);
	}, []);
	let C = U.useMemo(() => ({
		subscribe: (e) => (o.current.add(e), () => o.current.delete(e)),
		snapshot: () => n.current,
		setState: (e, t, r) => {
			var i, a, o;
			if (!Object.is(n.current[e], t)) {
				if (n.current[e] = t, e === "search") O(), E(), S(1, D);
				else if (e === "value") {
					if (document.activeElement.hasAttribute("cmdk-input") || document.activeElement.hasAttribute("cmdk-root")) {
						let e = document.getElementById(b);
						e ? e.focus() : (i = document.getElementById(v)) == null || i.focus();
					}
					if (S(7, () => {
						n.current.selectedItemId = A()?.id, C.emit();
					}), r || S(5, k), s.current?.value !== void 0) {
						let e = t ?? "";
						(o = (a = s.current).onValueChange) == null || o.call(a, e);
						return;
					}
				}
				C.emit();
			}
		},
		emit: () => {
			o.current.forEach((e) => e());
		}
	}), []), w = U.useMemo(() => ({
		value: (e, t, r) => {
			t !== a.current.get(e)?.value && (a.current.set(e, {
				value: t,
				keywords: r
			}), n.current.filtered.items.set(e, T(t, r)), S(2, () => {
				E(), C.emit();
			}));
		},
		item: (e, t) => (r.current.add(e), t && (i.current.has(t) ? i.current.get(t).add(e) : i.current.set(t, /* @__PURE__ */ new Set([e]))), S(3, () => {
			O(), E(), n.current.value || D(), C.emit();
		}), () => {
			a.current.delete(e), r.current.delete(e), n.current.filtered.items.delete(e);
			let t = A();
			S(4, () => {
				O(), t?.getAttribute("id") === e && D(), C.emit();
			});
		}),
		group: (e) => (i.current.has(e) || i.current.set(e, /* @__PURE__ */ new Set()), () => {
			a.current.delete(e), i.current.delete(e);
		}),
		filter: () => s.current.shouldFilter,
		label: c || e["aria-label"],
		getDisablePointerSelection: () => s.current.disablePointerSelection,
		listId: v,
		inputId: b,
		labelId: y,
		listInnerRef: x
	}), []);
	function T(e, t) {
		let r = s.current?.filter ?? ks;
		return e ? r(e, n.current.search, t) : 0;
	}
	function E() {
		if (!n.current.search || s.current.shouldFilter === !1) return;
		let e = n.current.filtered.items, t = [];
		n.current.filtered.groups.forEach((n) => {
			let r = i.current.get(n), a = 0;
			r.forEach((t) => {
				let n = e.get(t);
				a = Math.max(n, a);
			}), t.push([n, a]);
		});
		let r = x.current;
		j().sort((t, n) => {
			let r = t.getAttribute("id"), i = n.getAttribute("id");
			return (e.get(i) ?? 0) - (e.get(r) ?? 0);
		}).forEach((e) => {
			let t = e.closest(Cs);
			t ? t.appendChild(e.parentElement === t ? e : e.closest(`${Cs} > *`)) : r.appendChild(e.parentElement === r ? e : e.closest(`${Cs} > *`));
		}), t.sort((e, t) => t[1] - e[1]).forEach((e) => {
			let t = x.current?.querySelector(`${Ss}[${Os}="${encodeURIComponent(e[0])}"]`);
			t?.parentElement.appendChild(t);
		});
	}
	function D() {
		let e = j().find((e) => e.getAttribute("aria-disabled") !== "true")?.getAttribute(Os);
		C.setState("value", e || void 0);
	}
	function O() {
		if (!n.current.search || s.current.shouldFilter === !1) {
			n.current.filtered.count = r.current.size;
			return;
		}
		n.current.filtered.groups = /* @__PURE__ */ new Set();
		let e = 0;
		for (let t of r.current) {
			let r = T(a.current.get(t)?.value ?? "", a.current.get(t)?.keywords ?? []);
			n.current.filtered.items.set(t, r), r > 0 && e++;
		}
		for (let [e, t] of i.current) for (let r of t) if (n.current.filtered.items.get(r) > 0) {
			n.current.filtered.groups.add(e);
			break;
		}
		n.current.filtered.count = e;
	}
	function k() {
		var e;
		let t = A();
		t && (t.parentElement?.firstChild === t && ((e = t.closest(Ss)?.querySelector(ws)) == null || e.scrollIntoView({ block: "nearest" })), t.scrollIntoView({ block: "nearest" }));
	}
	function A() {
		return x.current?.querySelector(`${Ts}[aria-selected="true"]`);
	}
	function j() {
		return Array.from(x.current?.querySelectorAll(Es) || []);
	}
	function N(e) {
		let t = j()[e];
		t && C.setState("value", t.getAttribute(Os));
	}
	function P(e) {
		var t;
		let n = A(), r = j(), i = r.findIndex((e) => e === n), a = r[i + e];
		(t = s.current) != null && t.loop && (a = i + e < 0 ? r[r.length - 1] : i + e === r.length ? r[0] : r[i + e]), a && C.setState("value", a.getAttribute(Os));
	}
	function F(e) {
		let t = A()?.closest(Ss), n;
		for (; t && !n;) t = e > 0 ? Gs(t, Ss) : Ks(t, Ss), n = t?.querySelector(Es);
		n ? C.setState("value", n.getAttribute(Os)) : P(e);
	}
	let I = () => N(j().length - 1), L = (e) => {
		e.preventDefault(), e.metaKey ? I() : e.altKey ? F(1) : P(1);
	}, z = (e) => {
		e.preventDefault(), e.metaKey ? N(0) : e.altKey ? F(-1) : P(-1);
	};
	return U.createElement(M.div, {
		ref: t,
		tabIndex: -1,
		..._,
		"cmdk-root": "",
		onKeyDown: (e) => {
			var t;
			(t = _.onKeyDown) == null || t.call(_, e);
			let n = e.nativeEvent.isComposing || e.keyCode === 229;
			if (!(e.defaultPrevented || n)) switch (e.key) {
				case "n":
				case "j":
					g && e.ctrlKey && L(e);
					break;
				case "ArrowDown":
					L(e);
					break;
				case "p":
				case "k":
					g && e.ctrlKey && z(e);
					break;
				case "ArrowUp":
					z(e);
					break;
				case "Home":
					e.preventDefault(), N(0);
					break;
				case "End":
					e.preventDefault(), I();
					break;
				case "Enter": {
					e.preventDefault();
					let t = A();
					if (t) {
						let e = new Event(Ds);
						t.dispatchEvent(e);
					}
				}
			}
		}
	}, U.createElement("label", {
		"cmdk-label": "",
		htmlFor: w.inputId,
		id: w.labelId,
		style: tc
	}, c), ec(e, (e) => U.createElement(Ms.Provider, { value: C }, U.createElement(As.Provider, { value: w }, e))));
}), Is = U.forwardRef((e, t) => {
	let n = R(), r = U.useRef(null), i = U.useContext(Ps), a = js(), o = qs(e), s = o.current?.forceMount ?? i?.forceMount;
	Js(() => {
		if (!s) return a.item(n, i?.id);
	}, [s]);
	let c = Zs(n, r, [
		e.value,
		e.children,
		r
	], e.keywords), l = Ns(), u = Xs((e) => e.value && e.value === c.current), d = Xs((e) => s || a.filter() === !1 ? !0 : !e.search || e.filtered.items.get(n) > 0);
	U.useEffect(() => {
		let t = r.current;
		if (!(!t || e.disabled)) return t.addEventListener(Ds, f), () => t.removeEventListener(Ds, f);
	}, [
		d,
		e.onSelect,
		e.disabled
	]);
	function f() {
		var e, t;
		p(), (t = (e = o.current).onSelect) == null || t.call(e, c.current);
	}
	function p() {
		l.setState("value", c.current, !0);
	}
	if (!d) return null;
	let { disabled: m, value: h, onSelect: g, forceMount: _, keywords: v, ...y } = e;
	return U.createElement(M.div, {
		ref: ie(r, t),
		...y,
		id: n,
		"cmdk-item": "",
		role: "option",
		"aria-disabled": !!m,
		"aria-selected": !!u,
		"data-disabled": !!m,
		"data-selected": !!u,
		onPointerMove: m || a.getDisablePointerSelection() ? void 0 : p,
		onClick: m ? void 0 : f
	}, e.children);
}), Ls = U.forwardRef((e, t) => {
	let { heading: n, children: r, forceMount: i, ...a } = e, o = R(), s = U.useRef(null), c = U.useRef(null), l = R(), u = js(), d = Xs((e) => i || u.filter() === !1 ? !0 : !e.search || e.filtered.groups.has(o));
	Js(() => u.group(o), []), Zs(o, s, [
		e.value,
		e.heading,
		c
	]);
	let f = U.useMemo(() => ({
		id: o,
		forceMount: i
	}), [i]);
	return U.createElement(M.div, {
		ref: ie(s, t),
		...a,
		"cmdk-group": "",
		role: "presentation",
		hidden: !d || void 0
	}, n && U.createElement("div", {
		ref: c,
		"cmdk-group-heading": "",
		"aria-hidden": !0,
		id: l
	}, n), ec(e, (e) => U.createElement("div", {
		"cmdk-group-items": "",
		role: "group",
		"aria-labelledby": n ? l : void 0
	}, U.createElement(Ps.Provider, { value: f }, e))));
}), Rs = U.forwardRef((e, t) => {
	let { alwaysRender: n, ...r } = e, i = U.useRef(null), a = Xs((e) => !e.search);
	return !n && !a ? null : U.createElement(M.div, {
		ref: ie(i, t),
		...r,
		"cmdk-separator": "",
		role: "separator"
	});
}), zs = U.forwardRef((e, t) => {
	let { onValueChange: n, ...r } = e, i = e.value != null, a = Ns(), o = Xs((e) => e.search), s = Xs((e) => e.selectedItemId), c = js();
	return U.useEffect(() => {
		e.value != null && a.setState("search", e.value);
	}, [e.value]), U.createElement(M.input, {
		ref: t,
		...r,
		"cmdk-input": "",
		autoComplete: "off",
		autoCorrect: "off",
		spellCheck: !1,
		"aria-autocomplete": "list",
		role: "combobox",
		"aria-expanded": !0,
		"aria-controls": c.listId,
		"aria-labelledby": c.labelId,
		"aria-activedescendant": s,
		id: c.inputId,
		type: "text",
		value: i ? e.value : o,
		onChange: (e) => {
			i || a.setState("search", e.target.value), n?.(e.target.value);
		}
	});
}), Bs = U.forwardRef((e, t) => {
	let { children: n, label: r = "Suggestions", ...i } = e, a = U.useRef(null), o = U.useRef(null), s = Xs((e) => e.selectedItemId), c = js();
	return U.useEffect(() => {
		if (o.current && a.current) {
			let e = o.current, t = a.current, n, r = new ResizeObserver(() => {
				n = requestAnimationFrame(() => {
					let n = e.offsetHeight;
					t.style.setProperty("--cmdk-list-height", n.toFixed(1) + "px");
				});
			});
			return r.observe(e), () => {
				cancelAnimationFrame(n), r.unobserve(e);
			};
		}
	}, []), U.createElement(M.div, {
		ref: ie(a, t),
		...i,
		"cmdk-list": "",
		role: "listbox",
		tabIndex: -1,
		"aria-activedescendant": s,
		"aria-label": r,
		id: c.listId
	}, ec(e, (e) => U.createElement("div", {
		ref: ie(o, c.listInnerRef),
		"cmdk-list-sizer": ""
	}, e)));
}), Vs = U.forwardRef((e, t) => {
	let { open: n, onOpenChange: r, overlayClassName: i, contentClassName: a, container: o, ...s } = e;
	return U.createElement(O, {
		open: n,
		onOpenChange: r
	}, U.createElement(v, { container: o }, U.createElement(k, {
		"cmdk-overlay": "",
		className: i
	}), U.createElement(D, {
		"aria-label": e.label,
		"cmdk-dialog": "",
		className: a
	}, U.createElement(Fs, {
		ref: t,
		...s
	}))));
}), Hs = U.forwardRef((e, t) => Xs((e) => e.filtered.count === 0) ? U.createElement(M.div, {
	ref: t,
	...e,
	"cmdk-empty": "",
	role: "presentation"
}) : null), Us = U.forwardRef((e, t) => {
	let { progress: n, children: r, label: i = "Loading...", ...a } = e;
	return U.createElement(M.div, {
		ref: t,
		...a,
		"cmdk-loading": "",
		role: "progressbar",
		"aria-valuenow": n,
		"aria-valuemin": 0,
		"aria-valuemax": 100,
		"aria-label": i
	}, ec(e, (e) => U.createElement("div", { "aria-hidden": !0 }, e)));
}), Ws = Object.assign(Fs, {
	List: Bs,
	Item: Is,
	Input: zs,
	Group: Ls,
	Separator: Rs,
	Dialog: Vs,
	Empty: Hs,
	Loading: Us
});
function Gs(e, t) {
	let n = e.nextElementSibling;
	for (; n;) {
		if (n.matches(t)) return n;
		n = n.nextElementSibling;
	}
}
function Ks(e, t) {
	let n = e.previousElementSibling;
	for (; n;) {
		if (n.matches(t)) return n;
		n = n.previousElementSibling;
	}
}
function qs(e) {
	let t = U.useRef(e);
	return Js(() => {
		t.current = e;
	}), t;
}
var Js = typeof window > "u" ? U.useEffect : U.useLayoutEffect;
function Ys(e) {
	let t = U.useRef();
	return t.current === void 0 && (t.current = e()), t;
}
function Xs(e) {
	let t = Ns(), n = () => e(t.snapshot());
	return U.useSyncExternalStore(t.subscribe, n, n);
}
function Zs(e, t, n, r = []) {
	let i = U.useRef(), a = js();
	return Js(() => {
		var o;
		let s = (() => {
			for (let e of n) {
				if (typeof e == "string") return e.trim();
				if (typeof e == "object" && "current" in e) return e.current ? e.current.textContent?.trim() : i.current;
			}
		})(), c = r.map((e) => e.trim());
		a.value(e, s, c), (o = t.current) == null || o.setAttribute(Os, s), i.current = s;
	}), i;
}
var Qs = () => {
	let [e, t] = U.useState(), n = Ys(() => /* @__PURE__ */ new Map());
	return Js(() => {
		n.current.forEach((e) => e()), n.current = /* @__PURE__ */ new Map();
	}, [e]), (e, r) => {
		n.current.set(e, r), t({});
	};
};
function $s(e) {
	let t = e.type;
	return typeof t == "function" ? t(e.props) : "render" in t ? t.render(e.props) : e;
}
function ec({ asChild: e, children: t }, n) {
	return e && U.isValidElement(t) ? U.cloneElement($s(t), { ref: t.ref }, n(t.props.children)) : n(t);
}
var tc = {
	position: "absolute",
	width: "1px",
	height: "1px",
	padding: "0",
	margin: "-1px",
	overflow: "hidden",
	clip: "rect(0, 0, 0, 0)",
	whiteSpace: "nowrap",
	borderWidth: "0"
};
//#endregion
//#region src/components/ui/command.tsx
function nc({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(Ws, {
		"data-slot": "command",
		className: F("flex h-full w-full flex-col overflow-hidden rounded-md bg-popover text-popover-foreground", e),
		...t
	});
}
function rc({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		"data-slot": "command-input-wrapper",
		className: "flex h-8 items-center gap-1.5 border-b px-2",
		children: [/* @__PURE__ */ (0, H.jsx)(L, { className: "size-4 shrink-0 opacity-50" }), /* @__PURE__ */ (0, H.jsx)(Ws.Input, {
			"data-slot": "command-input",
			className: F("flex h-8 w-full rounded-md bg-transparent py-2 text-xs outline-hidden placeholder:text-muted-foreground disabled:cursor-not-allowed disabled:opacity-50", e),
			...t
		})]
	});
}
function ic({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(Ws.List, {
		"data-slot": "command-list",
		className: F("max-h-[300px] scroll-py-1 overflow-x-hidden overflow-y-auto", e),
		...t
	});
}
function ac({ ...e }) {
	return /* @__PURE__ */ (0, H.jsx)(Ws.Empty, {
		"data-slot": "command-empty",
		className: "py-6 text-center text-sm",
		...e
	});
}
function oc({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(Ws.Group, {
		"data-slot": "command-group",
		className: F("overflow-hidden p-1 text-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium [&_[cmdk-group-heading]]:text-muted-foreground", e),
		...t
	});
}
function sc({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(Ws.Item, {
		"data-slot": "command-item",
		className: F("relative flex cursor-default items-center gap-1.5 rounded-sm px-2 py-1 text-xs outline-hidden select-none data-[disabled=true]:pointer-events-none data-[disabled=true]:opacity-50 data-[selected=true]:bg-accent data-[selected=true]:text-accent-foreground [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground", e),
		...t
	});
}
//#endregion
//#region src/components/form-builder/FormBuilderCombobox.tsx
function cc(e, t) {
	return t.length ? t.flatMap((e) => e.options) : e;
}
function lc(e, t, n, r) {
	return !e && r ? r : cc(t, n).find((t) => t.value === e)?.label ?? e;
}
function uc({ options: e, selected: t, onSelect: n }) {
	return e.map((e) => /* @__PURE__ */ (0, H.jsxs)(sc, {
		value: e.label + " " + e.value,
		"data-option-value": e.value,
		disabled: e.disabled,
		onSelect: () => n(e.value),
		children: [/* @__PURE__ */ (0, H.jsx)(A, { className: F("size-4", t.has(e.value) ? "opacity-100" : "opacity-0") }), /* @__PURE__ */ (0, H.jsx)("span", {
			className: "truncate",
			children: e.label
		})]
	}, e.value));
}
function dc({ value: e, onValueChange: t, options: n = [], groups: r = [], valuePrefix: i, emptyLabel: a, placeholder: o = "Select...", searchPlaceholder: s = "Search...", disabled: c, className: l, ...u }) {
	let [d, f] = (0, U.useState)(!1), p = (0, U.useRef)(null), m = (0, U.useMemo)(() => new Set(e ? [e] : []), [e]), h = lc(e, n, r, a), g = (e) => {
		c || (t(e), f(!1));
	};
	return /* @__PURE__ */ (0, H.jsxs)(oe, {
		open: d,
		onOpenChange: f,
		children: [/* @__PURE__ */ (0, H.jsx)(V, {
			asChild: !0,
			children: /* @__PURE__ */ (0, H.jsxs)(j, {
				...u,
				type: "button",
				variant: "outline",
				role: "combobox",
				"aria-expanded": d,
				disabled: c,
				className: F("w-full justify-between font-normal", l),
				children: [/* @__PURE__ */ (0, H.jsxs)("span", {
					className: F("truncate", !h && "text-muted-foreground"),
					children: [i && e && /* @__PURE__ */ (0, H.jsxs)("span", {
						className: "text-muted-foreground",
						children: [i, " · "]
					}), h || o]
				}), /* @__PURE__ */ (0, H.jsx)(le, { className: "ml-2 size-4 shrink-0 opacity-50" })]
			})
		}), /* @__PURE__ */ (0, H.jsx)(ae, {
			align: "start",
			className: "w-[var(--radix-popover-trigger-width)] p-0",
			onOpenAutoFocus: (e) => {
				e.preventDefault(), p.current?.focus();
			},
			children: /* @__PURE__ */ (0, H.jsxs)(nc, { children: [/* @__PURE__ */ (0, H.jsx)(rc, {
				ref: p,
				placeholder: s
			}), /* @__PURE__ */ (0, H.jsxs)(ic, { children: [
				/* @__PURE__ */ (0, H.jsx)(ac, { children: "No results." }),
				a ? /* @__PURE__ */ (0, H.jsx)(oc, { children: /* @__PURE__ */ (0, H.jsxs)(sc, {
					"data-option-value": "",
					value: a,
					onSelect: () => g(""),
					children: [/* @__PURE__ */ (0, H.jsx)(A, { className: F("size-4", e === "" ? "opacity-100" : "opacity-0") }), /* @__PURE__ */ (0, H.jsx)("span", {
						className: "truncate",
						children: a
					})]
				}) }) : null,
				r.length ? r.map((e) => /* @__PURE__ */ (0, H.jsx)(oc, {
					heading: e.label,
					children: /* @__PURE__ */ (0, H.jsx)(uc, {
						options: e.options,
						selected: m,
						onSelect: g
					})
				}, e.label)) : /* @__PURE__ */ (0, H.jsx)(oc, { children: /* @__PURE__ */ (0, H.jsx)(uc, {
					options: n,
					selected: m,
					onSelect: g
				}) })
			] })] })
		})]
	});
}
function fc({ values: e, onValuesChange: t, options: n, placeholder: r = "Select...", searchPlaceholder: i = "Search...", disabled: a, className: o, ...s }) {
	let c = os(), [l, u] = (0, U.useState)(!1), d = (0, U.useMemo)(() => {
		let t = new Set(e);
		return n.filter((e) => t.has(e.value));
	}, [n, e]);
	return /* @__PURE__ */ (0, H.jsxs)(Qo, {
		multiple: !0,
		autoHighlight: !0,
		disabled: a,
		items: n,
		value: d,
		isItemEqualToValue: (e, t) => e.value === t.value,
		itemToStringLabel: (e) => e.label + " " + e.value,
		onOpenChange: u,
		onValueChange: (e, r) => {
			let i = new Set(e.map((e) => e.value));
			if (a || d.some((e) => e.disabled && !i.has(e.value))) {
				r.cancel();
				return;
			}
			t(n.filter((e) => i.has(e.value)).map((e) => e.value));
		},
		children: [/* @__PURE__ */ (0, H.jsxs)(rs, {
			ref: c,
			className: F("pr-8", o),
			children: [
				d.map((e) => /* @__PURE__ */ (0, H.jsx)(is, {
					showRemove: !a && !e.disabled,
					removeLabel: `Remove ${e.label}`,
					children: /* @__PURE__ */ (0, H.jsx)("span", {
						className: "truncate",
						title: e.label,
						children: e.label
					})
				}, e.value)),
				/* @__PURE__ */ (0, H.jsx)(as, {
					...s,
					className: l ? "min-w-[min(4rem,100%)]" : void 0,
					placeholder: l ? i : d.length ? void 0 : r
				}),
				/* @__PURE__ */ (0, H.jsx)(le, {
					className: "pointer-events-none absolute right-2 size-4 opacity-50",
					"aria-hidden": !0
				})
			]
		}), /* @__PURE__ */ (0, H.jsxs)($o, {
			anchor: c,
			children: [/* @__PURE__ */ (0, H.jsx)(ns, {
				className: "text-xs",
				children: "No results."
			}), /* @__PURE__ */ (0, H.jsx)(es, { children: (e) => /* @__PURE__ */ (0, H.jsx)(ts, {
				value: e,
				"data-option-value": e.value,
				disabled: e.disabled,
				className: "text-xs",
				children: /* @__PURE__ */ (0, H.jsx)("span", {
					className: "truncate",
					children: e.label
				})
			}, e.value) })]
		})]
	});
}
//#endregion
//#region src/components/settings-form/ChoiceRadioGroup.tsx
function pc({ options: e, value: t, onValueChange: n, disabled: r, className: i, id: a, ...o }) {
	let s = (0, U.useId)(), c = a ?? s;
	return /* @__PURE__ */ (0, H.jsx)(ce, {
		...o,
		id: a,
		value: t,
		disabled: r,
		orientation: "horizontal",
		"data-presentation": "buttons",
		className: F("flex w-fit max-w-full min-w-0 flex-wrap gap-0.5 rounded-md bg-muted p-0.5", i),
		onValueChange: (t) => {
			!r && e.some((e) => e.value === t && !e.disabled) && n(t);
		},
		children: e.map((e, t) => /* @__PURE__ */ (0, H.jsxs)("div", {
			className: "grid max-w-full min-w-0 content-start gap-1.5",
			children: [/* @__PURE__ */ (0, H.jsx)(se, {
				asChild: !0,
				id: `${c}-option-${t}`,
				value: e.value,
				"data-option-value": e.value,
				disabled: r || e.disabled,
				children: /* @__PURE__ */ (0, H.jsx)(j, {
					type: "button",
					variant: "ghost",
					size: "xs",
					className: "h-auto min-h-6 min-w-0 shrink whitespace-normal break-words px-2 py-1 text-muted-foreground aria-[checked=true]:bg-background aria-[checked=true]:text-foreground aria-[checked=true]:shadow-xs",
					children: e.label
				})
			}), e.help]
		}, e.value))
	});
}
//#endregion
//#region src/components/settings-form/SettingsChoice.tsx
function mc(e) {
	let t = e.emptyLabel ? [{
		value: "",
		label: e.emptyLabel
	}, ...e.options] : e.options;
	return t.length === 0 || t.length > 3 ? /* @__PURE__ */ (0, H.jsx)(dc, { ...e }) : /* @__PURE__ */ (0, H.jsx)(pc, {
		...e,
		options: t
	});
}
//#endregion
//#region src/components/MonacoCodeEditor.tsx
function hc(e) {
	let t = window.MapSVG?.extensions?.get("admin.panel", "code-editor");
	return t ? /* @__PURE__ */ (0, H.jsx)(t.Editor, { ...e }) : null;
}
//#endregion
export { fc as a, rc as c, dc as i, sc as l, mc as n, nc as o, pc as r, ac as s, hc as t, ic as u };

//# sourceMappingURL=MonacoCodeEditor-JSKqS0Xn.js.map