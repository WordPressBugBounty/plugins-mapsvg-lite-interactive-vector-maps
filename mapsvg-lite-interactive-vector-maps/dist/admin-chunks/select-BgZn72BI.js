import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { $r as t, Br as n, Ci as r, Fr as i, Gr as a, Kr as o, Lr as s, Nt as c, Rr as l, Vt as u, Wr as d, _i as f, _r as p, ai as m, bi as h, ci as g, cr as _, di as v, dr as y, ei as b, fi as x, fr as S, hi as C, hr as w, ii as ee, jt as T, li as te, lr as E, mi as D, mr as O, ni as k, oi as ne, pi as A, pr as j, qr as M, ri as re, si as N, ti as ie, ui as P, ur as F, vi as I, vt as L, xi as ae } from "./admin-startup-B1lSQr_b.js";
import { a as oe } from "./popover-Ch9GioJK.js";
import { t as se } from "./chevron-down-Ddssv6eq.js";
import { n as ce, o as le, t as ue } from "./input-group-B3jCJzXp.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-use-previous@1.1.3_@types+react@19.2.17_react@19.2.8/node_modules/@radix-ui/react-use-previous/dist/index.mjs
var de = /* @__PURE__ */ e(ae(), 1), R = /* @__PURE__ */ e(r(), 1), fe = Object.defineProperty, pe = (e, t) => fe(e, "name", {
	value: t,
	configurable: !0
});
function me(e) {
	let t = R.useRef({
		value: e,
		previous: e
	});
	return R.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e]);
}
pe(me, "usePrevious");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+number@1.1.3/node_modules/@radix-ui/number/dist/index.mjs
var he = Object.defineProperty, ge = (e, t) => he(e, "name", {
	value: t,
	configurable: !0
});
function z(e, [t, n]) {
	return Math.min(n, Math.max(t, e));
}
ge(z, "clamp");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-select@2.3.5_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react_f2fde808296672bcd424df003eb70e3e/node_modules/@radix-ui/react-select/dist/index.mjs
var B = I(), _e = Object.defineProperty, V = (e, t) => _e(e, "name", {
	value: t,
	configurable: !0
}), ve = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], ye = [" ", "Enter"], H = "Select", [U, W, be] = x(H), [G, xe] = A(H, [be, M]), Se = M(), [Ce, K] = G(H), [we, Te] = G(H);
function Ee(e) {
	let { __scopeSelect: t, children: n, open: r, defaultOpen: i, onOpenChange: a, value: o, defaultValue: s, onValueChange: c, dir: l, name: u, autoComplete: f, disabled: p, required: m, form: h, internal_do_not_use_render: g } = e, _ = Se(t), [v, y] = R.useState(null), [b, x] = R.useState(null), [S, C] = R.useState(!1), w = ne(l), [ee, T] = te({
		prop: r,
		defaultProp: i ?? !1,
		onChange: a,
		caller: H
	}), [E, D] = te({
		prop: o,
		defaultProp: s,
		onChange: c,
		caller: H
	}), O = R.useRef(null), k = R.useRef(E);
	R.useEffect(() => {
		let e = h ? v?.ownerDocument.getElementById(h) : v?.form;
		if (e instanceof HTMLFormElement) {
			let t = /* @__PURE__ */ V(() => D(k.current), "reset");
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [
		h,
		v,
		D
	]);
	let A = !v || !!h || !!v.closest("form"), [j, M] = R.useState(/* @__PURE__ */ new Set()), re = N(), ie = Array.from(j).map((e) => e.props.value).join(";"), P = R.useCallback((e) => {
		M((t) => new Set(t).add(e));
	}, []), F = R.useCallback((e) => {
		M((t) => {
			let n = new Set(t);
			return n.delete(e), n;
		});
	}, []), I = {
		required: m,
		trigger: v,
		onTriggerChange: y,
		valueNode: b,
		onValueNodeChange: x,
		valueNodeHasChildren: S,
		onValueNodeHasChildrenChange: C,
		contentId: re,
		value: E,
		onValueChange: D,
		open: ee,
		onOpenChange: T,
		dir: w,
		triggerPointerDownPosRef: O,
		disabled: p,
		name: u,
		autoComplete: f,
		form: h,
		nativeOptions: j,
		nativeSelectKey: ie,
		isFormControl: A
	};
	return /* @__PURE__ */ (0, B.jsx)(d, {
		..._,
		children: /* @__PURE__ */ (0, B.jsx)(Ce, {
			scope: t,
			...I,
			children: /* @__PURE__ */ (0, B.jsx)(U.Provider, {
				scope: t,
				children: /* @__PURE__ */ (0, B.jsx)(we, {
					scope: t,
					onNativeOptionAdd: P,
					onNativeOptionRemove: F,
					children: ft(g) ? g(I) : n
				})
			})
		})
	});
}
V(Ee, "SelectProvider");
var De = /* @__PURE__ */ V((e) => {
	let { __scopeSelect: t, children: n, ...r } = e;
	return /* @__PURE__ */ (0, B.jsx)(Ee, {
		__scopeSelect: t,
		...r,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [n, e ? /* @__PURE__ */ (0, B.jsx)(dt, { __scopeSelect: t }) : null] })
	});
}, "Select"), Oe = "SelectTrigger", ke = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, disabled: r = !1, ...i } = e, o = Se(n), s = K(Oe, n), c = s.disabled || r, l = h(t, s.onTriggerChange), u = W(n), d = R.useRef("touch"), [f, p, m] = pt((e) => {
		let t = u().filter((e) => !e.disabled), n = mt(t, e, t.find((e) => e.value === s.value));
		n !== void 0 && s.onValueChange(n.value);
	}), g = /* @__PURE__ */ V((e) => {
		c || (s.onOpenChange(!0), m()), e && (s.triggerPointerDownPosRef.current = {
			x: Math.round(e.pageX),
			y: Math.round(e.pageY)
		});
	}, "handleOpen");
	return /* @__PURE__ */ (0, B.jsx)(a, {
		asChild: !0,
		...o,
		children: /* @__PURE__ */ (0, B.jsx)(C.button, {
			type: "button",
			role: "combobox",
			"aria-controls": s.open ? s.contentId : void 0,
			"aria-expanded": s.open,
			"aria-required": s.required,
			"aria-autocomplete": "none",
			dir: s.dir,
			"data-state": s.open ? "open" : "closed",
			disabled: c,
			"data-disabled": c ? "" : void 0,
			"data-placeholder": Z(s.value) ? "" : void 0,
			...i,
			ref: l,
			onClick: v(i.onClick, (e) => {
				e.currentTarget.focus(), d.current !== "mouse" && g(e);
			}),
			onPointerDown: v(i.onPointerDown, (e) => {
				d.current = e.pointerType;
				let t = e.target;
				t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), e.button === 0 && e.ctrlKey === !1 && e.pointerType === "mouse" && (g(e), e.preventDefault());
			}),
			onKeyDown: v(i.onKeyDown, (e) => {
				let t = f.current !== "";
				!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && p(e.key), !(t && e.key === " ") && ve.includes(e.key) && (g(), e.preventDefault());
			})
		})
	});
}, "SelectTrigger")), Ae = "SelectValue", je = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, className: r, style: i, children: a, placeholder: o = "", ...s } = e, c = K(Ae, n), { onValueNodeHasChildrenChange: l } = c, u = a !== void 0, d = h(t, c.onValueNodeChange);
	P(() => {
		l(u);
	}, [l, u]);
	let f = Z(c.value);
	return /* @__PURE__ */ (0, B.jsx)(C.span, {
		...s,
		asChild: !f && s.asChild,
		ref: d,
		style: { pointerEvents: "none" },
		children: /* @__PURE__ */ (0, B.jsx)(R.Fragment, { children: f ? o : a }, f ? "placeholder" : "value")
	});
}, "SelectValue")), Me = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, children: r, ...i } = e;
	return /* @__PURE__ */ (0, B.jsx)(C.span, {
		"aria-hidden": !0,
		...i,
		ref: t,
		children: r || "▼"
	});
}, "SelectIcon")), [Ne, Pe] = G("SelectPortal", { forceMount: void 0 }), Fe = /* @__PURE__ */ V((e) => {
	let { __scopeSelect: t, forceMount: n, ...r } = e;
	return /* @__PURE__ */ (0, B.jsx)(Ne, {
		scope: e.__scopeSelect,
		forceMount: n,
		children: /* @__PURE__ */ (0, B.jsx)(k, {
			asChild: !0,
			...r
		})
	});
}, "SelectPortal"), q = "SelectContent", Ie = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let n = Pe(q, e.__scopeSelect), { forceMount: r = n.forceMount, ...i } = e, a = K(q, e.__scopeSelect), [o, s] = R.useState();
	return P(() => {
		s(new DocumentFragment());
	}, []), /* @__PURE__ */ (0, B.jsx)(g, {
		present: r || a.open,
		children: ({ present: e }) => e ? /* @__PURE__ */ (0, B.jsx)(Be, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, B.jsx)(Le, {
			...i,
			fragment: o
		})
	});
}, "SelectContent")), Le = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, children: r, fragment: i } = e;
	return i ? de.createPortal(/* @__PURE__ */ (0, B.jsx)(Re, {
		scope: n,
		children: /* @__PURE__ */ (0, B.jsx)(U.Slot, {
			scope: n,
			children: /* @__PURE__ */ (0, B.jsx)("div", {
				ref: t,
				children: r
			})
		})
	}), i) : null;
}, "SelectContentFragment")), J = 10, [Re, Y] = G(q), ze = f("SelectContent.RemoveScroll"), Be = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, n) {
	let { __scopeSelect: r } = e, { position: i = "item-aligned", onCloseAutoFocus: a, onEscapeKeyDown: o, onPointerDownOutside: s, side: c, sideOffset: l, align: u, alignOffset: d, arrowPadding: f, collisionBoundary: p, collisionPadding: m, sticky: g, hideWhenDetached: _, avoidCollisions: y, ...x } = e, S = K(q, r), [C, w] = R.useState(null), [T, te] = R.useState(null), E = h(n, w), [D, O] = R.useState(null), [k, ne] = R.useState(null), A = W(r), [j, M] = R.useState(!1), N = R.useRef(!1);
	R.useEffect(() => {
		if (C) return t(C);
	}, [C]), ie();
	let P = R.useCallback((e) => {
		let [t, ...n] = A().map((e) => e.ref.current), [r] = n.slice(-1), i = document.activeElement;
		for (let n of e) if (n === i || (n?.scrollIntoView({ block: "nearest" }), n === t && T && (T.scrollTop = 0), n === r && T && (T.scrollTop = T.scrollHeight), n?.focus(), document.activeElement !== i)) return;
	}, [A, T]), F = R.useCallback(() => P([D, C]), [
		P,
		D,
		C
	]);
	R.useEffect(() => {
		j && F();
	}, [j, F]);
	let { onOpenChange: I, triggerPointerDownPosRef: L } = S;
	R.useEffect(() => {
		if (C) {
			let e = {
				x: 0,
				y: 0
			}, t = /* @__PURE__ */ V((t) => {
				e = {
					x: Math.abs(Math.round(t.pageX) - (L.current?.x ?? 0)),
					y: Math.abs(Math.round(t.pageY) - (L.current?.y ?? 0))
				};
			}, "handlePointerMove"), n = /* @__PURE__ */ V((n) => {
				e.x <= 10 && e.y <= 10 ? n.preventDefault() : n.composedPath().includes(C) || I(!1), document.removeEventListener("pointermove", t), L.current = null;
			}, "handlePointerUp");
			return L.current !== null && (document.addEventListener("pointermove", t), document.addEventListener("pointerup", n, {
				capture: !0,
				once: !0
			})), () => {
				document.removeEventListener("pointermove", t), document.removeEventListener("pointerup", n, { capture: !0 });
			};
		}
	}, [
		C,
		I,
		L
	]), R.useEffect(() => {
		let e = /* @__PURE__ */ V(() => I(!1), "close");
		return window.addEventListener("blur", e), window.addEventListener("resize", e), () => {
			window.removeEventListener("blur", e), window.removeEventListener("resize", e);
		};
	}, [I]);
	let [ae, oe] = pt((e) => {
		let t = A().filter((e) => !e.disabled), n = mt(t, e, t.find((e) => e.ref.current === document.activeElement));
		n && setTimeout(() => n.ref.current?.focus());
	}), se = R.useCallback((e, t, n) => {
		let r = !N.current && !n;
		(S.value !== void 0 && S.value === t || r) && (O(e), r && (N.current = !0));
	}, [S.value]), ce = R.useCallback(() => C?.focus(), [C]), le = R.useCallback((e, t, n) => {
		let r = !N.current && !n;
		(S.value !== void 0 && S.value === t || r) && ne(e);
	}, [S.value]), ue = i === "popper" ? He : Ve, de = ue === He ? {
		side: c,
		sideOffset: l,
		align: u,
		alignOffset: d,
		arrowPadding: f,
		collisionBoundary: p,
		collisionPadding: m,
		sticky: g,
		hideWhenDetached: _,
		avoidCollisions: y
	} : {};
	return /* @__PURE__ */ (0, B.jsx)(Re, {
		scope: r,
		content: C,
		viewport: T,
		onViewportChange: te,
		itemRefCallback: se,
		selectedItem: D,
		onItemLeave: ce,
		itemTextRefCallback: le,
		focusSelectedItem: F,
		selectedItemText: k,
		position: i,
		isPositioned: j,
		searchRef: ae,
		children: /* @__PURE__ */ (0, B.jsx)(b, {
			as: ze,
			allowPinchZoom: !0,
			children: /* @__PURE__ */ (0, B.jsx)(re, {
				asChild: !0,
				trapped: S.open,
				onMountAutoFocus: (e) => {
					e.preventDefault();
				},
				onUnmountAutoFocus: v(a, (e) => {
					S.trigger?.focus({ preventScroll: !0 }), e.preventDefault();
				}),
				children: /* @__PURE__ */ (0, B.jsx)(ee, {
					asChild: !0,
					disableOutsidePointerEvents: !0,
					onEscapeKeyDown: o,
					onPointerDownOutside: s,
					onFocusOutside: (e) => e.preventDefault(),
					onDismiss: () => S.onOpenChange(!1),
					children: /* @__PURE__ */ (0, B.jsx)(ue, {
						role: "listbox",
						id: S.contentId,
						"data-state": S.open ? "open" : "closed",
						dir: S.dir,
						onContextMenu: (e) => e.preventDefault(),
						...x,
						...de,
						onPlaced: () => M(!0),
						ref: E,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none",
							...x.style
						},
						onKeyDown: v(x.onKeyDown, (e) => {
							let t = e.ctrlKey || e.altKey || e.metaKey;
							if (e.key === "Tab" && e.preventDefault(), !t && e.key.length === 1 && oe(e.key), [
								"ArrowUp",
								"ArrowDown",
								"Home",
								"End"
							].includes(e.key)) {
								let t = A().filter((e) => !e.disabled).map((e) => e.ref.current);
								if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
									let n = e.target, r = t.indexOf(n);
									t = t.slice(r + 1);
								}
								setTimeout(() => P(t)), e.preventDefault();
							}
						})
					})
				})
			})
		})
	});
}, "SelectContentImpl")), Ve = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, onPlaced: r, ...i } = e, a = K(q, n), o = Y(q, n), [s, c] = R.useState(null), [l, u] = R.useState(null), d = h(t, u), f = W(n), p = R.useRef(!1), m = R.useRef(!0), { viewport: g, selectedItem: _, selectedItemText: v, focusSelectedItem: y } = o, b = R.useCallback(() => {
		if (a.trigger && a.valueNode && s && l && g && _ && v) {
			let e = a.trigger.getBoundingClientRect(), t = l.getBoundingClientRect(), n = a.valueNode.getBoundingClientRect(), i = v.getBoundingClientRect();
			if (a.dir !== "rtl") {
				let r = i.left - t.left, a = n.left - r, o = e.left - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - J, d = z(a, [J, Math.max(J, u - l)]);
				s.style.minWidth = c + "px", s.style.left = d + "px";
			} else {
				let r = t.right - i.right, a = window.innerWidth - n.right - r, o = window.innerWidth - e.right - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - J, d = z(a, [J, Math.max(J, u - l)]);
				s.style.minWidth = c + "px", s.style.right = d + "px";
			}
			let o = f(), c = window.innerHeight - J * 2, u = g.scrollHeight, d = window.getComputedStyle(l), m = parseInt(d.borderTopWidth, 10), h = parseInt(d.paddingTop, 10), y = parseInt(d.borderBottomWidth, 10), b = parseInt(d.paddingBottom, 10), x = m + h + u + b + y, S = Math.min(_.offsetHeight * 5, x), C = window.getComputedStyle(g), w = parseInt(C.paddingTop, 10), ee = parseInt(C.paddingBottom, 10), T = e.top + e.height / 2 - J, te = c - T, E = _.offsetHeight / 2, D = _.offsetTop + E, O = m + h + D, k = x - O;
			if (O <= T) {
				let e = o.length > 0 && _ === o[o.length - 1].ref.current;
				s.style.bottom = "0px";
				let t = l.clientHeight - g.offsetTop - g.offsetHeight, n = O + Math.max(te, E + (e ? ee : 0) + t + y);
				s.style.height = n + "px";
			} else {
				let e = o.length > 0 && _ === o[0].ref.current;
				s.style.top = "0px";
				let t = Math.max(T, m + g.offsetTop + (e ? w : 0) + E) + k;
				s.style.height = t + "px", g.scrollTop = O - T + g.offsetTop;
			}
			s.style.margin = `${J}px 0`, s.style.minHeight = S + "px", s.style.maxHeight = c + "px", r?.(), requestAnimationFrame(() => p.current = !0);
		}
	}, [
		f,
		a.trigger,
		a.valueNode,
		s,
		l,
		g,
		_,
		v,
		a.dir,
		r
	]);
	P(() => b(), [b]);
	let [x, S] = R.useState();
	return P(() => {
		l && S(window.getComputedStyle(l).zIndex);
	}, [l]), /* @__PURE__ */ (0, B.jsx)(Ue, {
		scope: n,
		contentWrapper: s,
		shouldExpandOnScrollRef: p,
		onScrollButtonChange: R.useCallback((e) => {
			e && m.current === !0 && (b(), y?.(), m.current = !1);
		}, [b, y]),
		children: /* @__PURE__ */ (0, B.jsx)("div", {
			ref: c,
			style: {
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: x
			},
			children: /* @__PURE__ */ (0, B.jsx)(C.div, {
				...i,
				ref: d,
				style: {
					boxSizing: "border-box",
					maxHeight: "100%",
					...i.style
				}
			})
		})
	});
}, "SelectItemAlignedPosition")), He = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, align: r = "start", collisionPadding: i = J, ...a } = e, s = Se(n);
	return /* @__PURE__ */ (0, B.jsx)(o, {
		...s,
		...a,
		ref: t,
		align: r,
		collisionPadding: i,
		style: {
			boxSizing: "border-box",
			...a.style,
			"--radix-select-content-transform-origin": "var(--radix-popper-transform-origin)",
			"--radix-select-content-available-width": "var(--radix-popper-available-width)",
			"--radix-select-content-available-height": "var(--radix-popper-available-height)",
			"--radix-select-trigger-width": "var(--radix-popper-anchor-width)",
			"--radix-select-trigger-height": "var(--radix-popper-anchor-height)"
		}
	});
}, "SelectPopperPosition")), [Ue, We] = G(q, {}), Ge = "SelectViewport", Ke = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, nonce: r, ...i } = e, a = Y(Ge, n), o = We(Ge, n), s = h(t, a.onViewportChange), c = R.useRef(0);
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)("style", {
		dangerouslySetInnerHTML: { __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}" },
		nonce: r
	}), /* @__PURE__ */ (0, B.jsx)(U.Slot, {
		scope: n,
		children: /* @__PURE__ */ (0, B.jsx)(C.div, {
			"data-radix-select-viewport": "",
			role: "presentation",
			...i,
			ref: s,
			style: {
				position: "relative",
				flex: 1,
				overflow: "hidden auto",
				...i.style
			},
			onScroll: v(i.onScroll, (e) => {
				let t = e.currentTarget, { contentWrapper: n, shouldExpandOnScrollRef: r } = o;
				if (r?.current && n) {
					let e = Math.abs(c.current - t.scrollTop);
					if (e > 0) {
						let r = window.innerHeight - J * 2, i = parseFloat(n.style.minHeight), a = parseFloat(n.style.height), o = Math.max(i, a);
						if (o < r) {
							let i = o + e, a = Math.min(r, i), s = i - a;
							n.style.height = a + "px", n.style.bottom === "0px" && (t.scrollTop = s > 0 ? s : 0, n.style.justifyContent = "flex-end");
						}
					}
				}
				c.current = t.scrollTop;
			})
		})
	})] });
}, "SelectViewport")), [qe, Je] = G("SelectGroup"), Ye = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, ...r } = e, i = N();
	return /* @__PURE__ */ (0, B.jsx)(qe, {
		scope: n,
		id: i,
		children: /* @__PURE__ */ (0, B.jsx)(C.div, {
			role: "group",
			"aria-labelledby": i,
			...r,
			ref: t
		})
	});
}, "SelectGroup")), Xe = "SelectLabel", Ze = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, ...r } = e, i = Je(Xe, n);
	return /* @__PURE__ */ (0, B.jsx)(C.div, {
		id: i.id,
		...r,
		ref: t
	});
}, "SelectLabel")), Qe = "SelectItem", [$e, et] = G(Qe), tt = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, value: r, disabled: i = !1, textValue: a, ...o } = e, s = K(Qe, n), c = Y(Qe, n), l = s.value === r, [u, d] = R.useState(a ?? ""), [f, p] = R.useState(!1), g = h(t, m((e) => c.itemRefCallback?.(e, r, i))), _ = N(), y = R.useRef("touch"), b = /* @__PURE__ */ V(() => {
		i || (s.onValueChange(r), s.onOpenChange(!1));
	}, "handleSelect");
	return /* @__PURE__ */ (0, B.jsx)($e, {
		scope: n,
		value: r,
		disabled: i,
		textId: _,
		isSelected: l,
		onItemTextChange: R.useCallback((e) => {
			d((t) => t || (e?.textContent ?? "").trim());
		}, []),
		children: /* @__PURE__ */ (0, B.jsx)(U.ItemSlot, {
			scope: n,
			value: r,
			disabled: i,
			textValue: u,
			children: /* @__PURE__ */ (0, B.jsx)(C.div, {
				role: "option",
				"aria-labelledby": _,
				"data-highlighted": f ? "" : void 0,
				"aria-selected": l && f,
				"data-state": l ? "checked" : "unchecked",
				"aria-disabled": i || void 0,
				"data-disabled": i ? "" : void 0,
				tabIndex: i ? void 0 : -1,
				...o,
				ref: g,
				onFocus: v(o.onFocus, () => p(!0)),
				onBlur: v(o.onBlur, () => p(!1)),
				onClick: v(o.onClick, () => {
					y.current !== "mouse" && b();
				}),
				onPointerUp: v(o.onPointerUp, () => {
					y.current === "mouse" && b();
				}),
				onPointerDown: v(o.onPointerDown, (e) => {
					y.current = e.pointerType;
				}),
				onPointerMove: v(o.onPointerMove, (e) => {
					y.current = e.pointerType, i ? c.onItemLeave?.() : y.current === "mouse" && e.currentTarget.focus({ preventScroll: !0 });
				}),
				onPointerLeave: v(o.onPointerLeave, (e) => {
					e.currentTarget === document.activeElement && c.onItemLeave?.();
				}),
				onKeyDown: v(o.onKeyDown, (e) => {
					i || e.target !== e.currentTarget || c.searchRef?.current !== "" && e.key === " " || (ye.includes(e.key) && b(), e.key === " " && e.preventDefault());
				})
			})
		})
	});
}, "SelectItem")), X = "SelectItemText", nt = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, className: r, style: i, ...a } = e, o = K(X, n), s = Y(X, n), c = et(X, n), l = Te(X, n), [u, d] = R.useState(null), f = m((e) => s.itemTextRefCallback?.(e, c.value, c.disabled)), p = h(t, d, c.onItemTextChange, f), g = u?.textContent, _ = R.useMemo(() => /* @__PURE__ */ (0, B.jsx)("option", {
		value: c.value,
		disabled: c.disabled,
		children: g
	}, c.value), [
		c.disabled,
		c.value,
		g
	]), { onNativeOptionAdd: v, onNativeOptionRemove: y } = l;
	return P(() => (v(_), () => y(_)), [
		v,
		y,
		_
	]), /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [/* @__PURE__ */ (0, B.jsx)(C.span, {
		id: c.textId,
		...a,
		ref: p
	}), c.isSelected && o.valueNode && !o.valueNodeHasChildren && !Z(o.value) ? de.createPortal(a.children, o.valueNode) : null] });
}, "SelectItemText")), rt = "SelectItemIndicator", it = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, ...r } = e;
	return et(rt, n).isSelected ? /* @__PURE__ */ (0, B.jsx)(C.span, {
		"aria-hidden": !0,
		...r,
		ref: t
	}) : null;
}, "SelectItemIndicator")), at = "SelectScrollUpButton", ot = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let n = Y(at, e.__scopeSelect), r = We(at, e.__scopeSelect), [i, a] = R.useState(!1), o = h(t, r.onScrollButtonChange);
	return P(() => {
		if (n.viewport && n.isPositioned) {
			let e = function() {
				let e = t.scrollTop > 0;
				a(e);
			};
			V(e, "handleScroll");
			let t = n.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [n.viewport, n.isPositioned]), i ? /* @__PURE__ */ (0, B.jsx)(lt, {
		...e,
		ref: o,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = n;
			e && t && (e.scrollTop -= t.offsetHeight);
		}
	}) : null;
}, "SelectScrollUpButton")), st = "SelectScrollDownButton", ct = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let n = Y(st, e.__scopeSelect), r = We(st, e.__scopeSelect), [i, a] = R.useState(!1), o = h(t, r.onScrollButtonChange);
	return P(() => {
		if (n.viewport && n.isPositioned) {
			let e = function() {
				let e = t.scrollHeight - t.clientHeight, n = Math.ceil(t.scrollTop) < e;
				a(n);
			};
			V(e, "handleScroll");
			let t = n.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [n.viewport, n.isPositioned]), i ? /* @__PURE__ */ (0, B.jsx)(lt, {
		...e,
		ref: o,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = n;
			e && t && (e.scrollTop += t.offsetHeight);
		}
	}) : null;
}, "SelectScrollDownButton")), lt = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function(e, t) {
	let { __scopeSelect: n, onAutoScroll: r, ...i } = e, a = Y("SelectScrollButton", n), o = R.useRef(null), s = W(n), c = R.useCallback(() => {
		o.current !== null && (window.clearInterval(o.current), o.current = null);
	}, []);
	return R.useEffect(() => () => c(), [c]), P(() => {
		s().find((e) => e.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
	}, [s]), /* @__PURE__ */ (0, B.jsx)(C.div, {
		"aria-hidden": !0,
		...i,
		ref: t,
		style: {
			flexShrink: 0,
			...i.style
		},
		onPointerDown: v(i.onPointerDown, () => {
			o.current === null && (o.current = window.setInterval(r, 50));
		}),
		onPointerMove: v(i.onPointerMove, () => {
			a.onItemLeave?.(), o.current === null && (o.current = window.setInterval(r, 50));
		}),
		onPointerLeave: v(i.onPointerLeave, () => {
			c();
		})
	});
}, "SelectScrollButtonImpl")), ut = "SelectBubbleInput", dt = /* @__PURE__ */ R.forwardRef(/* @__PURE__ */ V(function({ __scopeSelect: e, ...t }, n) {
	let r = K(ut, e), { value: i, onValueChange: a, required: o, disabled: s, name: c, autoComplete: l, form: u } = r, { nativeOptions: d, nativeSelectKey: f } = r, p = R.useRef(null), m = h(n, p), g = i ?? "", _ = me(g), v = Array.from(d).some((e) => (e.props.value ?? "") === "");
	return R.useEffect(() => {
		let e = p.current;
		if (!e) return;
		let t = window.HTMLSelectElement.prototype, n = Object.getOwnPropertyDescriptor(t, "value").set;
		if (_ !== g && n) {
			let t = new Event("change", { bubbles: !0 });
			n.call(e, g), e.dispatchEvent(t);
		}
	}, [_, g]), /* @__PURE__ */ (0, B.jsxs)(C.select, {
		"aria-hidden": !0,
		required: o,
		tabIndex: -1,
		name: c,
		autoComplete: l,
		disabled: s,
		form: u,
		onChange: (e) => a(e.target.value),
		...t,
		style: {
			...D,
			...t.style
		},
		ref: m,
		defaultValue: g,
		children: [Z(i) && !v ? /* @__PURE__ */ (0, B.jsx)("option", { value: "" }) : null, Array.from(d)]
	}, f);
}, "SelectBubbleInput"));
function ft(e) {
	return typeof e == "function";
}
V(ft, "isFunction");
function Z(e) {
	return e === "" || e === void 0;
}
V(Z, "shouldShowPlaceholder");
function pt(e) {
	let t = m(e), n = R.useRef(""), r = R.useRef(0), i = R.useCallback((e) => {
		let i = n.current + e;
		t(i), (/* @__PURE__ */ V((function e(t) {
			n.current = t, window.clearTimeout(r.current), t !== "" && (r.current = window.setTimeout(() => e(""), 1e3));
		}), "updateSearch"))(i);
	}, [t]), a = R.useCallback(() => {
		n.current = "", window.clearTimeout(r.current);
	}, []);
	return R.useEffect(() => () => window.clearTimeout(r.current), []), [
		n,
		i,
		a
	];
}
V(pt, "useTypeaheadSearch");
function mt(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = ht(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.textValue.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
V(mt, "findNextItem");
function ht(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
V(ht, "wrapArray");
var gt = s("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]), _t = s("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), vt = s("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), yt = "Ask MapSVG", bt = 160;
function xt(e) {
	e.style.height = "auto", e.style.height = `${Math.min(e.scrollHeight, bt)}px`, e.style.overflowY = e.scrollHeight > bt ? "auto" : "hidden";
}
function St({ value: e = "", placeholder: t = yt, disabled: n = !1, error: r, attachments: i, hasAttachments: a = !1, attachmentMenu: o, onChange: s, onSubmit: d }) {
	let f = (0, R.useRef)(null), p = (0, R.useRef)(null);
	(0, R.useLayoutEffect)(() => {
		p.current && xt(p.current);
	}, [e]), (0, R.useLayoutEffect)(() => {
		let e = f.current, t = e?.closest("[data-ai-chat-overlay]");
		if (!e || !(t instanceof HTMLElement)) return;
		let n = () => t.style.setProperty("--ai-chat-composer-height", `${e.offsetHeight}px`), r = new ResizeObserver(n);
		return r.observe(e), n(), () => {
			r.disconnect(), t.style.removeProperty("--ai-chat-composer-height");
		};
	}, []);
	let m = !n && (!!e.trim() || a), h = (e) => {
		e?.preventDefault(), m && d?.();
	}, g = (e) => {
		e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && !n && (e.preventDefault(), h());
	}, _ = /* @__PURE__ */ (0, B.jsx)(l, {
		type: "button",
		variant: "ghost",
		size: "icon",
		className: "size-9 rounded-full p-0",
		disabled: n || !o,
		"aria-label": "Add attachment",
		children: /* @__PURE__ */ (0, B.jsx)(oe, { className: "size-5" })
	});
	return /* @__PURE__ */ (0, B.jsxs)("form", {
		ref: f,
		"data-slot": "chat-composer",
		className: "pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto w-full max-w-[816px] px-6 pt-2 pb-3",
		onSubmit: h,
		children: [
			r ? /* @__PURE__ */ (0, B.jsx)("div", {
				className: "pointer-events-auto mb-2 rounded-xl border border-destructive/30 bg-background px-3 py-2 text-sm text-destructive shadow-sm",
				children: r
			}) : null,
			i ? /* @__PURE__ */ (0, B.jsx)("div", {
				className: "pointer-events-auto mb-2 px-1",
				children: i
			}) : null,
			/* @__PURE__ */ (0, B.jsxs)(ue, {
				className: "pointer-events-auto items-end rounded-3xl border-[0.5px] border-black/10 bg-background p-[5.5px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] has-[[data-slot=input-group-control]:focus-visible]:border-black/15 has-[[data-slot=input-group-control]:focus-visible]:ring-0 dark:border-white/15 dark:bg-background dark:has-[[data-slot=input-group-control]:focus-visible]:border-white/25",
				children: [
					/* @__PURE__ */ (0, B.jsx)(ce, {
						align: "inline-start",
						className: "py-0 pl-0 has-[>button]:ml-0",
						children: o ? /* @__PURE__ */ (0, B.jsxs)(T, { children: [/* @__PURE__ */ (0, B.jsx)(u, {
							asChild: !0,
							children: _
						}), /* @__PURE__ */ (0, B.jsx)(c, {
							side: "top",
							align: "start",
							className: "min-w-56 rounded-xl p-1.5",
							children: o
						})] }) : _
					}),
					/* @__PURE__ */ (0, B.jsx)(le, {
						ref: p,
						rows: 1,
						placeholder: t,
						value: e,
						disabled: n,
						className: "min-h-9 max-h-40 min-w-0 border-none px-2 py-2 text-sm leading-5 shadow-none ring-0 focus-visible:ring-0",
						onChange: (e) => s?.(e.target.value),
						onInput: (e) => xt(e.currentTarget),
						onKeyDown: g
					}),
					/* @__PURE__ */ (0, B.jsx)(ce, {
						align: "inline-end",
						className: "mr-0 py-0 pr-0 has-[>button]:mr-0",
						children: /* @__PURE__ */ (0, B.jsxs)(l, {
							type: "submit",
							variant: "default",
							size: "icon",
							className: "size-9 rounded-full p-0",
							disabled: !m,
							children: [/* @__PURE__ */ (0, B.jsx)(_t, { className: "size-5" }), /* @__PURE__ */ (0, B.jsx)("span", {
								className: "sr-only",
								children: "Send"
							})]
						})
					})
				]
			})
		]
	});
}
//#endregion
//#region src/lib/premium-features.ts
var Q = {
	gallery: {
		title: "Gallery",
		summary: "Show image galleries in your map details and popovers.",
		description: "Present record images as thumbnails, sliders, or a full-size lightbox.",
		benefits: [
			"Choose gallery layouts and styles.",
			"Use image fields in Details and Popover templates.",
			"Open full-size images in a lightbox."
		]
	},
	data_source_posts: {
		title: "WordPress data sources",
		summary: "Connect WordPress posts and custom post types to your maps.",
		description: "Use posts, pages, WooCommerce products, and other post types as a map data source.",
		benefits: [
			"Connect existing WordPress content.",
			"Use post metadata and taxonomy fields.",
			"Keep map records linked to WordPress posts."
		]
	},
	ai_assistant: {
		title: "AI Assistant",
		summary: "Create and edit maps by describing what you need.",
		description: "Turn your ideas into a map through a conversation. Ask MapSVG to create a map, change the current draft, or explain how a feature works.",
		benefits: [
			"Describe changes to your map's appearance, layout, and content in your own words.",
			"Get help with settings while you work on your map.",
			"Review changes in the preview and publish when you are ready."
		]
	},
	directory: {
		title: "Directory",
		summary: "Give visitors a list to browse alongside your map.",
		description: "Help visitors discover places and regions in a directory connected to your map. Show useful information in each list item so they can find the right result.",
		benefits: [
			"Display map regions or your location records as a list.",
			"Connect list items to map highlights, popovers, and details.",
			"Organize results into categories for easier browsing."
		]
	},
	mobile_toolbar: {
		title: "Mobile Toolbar",
		summary: "Let mobile visitors switch between the map and list.",
		description: "Give your map and directory room on small screens. Visitors can switch views without losing their place in the map.",
		benefits: [
			"Add Map and List buttons to your mobile layout.",
			"Choose which containers appear in each view and which view opens first.",
			"Return to the map when a visitor selects a directory item."
		]
	},
	filters: {
		title: "Additional filters",
		summary: "Help visitors narrow results by category, status, or keywords.",
		description: "Make larger maps easier to explore with filters tailored to your data. Combine address search with choices and keyword search to help visitors find relevant results.",
		benefits: [
			"Add dropdowns, radio buttons, and checkbox groups.",
			"Search records by text as well as by address.",
			"Choose which data field each filter searches."
		]
	},
	javascript: {
		title: "JavaScript editor",
		summary: "Add custom behavior to map events and interactions.",
		description: "Extend your map with JavaScript when built-in settings do not cover your workflow. Write handlers for clicks, zoom changes, and other map events.",
		benefits: [
			"Run your own code when visitors interact with regions or markers.",
			"Connect map events to other parts of your website.",
			"Customize what happens after a template renders."
		]
	},
	css: {
		title: "CSS editor",
		summary: "Fine-tune the appearance of your map and its components.",
		description: "Match your map to your website with custom CSS. Adjust details beyond the visual settings, from spacing and typography to the appearance of individual components.",
		benefits: [
			"Add styles for the whole map or an individual template.",
			"Refine colors, spacing, typography, and responsive styling.",
			"Preview your styling changes while you edit."
		]
	},
	templates: {
		title: "Custom template editor",
		summary: "Choose exactly what visitors see in popovers and details.",
		description: "Design your own content with HTML and Handlebars templates. Use fields from your records to present each place or region in the format your website needs.",
		benefits: [
			"Build custom popovers, tooltips, details, and directory items.",
			"Show images, descriptions, links, and other record fields.",
			"Use conditions and lists to adapt the content to each record."
		]
	},
	csv: {
		title: "CSV and Google Sheets import",
		summary: "Bring many records onto your map without entering them one by one.",
		description: "Populate your collections from a CSV file or Google Sheet. Match source columns to your fields, then import new records or update existing ones.",
		benefits: [
			"Upload a CSV file or connect a published Google Sheet or remote CSV URL.",
			"Map columns to collection fields and match existing records by ID.",
			"Schedule recurring imports to keep remote data up to date."
		]
	},
	show_another_map: {
		title: "Show another map",
		summary: "Let visitors explore another map by clicking a region or marker.",
		description: "Build a path from an overview to more detailed maps. For example, let visitors click a country to explore its regions, then open a local map.",
		benefits: [
			"Choose the destination map from a record field.",
			"Display the next map in a selected container in your layout.",
			"Let visitors return to the previous map."
		]
	},
	clustering: {
		title: "Clustering",
		summary: "Keep maps readable when many markers overlap.",
		description: "Group nearby markers into clusters so visitors can understand a busy map at a glance. Individual locations become visible as they zoom in.",
		benefits: [
			"Replace overlapping markers with a cluster showing their count.",
			"Explore dense areas by zooming in to see individual locations.",
			"Customize cluster appearance to match your map."
		]
	}
};
function Ct(e) {
	return e === "mobileToolbar" ? "mobile_toolbar" : e === "directory" ? "directory" : null;
}
//#endregion
//#region src/components/PremiumFeaturePlaceholder.tsx
function $({ className: e }) {
	return /* @__PURE__ */ (0, B.jsx)("span", {
		className: n("shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-normal text-muted-foreground", e),
		children: "Premium"
	});
}
function wt({ info: e, footerStart: t, onUpgrade: n }) {
	return /* @__PURE__ */ (0, B.jsxs)(B.Fragment, { children: [
		/* @__PURE__ */ (0, B.jsxs)(j, { children: [
			/* @__PURE__ */ (0, B.jsx)("div", { children: /* @__PURE__ */ (0, B.jsx)($, {}) }),
			/* @__PURE__ */ (0, B.jsx)(O, { children: e.title }),
			/* @__PURE__ */ (0, B.jsx)(y, { children: e.description })
		] }),
		e.benefits.length ? /* @__PURE__ */ (0, B.jsx)("ul", {
			className: "space-y-2 text-sm",
			children: e.benefits.map((e) => /* @__PURE__ */ (0, B.jsxs)("li", {
				className: "flex items-start gap-2",
				children: [/* @__PURE__ */ (0, B.jsx)(i, {
					className: "mt-0.5 size-4 shrink-0 text-muted-foreground",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, B.jsx)("span", { children: e })]
			}, e))
		}) : null,
		/* @__PURE__ */ (0, B.jsxs)(S, { children: [t, /* @__PURE__ */ (0, B.jsx)(E, {
			asChild: !0,
			children: /* @__PURE__ */ (0, B.jsxs)(l, {
				size: "sm",
				onClick: () => {
					n?.(), L();
				},
				children: ["Upgrade ", /* @__PURE__ */ (0, B.jsx)(gt, {})]
			})
		})] })
	] });
}
function Tt({ info: e }) {
	let t = (0, R.useRef)(!1);
	return /* @__PURE__ */ (0, B.jsx)(F, {
		className: "max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md",
		onCloseAutoFocus: (e) => {
			t.current && e.preventDefault();
		},
		children: /* @__PURE__ */ (0, B.jsx)(wt, {
			info: e,
			onUpgrade: () => {
				t.current = !0;
			}
		})
	});
}
function Et({ feature: e, onBack: t, onUpgrade: n }) {
	return /* @__PURE__ */ (0, B.jsx)(wt, {
		info: Q[e],
		onUpgrade: n,
		footerStart: t ? /* @__PURE__ */ (0, B.jsx)(l, {
			size: "sm",
			variant: "outline",
			onClick: t,
			children: "Back"
		}) : void 0
	});
}
function Dt({ feature: e, open: t, onOpenChange: n }) {
	return /* @__PURE__ */ (0, B.jsx)(_, {
		open: t,
		onOpenChange: n,
		children: /* @__PURE__ */ (0, B.jsx)(Tt, { info: Q[e] })
	});
}
function Ot({ feature: e, title: t, description: r, disabledInputPlaceholder: i, compact: a = !1, className: o }) {
	let s = e ? Q[e] : {
		title: t ?? "Premium feature",
		summary: r ?? "Explore more ways to customize your map.",
		description: r ?? "Explore more ways to customize your map.",
		benefits: []
	};
	return /* @__PURE__ */ (0, B.jsxs)("div", {
		className: n("relative flex min-h-0 flex-col", !a && "h-full", o),
		"data-premium-feature": !0,
		"data-ai-chat-overlay": i ? "" : void 0,
		children: [/* @__PURE__ */ (0, B.jsx)("div", {
			className: n("flex min-h-0 items-center justify-center p-3", !a && "flex-1 overflow-auto"),
			children: /* @__PURE__ */ (0, B.jsxs)("div", {
				className: "max-w-xs space-y-3 text-center",
				children: [
					/* @__PURE__ */ (0, B.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-2 text-xs font-medium",
						children: [/* @__PURE__ */ (0, B.jsx)("span", { children: s.title }), /* @__PURE__ */ (0, B.jsx)($, {})]
					}),
					/* @__PURE__ */ (0, B.jsx)("p", {
						className: "text-xs leading-relaxed text-muted-foreground",
						children: s.summary
					}),
					/* @__PURE__ */ (0, B.jsxs)(_, { children: [/* @__PURE__ */ (0, B.jsx)(w, {
						asChild: !0,
						children: /* @__PURE__ */ (0, B.jsx)(l, {
							size: "xs",
							variant: "outline",
							children: "Learn more"
						})
					}), /* @__PURE__ */ (0, B.jsx)(Tt, { info: s })] })
				]
			})
		}), i ? /* @__PURE__ */ (0, B.jsx)(St, {
			placeholder: i,
			disabled: !0
		}) : null]
	});
}
function kt({ feature: e, compact: t = !1 }) {
	return /* @__PURE__ */ (0, B.jsx)(Ot, {
		feature: e,
		compact: t
	});
}
function At({ feature: e }) {
	return /* @__PURE__ */ (0, B.jsxs)(_, { children: [/* @__PURE__ */ (0, B.jsx)(w, {
		asChild: !0,
		children: /* @__PURE__ */ (0, B.jsxs)("button", {
			type: "button",
			className: "flex w-full items-center justify-between gap-2 py-1 text-left text-xs text-muted-foreground hover:text-foreground",
			children: [/* @__PURE__ */ (0, B.jsx)("span", { children: Q[e].title }), /* @__PURE__ */ (0, B.jsx)($, {})]
		})
	}), /* @__PURE__ */ (0, B.jsx)(Tt, { info: Q[e] })] });
}
//#endregion
//#region src/components/ui/select.tsx
function jt({ ...e }) {
	return /* @__PURE__ */ (0, B.jsx)(De, {
		"data-slot": "select",
		...e
	});
}
function Mt({ ...e }) {
	return /* @__PURE__ */ (0, B.jsx)(Ye, {
		"data-slot": "select-group",
		...e
	});
}
function Nt({ ...e }) {
	return /* @__PURE__ */ (0, B.jsx)(je, {
		"data-slot": "select-value",
		...e
	});
}
function Pt({ className: e, size: t = "default", children: r, ...i }) {
	return /* @__PURE__ */ (0, B.jsxs)(ke, {
		"data-slot": "select-trigger",
		"data-size": t,
		className: n("flex w-fit items-center justify-between gap-1.5 rounded-[5px] border border-input bg-background px-2 py-1 text-xs whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-7 data-[size=sm]:h-6 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground", e),
		...i,
		children: [r, /* @__PURE__ */ (0, B.jsx)(Me, {
			asChild: !0,
			children: /* @__PURE__ */ (0, B.jsx)(se, { className: "size-3.5 opacity-50" })
		})]
	});
}
function Ft({ className: e, children: t, position: r = "item-aligned", align: i = "center", ...a }) {
	let o = p();
	return /* @__PURE__ */ (0, B.jsx)(Fe, {
		container: o,
		children: /* @__PURE__ */ (0, B.jsxs)(Ie, {
			"data-slot": "select-content",
			className: n("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", r === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", e),
			position: r,
			align: i,
			...a,
			children: [
				/* @__PURE__ */ (0, B.jsx)(Rt, {}),
				/* @__PURE__ */ (0, B.jsx)(Ke, {
					className: n("p-1", r === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"),
					children: t
				}),
				/* @__PURE__ */ (0, B.jsx)(zt, {})
			]
		})
	});
}
function It({ className: e, ...t }) {
	return /* @__PURE__ */ (0, B.jsx)(Ze, {
		"data-slot": "select-label",
		className: n("px-2 py-1.5 text-xs text-muted-foreground", e),
		...t
	});
}
function Lt({ className: e, children: t, ...r }) {
	return /* @__PURE__ */ (0, B.jsxs)(tt, {
		"data-slot": "select-item",
		className: n("relative flex w-full cursor-default items-center gap-1.5 rounded-[4px] py-1 pr-7 pl-2 text-xs outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
		...r,
		children: [/* @__PURE__ */ (0, B.jsx)("span", {
			"data-slot": "select-item-indicator",
			className: "absolute right-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ (0, B.jsx)(it, { children: /* @__PURE__ */ (0, B.jsx)(i, { className: "size-4" }) })
		}), /* @__PURE__ */ (0, B.jsx)(nt, { children: t })]
	});
}
function Rt({ className: e, ...t }) {
	return /* @__PURE__ */ (0, B.jsx)(ot, {
		"data-slot": "select-scroll-up-button",
		className: n("flex cursor-default items-center justify-center py-1", e),
		...t,
		children: /* @__PURE__ */ (0, B.jsx)(vt, { className: "size-4" })
	});
}
function zt({ className: e, ...t }) {
	return /* @__PURE__ */ (0, B.jsx)(ct, {
		"data-slot": "select-scroll-down-button",
		className: n("flex cursor-default items-center justify-center py-1", e),
		...t,
		children: /* @__PURE__ */ (0, B.jsx)(se, { className: "size-4" })
	});
}
//#endregion
export { vt as _, It as a, $ as c, Et as d, Dt as f, yt as g, Ct as h, Lt as i, At as l, Q as m, Ft as n, Pt as o, kt as p, Mt as r, Nt as s, jt as t, Ot as u, z as v, me as y };

//# sourceMappingURL=select-BgZn72BI.js.map