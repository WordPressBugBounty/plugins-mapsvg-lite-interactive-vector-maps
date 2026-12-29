import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { $i as t, Br as n, Ca as r, Fr as i, Gt as a, Ir as o, Jr as s, Lr as c, Nt as l, Pr as u, Rr as d, Sa as f, Ur as p, Vr as m, _a as h, _i as g, aa as _, ba as v, bi as y, ca as b, ci as x, cn as S, da as C, di as w, ea as ee, fa as T, ha as E, ia as D, in as O, la as k, ma as A, na as te, oa as j, pa as M, pi as N, qt as P, ra as ne, rn as F, sa as I, ta as re, tn as L, ua as R, ui as z, va as ie, vi as ae, xa as oe, yi as se, zr as ce } from "./admin-startup-_-9Ux1Go.js";
import { t as le } from "./chevron-down-Bxu8_VK0.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-use-previous@1.1.3_@types+react@19.2.17_react@19.2.8/node_modules/@radix-ui/react-use-previous/dist/index.mjs
var ue = /* @__PURE__ */ e(oe(), 1), B = /* @__PURE__ */ e(r(), 1), de = Object.defineProperty, fe = (e, t) => de(e, "name", {
	value: t,
	configurable: !0
});
function pe(e) {
	let t = B.useRef({
		value: e,
		previous: e
	});
	return B.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e]);
}
fe(pe, "usePrevious");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+number@1.1.3/node_modules/@radix-ui/number/dist/index.mjs
var me = Object.defineProperty, he = (e, t) => me(e, "name", {
	value: t,
	configurable: !0
});
function V(e, [t, n]) {
	return Math.min(n, Math.max(t, e));
}
he(V, "clamp");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-select@2.3.5_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react_f2fde808296672bcd424df003eb70e3e/node_modules/@radix-ui/react-select/dist/index.mjs
var H = ie(), ge = Object.defineProperty, U = (e, t) => ge(e, "name", {
	value: t,
	configurable: !0
}), _e = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], ve = [" ", "Enter"], W = "Select", [G, K, ye] = T(W), [q, be] = M(W, [ye, y]), xe = y(), [Se, J] = q(W), [Ce, we] = q(W);
function Te(e) {
	let { __scopeSelect: t, children: n, open: r, defaultOpen: i, onOpenChange: a, value: o, defaultValue: s, onValueChange: c, dir: l, name: u, autoComplete: d, disabled: f, required: p, form: m, internal_do_not_use_render: h } = e, _ = xe(t), [v, y] = B.useState(null), [b, x] = B.useState(null), [S, C] = B.useState(!1), w = j(l), [ee, T] = k({
		prop: r,
		defaultProp: i ?? !1,
		onChange: a,
		caller: W
	}), [E, D] = k({
		prop: o,
		defaultProp: s,
		onChange: c,
		caller: W
	}), O = B.useRef(null), A = B.useRef(E);
	B.useEffect(() => {
		let e = m ? v?.ownerDocument.getElementById(m) : v?.form;
		if (e instanceof HTMLFormElement) {
			let t = /* @__PURE__ */ U(() => D(A.current), "reset");
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [
		m,
		v,
		D
	]);
	let te = !v || !!m || !!v.closest("form"), [M, N] = B.useState(/* @__PURE__ */ new Set()), P = I(), ne = Array.from(M).map((e) => e.props.value).join(";"), F = B.useCallback((e) => {
		N((t) => new Set(t).add(e));
	}, []), re = B.useCallback((e) => {
		N((t) => {
			let n = new Set(t);
			return n.delete(e), n;
		});
	}, []), L = {
		required: p,
		trigger: v,
		onTriggerChange: y,
		valueNode: b,
		onValueNodeChange: x,
		valueNodeHasChildren: S,
		onValueNodeHasChildrenChange: C,
		contentId: P,
		value: E,
		onValueChange: D,
		open: ee,
		onOpenChange: T,
		dir: w,
		triggerPointerDownPosRef: O,
		disabled: f,
		name: u,
		autoComplete: d,
		form: m,
		nativeOptions: M,
		nativeSelectKey: ne,
		isFormControl: te
	};
	return /* @__PURE__ */ (0, H.jsx)(g, {
		..._,
		children: /* @__PURE__ */ (0, H.jsx)(Se, {
			scope: t,
			...L,
			children: /* @__PURE__ */ (0, H.jsx)(G.Provider, {
				scope: t,
				children: /* @__PURE__ */ (0, H.jsx)(Ce, {
					scope: t,
					onNativeOptionAdd: F,
					onNativeOptionRemove: re,
					children: ft(h) ? h(L) : n
				})
			})
		})
	});
}
U(Te, "SelectProvider");
var Ee = /* @__PURE__ */ U((e) => {
	let { __scopeSelect: t, children: n, ...r } = e;
	return /* @__PURE__ */ (0, H.jsx)(Te, {
		__scopeSelect: t,
		...r,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [n, e ? /* @__PURE__ */ (0, H.jsx)(dt, { __scopeSelect: t }) : null] })
	});
}, "Select"), De = "SelectTrigger", Oe = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, disabled: r = !1, ...i } = e, a = xe(n), o = J(De, n), s = o.disabled || r, c = v(t, o.onTriggerChange), l = K(n), u = B.useRef("touch"), [d, f, p] = pt((e) => {
		let t = l().filter((e) => !e.disabled), n = mt(t, e, t.find((e) => e.value === o.value));
		n !== void 0 && o.onValueChange(n.value);
	}), m = /* @__PURE__ */ U((e) => {
		s || (o.onOpenChange(!0), p()), e && (o.triggerPointerDownPosRef.current = {
			x: Math.round(e.pageX),
			y: Math.round(e.pageY)
		});
	}, "handleOpen");
	return /* @__PURE__ */ (0, H.jsx)(ae, {
		asChild: !0,
		...a,
		children: /* @__PURE__ */ (0, H.jsx)(E.button, {
			type: "button",
			role: "combobox",
			"aria-controls": o.open ? o.contentId : void 0,
			"aria-expanded": o.open,
			"aria-required": o.required,
			"aria-autocomplete": "none",
			dir: o.dir,
			"data-state": o.open ? "open" : "closed",
			disabled: s,
			"data-disabled": s ? "" : void 0,
			"data-placeholder": Q(o.value) ? "" : void 0,
			...i,
			ref: c,
			onClick: C(i.onClick, (e) => {
				e.currentTarget.focus(), u.current !== "mouse" && m(e);
			}),
			onPointerDown: C(i.onPointerDown, (e) => {
				u.current = e.pointerType;
				let t = e.target;
				t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), e.button === 0 && e.ctrlKey === !1 && e.pointerType === "mouse" && (m(e), e.preventDefault());
			}),
			onKeyDown: C(i.onKeyDown, (e) => {
				let t = d.current !== "";
				!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && f(e.key), !(t && e.key === " ") && _e.includes(e.key) && (m(), e.preventDefault());
			})
		})
	});
}, "SelectTrigger")), ke = "SelectValue", Ae = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, className: r, style: i, children: a, placeholder: o = "", ...s } = e, c = J(ke, n), { onValueNodeHasChildrenChange: l } = c, u = a !== void 0, d = v(t, c.onValueNodeChange);
	R(() => {
		l(u);
	}, [l, u]);
	let f = Q(c.value);
	return /* @__PURE__ */ (0, H.jsx)(E.span, {
		...s,
		asChild: !f && s.asChild,
		ref: d,
		style: { pointerEvents: "none" },
		children: /* @__PURE__ */ (0, H.jsx)(B.Fragment, { children: f ? o : a }, f ? "placeholder" : "value")
	});
}, "SelectValue")), je = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, children: r, ...i } = e;
	return /* @__PURE__ */ (0, H.jsx)(E.span, {
		"aria-hidden": !0,
		...i,
		ref: t,
		children: r || "▼"
	});
}, "SelectIcon")), [Me, Ne] = q("SelectPortal", { forceMount: void 0 }), Pe = /* @__PURE__ */ U((e) => {
	let { __scopeSelect: t, forceMount: n, ...r } = e;
	return /* @__PURE__ */ (0, H.jsx)(Me, {
		scope: e.__scopeSelect,
		forceMount: n,
		children: /* @__PURE__ */ (0, H.jsx)(te, {
			asChild: !0,
			...r
		})
	});
}, "SelectPortal"), Y = "SelectContent", Fe = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let n = Ne(Y, e.__scopeSelect), { forceMount: r = n.forceMount, ...i } = e, a = J(Y, e.__scopeSelect), [o, s] = B.useState();
	return R(() => {
		s(new DocumentFragment());
	}, []), /* @__PURE__ */ (0, H.jsx)(b, {
		present: r || a.open,
		children: ({ present: e }) => e ? /* @__PURE__ */ (0, H.jsx)(ze, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, H.jsx)(Ie, {
			...i,
			fragment: o
		})
	});
}, "SelectContent")), Ie = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, children: r, fragment: i } = e;
	return i ? ue.createPortal(/* @__PURE__ */ (0, H.jsx)(Le, {
		scope: n,
		children: /* @__PURE__ */ (0, H.jsx)(G.Slot, {
			scope: n,
			children: /* @__PURE__ */ (0, H.jsx)("div", {
				ref: t,
				children: r
			})
		})
	}), i) : null;
}, "SelectContentFragment")), X = 10, [Le, Z] = q(Y), Re = h("SelectContent.RemoveScroll"), ze = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, n) {
	let { __scopeSelect: r } = e, { position: i = "item-aligned", onCloseAutoFocus: a, onEscapeKeyDown: o, onPointerDownOutside: s, side: c, sideOffset: l, align: u, alignOffset: d, arrowPadding: f, collisionBoundary: p, collisionPadding: m, sticky: h, hideWhenDetached: g, avoidCollisions: _, ...y } = e, b = J(Y, r), [x, S] = B.useState(null), [w, T] = B.useState(null), E = v(n, S), [O, k] = B.useState(null), [A, te] = B.useState(null), j = K(r), [M, N] = B.useState(!1), P = B.useRef(!1);
	B.useEffect(() => {
		if (x) return t(x);
	}, [x]), re();
	let F = B.useCallback((e) => {
		let [t, ...n] = j().map((e) => e.ref.current), [r] = n.slice(-1), i = document.activeElement;
		for (let n of e) if (n === i || (n?.scrollIntoView({ block: "nearest" }), n === t && w && (w.scrollTop = 0), n === r && w && (w.scrollTop = w.scrollHeight), n?.focus(), document.activeElement !== i)) return;
	}, [j, w]), I = B.useCallback(() => F([O, x]), [
		F,
		O,
		x
	]);
	B.useEffect(() => {
		M && I();
	}, [M, I]);
	let { onOpenChange: L, triggerPointerDownPosRef: R } = b;
	B.useEffect(() => {
		if (x) {
			let e = {
				x: 0,
				y: 0
			}, t = /* @__PURE__ */ U((t) => {
				e = {
					x: Math.abs(Math.round(t.pageX) - (R.current?.x ?? 0)),
					y: Math.abs(Math.round(t.pageY) - (R.current?.y ?? 0))
				};
			}, "handlePointerMove"), n = /* @__PURE__ */ U((n) => {
				e.x <= 10 && e.y <= 10 ? n.preventDefault() : n.composedPath().includes(x) || L(!1), document.removeEventListener("pointermove", t), R.current = null;
			}, "handlePointerUp");
			return R.current !== null && (document.addEventListener("pointermove", t), document.addEventListener("pointerup", n, {
				capture: !0,
				once: !0
			})), () => {
				document.removeEventListener("pointermove", t), document.removeEventListener("pointerup", n, { capture: !0 });
			};
		}
	}, [
		x,
		L,
		R
	]), B.useEffect(() => {
		let e = /* @__PURE__ */ U(() => L(!1), "close");
		return window.addEventListener("blur", e), window.addEventListener("resize", e), () => {
			window.removeEventListener("blur", e), window.removeEventListener("resize", e);
		};
	}, [L]);
	let [z, ie] = pt((e) => {
		let t = j().filter((e) => !e.disabled), n = mt(t, e, t.find((e) => e.ref.current === document.activeElement));
		n && setTimeout(() => n.ref.current?.focus());
	}), ae = B.useCallback((e, t, n) => {
		let r = !P.current && !n;
		(b.value !== void 0 && b.value === t || r) && (k(e), r && (P.current = !0));
	}, [b.value]), oe = B.useCallback(() => x?.focus(), [x]), se = B.useCallback((e, t, n) => {
		let r = !P.current && !n;
		(b.value !== void 0 && b.value === t || r) && te(e);
	}, [b.value]), ce = i === "popper" ? Ve : Be, le = ce === Ve ? {
		side: c,
		sideOffset: l,
		align: u,
		alignOffset: d,
		arrowPadding: f,
		collisionBoundary: p,
		collisionPadding: m,
		sticky: h,
		hideWhenDetached: g,
		avoidCollisions: _
	} : {};
	return /* @__PURE__ */ (0, H.jsx)(Le, {
		scope: r,
		content: x,
		viewport: w,
		onViewportChange: T,
		itemRefCallback: ae,
		selectedItem: O,
		onItemLeave: oe,
		itemTextRefCallback: se,
		focusSelectedItem: I,
		selectedItemText: A,
		position: i,
		isPositioned: M,
		searchRef: z,
		children: /* @__PURE__ */ (0, H.jsx)(ee, {
			as: Re,
			allowPinchZoom: !0,
			children: /* @__PURE__ */ (0, H.jsx)(ne, {
				asChild: !0,
				trapped: b.open,
				onMountAutoFocus: (e) => {
					e.preventDefault();
				},
				onUnmountAutoFocus: C(a, (e) => {
					b.trigger?.focus({ preventScroll: !0 }), e.preventDefault();
				}),
				children: /* @__PURE__ */ (0, H.jsx)(D, {
					asChild: !0,
					disableOutsidePointerEvents: !0,
					onEscapeKeyDown: o,
					onPointerDownOutside: s,
					onFocusOutside: (e) => e.preventDefault(),
					onDismiss: () => b.onOpenChange(!1),
					children: /* @__PURE__ */ (0, H.jsx)(ce, {
						role: "listbox",
						id: b.contentId,
						"data-state": b.open ? "open" : "closed",
						dir: b.dir,
						onContextMenu: (e) => e.preventDefault(),
						...y,
						...le,
						onPlaced: () => N(!0),
						ref: E,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none",
							...y.style
						},
						onKeyDown: C(y.onKeyDown, (e) => {
							let t = e.ctrlKey || e.altKey || e.metaKey;
							if (e.key === "Tab" && e.preventDefault(), !t && e.key.length === 1 && ie(e.key), [
								"ArrowUp",
								"ArrowDown",
								"Home",
								"End"
							].includes(e.key)) {
								let t = j().filter((e) => !e.disabled).map((e) => e.ref.current);
								if (["ArrowUp", "End"].includes(e.key) && (t = t.slice().reverse()), ["ArrowUp", "ArrowDown"].includes(e.key)) {
									let n = e.target, r = t.indexOf(n);
									t = t.slice(r + 1);
								}
								setTimeout(() => F(t)), e.preventDefault();
							}
						})
					})
				})
			})
		})
	});
}, "SelectContentImpl")), Be = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, onPlaced: r, ...i } = e, a = J(Y, n), o = Z(Y, n), [s, c] = B.useState(null), [l, u] = B.useState(null), d = v(t, u), f = K(n), p = B.useRef(!1), m = B.useRef(!0), { viewport: h, selectedItem: g, selectedItemText: _, focusSelectedItem: y } = o, b = B.useCallback(() => {
		if (a.trigger && a.valueNode && s && l && h && g && _) {
			let e = a.trigger.getBoundingClientRect(), t = l.getBoundingClientRect(), n = a.valueNode.getBoundingClientRect(), i = _.getBoundingClientRect();
			if (a.dir !== "rtl") {
				let r = i.left - t.left, a = n.left - r, o = e.left - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - X, d = V(a, [X, Math.max(X, u - l)]);
				s.style.minWidth = c + "px", s.style.left = d + "px";
			} else {
				let r = t.right - i.right, a = window.innerWidth - n.right - r, o = window.innerWidth - e.right - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - X, d = V(a, [X, Math.max(X, u - l)]);
				s.style.minWidth = c + "px", s.style.right = d + "px";
			}
			let o = f(), c = window.innerHeight - X * 2, u = h.scrollHeight, d = window.getComputedStyle(l), m = parseInt(d.borderTopWidth, 10), v = parseInt(d.paddingTop, 10), y = parseInt(d.borderBottomWidth, 10), b = parseInt(d.paddingBottom, 10), x = m + v + u + b + y, S = Math.min(g.offsetHeight * 5, x), C = window.getComputedStyle(h), w = parseInt(C.paddingTop, 10), ee = parseInt(C.paddingBottom, 10), T = e.top + e.height / 2 - X, E = c - T, D = g.offsetHeight / 2, O = g.offsetTop + D, k = m + v + O, A = x - k;
			if (k <= T) {
				let e = o.length > 0 && g === o[o.length - 1].ref.current;
				s.style.bottom = "0px";
				let t = l.clientHeight - h.offsetTop - h.offsetHeight, n = k + Math.max(E, D + (e ? ee : 0) + t + y);
				s.style.height = n + "px";
			} else {
				let e = o.length > 0 && g === o[0].ref.current;
				s.style.top = "0px";
				let t = Math.max(T, m + h.offsetTop + (e ? w : 0) + D) + A;
				s.style.height = t + "px", h.scrollTop = k - T + h.offsetTop;
			}
			s.style.margin = `${X}px 0`, s.style.minHeight = S + "px", s.style.maxHeight = c + "px", r?.(), requestAnimationFrame(() => p.current = !0);
		}
	}, [
		f,
		a.trigger,
		a.valueNode,
		s,
		l,
		h,
		g,
		_,
		a.dir,
		r
	]);
	R(() => b(), [b]);
	let [x, S] = B.useState();
	return R(() => {
		l && S(window.getComputedStyle(l).zIndex);
	}, [l]), /* @__PURE__ */ (0, H.jsx)(He, {
		scope: n,
		contentWrapper: s,
		shouldExpandOnScrollRef: p,
		onScrollButtonChange: B.useCallback((e) => {
			e && m.current === !0 && (b(), y?.(), m.current = !1);
		}, [b, y]),
		children: /* @__PURE__ */ (0, H.jsx)("div", {
			ref: c,
			style: {
				display: "flex",
				flexDirection: "column",
				position: "fixed",
				zIndex: x
			},
			children: /* @__PURE__ */ (0, H.jsx)(E.div, {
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
}, "SelectItemAlignedPosition")), Ve = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, align: r = "start", collisionPadding: i = X, ...a } = e, o = xe(n);
	return /* @__PURE__ */ (0, H.jsx)(se, {
		...o,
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
}, "SelectPopperPosition")), [He, Ue] = q(Y, {}), We = "SelectViewport", Ge = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, nonce: r, ...i } = e, a = Z(We, n), o = Ue(We, n), s = v(t, a.onViewportChange), c = B.useRef(0);
	return /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)("style", {
		dangerouslySetInnerHTML: { __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}" },
		nonce: r
	}), /* @__PURE__ */ (0, H.jsx)(G.Slot, {
		scope: n,
		children: /* @__PURE__ */ (0, H.jsx)(E.div, {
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
			onScroll: C(i.onScroll, (e) => {
				let t = e.currentTarget, { contentWrapper: n, shouldExpandOnScrollRef: r } = o;
				if (r?.current && n) {
					let e = Math.abs(c.current - t.scrollTop);
					if (e > 0) {
						let r = window.innerHeight - X * 2, i = parseFloat(n.style.minHeight), a = parseFloat(n.style.height), o = Math.max(i, a);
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
}, "SelectViewport")), [Ke, qe] = q("SelectGroup"), Je = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, ...r } = e, i = I();
	return /* @__PURE__ */ (0, H.jsx)(Ke, {
		scope: n,
		id: i,
		children: /* @__PURE__ */ (0, H.jsx)(E.div, {
			role: "group",
			"aria-labelledby": i,
			...r,
			ref: t
		})
	});
}, "SelectGroup")), Ye = "SelectLabel", Xe = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, ...r } = e, i = qe(Ye, n);
	return /* @__PURE__ */ (0, H.jsx)(E.div, {
		id: i.id,
		...r,
		ref: t
	});
}, "SelectLabel")), Ze = "SelectItem", [Qe, $e] = q(Ze), et = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, value: r, disabled: i = !1, textValue: a, ...o } = e, s = J(Ze, n), c = Z(Ze, n), l = s.value === r, [u, d] = B.useState(a ?? ""), [f, p] = B.useState(!1), m = v(t, _((e) => c.itemRefCallback?.(e, r, i))), h = I(), g = B.useRef("touch"), y = /* @__PURE__ */ U(() => {
		i || (s.onValueChange(r), s.onOpenChange(!1));
	}, "handleSelect");
	return /* @__PURE__ */ (0, H.jsx)(Qe, {
		scope: n,
		value: r,
		disabled: i,
		textId: h,
		isSelected: l,
		onItemTextChange: B.useCallback((e) => {
			d((t) => t || (e?.textContent ?? "").trim());
		}, []),
		children: /* @__PURE__ */ (0, H.jsx)(G.ItemSlot, {
			scope: n,
			value: r,
			disabled: i,
			textValue: u,
			children: /* @__PURE__ */ (0, H.jsx)(E.div, {
				role: "option",
				"aria-labelledby": h,
				"data-highlighted": f ? "" : void 0,
				"aria-selected": l && f,
				"data-state": l ? "checked" : "unchecked",
				"aria-disabled": i || void 0,
				"data-disabled": i ? "" : void 0,
				tabIndex: i ? void 0 : -1,
				...o,
				ref: m,
				onFocus: C(o.onFocus, () => p(!0)),
				onBlur: C(o.onBlur, () => p(!1)),
				onClick: C(o.onClick, () => {
					g.current !== "mouse" && y();
				}),
				onPointerUp: C(o.onPointerUp, () => {
					g.current === "mouse" && y();
				}),
				onPointerDown: C(o.onPointerDown, (e) => {
					g.current = e.pointerType;
				}),
				onPointerMove: C(o.onPointerMove, (e) => {
					g.current = e.pointerType, i ? c.onItemLeave?.() : g.current === "mouse" && e.currentTarget.focus({ preventScroll: !0 });
				}),
				onPointerLeave: C(o.onPointerLeave, (e) => {
					e.currentTarget === document.activeElement && c.onItemLeave?.();
				}),
				onKeyDown: C(o.onKeyDown, (e) => {
					i || e.target !== e.currentTarget || c.searchRef?.current !== "" && e.key === " " || (ve.includes(e.key) && y(), e.key === " " && e.preventDefault());
				})
			})
		})
	});
}, "SelectItem")), tt = "SelectItemText", nt = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, className: r, style: i, ...a } = e, o = J(tt, n), s = Z(tt, n), c = $e(tt, n), l = we(tt, n), [u, d] = B.useState(null), f = _((e) => s.itemTextRefCallback?.(e, c.value, c.disabled)), p = v(t, d, c.onItemTextChange, f), m = u?.textContent, h = B.useMemo(() => /* @__PURE__ */ (0, H.jsx)("option", {
		value: c.value,
		disabled: c.disabled,
		children: m
	}, c.value), [
		c.disabled,
		c.value,
		m
	]), { onNativeOptionAdd: g, onNativeOptionRemove: y } = l;
	return R(() => (g(h), () => y(h)), [
		g,
		y,
		h
	]), /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)(E.span, {
		id: c.textId,
		...a,
		ref: p
	}), c.isSelected && o.valueNode && !o.valueNodeHasChildren && !Q(o.value) ? ue.createPortal(a.children, o.valueNode) : null] });
}, "SelectItemText")), rt = "SelectItemIndicator", it = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, ...r } = e;
	return $e(rt, n).isSelected ? /* @__PURE__ */ (0, H.jsx)(E.span, {
		"aria-hidden": !0,
		...r,
		ref: t
	}) : null;
}, "SelectItemIndicator")), at = "SelectScrollUpButton", ot = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let n = Z(at, e.__scopeSelect), r = Ue(at, e.__scopeSelect), [i, a] = B.useState(!1), o = v(t, r.onScrollButtonChange);
	return R(() => {
		if (n.viewport && n.isPositioned) {
			let e = function() {
				let e = t.scrollTop > 0;
				a(e);
			};
			U(e, "handleScroll");
			let t = n.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [n.viewport, n.isPositioned]), i ? /* @__PURE__ */ (0, H.jsx)(lt, {
		...e,
		ref: o,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = n;
			e && t && (e.scrollTop -= t.offsetHeight);
		}
	}) : null;
}, "SelectScrollUpButton")), st = "SelectScrollDownButton", ct = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let n = Z(st, e.__scopeSelect), r = Ue(st, e.__scopeSelect), [i, a] = B.useState(!1), o = v(t, r.onScrollButtonChange);
	return R(() => {
		if (n.viewport && n.isPositioned) {
			let e = function() {
				let e = t.scrollHeight - t.clientHeight, n = Math.ceil(t.scrollTop) < e;
				a(n);
			};
			U(e, "handleScroll");
			let t = n.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [n.viewport, n.isPositioned]), i ? /* @__PURE__ */ (0, H.jsx)(lt, {
		...e,
		ref: o,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = n;
			e && t && (e.scrollTop += t.offsetHeight);
		}
	}) : null;
}, "SelectScrollDownButton")), lt = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, onAutoScroll: r, ...i } = e, a = Z("SelectScrollButton", n), o = B.useRef(null), s = K(n), c = B.useCallback(() => {
		o.current !== null && (window.clearInterval(o.current), o.current = null);
	}, []);
	return B.useEffect(() => () => c(), [c]), R(() => {
		s().find((e) => e.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
	}, [s]), /* @__PURE__ */ (0, H.jsx)(E.div, {
		"aria-hidden": !0,
		...i,
		ref: t,
		style: {
			flexShrink: 0,
			...i.style
		},
		onPointerDown: C(i.onPointerDown, () => {
			o.current === null && (o.current = window.setInterval(r, 50));
		}),
		onPointerMove: C(i.onPointerMove, () => {
			a.onItemLeave?.(), o.current === null && (o.current = window.setInterval(r, 50));
		}),
		onPointerLeave: C(i.onPointerLeave, () => {
			c();
		})
	});
}, "SelectScrollButtonImpl")), ut = "SelectBubbleInput", dt = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function({ __scopeSelect: e, ...t }, n) {
	let r = J(ut, e), { value: i, onValueChange: a, required: o, disabled: s, name: c, autoComplete: l, form: u } = r, { nativeOptions: d, nativeSelectKey: f } = r, p = B.useRef(null), m = v(n, p), h = i ?? "", g = pe(h), _ = Array.from(d).some((e) => (e.props.value ?? "") === "");
	return B.useEffect(() => {
		let e = p.current;
		if (!e) return;
		let t = window.HTMLSelectElement.prototype, n = Object.getOwnPropertyDescriptor(t, "value").set;
		if (g !== h && n) {
			let t = new Event("change", { bubbles: !0 });
			n.call(e, h), e.dispatchEvent(t);
		}
	}, [g, h]), /* @__PURE__ */ (0, H.jsxs)(E.select, {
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
			...A,
			...t.style
		},
		ref: m,
		defaultValue: h,
		children: [Q(i) && !_ ? /* @__PURE__ */ (0, H.jsx)("option", { value: "" }) : null, Array.from(d)]
	}, f);
}, "SelectBubbleInput"));
function ft(e) {
	return typeof e == "function";
}
U(ft, "isFunction");
function Q(e) {
	return e === "" || e === void 0;
}
U(Q, "shouldShowPlaceholder");
function pt(e) {
	let t = _(e), n = B.useRef(""), r = B.useRef(0), i = B.useCallback((e) => {
		let i = n.current + e;
		t(i), (/* @__PURE__ */ U((function e(t) {
			n.current = t, window.clearTimeout(r.current), t !== "" && (r.current = window.setTimeout(() => e(""), 1e3));
		}), "updateSearch"))(i);
	}, [t]), a = B.useCallback(() => {
		n.current = "", window.clearTimeout(r.current);
	}, []);
	return B.useEffect(() => () => window.clearTimeout(r.current), []), [
		n,
		i,
		a
	];
}
U(pt, "useTypeaheadSearch");
function mt(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = ht(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.textValue.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
U(mt, "findNextItem");
function ht(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
U(ht, "wrapArray");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-toggle@1.1.16_@types+react-dom@19.2.3_@types+react@19.2.17__@types+reac_7bd677ec4d4b2da648b71747d0873161/node_modules/@radix-ui/react-toggle/dist/index.mjs
var gt = Object.defineProperty, _t = (e, t) => gt(e, "name", {
	value: t,
	configurable: !0
}), vt = "Toggle", yt = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ _t(function(e, t) {
	let { pressed: n, defaultPressed: r, onPressedChange: i, ...a } = e, [o, s] = k({
		prop: n,
		onChange: i,
		defaultProp: r ?? !1,
		caller: vt
	});
	return /* @__PURE__ */ (0, H.jsx)(E.button, {
		type: "button",
		"aria-pressed": o,
		"data-state": o ? "on" : "off",
		"data-disabled": e.disabled ? "" : void 0,
		...a,
		ref: t,
		onClick: C(e.onClick, () => {
			e.disabled || s(!o);
		})
	});
}, "Toggle")), bt = z("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]), xt = z("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), St = z("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), Ct = "Ask MapSVG", wt = 160;
function Tt(e) {
	e.style.height = "auto", e.style.height = `${Math.min(e.scrollHeight, wt)}px`, e.style.overflowY = e.scrollHeight > wt ? "auto" : "hidden";
}
function Et({ value: e = "", placeholder: t = Ct, disabled: n = !1, error: r, attachments: i, hasAttachments: o = !1, attachmentMenu: c, onChange: l, onSubmit: u }) {
	let d = (0, B.useRef)(null), f = (0, B.useRef)(null);
	(0, B.useLayoutEffect)(() => {
		f.current && Tt(f.current);
	}, [e]), (0, B.useLayoutEffect)(() => {
		let e = d.current, t = e?.closest("[data-ai-chat-overlay]");
		if (!e || !(t instanceof HTMLElement)) return;
		let n = () => t.style.setProperty("--ai-chat-composer-height", `${e.offsetHeight}px`), r = new ResizeObserver(n);
		return r.observe(e), n(), () => {
			r.disconnect(), t.style.removeProperty("--ai-chat-composer-height");
		};
	}, []);
	let p = !n && (!!e.trim() || o), m = (e) => {
		e?.preventDefault(), p && u?.();
	}, h = (e) => {
		e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && !n && (e.preventDefault(), m());
	}, g = /* @__PURE__ */ (0, H.jsx)(w, {
		type: "button",
		variant: "ghost",
		size: "icon",
		className: "size-9 rounded-full p-0",
		disabled: n || !c,
		"aria-label": "Add attachment",
		children: /* @__PURE__ */ (0, H.jsx)(s, { className: "size-5" })
	});
	return /* @__PURE__ */ (0, H.jsxs)("form", {
		ref: d,
		"data-slot": "chat-composer",
		className: "pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto w-full max-w-[816px] px-6 pt-2 pb-3",
		onSubmit: m,
		children: [
			r ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: "pointer-events-auto mb-2 rounded-xl border border-destructive/30 bg-background px-3 py-2 text-sm text-destructive shadow-sm",
				children: r
			}) : null,
			i ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: "pointer-events-auto mb-2 px-1",
				children: i
			}) : null,
			/* @__PURE__ */ (0, H.jsxs)(F, {
				className: "pointer-events-auto items-end rounded-3xl border-[0.5px] border-black/10 bg-background p-[5.5px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] has-[[data-slot=input-group-control]:focus-visible]:border-black/15 has-[[data-slot=input-group-control]:focus-visible]:ring-0 dark:border-white/15 dark:bg-background dark:has-[[data-slot=input-group-control]:focus-visible]:border-white/25",
				children: [
					/* @__PURE__ */ (0, H.jsx)(O, {
						align: "inline-start",
						className: "py-0 pl-0 has-[>button]:ml-0",
						children: c ? /* @__PURE__ */ (0, H.jsxs)(a, { children: [/* @__PURE__ */ (0, H.jsx)(L, {
							asChild: !0,
							children: g
						}), /* @__PURE__ */ (0, H.jsx)(P, {
							side: "top",
							align: "start",
							className: "min-w-56 rounded-xl p-1.5",
							children: c
						})] }) : g
					}),
					/* @__PURE__ */ (0, H.jsx)(S, {
						ref: f,
						rows: 1,
						placeholder: t,
						value: e,
						disabled: n,
						className: "min-h-9 max-h-40 min-w-0 border-none px-2 py-2 text-sm leading-5 shadow-none ring-0 focus-visible:ring-0",
						onChange: (e) => l?.(e.target.value),
						onInput: (e) => Tt(e.currentTarget),
						onKeyDown: h
					}),
					/* @__PURE__ */ (0, H.jsx)(O, {
						align: "inline-end",
						className: "mr-0 py-0 pr-0 has-[>button]:mr-0",
						children: /* @__PURE__ */ (0, H.jsxs)(w, {
							type: "submit",
							variant: "default",
							size: "icon",
							className: "size-9 rounded-full p-0",
							disabled: !p,
							children: [/* @__PURE__ */ (0, H.jsx)(xt, { className: "size-5" }), /* @__PURE__ */ (0, H.jsx)("span", {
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
var $ = {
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
function Dt(e) {
	return e === "mobileToolbar" ? "mobile_toolbar" : e === "directory" ? "directory" : null;
}
//#endregion
//#region src/components/PremiumFeaturePlaceholder.tsx
function Ot({ className: e }) {
	return /* @__PURE__ */ (0, H.jsx)("span", {
		className: N("shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-normal text-muted-foreground", e),
		children: "Premium"
	});
}
function kt({ info: e, footerStart: t, onUpgrade: r }) {
	return /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
		/* @__PURE__ */ (0, H.jsxs)(ce, { children: [
			/* @__PURE__ */ (0, H.jsx)("div", { children: /* @__PURE__ */ (0, H.jsx)(Ot, {}) }),
			/* @__PURE__ */ (0, H.jsx)(n, { children: e.title }),
			/* @__PURE__ */ (0, H.jsx)(c, { children: e.description })
		] }),
		e.benefits.length ? /* @__PURE__ */ (0, H.jsx)("ul", {
			className: "space-y-2 text-sm",
			children: e.benefits.map((e) => /* @__PURE__ */ (0, H.jsxs)("li", {
				className: "flex items-start gap-2",
				children: [/* @__PURE__ */ (0, H.jsx)(x, {
					className: "mt-0.5 size-4 shrink-0 text-muted-foreground",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, H.jsx)("span", { children: e })]
			}, e))
		}) : null,
		/* @__PURE__ */ (0, H.jsxs)(d, { children: [t, /* @__PURE__ */ (0, H.jsx)(i, {
			asChild: !0,
			children: /* @__PURE__ */ (0, H.jsxs)(w, {
				size: "sm",
				onClick: () => {
					r?.(), l();
				},
				children: ["Upgrade ", /* @__PURE__ */ (0, H.jsx)(bt, {})]
			})
		})] })
	] });
}
function At({ info: e }) {
	let t = (0, B.useRef)(!1);
	return /* @__PURE__ */ (0, H.jsx)(o, {
		className: "max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md",
		onCloseAutoFocus: (e) => {
			t.current && e.preventDefault();
		},
		children: /* @__PURE__ */ (0, H.jsx)(kt, {
			info: e,
			onUpgrade: () => {
				t.current = !0;
			}
		})
	});
}
function jt({ feature: e, onBack: t, onUpgrade: n }) {
	return /* @__PURE__ */ (0, H.jsx)(kt, {
		info: $[e],
		onUpgrade: n,
		footerStart: t ? /* @__PURE__ */ (0, H.jsx)(w, {
			size: "sm",
			variant: "outline",
			onClick: t,
			children: "Back"
		}) : void 0
	});
}
function Mt({ feature: e, open: t, onOpenChange: n }) {
	return /* @__PURE__ */ (0, H.jsx)(u, {
		open: t,
		onOpenChange: n,
		children: /* @__PURE__ */ (0, H.jsx)(At, { info: $[e] })
	});
}
function Nt({ feature: e, title: t, description: n, disabledInputPlaceholder: r, compact: i = !1, className: a }) {
	let o = e ? $[e] : {
		title: t ?? "Premium feature",
		summary: n ?? "Explore more ways to customize your map.",
		description: n ?? "Explore more ways to customize your map.",
		benefits: []
	};
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: N("relative flex min-h-0 flex-col", !i && "h-full", a),
		"data-premium-feature": !0,
		"data-ai-chat-overlay": r ? "" : void 0,
		children: [/* @__PURE__ */ (0, H.jsx)("div", {
			className: N("flex min-h-0 items-center justify-center p-3", !i && "flex-1 overflow-auto"),
			children: /* @__PURE__ */ (0, H.jsxs)("div", {
				className: "max-w-xs space-y-3 text-center",
				children: [
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-2 text-xs font-medium",
						children: [/* @__PURE__ */ (0, H.jsx)("span", { children: o.title }), /* @__PURE__ */ (0, H.jsx)(Ot, {})]
					}),
					/* @__PURE__ */ (0, H.jsx)("p", {
						className: "text-xs leading-relaxed text-muted-foreground",
						children: o.summary
					}),
					/* @__PURE__ */ (0, H.jsxs)(u, { children: [/* @__PURE__ */ (0, H.jsx)(m, {
						asChild: !0,
						children: /* @__PURE__ */ (0, H.jsx)(w, {
							size: "xs",
							variant: "outline",
							children: "Learn more"
						})
					}), /* @__PURE__ */ (0, H.jsx)(At, { info: o })] })
				]
			})
		}), r ? /* @__PURE__ */ (0, H.jsx)(Et, {
			placeholder: r,
			disabled: !0
		}) : null]
	});
}
function Pt({ feature: e, compact: t = !1 }) {
	return /* @__PURE__ */ (0, H.jsx)(Nt, {
		feature: e,
		compact: t
	});
}
function Ft({ feature: e }) {
	return /* @__PURE__ */ (0, H.jsxs)(u, { children: [/* @__PURE__ */ (0, H.jsx)(m, {
		asChild: !0,
		children: /* @__PURE__ */ (0, H.jsxs)("button", {
			type: "button",
			className: "flex w-full items-center justify-between gap-2 py-1 text-left text-xs text-muted-foreground hover:text-foreground",
			children: [/* @__PURE__ */ (0, H.jsx)("span", { children: $[e].title }), /* @__PURE__ */ (0, H.jsx)(Ot, {})]
		})
	}), /* @__PURE__ */ (0, H.jsx)(At, { info: $[e] })] });
}
//#endregion
//#region src/components/ui/toggle.tsx
var It = f("inline-flex items-center justify-center gap-1.5 rounded-[5px] text-xs font-medium whitespace-nowrap transition-[color,box-shadow] outline-none hover:bg-muted hover:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[state=on]:bg-accent data-[state=on]:text-accent-foreground aria-[checked=true]:bg-accent aria-[checked=true]:text-accent-foreground aria-[pressed=true]:bg-accent aria-[pressed=true]:text-accent-foreground dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4", {
	variants: {
		variant: {
			default: "bg-transparent",
			outline: "border border-input bg-transparent shadow-xs hover:bg-accent hover:text-accent-foreground"
		},
		size: {
			default: "h-7 min-w-7 px-1.5",
			sm: "h-6 min-w-6 px-1",
			lg: "h-8 min-w-8 px-2"
		}
	},
	defaultVariants: {
		variant: "default",
		size: "default"
	}
});
function Lt({ className: e, variant: t, size: n, ...r }) {
	return /* @__PURE__ */ (0, H.jsx)(yt, {
		"data-slot": "toggle",
		className: N(It({
			variant: t,
			size: n,
			className: e
		})),
		...r
	});
}
//#endregion
//#region src/components/ui/select.tsx
function Rt({ ...e }) {
	return /* @__PURE__ */ (0, H.jsx)(Ee, {
		"data-slot": "select",
		...e
	});
}
function zt({ ...e }) {
	return /* @__PURE__ */ (0, H.jsx)(Je, {
		"data-slot": "select-group",
		...e
	});
}
function Bt({ ...e }) {
	return /* @__PURE__ */ (0, H.jsx)(Ae, {
		"data-slot": "select-value",
		...e
	});
}
function Vt({ className: e, size: t = "default", children: n, ...r }) {
	return /* @__PURE__ */ (0, H.jsxs)(Oe, {
		"data-slot": "select-trigger",
		"data-size": t,
		className: N("flex w-fit items-center justify-between gap-1.5 rounded-[5px] border border-input bg-background px-2 py-1 text-xs whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-7 data-[size=sm]:h-6 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground", e),
		...r,
		children: [n, /* @__PURE__ */ (0, H.jsx)(je, {
			asChild: !0,
			children: /* @__PURE__ */ (0, H.jsx)(le, { className: "size-3.5 opacity-50" })
		})]
	});
}
function Ht({ className: e, children: t, position: n = "item-aligned", align: r = "center", ...i }) {
	let a = p();
	return /* @__PURE__ */ (0, H.jsx)(Pe, {
		container: a,
		children: /* @__PURE__ */ (0, H.jsxs)(Fe, {
			"data-slot": "select-content",
			className: N("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", n === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", e),
			position: n,
			align: r,
			...i,
			children: [
				/* @__PURE__ */ (0, H.jsx)(Gt, {}),
				/* @__PURE__ */ (0, H.jsx)(Ge, {
					className: N("p-1", n === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"),
					children: t
				}),
				/* @__PURE__ */ (0, H.jsx)(Kt, {})
			]
		})
	});
}
function Ut({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(Xe, {
		"data-slot": "select-label",
		className: N("px-2 py-1.5 text-xs text-muted-foreground", e),
		...t
	});
}
function Wt({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, H.jsxs)(et, {
		"data-slot": "select-item",
		className: N("relative flex w-full cursor-default items-center gap-1.5 rounded-[4px] py-1 pr-7 pl-2 text-xs outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
		...n,
		children: [/* @__PURE__ */ (0, H.jsx)("span", {
			"data-slot": "select-item-indicator",
			className: "absolute right-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ (0, H.jsx)(it, { children: /* @__PURE__ */ (0, H.jsx)(x, { className: "size-4" }) })
		}), /* @__PURE__ */ (0, H.jsx)(nt, { children: t })]
	});
}
function Gt({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(ot, {
		"data-slot": "select-scroll-up-button",
		className: N("flex cursor-default items-center justify-center py-1", e),
		...t,
		children: /* @__PURE__ */ (0, H.jsx)(St, { className: "size-4" })
	});
}
function Kt({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(ct, {
		"data-slot": "select-scroll-down-button",
		className: N("flex cursor-default items-center justify-center py-1", e),
		...t,
		children: /* @__PURE__ */ (0, H.jsx)(le, { className: "size-4" })
	});
}
//#endregion
export { pe as S, Dt as _, Ut as a, yt as b, Lt as c, Ft as d, Nt as f, $ as g, Pt as h, Wt as i, It as l, Mt as m, Ht as n, Vt as o, jt as p, zt as r, Bt as s, Rt as t, Ot as u, Ct as v, V as x, St as y };

//# sourceMappingURL=select-BJT9avnG.js.map