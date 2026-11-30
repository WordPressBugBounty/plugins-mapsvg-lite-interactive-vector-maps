import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { $r as t, At as n, Bt as r, Fr as i, Gr as a, Hr as o, Ir as s, Mt as c, Nr as l, Qr as u, Rr as d, Ur as f, Wr as p, Zr as m, _t as h, ai as g, ci as _, cr as v, di as y, dr as b, ei as x, fi as S, fr as C, gi as w, gr as T, hi as E, ii as D, li as O, lr as k, mr as A, ni as ee, oi as te, pi as j, pr as M, ri as N, si as P, sr as F, ti as ne, ui as I, ur as L, vi as R, xi as z, yi as re } from "./admin-startup-DQljtyXz.js";
import { a as ie } from "./popover-D31GMkqh.js";
import { t as ae } from "./chevron-down-6KcdDu1C.js";
import { n as oe, o as se, t as ce } from "./input-group-Vp_TblRh.js";
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-use-previous@1.1.3_@types+react@19.2.17_react@19.2.8/node_modules/@radix-ui/react-use-previous/dist/index.mjs
var le = /* @__PURE__ */ e(re(), 1), B = /* @__PURE__ */ e(z(), 1), ue = Object.defineProperty, de = (e, t) => ue(e, "name", {
	value: t,
	configurable: !0
});
function fe(e) {
	let t = B.useRef({
		value: e,
		previous: e
	});
	return B.useMemo(() => (t.current.value !== e && (t.current.previous = t.current.value, t.current.value = e), t.current.previous), [e]);
}
de(fe, "usePrevious");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+number@1.1.3/node_modules/@radix-ui/number/dist/index.mjs
var pe = Object.defineProperty, me = (e, t) => pe(e, "name", {
	value: t,
	configurable: !0
});
function V(e, [t, n]) {
	return Math.min(n, Math.max(t, e));
}
me(V, "clamp");
//#endregion
//#region ../../../../../../Users/roma/WebstormProjects/mapsvg-wp/wp-content/plugins/mapsvg/js/mapsvg-admin-react/node_modules/.pnpm/@radix-ui+react-select@2.3.5_@types+react-dom@19.2.3_@types+react@19.2.17__@types+react_f2fde808296672bcd424df003eb70e3e/node_modules/@radix-ui/react-select/dist/index.mjs
var H = w(), he = Object.defineProperty, U = (e, t) => he(e, "name", {
	value: t,
	configurable: !0
}), ge = [
	" ",
	"Enter",
	"ArrowUp",
	"ArrowDown"
], _e = [" ", "Enter"], W = "Select", [G, K, ve] = I(W), [q, ye] = y(W, [ve, a]), be = a(), [xe, J] = q(W), [Se, Ce] = q(W);
function we(e) {
	let { __scopeSelect: t, children: n, open: r, defaultOpen: i, onOpenChange: a, value: s, defaultValue: c, onValueChange: l, dir: u, name: d, autoComplete: f, disabled: p, required: m, form: h, internal_do_not_use_render: _ } = e, v = be(t), [y, b] = B.useState(null), [x, S] = B.useState(null), [C, w] = B.useState(!1), T = D(u), [E, O] = P({
		prop: r,
		defaultProp: i ?? !1,
		onChange: a,
		caller: W
	}), [k, A] = P({
		prop: s,
		defaultProp: c,
		onChange: l,
		caller: W
	}), ee = B.useRef(null), te = B.useRef(k);
	B.useEffect(() => {
		let e = h ? y?.ownerDocument.getElementById(h) : y?.form;
		if (e instanceof HTMLFormElement) {
			let t = /* @__PURE__ */ U(() => A(te.current), "reset");
			return e.addEventListener("reset", t), () => e.removeEventListener("reset", t);
		}
	}, [
		h,
		y,
		A
	]);
	let j = !y || !!h || !!y.closest("form"), [M, N] = B.useState(/* @__PURE__ */ new Set()), F = g(), ne = Array.from(M).map((e) => e.props.value).join(";"), I = B.useCallback((e) => {
		N((t) => new Set(t).add(e));
	}, []), L = B.useCallback((e) => {
		N((t) => {
			let n = new Set(t);
			return n.delete(e), n;
		});
	}, []), R = {
		required: m,
		trigger: y,
		onTriggerChange: b,
		valueNode: x,
		onValueNodeChange: S,
		valueNodeHasChildren: C,
		onValueNodeHasChildrenChange: w,
		contentId: F,
		value: k,
		onValueChange: A,
		open: E,
		onOpenChange: O,
		dir: T,
		triggerPointerDownPosRef: ee,
		disabled: p,
		name: d,
		autoComplete: f,
		form: h,
		nativeOptions: M,
		nativeSelectKey: ne,
		isFormControl: j
	};
	return /* @__PURE__ */ (0, H.jsx)(o, {
		...v,
		children: /* @__PURE__ */ (0, H.jsx)(xe, {
			scope: t,
			...R,
			children: /* @__PURE__ */ (0, H.jsx)(G.Provider, {
				scope: t,
				children: /* @__PURE__ */ (0, H.jsx)(Se, {
					scope: t,
					onNativeOptionAdd: I,
					onNativeOptionRemove: L,
					children: dt(_) ? _(R) : n
				})
			})
		})
	});
}
U(we, "SelectProvider");
var Te = /* @__PURE__ */ U((e) => {
	let { __scopeSelect: t, children: n, ...r } = e;
	return /* @__PURE__ */ (0, H.jsx)(we, {
		__scopeSelect: t,
		...r,
		internal_do_not_use_render: ({ isFormControl: e }) => /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [n, e ? /* @__PURE__ */ (0, H.jsx)(ut, { __scopeSelect: t }) : null] })
	});
}, "Select"), Ee = "SelectTrigger", De = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, disabled: r = !1, ...i } = e, a = be(n), o = J(Ee, n), s = o.disabled || r, c = R(t, o.onTriggerChange), l = K(n), u = B.useRef("touch"), [d, p, m] = ft((e) => {
		let t = l().filter((e) => !e.disabled), n = pt(t, e, t.find((e) => e.value === o.value));
		n !== void 0 && o.onValueChange(n.value);
	}), h = /* @__PURE__ */ U((e) => {
		s || (o.onOpenChange(!0), m()), e && (o.triggerPointerDownPosRef.current = {
			x: Math.round(e.pageX),
			y: Math.round(e.pageY)
		});
	}, "handleOpen");
	return /* @__PURE__ */ (0, H.jsx)(f, {
		asChild: !0,
		...a,
		children: /* @__PURE__ */ (0, H.jsx)(j.button, {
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
			onClick: O(i.onClick, (e) => {
				e.currentTarget.focus(), u.current !== "mouse" && h(e);
			}),
			onPointerDown: O(i.onPointerDown, (e) => {
				u.current = e.pointerType;
				let t = e.target;
				t.hasPointerCapture(e.pointerId) && t.releasePointerCapture(e.pointerId), e.button === 0 && e.ctrlKey === !1 && e.pointerType === "mouse" && (h(e), e.preventDefault());
			}),
			onKeyDown: O(i.onKeyDown, (e) => {
				let t = d.current !== "";
				!(e.ctrlKey || e.altKey || e.metaKey) && e.key.length === 1 && p(e.key), !(t && e.key === " ") && ge.includes(e.key) && (h(), e.preventDefault());
			})
		})
	});
}, "SelectTrigger")), Oe = "SelectValue", ke = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, className: r, style: i, children: a, placeholder: o = "", ...s } = e, c = J(Oe, n), { onValueNodeHasChildrenChange: l } = c, u = a !== void 0, d = R(t, c.onValueNodeChange);
	_(() => {
		l(u);
	}, [l, u]);
	let f = Q(c.value);
	return /* @__PURE__ */ (0, H.jsx)(j.span, {
		...s,
		asChild: !f && s.asChild,
		ref: d,
		style: { pointerEvents: "none" },
		children: /* @__PURE__ */ (0, H.jsx)(B.Fragment, { children: f ? o : a }, f ? "placeholder" : "value")
	});
}, "SelectValue")), Ae = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, children: r, ...i } = e;
	return /* @__PURE__ */ (0, H.jsx)(j.span, {
		"aria-hidden": !0,
		...i,
		ref: t,
		children: r || "▼"
	});
}, "SelectIcon")), [je, Me] = q("SelectPortal", { forceMount: void 0 }), Ne = /* @__PURE__ */ U((e) => {
	let { __scopeSelect: t, forceMount: n, ...r } = e;
	return /* @__PURE__ */ (0, H.jsx)(je, {
		scope: e.__scopeSelect,
		forceMount: n,
		children: /* @__PURE__ */ (0, H.jsx)(x, {
			asChild: !0,
			...r
		})
	});
}, "SelectPortal"), Y = "SelectContent", Pe = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let n = Me(Y, e.__scopeSelect), { forceMount: r = n.forceMount, ...i } = e, a = J(Y, e.__scopeSelect), [o, s] = B.useState();
	return _(() => {
		s(new DocumentFragment());
	}, []), /* @__PURE__ */ (0, H.jsx)(te, {
		present: r || a.open,
		children: ({ present: e }) => e ? /* @__PURE__ */ (0, H.jsx)(Re, {
			...i,
			ref: t
		}) : /* @__PURE__ */ (0, H.jsx)(Fe, {
			...i,
			fragment: o
		})
	});
}, "SelectContent")), Fe = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, children: r, fragment: i } = e;
	return i ? le.createPortal(/* @__PURE__ */ (0, H.jsx)(Ie, {
		scope: n,
		children: /* @__PURE__ */ (0, H.jsx)(G.Slot, {
			scope: n,
			children: /* @__PURE__ */ (0, H.jsx)("div", {
				ref: t,
				children: r
			})
		})
	}), i) : null;
}, "SelectContentFragment")), X = 10, [Ie, Z] = q(Y), Le = E("SelectContent.RemoveScroll"), Re = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, n) {
	let { __scopeSelect: r } = e, { position: i = "item-aligned", onCloseAutoFocus: a, onEscapeKeyDown: o, onPointerDownOutside: s, side: c, sideOffset: l, align: d, alignOffset: f, arrowPadding: p, collisionBoundary: h, collisionPadding: g, sticky: _, hideWhenDetached: v, avoidCollisions: y, ...b } = e, x = J(Y, r), [S, C] = B.useState(null), [w, T] = B.useState(null), E = R(n, C), [D, k] = B.useState(null), [A, te] = B.useState(null), j = K(r), [M, N] = B.useState(!1), P = B.useRef(!1);
	B.useEffect(() => {
		if (S) return m(S);
	}, [S]), t();
	let F = B.useCallback((e) => {
		let [t, ...n] = j().map((e) => e.ref.current), [r] = n.slice(-1), i = document.activeElement;
		for (let n of e) if (n === i || (n?.scrollIntoView({ block: "nearest" }), n === t && w && (w.scrollTop = 0), n === r && w && (w.scrollTop = w.scrollHeight), n?.focus(), document.activeElement !== i)) return;
	}, [j, w]), I = B.useCallback(() => F([D, S]), [
		F,
		D,
		S
	]);
	B.useEffect(() => {
		M && I();
	}, [M, I]);
	let { onOpenChange: L, triggerPointerDownPosRef: z } = x;
	B.useEffect(() => {
		if (S) {
			let e = {
				x: 0,
				y: 0
			}, t = /* @__PURE__ */ U((t) => {
				e = {
					x: Math.abs(Math.round(t.pageX) - (z.current?.x ?? 0)),
					y: Math.abs(Math.round(t.pageY) - (z.current?.y ?? 0))
				};
			}, "handlePointerMove"), n = /* @__PURE__ */ U((n) => {
				e.x <= 10 && e.y <= 10 ? n.preventDefault() : n.composedPath().includes(S) || L(!1), document.removeEventListener("pointermove", t), z.current = null;
			}, "handlePointerUp");
			return z.current !== null && (document.addEventListener("pointermove", t), document.addEventListener("pointerup", n, {
				capture: !0,
				once: !0
			})), () => {
				document.removeEventListener("pointermove", t), document.removeEventListener("pointerup", n, { capture: !0 });
			};
		}
	}, [
		S,
		L,
		z
	]), B.useEffect(() => {
		let e = /* @__PURE__ */ U(() => L(!1), "close");
		return window.addEventListener("blur", e), window.addEventListener("resize", e), () => {
			window.removeEventListener("blur", e), window.removeEventListener("resize", e);
		};
	}, [L]);
	let [re, ie] = ft((e) => {
		let t = j().filter((e) => !e.disabled), n = pt(t, e, t.find((e) => e.ref.current === document.activeElement));
		n && setTimeout(() => n.ref.current?.focus());
	}), ae = B.useCallback((e, t, n) => {
		let r = !P.current && !n;
		(x.value !== void 0 && x.value === t || r) && (k(e), r && (P.current = !0));
	}, [x.value]), oe = B.useCallback(() => S?.focus(), [S]), se = B.useCallback((e, t, n) => {
		let r = !P.current && !n;
		(x.value !== void 0 && x.value === t || r) && te(e);
	}, [x.value]), ce = i === "popper" ? Be : ze, le = ce === Be ? {
		side: c,
		sideOffset: l,
		align: d,
		alignOffset: f,
		arrowPadding: p,
		collisionBoundary: h,
		collisionPadding: g,
		sticky: _,
		hideWhenDetached: v,
		avoidCollisions: y
	} : {};
	return /* @__PURE__ */ (0, H.jsx)(Ie, {
		scope: r,
		content: S,
		viewport: w,
		onViewportChange: T,
		itemRefCallback: ae,
		selectedItem: D,
		onItemLeave: oe,
		itemTextRefCallback: se,
		focusSelectedItem: I,
		selectedItemText: A,
		position: i,
		isPositioned: M,
		searchRef: re,
		children: /* @__PURE__ */ (0, H.jsx)(u, {
			as: Le,
			allowPinchZoom: !0,
			children: /* @__PURE__ */ (0, H.jsx)(ne, {
				asChild: !0,
				trapped: x.open,
				onMountAutoFocus: (e) => {
					e.preventDefault();
				},
				onUnmountAutoFocus: O(a, (e) => {
					x.trigger?.focus({ preventScroll: !0 }), e.preventDefault();
				}),
				children: /* @__PURE__ */ (0, H.jsx)(ee, {
					asChild: !0,
					disableOutsidePointerEvents: !0,
					onEscapeKeyDown: o,
					onPointerDownOutside: s,
					onFocusOutside: (e) => e.preventDefault(),
					onDismiss: () => x.onOpenChange(!1),
					children: /* @__PURE__ */ (0, H.jsx)(ce, {
						role: "listbox",
						id: x.contentId,
						"data-state": x.open ? "open" : "closed",
						dir: x.dir,
						onContextMenu: (e) => e.preventDefault(),
						...b,
						...le,
						onPlaced: () => N(!0),
						ref: E,
						style: {
							display: "flex",
							flexDirection: "column",
							outline: "none",
							...b.style
						},
						onKeyDown: O(b.onKeyDown, (e) => {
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
}, "SelectContentImpl")), ze = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, onPlaced: r, ...i } = e, a = J(Y, n), o = Z(Y, n), [s, c] = B.useState(null), [l, u] = B.useState(null), d = R(t, u), f = K(n), p = B.useRef(!1), m = B.useRef(!0), { viewport: h, selectedItem: g, selectedItemText: v, focusSelectedItem: y } = o, b = B.useCallback(() => {
		if (a.trigger && a.valueNode && s && l && h && g && v) {
			let e = a.trigger.getBoundingClientRect(), t = l.getBoundingClientRect(), n = a.valueNode.getBoundingClientRect(), i = v.getBoundingClientRect();
			if (a.dir !== "rtl") {
				let r = i.left - t.left, a = n.left - r, o = e.left - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - X, d = V(a, [X, Math.max(X, u - l)]);
				s.style.minWidth = c + "px", s.style.left = d + "px";
			} else {
				let r = t.right - i.right, a = window.innerWidth - n.right - r, o = window.innerWidth - e.right - a, c = e.width + o, l = Math.max(c, t.width), u = window.innerWidth - X, d = V(a, [X, Math.max(X, u - l)]);
				s.style.minWidth = c + "px", s.style.right = d + "px";
			}
			let o = f(), c = window.innerHeight - X * 2, u = h.scrollHeight, d = window.getComputedStyle(l), m = parseInt(d.borderTopWidth, 10), _ = parseInt(d.paddingTop, 10), y = parseInt(d.borderBottomWidth, 10), b = parseInt(d.paddingBottom, 10), x = m + _ + u + b + y, S = Math.min(g.offsetHeight * 5, x), C = window.getComputedStyle(h), w = parseInt(C.paddingTop, 10), T = parseInt(C.paddingBottom, 10), E = e.top + e.height / 2 - X, D = c - E, O = g.offsetHeight / 2, k = g.offsetTop + O, A = m + _ + k, ee = x - A;
			if (A <= E) {
				let e = o.length > 0 && g === o[o.length - 1].ref.current;
				s.style.bottom = "0px";
				let t = l.clientHeight - h.offsetTop - h.offsetHeight, n = A + Math.max(D, O + (e ? T : 0) + t + y);
				s.style.height = n + "px";
			} else {
				let e = o.length > 0 && g === o[0].ref.current;
				s.style.top = "0px";
				let t = Math.max(E, m + h.offsetTop + (e ? w : 0) + O) + ee;
				s.style.height = t + "px", h.scrollTop = A - E + h.offsetTop;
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
		v,
		a.dir,
		r
	]);
	_(() => b(), [b]);
	let [x, S] = B.useState();
	return _(() => {
		l && S(window.getComputedStyle(l).zIndex);
	}, [l]), /* @__PURE__ */ (0, H.jsx)(Ve, {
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
			children: /* @__PURE__ */ (0, H.jsx)(j.div, {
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
}, "SelectItemAlignedPosition")), Be = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, align: r = "start", collisionPadding: i = X, ...a } = e, o = be(n);
	return /* @__PURE__ */ (0, H.jsx)(p, {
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
}, "SelectPopperPosition")), [Ve, He] = q(Y, {}), Ue = "SelectViewport", We = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, nonce: r, ...i } = e, a = Z(Ue, n), o = He(Ue, n), s = R(t, a.onViewportChange), c = B.useRef(0);
	return /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)("style", {
		dangerouslySetInnerHTML: { __html: "[data-radix-select-viewport]{scrollbar-width:none;-ms-overflow-style:none;-webkit-overflow-scrolling:touch;}[data-radix-select-viewport]::-webkit-scrollbar{display:none}" },
		nonce: r
	}), /* @__PURE__ */ (0, H.jsx)(G.Slot, {
		scope: n,
		children: /* @__PURE__ */ (0, H.jsx)(j.div, {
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
			onScroll: O(i.onScroll, (e) => {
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
}, "SelectViewport")), [Ge, Ke] = q("SelectGroup"), qe = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, ...r } = e, i = g();
	return /* @__PURE__ */ (0, H.jsx)(Ge, {
		scope: n,
		id: i,
		children: /* @__PURE__ */ (0, H.jsx)(j.div, {
			role: "group",
			"aria-labelledby": i,
			...r,
			ref: t
		})
	});
}, "SelectGroup")), Je = "SelectLabel", Ye = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, ...r } = e, i = Ke(Je, n);
	return /* @__PURE__ */ (0, H.jsx)(j.div, {
		id: i.id,
		...r,
		ref: t
	});
}, "SelectLabel")), Xe = "SelectItem", [Ze, Qe] = q(Xe), $e = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, value: r, disabled: i = !1, textValue: a, ...o } = e, s = J(Xe, n), c = Z(Xe, n), l = s.value === r, [u, d] = B.useState(a ?? ""), [f, p] = B.useState(!1), m = R(t, N((e) => c.itemRefCallback?.(e, r, i))), h = g(), _ = B.useRef("touch"), v = /* @__PURE__ */ U(() => {
		i || (s.onValueChange(r), s.onOpenChange(!1));
	}, "handleSelect");
	return /* @__PURE__ */ (0, H.jsx)(Ze, {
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
			children: /* @__PURE__ */ (0, H.jsx)(j.div, {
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
				onFocus: O(o.onFocus, () => p(!0)),
				onBlur: O(o.onBlur, () => p(!1)),
				onClick: O(o.onClick, () => {
					_.current !== "mouse" && v();
				}),
				onPointerUp: O(o.onPointerUp, () => {
					_.current === "mouse" && v();
				}),
				onPointerDown: O(o.onPointerDown, (e) => {
					_.current = e.pointerType;
				}),
				onPointerMove: O(o.onPointerMove, (e) => {
					_.current = e.pointerType, i ? c.onItemLeave?.() : _.current === "mouse" && e.currentTarget.focus({ preventScroll: !0 });
				}),
				onPointerLeave: O(o.onPointerLeave, (e) => {
					e.currentTarget === document.activeElement && c.onItemLeave?.();
				}),
				onKeyDown: O(o.onKeyDown, (e) => {
					i || e.target !== e.currentTarget || c.searchRef?.current !== "" && e.key === " " || (_e.includes(e.key) && v(), e.key === " " && e.preventDefault());
				})
			})
		})
	});
}, "SelectItem")), et = "SelectItemText", tt = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, className: r, style: i, ...a } = e, o = J(et, n), s = Z(et, n), c = Qe(et, n), l = Ce(et, n), [u, d] = B.useState(null), f = N((e) => s.itemTextRefCallback?.(e, c.value, c.disabled)), p = R(t, d, c.onItemTextChange, f), m = u?.textContent, h = B.useMemo(() => /* @__PURE__ */ (0, H.jsx)("option", {
		value: c.value,
		disabled: c.disabled,
		children: m
	}, c.value), [
		c.disabled,
		c.value,
		m
	]), { onNativeOptionAdd: g, onNativeOptionRemove: v } = l;
	return _(() => (g(h), () => v(h)), [
		g,
		v,
		h
	]), /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [/* @__PURE__ */ (0, H.jsx)(j.span, {
		id: c.textId,
		...a,
		ref: p
	}), c.isSelected && o.valueNode && !o.valueNodeHasChildren && !Q(o.value) ? le.createPortal(a.children, o.valueNode) : null] });
}, "SelectItemText")), nt = "SelectItemIndicator", rt = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, ...r } = e;
	return Qe(nt, n).isSelected ? /* @__PURE__ */ (0, H.jsx)(j.span, {
		"aria-hidden": !0,
		...r,
		ref: t
	}) : null;
}, "SelectItemIndicator")), it = "SelectScrollUpButton", at = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let n = Z(it, e.__scopeSelect), r = He(it, e.__scopeSelect), [i, a] = B.useState(!1), o = R(t, r.onScrollButtonChange);
	return _(() => {
		if (n.viewport && n.isPositioned) {
			let e = function() {
				let e = t.scrollTop > 0;
				a(e);
			};
			U(e, "handleScroll");
			let t = n.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [n.viewport, n.isPositioned]), i ? /* @__PURE__ */ (0, H.jsx)(ct, {
		...e,
		ref: o,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = n;
			e && t && (e.scrollTop -= t.offsetHeight);
		}
	}) : null;
}, "SelectScrollUpButton")), ot = "SelectScrollDownButton", st = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let n = Z(ot, e.__scopeSelect), r = He(ot, e.__scopeSelect), [i, a] = B.useState(!1), o = R(t, r.onScrollButtonChange);
	return _(() => {
		if (n.viewport && n.isPositioned) {
			let e = function() {
				let e = t.scrollHeight - t.clientHeight, n = Math.ceil(t.scrollTop) < e;
				a(n);
			};
			U(e, "handleScroll");
			let t = n.viewport;
			return e(), t.addEventListener("scroll", e), () => t.removeEventListener("scroll", e);
		}
	}, [n.viewport, n.isPositioned]), i ? /* @__PURE__ */ (0, H.jsx)(ct, {
		...e,
		ref: o,
		onAutoScroll: () => {
			let { viewport: e, selectedItem: t } = n;
			e && t && (e.scrollTop += t.offsetHeight);
		}
	}) : null;
}, "SelectScrollDownButton")), ct = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function(e, t) {
	let { __scopeSelect: n, onAutoScroll: r, ...i } = e, a = Z("SelectScrollButton", n), o = B.useRef(null), s = K(n), c = B.useCallback(() => {
		o.current !== null && (window.clearInterval(o.current), o.current = null);
	}, []);
	return B.useEffect(() => () => c(), [c]), _(() => {
		s().find((e) => e.ref.current === document.activeElement)?.ref.current?.scrollIntoView({ block: "nearest" });
	}, [s]), /* @__PURE__ */ (0, H.jsx)(j.div, {
		"aria-hidden": !0,
		...i,
		ref: t,
		style: {
			flexShrink: 0,
			...i.style
		},
		onPointerDown: O(i.onPointerDown, () => {
			o.current === null && (o.current = window.setInterval(r, 50));
		}),
		onPointerMove: O(i.onPointerMove, () => {
			a.onItemLeave?.(), o.current === null && (o.current = window.setInterval(r, 50));
		}),
		onPointerLeave: O(i.onPointerLeave, () => {
			c();
		})
	});
}, "SelectScrollButtonImpl")), lt = "SelectBubbleInput", ut = /* @__PURE__ */ B.forwardRef(/* @__PURE__ */ U(function({ __scopeSelect: e, ...t }, n) {
	let r = J(lt, e), { value: i, onValueChange: a, required: o, disabled: s, name: c, autoComplete: l, form: u } = r, { nativeOptions: d, nativeSelectKey: f } = r, p = B.useRef(null), m = R(n, p), h = i ?? "", g = fe(h), _ = Array.from(d).some((e) => (e.props.value ?? "") === "");
	return B.useEffect(() => {
		let e = p.current;
		if (!e) return;
		let t = window.HTMLSelectElement.prototype, n = Object.getOwnPropertyDescriptor(t, "value").set;
		if (g !== h && n) {
			let t = new Event("change", { bubbles: !0 });
			n.call(e, h), e.dispatchEvent(t);
		}
	}, [g, h]), /* @__PURE__ */ (0, H.jsxs)(j.select, {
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
			...S,
			...t.style
		},
		ref: m,
		defaultValue: h,
		children: [Q(i) && !_ ? /* @__PURE__ */ (0, H.jsx)("option", { value: "" }) : null, Array.from(d)]
	}, f);
}, "SelectBubbleInput"));
function dt(e) {
	return typeof e == "function";
}
U(dt, "isFunction");
function Q(e) {
	return e === "" || e === void 0;
}
U(Q, "shouldShowPlaceholder");
function ft(e) {
	let t = N(e), n = B.useRef(""), r = B.useRef(0), i = B.useCallback((e) => {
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
U(ft, "useTypeaheadSearch");
function pt(e, t, n) {
	let r = t.length > 1 && Array.from(t).every((e) => e === t[0]) ? t[0] : t, i = n ? e.indexOf(n) : -1, a = mt(e, Math.max(i, 0));
	r.length === 1 && (a = a.filter((e) => e !== n));
	let o = a.find((e) => e.textValue.toLowerCase().startsWith(r.toLowerCase()));
	return o === n ? void 0 : o;
}
U(pt, "findNextItem");
function mt(e, t) {
	return e.map((n, r) => e[(t + r) % e.length]);
}
U(mt, "wrapArray");
var ht = i("arrow-right", [["path", {
	d: "M5 12h14",
	key: "1ays0h"
}], ["path", {
	d: "m12 5 7 7-7 7",
	key: "xquz4c"
}]]), gt = i("arrow-up", [["path", {
	d: "m5 12 7-7 7 7",
	key: "hav0vg"
}], ["path", {
	d: "M12 19V5",
	key: "x0mq9r"
}]]), _t = i("chevron-up", [["path", {
	d: "m18 15-6-6-6 6",
	key: "153udz"
}]]), vt = "Ask MapSVG", yt = 160;
function bt(e) {
	e.style.height = "auto", e.style.height = `${Math.min(e.scrollHeight, yt)}px`, e.style.overflowY = e.scrollHeight > yt ? "auto" : "hidden";
}
function xt({ value: e = "", placeholder: t = vt, disabled: i = !1, error: a, attachments: o, hasAttachments: l = !1, attachmentMenu: u, onChange: d, onSubmit: f }) {
	let p = (0, B.useRef)(null), m = (0, B.useRef)(null);
	(0, B.useLayoutEffect)(() => {
		m.current && bt(m.current);
	}, [e]), (0, B.useLayoutEffect)(() => {
		let e = p.current, t = e?.closest("[data-ai-chat-overlay]");
		if (!e || !(t instanceof HTMLElement)) return;
		let n = () => t.style.setProperty("--ai-chat-composer-height", `${e.offsetHeight}px`), r = new ResizeObserver(n);
		return r.observe(e), n(), () => {
			r.disconnect(), t.style.removeProperty("--ai-chat-composer-height");
		};
	}, []);
	let h = !i && (!!e.trim() || l), g = (e) => {
		e?.preventDefault(), h && f?.();
	}, _ = (e) => {
		e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing && !i && (e.preventDefault(), g());
	}, v = /* @__PURE__ */ (0, H.jsx)(s, {
		type: "button",
		variant: "ghost",
		size: "icon",
		className: "size-9 rounded-full p-0",
		disabled: i || !u,
		"aria-label": "Add attachment",
		children: /* @__PURE__ */ (0, H.jsx)(ie, { className: "size-5" })
	});
	return /* @__PURE__ */ (0, H.jsxs)("form", {
		ref: p,
		"data-slot": "chat-composer",
		className: "pointer-events-none absolute inset-x-0 bottom-0 z-10 mx-auto w-full max-w-[816px] px-6 pt-2 pb-3",
		onSubmit: g,
		children: [
			a ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: "pointer-events-auto mb-2 rounded-xl border border-destructive/30 bg-background px-3 py-2 text-sm text-destructive shadow-sm",
				children: a
			}) : null,
			o ? /* @__PURE__ */ (0, H.jsx)("div", {
				className: "pointer-events-auto mb-2 px-1",
				children: o
			}) : null,
			/* @__PURE__ */ (0, H.jsxs)(ce, {
				className: "pointer-events-auto items-end rounded-3xl border-[0.5px] border-black/10 bg-background p-[5.5px] shadow-[0_2px_12px_rgba(0,0,0,0.06)] has-[[data-slot=input-group-control]:focus-visible]:border-black/15 has-[[data-slot=input-group-control]:focus-visible]:ring-0 dark:border-white/15 dark:bg-background dark:has-[[data-slot=input-group-control]:focus-visible]:border-white/25",
				children: [
					/* @__PURE__ */ (0, H.jsx)(oe, {
						align: "inline-start",
						className: "py-0 pl-0 has-[>button]:ml-0",
						children: u ? /* @__PURE__ */ (0, H.jsxs)(n, { children: [/* @__PURE__ */ (0, H.jsx)(r, {
							asChild: !0,
							children: v
						}), /* @__PURE__ */ (0, H.jsx)(c, {
							side: "top",
							align: "start",
							className: "min-w-56 rounded-xl p-1.5",
							children: u
						})] }) : v
					}),
					/* @__PURE__ */ (0, H.jsx)(se, {
						ref: m,
						rows: 1,
						placeholder: t,
						value: e,
						disabled: i,
						className: "min-h-9 max-h-40 min-w-0 border-none px-2 py-2 text-sm leading-5 shadow-none ring-0 focus-visible:ring-0",
						onChange: (e) => d?.(e.target.value),
						onInput: (e) => bt(e.currentTarget),
						onKeyDown: _
					}),
					/* @__PURE__ */ (0, H.jsx)(oe, {
						align: "inline-end",
						className: "mr-0 py-0 pr-0 has-[>button]:mr-0",
						children: /* @__PURE__ */ (0, H.jsxs)(s, {
							type: "submit",
							variant: "default",
							size: "icon",
							className: "size-9 rounded-full p-0",
							disabled: !h,
							children: [/* @__PURE__ */ (0, H.jsx)(gt, { className: "size-5" }), /* @__PURE__ */ (0, H.jsx)("span", {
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
function St(e) {
	return e === "mobileToolbar" ? "mobile_toolbar" : e === "directory" ? "directory" : null;
}
//#endregion
//#region src/components/PremiumFeaturePlaceholder.tsx
function Ct({ className: e }) {
	return /* @__PURE__ */ (0, H.jsx)("span", {
		className: d("shrink-0 rounded bg-muted px-1.5 py-0.5 text-[10px] font-normal text-muted-foreground", e),
		children: "Premium"
	});
}
function wt({ info: e, footerStart: t, onUpgrade: n }) {
	return /* @__PURE__ */ (0, H.jsxs)(H.Fragment, { children: [
		/* @__PURE__ */ (0, H.jsxs)(C, { children: [
			/* @__PURE__ */ (0, H.jsx)("div", { children: /* @__PURE__ */ (0, H.jsx)(Ct, {}) }),
			/* @__PURE__ */ (0, H.jsx)(M, { children: e.title }),
			/* @__PURE__ */ (0, H.jsx)(L, { children: e.description })
		] }),
		e.benefits.length ? /* @__PURE__ */ (0, H.jsx)("ul", {
			className: "space-y-2 text-sm",
			children: e.benefits.map((e) => /* @__PURE__ */ (0, H.jsxs)("li", {
				className: "flex items-start gap-2",
				children: [/* @__PURE__ */ (0, H.jsx)(l, {
					className: "mt-0.5 size-4 shrink-0 text-muted-foreground",
					"aria-hidden": "true"
				}), /* @__PURE__ */ (0, H.jsx)("span", { children: e })]
			}, e))
		}) : null,
		/* @__PURE__ */ (0, H.jsxs)(b, { children: [t, /* @__PURE__ */ (0, H.jsx)(v, {
			asChild: !0,
			children: /* @__PURE__ */ (0, H.jsxs)(s, {
				size: "sm",
				onClick: () => {
					n?.(), h();
				},
				children: ["Upgrade ", /* @__PURE__ */ (0, H.jsx)(ht, {})]
			})
		})] })
	] });
}
function Tt({ info: e }) {
	let t = (0, B.useRef)(!1);
	return /* @__PURE__ */ (0, H.jsx)(k, {
		className: "max-h-[calc(100dvh-2rem)] overflow-y-auto sm:max-w-md",
		onCloseAutoFocus: (e) => {
			t.current && e.preventDefault();
		},
		children: /* @__PURE__ */ (0, H.jsx)(wt, {
			info: e,
			onUpgrade: () => {
				t.current = !0;
			}
		})
	});
}
function Et({ feature: e, onBack: t, onUpgrade: n }) {
	return /* @__PURE__ */ (0, H.jsx)(wt, {
		info: $[e],
		onUpgrade: n,
		footerStart: t ? /* @__PURE__ */ (0, H.jsx)(s, {
			size: "sm",
			variant: "outline",
			onClick: t,
			children: "Back"
		}) : void 0
	});
}
function Dt({ feature: e, open: t, onOpenChange: n }) {
	return /* @__PURE__ */ (0, H.jsx)(F, {
		open: t,
		onOpenChange: n,
		children: /* @__PURE__ */ (0, H.jsx)(Tt, { info: $[e] })
	});
}
function Ot({ feature: e, title: t, description: n, disabledInputPlaceholder: r, compact: i = !1, className: a }) {
	let o = e ? $[e] : {
		title: t ?? "Premium feature",
		summary: n ?? "Explore more ways to customize your map.",
		description: n ?? "Explore more ways to customize your map.",
		benefits: []
	};
	return /* @__PURE__ */ (0, H.jsxs)("div", {
		className: d("relative flex min-h-0 flex-col", !i && "h-full", a),
		"data-premium-feature": !0,
		"data-ai-chat-overlay": r ? "" : void 0,
		children: [/* @__PURE__ */ (0, H.jsx)("div", {
			className: d("flex min-h-0 items-center justify-center p-3", !i && "flex-1 overflow-auto"),
			children: /* @__PURE__ */ (0, H.jsxs)("div", {
				className: "max-w-xs space-y-3 text-center",
				children: [
					/* @__PURE__ */ (0, H.jsxs)("div", {
						className: "flex flex-wrap items-center justify-center gap-2 text-xs font-medium",
						children: [/* @__PURE__ */ (0, H.jsx)("span", { children: o.title }), /* @__PURE__ */ (0, H.jsx)(Ct, {})]
					}),
					/* @__PURE__ */ (0, H.jsx)("p", {
						className: "text-xs leading-relaxed text-muted-foreground",
						children: o.summary
					}),
					/* @__PURE__ */ (0, H.jsxs)(F, { children: [/* @__PURE__ */ (0, H.jsx)(A, {
						asChild: !0,
						children: /* @__PURE__ */ (0, H.jsx)(s, {
							size: "xs",
							variant: "outline",
							children: "Learn more"
						})
					}), /* @__PURE__ */ (0, H.jsx)(Tt, { info: o })] })
				]
			})
		}), r ? /* @__PURE__ */ (0, H.jsx)(xt, {
			placeholder: r,
			disabled: !0
		}) : null]
	});
}
function kt({ feature: e, compact: t = !1 }) {
	return /* @__PURE__ */ (0, H.jsx)(Ot, {
		feature: e,
		compact: t
	});
}
function At({ feature: e }) {
	return /* @__PURE__ */ (0, H.jsxs)(F, { children: [/* @__PURE__ */ (0, H.jsx)(A, {
		asChild: !0,
		children: /* @__PURE__ */ (0, H.jsxs)("button", {
			type: "button",
			className: "flex w-full items-center justify-between gap-2 py-1 text-left text-xs text-muted-foreground hover:text-foreground",
			children: [/* @__PURE__ */ (0, H.jsx)("span", { children: $[e].title }), /* @__PURE__ */ (0, H.jsx)(Ct, {})]
		})
	}), /* @__PURE__ */ (0, H.jsx)(Tt, { info: $[e] })] });
}
//#endregion
//#region src/components/ui/select.tsx
function jt({ ...e }) {
	return /* @__PURE__ */ (0, H.jsx)(Te, {
		"data-slot": "select",
		...e
	});
}
function Mt({ ...e }) {
	return /* @__PURE__ */ (0, H.jsx)(qe, {
		"data-slot": "select-group",
		...e
	});
}
function Nt({ ...e }) {
	return /* @__PURE__ */ (0, H.jsx)(ke, {
		"data-slot": "select-value",
		...e
	});
}
function Pt({ className: e, size: t = "default", children: n, ...r }) {
	return /* @__PURE__ */ (0, H.jsxs)(De, {
		"data-slot": "select-trigger",
		"data-size": t,
		className: d("flex w-fit items-center justify-between gap-1.5 rounded-[5px] border border-input bg-background px-2 py-1 text-xs whitespace-nowrap transition-[color,box-shadow] outline-none focus-visible:border-ring focus-visible:ring-2 focus-visible:ring-ring/35 disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 data-[placeholder]:text-muted-foreground data-[size=default]:h-7 data-[size=sm]:h-6 *:data-[slot=select-value]:line-clamp-1 *:data-[slot=select-value]:flex *:data-[slot=select-value]:items-center *:data-[slot=select-value]:gap-2 dark:bg-input/30 dark:hover:bg-input/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground", e),
		...r,
		children: [n, /* @__PURE__ */ (0, H.jsx)(Ae, {
			asChild: !0,
			children: /* @__PURE__ */ (0, H.jsx)(ae, { className: "size-3.5 opacity-50" })
		})]
	});
}
function Ft({ className: e, children: t, position: n = "item-aligned", align: r = "center", ...i }) {
	let a = T();
	return /* @__PURE__ */ (0, H.jsx)(Ne, {
		container: a,
		children: /* @__PURE__ */ (0, H.jsxs)(Pe, {
			"data-slot": "select-content",
			className: d("relative z-50 max-h-(--radix-select-content-available-height) min-w-[8rem] origin-(--radix-select-content-transform-origin) overflow-x-hidden overflow-y-auto rounded-md border bg-popover text-popover-foreground shadow-md data-[side=bottom]:slide-in-from-top-2 data-[side=left]:slide-in-from-right-2 data-[side=right]:slide-in-from-left-2 data-[side=top]:slide-in-from-bottom-2 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=closed]:zoom-out-95 data-[state=open]:animate-in data-[state=open]:fade-in-0 data-[state=open]:zoom-in-95", n === "popper" && "data-[side=bottom]:translate-y-1 data-[side=left]:-translate-x-1 data-[side=right]:translate-x-1 data-[side=top]:-translate-y-1", e),
			position: n,
			align: r,
			...i,
			children: [
				/* @__PURE__ */ (0, H.jsx)(Rt, {}),
				/* @__PURE__ */ (0, H.jsx)(We, {
					className: d("p-1", n === "popper" && "h-[var(--radix-select-trigger-height)] w-full min-w-[var(--radix-select-trigger-width)] scroll-my-1"),
					children: t
				}),
				/* @__PURE__ */ (0, H.jsx)(zt, {})
			]
		})
	});
}
function It({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(Ye, {
		"data-slot": "select-label",
		className: d("px-2 py-1.5 text-xs text-muted-foreground", e),
		...t
	});
}
function Lt({ className: e, children: t, ...n }) {
	return /* @__PURE__ */ (0, H.jsxs)($e, {
		"data-slot": "select-item",
		className: d("relative flex w-full cursor-default items-center gap-1.5 rounded-[4px] py-1 pr-7 pl-2 text-xs outline-hidden select-none focus:bg-accent focus:text-accent-foreground data-[disabled]:pointer-events-none data-[disabled]:opacity-50 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4 [&_svg:not([class*='text-'])]:text-muted-foreground *:[span]:last:flex *:[span]:last:items-center *:[span]:last:gap-2", e),
		...n,
		children: [/* @__PURE__ */ (0, H.jsx)("span", {
			"data-slot": "select-item-indicator",
			className: "absolute right-2 flex size-3.5 items-center justify-center",
			children: /* @__PURE__ */ (0, H.jsx)(rt, { children: /* @__PURE__ */ (0, H.jsx)(l, { className: "size-4" }) })
		}), /* @__PURE__ */ (0, H.jsx)(tt, { children: t })]
	});
}
function Rt({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(at, {
		"data-slot": "select-scroll-up-button",
		className: d("flex cursor-default items-center justify-center py-1", e),
		...t,
		children: /* @__PURE__ */ (0, H.jsx)(_t, { className: "size-4" })
	});
}
function zt({ className: e, ...t }) {
	return /* @__PURE__ */ (0, H.jsx)(st, {
		"data-slot": "select-scroll-down-button",
		className: d("flex cursor-default items-center justify-center py-1", e),
		...t,
		children: /* @__PURE__ */ (0, H.jsx)(ae, { className: "size-4" })
	});
}
//#endregion
export { _t as _, It as a, Ct as c, Et as d, Dt as f, vt as g, St as h, Lt as i, At as l, $ as m, Ft as n, Pt as o, kt as p, Mt as r, Nt as s, jt as t, Ot as u, V as v, fe as y };

//# sourceMappingURL=select-CHjBY7Oq.js.map