import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { $t as t, At as n, Bn as r, Br as i, Ca as a, Dr as o, Dt as s, Et as c, Gn as l, Gr as u, Gt as d, Hn as f, In as p, Ir as m, Jn as h, Jr as g, Kr as _, Lr as v, Mr as y, Mt as b, Nr as x, Or as S, Ot as C, Pr as w, Qn as T, Qt as E, Rr as D, Sr as O, Tt as k, Un as A, Wn as j, Wt as M, Xt as N, Yn as P, Yr as F, Yt as I, Zt as L, _n as R, _t as z, ai as B, br as V, bt as ee, cr as te, di as H, dn as ne, dr as re, fn as ie, fr as ae, ft as oe, gn as se, gt as ce, hn as le, ht as ue, jt as de, kt as fe, lr as pe, mn as me, mt as he, pi as U, pn as ge, qt as _e, ri as ve, tn as ye, ui as W, un as be, ur as G, ut as xe, va as Se, vt as Ce, xa as we, xr as Te, yt as K, zr as Ee } from "./admin-startup-_-9Ux1Go.js";
import { t as De } from "./label-BvkObKit.js";
import { i as q, n as Oe, o as ke, t as Ae } from "./select-BJT9avnG.js";
import { a as J, i as je, n as Me, o as Ne, r as Pe } from "./ResponsiveLayout-DYXH7WH6.js";
import { r as Fe } from "./AppVersions-C0DwjfOS.js";
import { A as Ie, C as Le, D as Re, E as ze, F as Be, I as Ve, K as He, M as Y, N as Ue, O as We, P as Ge, Q as Ke, R as qe, S as Je, W as Ye, X as Xe, Y as X, Z as Ze, _ as Qe, b as $e, c as et, d as tt, dt as nt, f as rt, g as it, h as at, i as ot, it as st, j as ct, k as lt, lt as ut, m as dt, p as ft, st as pt, t as mt, ut as ht, v as gt, w as _t, y as vt, z as yt } from "./PreviewAddressSearch-DhFecAPe.js";
import { t as bt } from "./chevron-down-Bxu8_VK0.js";
import { t as xt } from "./git-branch-Cp6a6xM7.js";
import { n as St, r as Ct, t as wt } from "./undo-2-CzsspL4H.js";
import { i as Tt } from "./adapter-CETBGk-R.js";
import { n as Et, r as Dt, t as Ot } from "./alert-BcaKf7Ls.js";
import { t as kt } from "./preview-frame-CY7bAnKt.js";
import { t as At } from "./preview-map-fetch-C_b2mjeB.js";
var jt = W("monitor", [
	["rect", {
		width: "20",
		height: "14",
		x: "2",
		y: "3",
		rx: "2",
		key: "48i651"
	}],
	["line", {
		x1: "8",
		x2: "16",
		y1: "21",
		y2: "21",
		key: "1svkeh"
	}],
	["line", {
		x1: "12",
		x2: "12",
		y1: "17",
		y2: "21",
		key: "vw1qmm"
	}]
]), Mt = W("pencil-sparkles", [
	["path", {
		d: "M10 3H8",
		key: "mzdi2d"
	}],
	["path", {
		d: "m15.007 5.008 3.987 3.986",
		key: "1scubj"
	}],
	["path", {
		d: "M20 15v4",
		key: "nmhudv"
	}],
	["path", {
		d: "M21.174 6.813a2.82 2.82 0 0 0-3.986-3.987L3.842 16.175a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z",
		key: "fs0856"
	}],
	["path", {
		d: "M22 17h-4",
		key: "1sj068"
	}],
	["path", {
		d: "M4 5v4",
		key: "13jjxc"
	}],
	["path", {
		d: "M6 7H2",
		key: "8zbtv0"
	}],
	["path", {
		d: "M9 2v2",
		key: "165o2o"
	}]
]), Nt = W("rotate-cw", [["path", {
	d: "M21 12a9 9 0 1 1-9-9c2.52 0 4.93 1 6.74 2.74L21 8",
	key: "1p45f6"
}], ["path", {
	d: "M21 3v5h-5",
	key: "1q7to0"
}]]), Pt = W("smartphone", [["rect", {
	width: "14",
	height: "20",
	x: "5",
	y: "2",
	rx: "2",
	ry: "2",
	key: "1yt0o3"
}], ["path", {
	d: "M12 18h.01",
	key: "mhygvu"
}]]), Ft = W("tablet", [["rect", {
	width: "16",
	height: "20",
	x: "4",
	y: "2",
	rx: "2",
	ry: "2",
	key: "76otgf"
}], ["line", {
	x1: "12",
	x2: "12.01",
	y1: "18",
	y2: "18",
	key: "1dp563"
}]]), It = /* @__PURE__ */ e(we(), 1), Z = /* @__PURE__ */ e(a(), 1), Lt = (0, Z.createContext)({
	document: null,
	toolbar: null,
	scale: 1
});
//#endregion
//#region src/lib/layout-runtime-selection.ts
function Rt(e, t, n = !1) {
	let r = e.querySelector("[data-slot=\"preview-app\"]");
	if (!r) return [];
	let i = [], a = (r) => {
		let o = ".mapsvg-layout-slot[data-mapsvg-slot], .mapsvg-layout-frame[data-mapsvg-node-id]" + (n ? ", .mapsvg-layout-component[data-mapsvg-node-id], .mapsvg-wrap[data-mapsvg-node-id]" : "");
		for (let n of r.querySelectorAll(o)) {
			let r = n.dataset.mapsvgSlot ?? n.dataset.mapsvgNodeId, a = e.defaultView?.getComputedStyle(n);
			if (!t.has(r) || n.hidden || n.style.display === "none" || a?.display === "none" || a?.visibility === "hidden") continue;
			let o = n.getBoundingClientRect();
			o.width <= 0 || ![
				o.x,
				o.y,
				o.width,
				o.height
			].every(Number.isFinite) || i.push({
				id: r,
				title: t.get(r),
				x: o.x,
				y: o.y,
				width: o.width,
				height: o.height
			});
		}
		for (let e of r.querySelectorAll("*")) e.shadowRoot && a(e.shadowRoot);
	};
	return a(r), i;
}
function Q(e, t) {
	S.getState().patchMapSession(e, {
		settingsTab: "components",
		selectedNodeId: t,
		selectedSceneId: null,
		selectedComponentId: null
	});
}
//#endregion
//#region src/lib/layout-runtime-gestures.ts
var zt = (e, t) => e.x < t.x + t.w && e.x + e.w > t.x && e.y < t.y + t.h && e.y + e.h > t.y, Bt = (e) => e.layout.grids[e.breakpoint].filter((t) => e.bounds.some((e) => e.id === t.id));
function Vt(e) {
	return JSON.stringify([
		e.layout.column,
		e.layout.grids[e.breakpoint],
		e.nodes.map((t) => [
			t.id,
			t.type,
			t.children,
			t.settings.on,
			Me(t, e.breakpoint)
		])
	]);
}
function Ht(e, t, n) {
	let r = (t - e.x) / e.width, i = (n - e.y) / Math.max(1, e.height);
	return r > .25 && r < .75 && i > .25 && i < .75 ? "swap" : [
		["left", r],
		["right", 1 - r],
		["top", i],
		["bottom", 1 - i]
	].reduce((e, t) => t[1] < e[1] ? t : e)[0];
}
function Ut(e, t, n, r) {
	if (t === n) return null;
	let { layout: i, breakpoint: a } = e, o = Bt(e), s = o.find((e) => e.id === t), c = o.find((e) => e.id === n);
	if (!s || !c) return null;
	let l = i.grids[a].map((e) => ({ ...e })), u = l.find((e) => e.id === t);
	if (r === "swap") Object.assign(u, {
		...c,
		id: t
	}), Object.assign(l.find((e) => e.id === n), {
		...s,
		id: n
	});
	else if (r === "left" || r === "right") {
		let e = s.y === c.y && s.h === c.h, a = o.filter((e) => e.id !== t && e.y === c.y && e.h === c.h).sort((e, t) => e.x - t.x).map((e) => l.find((t) => t.id === e.id)), d = a.find((e) => e.id === n), f = e ? s.w : Math.min(s.w, Math.max(1, Math.floor(c.w / 2))), p = Math.max(0, a.reduce((e, t) => e + t.w, 0) + f - i.column);
		if (d.w - p < 1) return null;
		d.w -= p, Object.assign(u, {
			x: 0,
			y: c.y,
			h: c.h,
			w: f
		}), a.splice(a.indexOf(d) + +(r === "right"), 0, u);
		let m = 0;
		for (let e of a) e.x = m, m += e.w;
	} else {
		let e = c.y, n = c.y + c.h, a = !0;
		for (; a;) {
			a = !1;
			for (let r of o.filter((e) => e.id !== t)) {
				if (r.y >= n || r.y + r.h <= e) continue;
				let t = Math.min(e, r.y), i = Math.max(n, r.y + r.h);
				(t !== e || i !== n) && (e = t, n = i, a = !0);
			}
		}
		let s = r === "top" ? e : n;
		for (let e of l) e.id !== t && e.y >= s && e.y++;
		Object.assign(u, {
			x: 0,
			y: s,
			w: i.column,
			h: 1
		});
	}
	let d = new Set(o.map((e) => e.id)), f = l.filter((e) => d.has(e.id));
	for (let e = 0; e < f.length; e++) for (let t = e + 1; t < f.length; t++) if (zt(f[e], f[t]) && !zt(o.find((t) => t.id === f[e].id), o.find((e) => e.id === f[t].id))) return null;
	return JSON.stringify(l) === JSON.stringify(i.grids[a]) ? null : {
		patch: { layout: {
			...i,
			grids: {
				...i.grids,
				[a]: l
			}
		} },
		label: r === "swap" ? `Swap ${t} and ${n}` : `Move ${t} ${r === "top" ? "above" : r === "bottom" ? "below" : r + " of"} ${n}`
	};
}
function Wt(e, t) {
	let n = e.nodes.find((e) => e.id === t);
	return n ? n.type === "slot" ? Re(n, e.breakpoint, Bt(e), e.nodes) : ze(n, e.breakpoint, e.nodes) : {};
}
function Gt(e, t, n, r, i = "end") {
	let { layout: a, nodes: o, breakpoint: s } = e, c = o.find((e) => e.id === t), l = e.bounds.find((e) => e.id === t);
	if (!c || !l || !Number.isFinite(r)) return null;
	let u = Wt(e, t), d = u[n]?.mode ?? (n === "width" ? "fill" : "auto"), f = (e, t) => Math.round(Math.max(t[n === "width" ? "minWidth" : "minHeight"] ?? 16, Math.min(t[n === "width" ? "maxWidth" : "maxHeight"] ?? Infinity, e))), p = f(l[n] + (i === "start" ? -r : r), u);
	if (p === Math.round(l[n])) return null;
	let m = (e, t) => ({
		...e,
		settings: {
			...e.settings,
			responsiveLayout: {
				...e.settings.responsiveLayout ?? {},
				[s]: Pe(Me(e, s), { [n]: {
					mode: "fixed",
					value: t
				} })
			}
		}
	}), h = (e, t, n) => ({
		patch: {
			layout: a,
			nodes: o.map((n) => n.id === e.id ? m(n, t) : n)
		},
		label: `${e.title || e.id}: ${t}px`,
		confirm: n,
		size: p
	});
	if (d === "fixed") return h(c, p);
	let g = Bt(e), _ = g.find((e) => e.id === t);
	if (d === "fill" && _) {
		let r = g.filter((e) => e.id !== t && e.y === _.y && e.h === _.h);
		if (n === "width") {
			let n = r.find((e) => i === "start" ? e.x + e.w === _.x : e.x === _.x + _.w), c = o.find((e) => e.id === n?.id), d = e.bounds.find((e) => e.id === n?.id), m = c ? Wt(e, c.id) : {}, g = p - l.width;
			if (n && c && d && m.width?.mode === "fixed") {
				let e = f(d.width - g, m);
				return e === Math.round(d.width) ? null : {
					...h(c, e),
					size: Math.round(l.width + d.width - e),
					label: `${t}: Fill · ${c.id}: ${e}px`
				};
			}
			if (n && c && d && (m.width?.mode ?? "fill") === "fill") {
				let e = _.w + n.w, r = l.width + d.width, o = Math.max(1, Math.ceil((u.minWidth ?? 16) / r * e), Math.ceil((r - (m.maxWidth ?? Infinity)) / r * e)), c = Math.min(e - 1, Math.floor((u.maxWidth ?? Infinity) / r * e), Math.floor((r - (m.minWidth ?? 16)) / r * e));
				if (o > c) return null;
				let f = Math.max(o, Math.min(c, Math.round(p / r * e)));
				if (f === _.w) return null;
				let h = Math.min(_.x, n.x), g = a.grids[s].map((r) => r.id === t ? {
					...r,
					x: i === "start" ? h + e - f : h,
					w: f
				} : r.id === n.id ? {
					...r,
					x: i === "start" ? h : h + f,
					w: e - f
				} : r);
				return {
					patch: { layout: {
						...a,
						grids: {
							...a.grids,
							[s]: g
						}
					} },
					label: `${t}: Fill · ${f}/${e} columns`,
					size: (l.width + d.width) * f / e
				};
			}
		} else {
			let n = r.map((e) => o.find((t) => t.id === e.id)).filter(Boolean).filter((t) => Wt(e, t.id).height?.mode !== "fill").sort((t, n) => (e.bounds.find((e) => e.id === n.id)?.height ?? 0) - (e.bounds.find((e) => e.id === t.id)?.height ?? 0))[0];
			if (n) {
				let r = f(p, Wt(e, n.id));
				return {
					...h(n, r, Wt(e, n.id).height?.mode === "fixed" ? void 0 : `${n.title || n.id} will use a fixed height of ${r}px to set this row’s height. ${c.title || t} will keep Fill.`),
					size: r
				};
			}
		}
	}
	return h(c, p, `${c.title || t} will use a fixed ${n} of ${p}px. Its ${d === "auto" ? "Auto" : "Fill"} ${n} setting will change to Fixed in this layout.`);
}
//#endregion
//#region src/lib/layout-component-drop.ts
function Kt(e, t, n, r) {
	let i = He(e.nodes, t, n, r, e.scenes);
	if (!i.ok) return {
		plan: null,
		reason: i.reason
	};
	if (e.nodes.every((e, t) => JSON.stringify(e.children ?? []) === JSON.stringify(i.nodes[t].children ?? []))) return { plan: null };
	let a = e.nodes.find((e) => e.id === t)?.title || t, o = e.nodes.find((e) => e.id === n)?.title || n;
	return { plan: {
		patch: {
			layout: {
				...e.layout,
				mountMode: "tree"
			},
			nodes: i.nodes
		},
		label: `${a} ${r === "inside" ? "→" : r === "before" ? "above" : "below"} ${o} · all layouts`
	} };
}
function qt(e, t, n, r, i) {
	let { nodes: a, bounds: o } = e, s = Ve(a), c = (e) => {
		let t = /* @__PURE__ */ new Set(), n = e;
		for (; n && !t.has(n);) t.add(n), n = s.get(n);
		return t.size;
	}, l = a.find((e) => e.id === t);
	if (!l || !Ye(l)) return { plan: null };
	let u = o.filter((e) => e.id !== t && n >= e.x && n <= e.x + e.width && r >= e.y && r <= e.y + Math.max(1, e.height)).sort((e, t) => e.width * e.height - t.width * t.height || c(t.id) - c(e.id) || Number(a.find((t) => t.id === e.id)?.type === "slot") - Number(a.find((e) => e.id === t.id)?.type === "slot")), d = (e) => a.find((t) => t.id === e.id)?.type === "slot" && n >= e.x && n <= e.x + Math.max(e.width, i * 8) && r >= e.y - i && r <= e.y + 1, f = o.find((e) => e.height < 1 && d(e)) ?? u[0] ?? o.find(d);
	if (!f) return { plan: null };
	let p = a.find((e) => e.id === f.id), m = (r - f.y) / Math.max(1, f.height), h = p.type === "slot" || qe(p, l, a) && m > .2 && m < .8 ? "inside" : m < .5 ? "before" : "after", g = Kt(e, t, p.id, h), _ = h === "inside" ? p.id : s.get(p.id), v = o.find((e) => e.id === _);
	return {
		...g,
		position: h,
		box: h === "inside" ? f : {
			...f,
			x: v?.x ?? f.x,
			width: v?.width ?? f.width,
			y: h === "after" ? f.y + f.height : f.y,
			height: 0
		}
	};
}
//#endregion
//#region src/components/layout/useLayoutContainerGestures.ts
function Jt({ root: e, map: t, document: n, bounds: r, breakpoint: i, scale: a, enabled: o }) {
	let s = (0, Z.useRef)(null), [c, l] = (0, Z.useState)(null), [u, d] = (0, Z.useState)(null), f = () => {
		let e = s.current;
		return s.current = null, e?.capture.hasPointerCapture?.(e.pointer) && e.capture.releasePointerCapture(e.pointer), l(null), e;
	}, p = (e) => {
		if (!t || G() !== t || !e.plan) return;
		let n = {
			layout: y(t.options.layout),
			nodes: X(t)
		};
		if (Vt({
			...n,
			breakpoint: i
		}) !== Vt(e.snapshot)) {
			be.info("Layout changed while you were editing. Please try again.");
			return;
		}
		try {
			let t = Ue(n, {
				layout: e.snapshot.layout,
				nodes: e.snapshot.nodes
			}, {
				layout: e.plan.patch.layout,
				nodes: e.plan.patch.nodes ?? e.snapshot.nodes
			});
			Y({
				layout: t.layout,
				...e.plan.patch.nodes ? { nodes: t.nodes } : {}
			});
		} catch {
			be.info("Layout changed while you were editing. Please try again.");
		}
	};
	(0, Z.useEffect)(() => {
		let e = (e) => {
			if (e.type === "keydown" && e.key !== "Escape") return;
			let t = s.current;
			s.current = null, t?.capture.hasPointerCapture?.(t.pointer) && t.capture.releasePointerCapture(t.pointer), l(null), t && e.type === "keydown" && (e.preventDefault(), e.stopPropagation());
		};
		d(null);
		let t = n ? [document, n] : [document];
		for (let n of t) n.addEventListener("keydown", e, !0);
		return window.addEventListener("blur", e), () => {
			for (let n of t) n.removeEventListener("keydown", e, !0);
			window.removeEventListener("blur", e), e(new Event("cancel"));
		};
	}, [
		n,
		t,
		i,
		a,
		o,
		e
	]);
	let m = (n, c, l, u = "end", d = !1) => {
		if (!o || !t || !e.current || n.button !== 0) return;
		let f = X(t).find((e) => e.id === c);
		if (!f || l === "move" && f.type !== "slot" || l === "component" && !Ye(f)) return;
		d || n.preventDefault(), n.stopPropagation(), Q(t.id, c);
		let p = d ? n.currentTarget : e.current;
		s.current = {
			id: c,
			type: l,
			edge: u,
			capture: p,
			pointer: n.pointerId,
			x: n.clientX,
			y: n.clientY,
			scale: a,
			moved: !1,
			plan: null,
			snapshot: structuredClone({
				layout: y(t.options.layout),
				nodes: X(t),
				scenes: Xe(t),
				bounds: r,
				breakpoint: i
			})
		}, p.setPointerCapture(n.pointerId);
	}, h = (t) => {
		let n = s.current, r = e.current;
		if (!n || !r || t.pointerId !== n.pointer) return;
		let i = t.clientX - n.x, o = t.clientY - n.y;
		if (!n.moved && Math.hypot(i, o) < 5) return;
		n.moved = !0;
		let c = n.snapshot.bounds.find((e) => e.id === n.id);
		if (n.type === "width" || n.type === "height") {
			let e = n.type;
			n.plan = Gt(n.snapshot, n.id, e, (e === "width" ? i : o) / n.scale, n.edge);
			let t = n.plan?.size ?? c[e];
			l({
				box: {
					...c,
					[e]: t,
					...n.edge === "start" ? { [e === "width" ? "x" : "y"]: c[e === "width" ? "x" : "y"] + c[e] - t } : {}
				},
				label: n.plan?.label ?? "No size change"
			});
			return;
		}
		let u = r.getBoundingClientRect(), d = r.closest("[data-slot=\"preview-canvas-area\"]")?.getBoundingClientRect() ?? u, f = (t.clientX - u.left) / n.scale, p = (t.clientY - u.top) / n.scale, m = f >= c.x && f <= c.x + c.width && p >= c.y && p <= c.y + c.height;
		if (t.clientX < d.left || t.clientX > d.right || t.clientY < d.top || t.clientY > d.bottom || n.type === "move" && m) {
			n.plan = null, l(null);
			return;
		}
		if (n.type === "component") {
			let e = qt(n.snapshot, n.id, f, p, 18 / n.scale), t = n.snapshot.bounds.some((t) => t.id === e.box?.id && t.height < 1 && n.snapshot.nodes.some((e) => e.id === t.id && e.type === "slot"));
			if (m && !t) {
				n.plan = null, l(null);
				return;
			}
			n.plan = e.plan, l(e.box && (e.plan || e.reason) ? {
				box: {
					...e.box,
					height: Math.max(2 / a, e.box.height)
				},
				label: e.reason ?? e.plan.label,
				invalid: !!e.reason
			} : null);
			return;
		}
		let h = n.snapshot.bounds.filter((e) => e.id !== n.id && n.snapshot.nodes.some((t) => t.id === e.id && t.type === "slot")), g = h.find((e) => f >= e.x && f <= e.x + e.width && p >= e.y && p <= e.y + Math.max(1, e.height)) ?? h.slice().sort((e, t) => Math.hypot(f - Math.max(e.x, Math.min(f, e.x + e.width)), p - Math.max(e.y, Math.min(p, e.y + e.height))) - Math.hypot(f - Math.max(t.x, Math.min(f, t.x + t.width)), p - Math.max(t.y, Math.min(p, t.y + t.height))))[0];
		if (!g) {
			n.plan = null, l(null);
			return;
		}
		let _ = Ht(g, f, p);
		n.plan = Ut(n.snapshot, n.id, g.id, _);
		let v = _ === "swap" ? g : {
			...g,
			..._ === "left" || _ === "right" ? {
				x: _ === "right" ? g.x + g.width : g.x,
				width: 2 / a
			} : {
				y: _ === "bottom" ? g.y + g.height : g.y,
				height: 2 / a
			}
		};
		l(n.plan ? {
			box: v,
			label: n.plan.label
		} : null);
	};
	return {
		begin: m,
		move: h,
		finish: (e) => {
			if (e.pointerId !== s.current?.pointer) return;
			h(e);
			let t = f();
			!t?.moved || !t.plan || (t.plan.confirm ? d(t) : p(t));
		},
		cancel: f,
		preview: c,
		active: s,
		pending: u,
		dismiss: () => d(null),
		confirm: () => {
			u && p(u), d(null);
		}
	};
}
//#endregion
//#region src/components/layout/LayoutNodeHeader.tsx
var $ = Se();
function Yt({ box: e, scale: t, slot: n, selected: r, interactive: i, onMove: a, onSelect: o, onRename: s, onHide: c, onDelete: p }) {
	let [m, h] = (0, Z.useState)(!1), g = (0, Z.useRef)(!1), v = {
		width: 12 / t,
		height: 12 / t
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-slot": "layout-node-header",
		className: U("pointer-events-auto absolute left-0 flex max-w-full items-center overflow-hidden rounded-t text-white opacity-0 group-hover/outline:opacity-100 group-focus-within/outline:opacity-100", n ? "bottom-full z-50 w-max bg-violet-600" : "top-0 z-40 w-max bg-sky-600", (r || m || e.height < 1) && "opacity-100"),
		style: {
			fontSize: 11 / t,
			lineHeight: `${18 / t}px`,
			maxWidth: e.width
		},
		children: [/* @__PURE__ */ (0, $.jsx)("button", {
			type: "button",
			className: "min-w-0 flex-1 cursor-grab touch-none select-none truncate border-0 bg-transparent px-1 py-0 text-left text-white active:cursor-grabbing",
			title: e.title,
			onClick: o,
			onPointerDown: (e) => a(e, !0),
			onDoubleClick: (e) => {
				n && (e.preventDefault(), e.stopPropagation(), s());
			},
			children: e.title
		}), /* @__PURE__ */ (0, $.jsxs)(d, {
			modal: !1,
			open: m,
			onOpenChange: h,
			children: [/* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
				asChild: !0,
				children: /* @__PURE__ */ (0, $.jsx)(ye, {
					asChild: !0,
					children: /* @__PURE__ */ (0, $.jsx)(H, {
						type: "button",
						size: "icon-xs",
						variant: "ghost",
						disabled: !i,
						"aria-label": `Show more for ${e.id}`,
						className: "shrink-0 rounded-none border-0 p-0 text-white/75 hover:bg-white/10 hover:text-white",
						style: {
							width: Math.min(e.width, 20 / t),
							height: 18 / t
						},
						onPointerDown: (e) => e.stopPropagation(),
						onClick: (e) => e.stopPropagation(),
						children: /* @__PURE__ */ (0, $.jsx)(ve, { style: v })
					})
				})
			}), /* @__PURE__ */ (0, $.jsx)(A, { children: "Show more" })] }), /* @__PURE__ */ (0, $.jsx)(_e, {
				align: "end",
				onCloseAutoFocus: (e) => {
					g.current && e.preventDefault(), g.current = !1;
				},
				children: [
					{
						Icon: nt,
						label: "Hide in this layout",
						action: c
					},
					...n ? [{
						Icon: F,
						label: "Rename",
						action: s
					}] : [],
					{
						Icon: _,
						label: "Settings",
						action: o
					},
					{
						Icon: u,
						label: n ? "Delete slot" : "Delete component",
						action: p,
						destructive: !0
					}
				].map((e) => /* @__PURE__ */ (0, $.jsxs)(I, {
					variant: "destructive" in e ? "destructive" : "default",
					onSelect: () => {
						g.current = !0, e.action();
					},
					children: [/* @__PURE__ */ (0, $.jsx)(e.Icon, {}), e.label]
				}, e.label))
			})]
		})]
	});
}
//#endregion
//#region src/components/layout/LayoutContainerOutlines.tsx
function Xt({ document: e, scale: t, onRename: n, breakpoint: r = "desktop", interactive: a = !0 }) {
	let o = pe(), s = S((e) => o ? e.mapSessions[String(o.id)]?.selectedNodeId : null), c = (0, Z.useRef)(null), [l, u] = (0, Z.useState)([]), [d, f] = (0, Z.useState)(null), p = Jt({
		root: c,
		map: o,
		document: e,
		bounds: l,
		breakpoint: r,
		scale: t,
		enabled: a
	}), h = X(o);
	(0, Z.useEffect)(() => f(null), [o]), (0, Z.useEffect)(() => {
		if (!e || !o || G() !== o) {
			u([]);
			return;
		}
		let t = 0, n = !1, r = /* @__PURE__ */ new Set(), i = /* @__PURE__ */ new Set(), a = (e) => {
			r.has(e) || (l.observe(e, {
				subtree: !0,
				childList: !0,
				attributes: !0,
				attributeFilter: [
					"style",
					"class",
					"hidden"
				]
			}), r.add(e));
			for (let t of e.querySelectorAll("*")) t.shadowRoot && a(t.shadowRoot);
		}, s = () => {
			if (t = 0, n || G() !== o) return;
			let r = X(o).filter((e) => e.type === "slot" || Ye(e)), s = Rt(e, new Map(r.map((e) => [e.id, e.title || e.id])), !0);
			u((e) => JSON.stringify(e) === JSON.stringify(s) ? e : s);
			let c = /* @__PURE__ */ new Set(), l = e.querySelector("[data-slot=\"preview-app\"]");
			if (l) {
				a(l), c.add(l);
				let e = (t) => {
					for (let e of t.querySelectorAll(".mapsvg-layout-slot, .mapsvg-layout-frame, .mapsvg-layout-component, .mapsvg-wrap[data-mapsvg-node-id]")) c.add(e);
					for (let n of t.querySelectorAll("*")) n.shadowRoot && e(n.shadowRoot);
				};
				e(l);
			}
			for (let e of i) c.has(e) || (d?.unobserve(e), i.delete(e));
			for (let e of c) i.has(e) || (d?.observe(e), i.add(e));
		}, c = () => {
			!n && !t && (t = window.requestAnimationFrame(s));
		}, l = new MutationObserver(c), d = typeof ResizeObserver > "u" ? null : new ResizeObserver(c);
		l.observe(e.body, {
			subtree: !0,
			childList: !0
		}), s();
		let f = te(c);
		return o.events?.on("layoutBreakpointChange", c), e.addEventListener("scroll", c, !0), e.defaultView?.addEventListener("resize", c), () => {
			n = !0, window.cancelAnimationFrame(t), l.disconnect(), d?.disconnect(), f(), o.events?.off?.("layoutBreakpointChange", c), e.removeEventListener("scroll", c, !0), e.defaultView?.removeEventListener("resize", c);
		};
	}, [e, o]), (0, Z.useEffect)(() => {
		let t = c.current;
		if (!t || !e) return;
		let n = (t) => {
			if (t.preventDefault(), p.active.current) return;
			let n = e.scrollingElement ?? e.documentElement, r = t.deltaMode === 1 ? 16 : t.deltaMode === 2 ? e.documentElement.clientHeight : 1;
			n.scrollTop += t.deltaY * r, n.scrollLeft += t.deltaX * r;
		};
		return t.addEventListener("wheel", n, { passive: !1 }), () => t.removeEventListener("wheel", n);
	}, [e, p.active]);
	let g = {
		width: 8 / t,
		height: 8 / t,
		borderWidth: 1 / t
	}, _ = "pointer-events-auto absolute z-[60] touch-none rounded-none border-white bg-violet-600 p-0 focus-visible:outline focus-visible:outline-2 focus-visible:outline-violet-600";
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsxs)("div", {
			ref: c,
			"data-slot": "layout-container-outlines",
			className: "absolute inset-0 z-10 overflow-hidden",
			"aria-label": "Layout containers",
			onPointerMove: p.move,
			onPointerUp: p.finish,
			onPointerCancel: () => p.cancel(),
			onLostPointerCapture: () => p.cancel(),
			children: [l.map((e) => {
				let i = h.find((t) => t.id === e.id), c = i?.type === "slot";
				return /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-container-id": c || i?.type === "frame" ? e.id : void 0,
					"data-layout-node-id": e.id,
					className: "group/outline pointer-events-none absolute",
					style: {
						left: e.x,
						top: e.y,
						width: e.width,
						height: Math.max(1, e.height)
					},
					children: [
						/* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							"aria-label": `Select ${c || i?.type === "frame" ? "container" : "component"} ${e.id}`,
							"aria-pressed": s === e.id,
							className: U("pointer-events-auto absolute inset-0 h-full w-full touch-none appearance-none border bg-transparent p-0 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-500", c ? "z-10 cursor-pointer border-violet-500/40 hover:border-violet-600 hover:bg-violet-500/5" : "cursor-grab border-dashed border-sky-500/40 hover:border-sky-600 hover:bg-sky-500/5 active:cursor-grabbing", !c && (i?.type === "frame" ? "z-20" : "z-30"), s === e.id && (c ? "border-violet-600 bg-violet-500/5" : "border-sky-600 bg-sky-500/5")),
							style: { borderWidth: (s === e.id ? 2 : 1) / t },
							onClick: () => o && Q(o.id, e.id),
							onPointerDown: c ? void 0 : (t) => p.begin(t, e.id, "component")
						}),
						/* @__PURE__ */ (0, $.jsx)(Yt, {
							box: e,
							scale: t,
							slot: c,
							selected: s === e.id,
							interactive: a,
							onMove: (t, n) => p.begin(t, e.id, c ? "move" : "component", "end", n),
							onSelect: () => o && Q(o.id, e.id),
							onRename: () => n(e.id),
							onHide: () => o && Y(lt(o, e.id, r, { hidden: !0 })),
							onDelete: () => f(e.id)
						}),
						s === e.id && a && (c || i?.type === "frame") ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
							/* @__PURE__ */ (0, $.jsx)("button", {
								type: "button",
								"aria-label": `Resize ${e.id} width from left`,
								title: "Resize width",
								className: U(_, "cursor-ew-resize"),
								style: {
									...g,
									left: -4 / t,
									top: `calc(50% - ${4 / t}px)`
								},
								onPointerDown: (t) => p.begin(t, e.id, "width", "start")
							}),
							/* @__PURE__ */ (0, $.jsx)("button", {
								type: "button",
								"aria-label": `Resize ${e.id} width`,
								title: "Resize width",
								className: U(_, "cursor-ew-resize"),
								style: {
									...g,
									right: -4 / t,
									top: `calc(50% - ${4 / t}px)`
								},
								onPointerDown: (t) => p.begin(t, e.id, "width")
							}),
							/* @__PURE__ */ (0, $.jsx)("button", {
								type: "button",
								"aria-label": `Resize ${e.id} height`,
								title: "Resize height",
								className: U(_, "cursor-ns-resize"),
								style: {
									...g,
									bottom: -4 / t,
									left: `calc(50% - ${4 / t}px)`
								},
								onPointerDown: (t) => p.begin(t, e.id, "height")
							})
						] }) : null
					]
				}, e.id);
			}), p.preview ? /* @__PURE__ */ (0, $.jsx)("div", {
				"data-slot": "layout-gesture-preview",
				className: U("pointer-events-none absolute z-[70] border-dashed", p.preview.invalid ? "border-destructive bg-destructive/10" : "border-violet-600 bg-violet-500/10"),
				style: {
					left: p.preview.box.x,
					top: p.preview.box.y,
					width: Math.max(1, p.preview.box.width),
					height: Math.max(1, p.preview.box.height),
					borderWidth: 2 / t
				},
				children: /* @__PURE__ */ (0, $.jsx)("span", {
					className: U("absolute bottom-full left-0 whitespace-nowrap rounded-t px-1 text-white", p.preview.invalid ? "bg-destructive" : "bg-violet-600"),
					style: {
						fontSize: 11 / t,
						lineHeight: `${18 / t}px`
					},
					children: p.preview.label
				})
			}) : null]
		}),
		/* @__PURE__ */ (0, $.jsx)(w, {
			open: p.pending !== null,
			onOpenChange: (e) => {
				e || p.dismiss();
			},
			children: /* @__PURE__ */ (0, $.jsxs)(m, {
				className: "sm:max-w-md",
				children: [/* @__PURE__ */ (0, $.jsxs)(Ee, { children: [/* @__PURE__ */ (0, $.jsx)(i, { children: "Use a fixed size?" }), /* @__PURE__ */ (0, $.jsx)(v, { children: p.pending?.plan?.confirm })] }), /* @__PURE__ */ (0, $.jsxs)(D, { children: [/* @__PURE__ */ (0, $.jsx)(H, {
					variant: "outline",
					onClick: p.dismiss,
					children: "Cancel"
				}), /* @__PURE__ */ (0, $.jsx)(H, {
					onClick: p.confirm,
					children: "Use fixed size"
				})] })]
			})
		}),
		/* @__PURE__ */ (0, $.jsx)(_t, {
			map: o,
			nodeId: d,
			open: d !== null,
			onOpenChange: (e) => {
				e || f(null);
			}
		}, `${o?.id}:${d}`)
	] });
}
//#endregion
//#region src/components/layout/LayoutRuntimeEditor.tsx
function Zt({ breakpoint: e, onSlotRename: t }) {
	let n = pe(), r = (0, Z.useContext)(Lt), { canUndo: a, canRedo: o } = Be(n), s = X(n), [c, u] = (0, Z.useState)(null), [p, h] = (0, Z.useState)(!1), [_, b] = (0, Z.useState)(null), [S, C] = (0, Z.useState)(""), [T, E] = (0, Z.useState)(null), O = (e) => {
		s.find((t) => t.id === e)?.type === "slot" && (b(e), C(s.find((t) => t.id === e)?.title || e), E(null));
	}, k = (t) => {
		if (!n) return;
		let r = y(n.options.layout);
		if (!r.grids[e].some((e) => e.id === t)) {
			let n = Math.max(0, ...r.grids[e].map((e) => e.y + e.h));
			Y({ layout: {
				...r,
				mountMode: "tree",
				grids: {
					...r.grids,
					[e]: [...r.grids[e], {
						id: t,
						x: 0,
						y: n,
						w: r.column,
						h: 1
					}]
				}
			} });
		}
		Q(n.id, t);
	}, j = /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-slot": "layout-runtime-toolbar",
		className: "flex flex-wrap items-center gap-2 text-xs",
		children: [/* @__PURE__ */ (0, $.jsxs)("span", {
			className: "mr-auto text-muted-foreground",
			children: ["Editing: ", /* @__PURE__ */ (0, $.jsx)("span", {
				className: "capitalize text-foreground",
				children: e
			})]
		}), /* @__PURE__ */ (0, $.jsxs)("div", {
			className: "flex flex-wrap items-center gap-1",
			children: [
				[{
					icon: wt,
					label: "Undo layout change",
					disabled: !a,
					action: () => Ge("undo")
				}, {
					icon: St,
					label: "Redo layout change",
					disabled: !o,
					action: () => Ge("redo")
				}].map((e) => /* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
					asChild: !0,
					children: /* @__PURE__ */ (0, $.jsx)("span", { children: /* @__PURE__ */ (0, $.jsx)(H, {
						size: "icon-xs",
						variant: "ghost",
						"aria-label": e.label,
						disabled: e.disabled,
						onClick: e.action,
						children: /* @__PURE__ */ (0, $.jsx)(e.icon, { className: "size-3.5" })
					}) })
				}), /* @__PURE__ */ (0, $.jsx)(A, { children: e.label })] }, e.label)),
				/* @__PURE__ */ (0, $.jsxs)(d, { children: [/* @__PURE__ */ (0, $.jsx)(ye, {
					asChild: !0,
					children: /* @__PURE__ */ (0, $.jsxs)(H, {
						size: "xs",
						variant: "outline",
						children: [/* @__PURE__ */ (0, $.jsx)(B, {}), "Copy from"]
					})
				}), /* @__PURE__ */ (0, $.jsx)(_e, { children: [
					"desktop",
					"tablet",
					"mobile"
				].filter((t) => t !== e).map((e) => /* @__PURE__ */ (0, $.jsx)(I, {
					onSelect: () => u(e),
					children: e[0].toUpperCase() + e.slice(1)
				}, e)) })] }),
				/* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
					asChild: !0,
					children: /* @__PURE__ */ (0, $.jsxs)(H, {
						size: "xs",
						variant: "outline",
						"aria-label": "Reset layout",
						onClick: () => u("reset"),
						children: [/* @__PURE__ */ (0, $.jsx)(ut, {}), "Reset"]
					})
				}), /* @__PURE__ */ (0, $.jsx)(A, { children: "Reset this layout" })] }),
				/* @__PURE__ */ (0, $.jsxs)(H, {
					size: "xs",
					variant: "outline",
					onClick: () => h(!0),
					children: [/* @__PURE__ */ (0, $.jsx)(g, {}), "Add"]
				})
			]
		})]
	});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		r.toolbar ? (0, It.createPortal)(j, r.toolbar) : null,
		/* @__PURE__ */ (0, $.jsx)(Xt, {
			document: r.document,
			scale: r.scale,
			breakpoint: e,
			interactive: r.interactive !== !1,
			onRename: O
		}),
		/* @__PURE__ */ (0, $.jsx)(We, {
			open: p,
			onOpenChange: h,
			context: {
				kind: "page-grid",
				breakpoint: e
			},
			existingSlotIds: s.map((e) => e.id),
			onAdded: k
		}),
		/* @__PURE__ */ (0, $.jsx)(w, {
			open: c !== null,
			onOpenChange: (e) => {
				e || u(null);
			},
			children: /* @__PURE__ */ (0, $.jsxs)(m, {
				className: "sm:max-w-md",
				children: [/* @__PURE__ */ (0, $.jsxs)(Ee, { children: [/* @__PURE__ */ (0, $.jsxs)(i, { children: [
					c === "reset" ? "Reset" : "Replace",
					" ",
					e,
					" layout?"
				] }), /* @__PURE__ */ (0, $.jsxs)(v, { children: [
					"Replace container positions, visibility and sizes in this layout",
					c && c !== "reset" ? ` with ${c}` : " with defaults",
					". Components and other layouts are kept. You can undo this."
				] })] }), /* @__PURE__ */ (0, $.jsxs)(D, { children: [/* @__PURE__ */ (0, $.jsx)(H, {
					variant: "outline",
					onClick: () => u(null),
					children: "Cancel"
				}), /* @__PURE__ */ (0, $.jsx)(H, {
					onClick: () => {
						n && c && Y(Ie(n, c, e)), u(null);
					},
					children: "Apply"
				})] })]
			})
		}),
		/* @__PURE__ */ (0, $.jsx)(w, {
			open: _ !== null,
			onOpenChange: (e) => {
				e || b(null);
			},
			children: /* @__PURE__ */ (0, $.jsxs)(m, {
				className: "sm:max-w-md",
				children: [
					/* @__PURE__ */ (0, $.jsxs)(Ee, { children: [/* @__PURE__ */ (0, $.jsx)(i, { children: "Rename slot" }), /* @__PURE__ */ (0, $.jsx)(v, { children: "The name is shared across all layouts." })] }),
					/* @__PURE__ */ (0, $.jsx)(De, {
						htmlFor: "layout-slot-id",
						children: "Name"
					}),
					/* @__PURE__ */ (0, $.jsx)(ne, {
						id: "layout-slot-id",
						value: S,
						onChange: (e) => {
							C(e.target.value), E(null);
						}
					}),
					T ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-xs text-destructive",
						children: T
					}) : null,
					/* @__PURE__ */ (0, $.jsxs)(D, { children: [/* @__PURE__ */ (0, $.jsx)(H, {
						variant: "outline",
						onClick: () => b(null),
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsx)(H, {
						onClick: () => {
							let e = S.trim();
							if (!e) {
								E("Enter a name.");
								return;
							}
							if (!n || !_) return;
							let r = X(n), i = [...r.map((e) => e.id), ...Object.values(y(n.options.layout).grids).flatMap((e) => e.map((e) => e.id))], a = e === r.find((e) => e.id === _)?.title ? _ : x(e, i, { excludeId: _ });
							t(_, a, e) && (Q(n.id, a), b(null));
						},
						children: "Rename"
					})] })
				]
			})
		})
	] });
}
//#endregion
//#region src/components/MapPreview.tsx
function Qt({ mapId: e, className: t, appWidth: n = 50, onDocumentReady: r }) {
	let i = se(e), a = (0, Z.useRef)(null), o = (0, Z.useRef)(r);
	o.current = r;
	let s = (0, Z.useRef)(n);
	s.current = n;
	let c = (0, Z.useRef)(null), [l, u] = (0, Z.useState)("loading"), [d, f] = (0, Z.useState)(null);
	return (0, Z.useEffect)(() => {
		let e = a.current?.contentDocument?.querySelector("[data-slot=\"preview-app\"]");
		e && (e.style.width = `${n}%`);
	}, [n]), (0, Z.useEffect)(() => {
		let t = a.current;
		if (!t || !e) return;
		let n = new AbortController();
		ee(e);
		let r = !1, i = null, l = null, d = null, m = p(e), h = (t, n) => {
			c.current = t, V(t), re(t);
			let r = m.active;
			l = () => {
				if (!m.active || m.active !== r || m.transitioning || z(e)) return;
				let i = S.getState(), a = i.mapDrafts[String(e)];
				m.capture(t.getData());
				let o = ue(t), s = ce(o), c = i.mapBaselines[String(e)] ?? n, l = i.mapServerBaselines[String(e)] ?? a?.baselineFingerprint ?? c, u = i.mapTitleBaselines[String(e)] ?? a?.baselineTitle ?? K(o);
				if (Ce(o, c, u)) {
					a && i.clearMapDraft(e);
					return;
				}
				a?.draftFingerprint === s && a.baselineFingerprint === l && a.baselineOptionsFingerprint === c && a.baselineTitle === u && K(a.options) === K(o) || i.setMapDraft(e, {
					options: o,
					baselineFingerprint: l,
					baselineOptionsFingerprint: c,
					baselineTitle: u,
					draftFingerprint: s,
					updatedAt: Date.now()
				});
			}, d = te(l), i = window.setInterval(l, 1500), u("ready");
		}, g = () => l?.();
		return window.addEventListener("pagehide", g), (async () => {
			u("loading"), f(null);
			try {
				await m.initialize(S.getState().mapDrafts[String(e)]?.options);
				let i = new URL(window.location.href), a = i.searchParams.get("mapsvg_draft")?.split(":");
				if (a?.length === 2 && Number(a[0]) === e && (await m.select(Number(a[1])), i.searchParams.delete("mapsvg_draft"), window.history.replaceState(window.history.state, "", i.toString())), r) return;
				let l = await kt(t, n.signal);
				if (r) return;
				let u = t.contentDocument;
				Fe(u, n.signal), o.current?.(u);
				let d = u.createElement("div");
				d.dataset.slot = "preview-app", d.style.width = `${s.current}%`, d.style.margin = "auto", d.style.flexShrink = "0", u.body.appendChild(d);
				let f = u.createElement("div");
				f.id = `mapsvg-admin-preview-${e}`, f.className = "mapsvg", f.setAttribute("data-id", String(e)), f.style.width = "100%", f.style.height = "auto", d.appendChild(f);
				let p = null, g = !1, _ = m.offline ? m.active?.snapshot : void 0, v = _?.options;
				_ && (g = !0);
				let y, b = new Promise((e, t) => {
					y = t;
				}), x = new l.map(f, {
					id: e,
					..._ ?? {},
					..._ ? { version: String(_.version ?? "9.0.0") } : {},
					options: {
						..._?.options ?? {},
						id: e
					}
				}, {
					prefetch: !_,
					offline: !!_,
					inBackend: !0,
					fetchMapData: At,
					svgImageBase: m.active?.draft.svgImageBase,
					fallbackMapData: (e) => ({
						map: m.cachedPreview(e),
						offlineCached: !0
					}),
					resolveSvgFile: (e, t, n) => m.previewSvg(e, t, n),
					onLoadError: (e) => y?.(e),
					resolvePrefetchedOptions: (t) => {
						let n = S.getState();
						p = ce(t), n.setMapServerBaseline(e, p);
						let r = K(t);
						n.setMapTitleBaseline(e, r);
						let i = m.active;
						if (!i) throw Error(m.versions.some((e) => e.engine === 8) ? "A v9 draft could not be prepared. Your published map still uses v8. Open Versions to use the old editor or branch a new draft." : "No active App draft");
						let a = Number(i.snapshot.svgFileLastChanged);
						c.current?.id === e && Number.isSafeInteger(a) && a > 0 && (c.current.svgFileLastChanged = a), g = !0;
						let o = n.mapDrafts[String(e)];
						return o && n.setMapDraft(e, {
							...o,
							conflicted: !1,
							baselineTitle: r
						}), v = i.snapshot.options, v;
					}
				});
				if (c.current = x, await Promise.race([new Promise((e) => {
					x.events.once("afterInit", () => e());
				}), b]), r) {
					try {
						x.destroy();
					} catch {}
					return;
				}
				v && !Object.hasOwn(v, "useShadowRoot") && delete x.options.useShadowRoot;
				let C = S.getState(), w = ce(ue(x)), T = C.mapDrafts[String(e)], E = g && T?.baselineOptionsFingerprint ? T.baselineOptionsFingerprint : w;
				C.setMapBaseline(e, E), C.mapTitleBaselines[String(e)] === void 0 && C.setMapTitleBaseline(e, T?.baselineTitle ?? K(ue(x))), p || C.setMapServerBaseline(e, T?.baselineFingerprint ?? w), g && T && Ce(T.options, E, C.mapTitleBaselines[String(e)] ?? T.baselineTitle) && C.clearMapDraft(e), h(x, E);
			} catch (e) {
				if (r) return;
				console.error("[mapsvg-admin-react] MapPreview failed", e), f(e instanceof Error ? e.message : String(e)), u("error");
			}
		})(), () => {
			r = !0, n.abort(), window.removeEventListener("pagehide", g), d?.(), i != null && window.clearInterval(i), l?.();
			let e = c.current;
			if (e) {
				G() === e && re(null);
				try {
					e.destroy();
				} catch {}
				c.current = null;
			}
			t.removeAttribute("srcdoc"), t.src = "about:blank";
		};
	}, [e]), /* @__PURE__ */ (0, $.jsxs)("div", {
		className: U("relative h-full w-full", t),
		children: [
			i?.offline ? /* @__PURE__ */ (0, $.jsx)("p", {
				role: "status",
				className: "absolute inset-x-0 top-0 z-20 border-b bg-amber-50 px-3 py-2 text-xs text-amber-900",
				children: "Server unavailable — editing a local copy. Changes will sync when the connection returns."
			}) : null,
			l === "loading" ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "absolute inset-0 z-10 flex flex-col gap-2 bg-background/80 p-3",
				children: [/* @__PURE__ */ (0, $.jsx)(M, { className: "h-8 w-1/3" }), /* @__PURE__ */ (0, $.jsx)(M, { className: "min-h-[12rem] w-full" })]
			}) : null,
			l === "error" ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "absolute inset-0 z-10 flex items-center justify-center bg-background p-4 text-center text-sm text-destructive",
				children: d ?? "Failed to load map"
			}) : null,
			/* @__PURE__ */ (0, $.jsx)("iframe", {
				ref: a,
				title: "Map preview",
				className: "block h-full w-full border-0 bg-white"
			}, e)
		]
	});
}
//#endregion
//#region src/components/MapPreviewCanvas.tsx
function $t({ mapId: e, device: t, orientation: n = at(t), active: r, notice: i, layout: a, recordRole: o }) {
	let s = a != null, c = (0, Z.useRef)(null), [u, d] = (0, Z.useState)({
		width: 800,
		height: 600
	}), [p, m] = (0, Z.useState)(() => {
		let t = S.getState().mapSessions[String(e)], n = ((e) => typeof e.zoom == "number" && e.zoom > 1 ? {
			...e,
			zoom: 1,
			pan: Le(e.pan, {
				x: 0,
				y: 0
			}, e.zoom, 1)
		} : e)((s ? t?.layoutCanvas ?? t?.previewCanvas : t?.previewCanvas ?? t?.layoutCanvas) ?? rt);
		return {
			preview: {
				...t?.previewCanvas ?? rt,
				zoom: n.zoom,
				pan: n.pan
			},
			layout: {
				...t?.layoutCanvas ?? rt,
				zoom: n.zoom,
				pan: n.pan
			}
		};
	}), h = s ? p.layout : p.preview, g = (0, Z.useCallback)((e) => {
		m((t) => {
			let n = s ? "layout" : "preview", r = typeof e == "function" ? e(t[n]) : e;
			return {
				preview: {
					...t.preview,
					zoom: r.zoom,
					pan: r.pan
				},
				layout: {
					...t.layout,
					zoom: r.zoom,
					pan: r.pan
				},
				[n]: r
			};
		});
	}, [s]);
	(0, Z.useEffect)(() => {
		o && g((e) => ({
			...e,
			tool: "arrow"
		}));
	}, [
		o,
		S((t) => t.mapSessions[String(e)]?.positionField),
		g
	]);
	let [_, v] = (0, Z.useState)(null), [y, b] = (0, Z.useState)(null), [x, C] = (0, Z.useState)(null), [w, T] = (0, Z.useState)(!1), [E, D] = (0, Z.useState)(!1), O = (0, Z.useRef)(!1), k = (0, Z.useRef)(null), j = Je(t, n), M = $e(t, n), N = gt(p.preview, t, n), P = t === "mobile" ? [100] : t === "tablet" && n === "landscape" || N === 70 ? [
		25,
		50,
		70,
		75,
		100
	] : ft, F = h.zoom === "fit-app" && x?.profile === M && x.appWidth === N ? it(u, j, x.bounds) : {
		scale: Qe(u, j),
		pan: {
			x: 0,
			y: 0
		}
	}, I = typeof h.zoom == "number" ? h.zoom : F.scale, L = typeof h.zoom == "number" ? h.pan : F.pan, R = h.tool === "hand" || w, z = (0, Z.useRef)({
		view: h,
		scale: I,
		pan: L,
		hand: R
	});
	z.current = {
		view: h,
		scale: I,
		pan: L,
		hand: R
	};
	let B = (0, Z.useCallback)((e) => v(e), []);
	return (0, Z.useEffect)(() => {
		let e = c.current;
		if (!e) return;
		let t = () => {
			let { width: t, height: n } = e.getBoundingClientRect();
			t > 0 && n > 0 && d({
				width: t,
				height: n
			});
		};
		if (t(), typeof ResizeObserver > "u") return;
		let n = new ResizeObserver(t);
		return n.observe(e), () => n.disconnect();
	}, []), (0, Z.useEffect)(() => {
		if (!_ || !r) return;
		let e = _.querySelector("[data-slot=\"preview-app\"]");
		if (!e) return;
		let t = () => {
			let { x: t, y: n, width: r, height: i } = e.getBoundingClientRect();
			r <= 0 || i <= 0 || C((e) => e?.profile === M && e.appWidth === N && e.bounds.x === t && e.bounds.y === n && e.bounds.width === r && e.bounds.height === i ? e : {
				profile: M,
				appWidth: N,
				bounds: {
					x: t,
					y: n,
					width: r,
					height: i
				}
			});
		};
		t();
		let n = _.defaultView?.ResizeObserver ?? (typeof ResizeObserver < "u" ? ResizeObserver : null), i = n ? new n(t) : null;
		return i?.observe(e), i?.observe(_.body), _.defaultView?.addEventListener("resize", t), _.addEventListener("scroll", t, !0), () => {
			i?.disconnect(), _.defaultView?.removeEventListener("resize", t), _.removeEventListener("scroll", t, !0);
		};
	}, [
		_,
		r,
		s,
		M,
		N
	]), (0, Z.useEffect)(() => {
		let t = window.setTimeout(() => S.getState().patchMapSession(e, {
			previewCanvas: p.preview,
			layoutCanvas: p.layout
		}), 200);
		return () => window.clearTimeout(t);
	}, [e, p]), (0, Z.useEffect)(() => {
		if (!r) {
			T(!1);
			return;
		}
		let e = (e) => {
			if (e.code !== "Space" || e.altKey || e.ctrlKey || e.metaKey) return;
			let t = e.composedPath()[0];
			t?.closest?.("input,textarea,select,button,a[href],[contenteditable]:not([contenteditable=\"false\"]),[role=\"textbox\"],[role=\"combobox\"],[role=\"slider\"],[role=\"switch\"]") || e.currentTarget === document && !O.current && !c.current?.contains(t ?? null) || (e.preventDefault(), e.stopImmediatePropagation(), T(!0));
		}, t = (e) => {
			(e.type !== "keyup" || e.code === "Space") && T(!1);
		};
		for (let n of [document, _].filter((e) => !!e)) n.addEventListener("keydown", e, !0), n.addEventListener("keyup", t, !0);
		return window.addEventListener("blur", t), () => {
			for (let n of [document, _].filter((e) => !!e)) n.removeEventListener("keydown", e, !0), n.removeEventListener("keyup", t, !0);
			window.removeEventListener("blur", t);
		};
	}, [
		r,
		_,
		s
	]), (0, Z.useEffect)(() => {
		T(!1), k.current = null, D(!1);
	}, [r, s]), (0, Z.useEffect)(() => {
		let e = c.current;
		if (!e || !r) return;
		let t = (t) => {
			let { view: n, scale: r, pan: i, hand: a } = z.current;
			if (!a) return;
			t.preventDefault();
			let o = e.getBoundingClientRect(), s = dt(r * Math.exp(-t.deltaY * (t.deltaMode === 1 ? .05 : .002))), c = Le(i, {
				x: t.clientX - o.left - o.width / 2,
				y: t.clientY - o.top - o.height / 2
			}, r, s);
			g({
				...n,
				zoom: s,
				pan: c
			});
		};
		return e.addEventListener("wheel", t, { passive: !1 }), () => e.removeEventListener("wheel", t);
	}, [
		r,
		s,
		g
	]), /* @__PURE__ */ (0, $.jsxs)("div", {
		className: r ? "absolute inset-0 flex flex-col" : "hidden",
		"data-slot": "preview-canvas",
		children: [
			s ? /* @__PURE__ */ (0, $.jsx)("div", {
				ref: b,
				"data-slot": "layout-toolbar-host",
				className: "absolute inset-x-0 top-0 z-30 border-b bg-background px-2 py-1"
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				ref: c,
				"data-slot": "preview-canvas-area",
				className: "relative min-h-0 flex-1 overflow-hidden bg-muted/50",
				style: {
					backgroundImage: "radial-gradient(var(--border) 1px, transparent 1px)",
					backgroundSize: "16px 16px"
				},
				onPointerEnter: () => {
					O.current = !0;
				},
				onPointerLeave: () => {
					O.current = !1;
				},
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"data-slot": "preview-viewport",
						"data-device": t,
						"data-orientation": t === "desktop" ? "landscape" : n,
						"data-scale": I,
						className: "absolute bg-white shadow-lg",
						style: {
							width: j.width,
							height: j.height,
							left: `calc(50% + ${L.x}px)`,
							top: `calc(50% + ${L.y}px)`,
							transform: `translate(-50%, -50%) scale(${I})`,
							transformOrigin: "center"
						},
						children: [/* @__PURE__ */ (0, $.jsx)("div", {
							className: "h-full",
							"data-slot": "preview-runtime-surface",
							children: /* @__PURE__ */ (0, $.jsx)(Qt, {
								mapId: e,
								appWidth: N,
								onDocumentReady: B
							})
						}), s ? /* @__PURE__ */ (0, $.jsx)(Lt.Provider, {
							value: {
								document: _,
								toolbar: y,
								scale: I,
								interactive: !R
							},
							children: /* @__PURE__ */ (0, $.jsx)("div", {
								"data-slot": "layout-canvas-content",
								className: "absolute inset-0",
								children: a
							})
						}) : null]
					}),
					R ? /* @__PURE__ */ (0, $.jsx)("div", {
						"data-slot": "canvas-hand-surface",
						role: "region",
						"aria-label": "Pan preview canvas",
						tabIndex: 0,
						className: "absolute inset-0 z-20 touch-none outline-none",
						style: { cursor: E ? "grabbing" : "grab" },
						onPointerDown: (e) => {
							e.button === 0 && (e.preventDefault(), e.currentTarget.focus(), e.currentTarget.setPointerCapture(e.pointerId), k.current = {
								id: e.pointerId,
								x: e.clientX,
								y: e.clientY,
								pan: z.current.pan
							}, D(!0));
						},
						onPointerMove: (e) => {
							let t = k.current;
							!t || t.id !== e.pointerId || g((n) => ({
								...n,
								zoom: z.current.scale,
								pan: {
									x: t.pan.x + e.clientX - t.x,
									y: t.pan.y + e.clientY - t.y
								}
							}));
						},
						onPointerUp: (e) => {
							k.current?.id === e.pointerId && (k.current = null, D(!1), e.currentTarget.releasePointerCapture(e.pointerId));
						},
						onLostPointerCapture: () => {
							k.current = null, D(!1);
						},
						onPointerCancel: () => {
							k.current = null, D(!1);
						}
					}) : null,
					i ? /* @__PURE__ */ (0, $.jsx)("div", {
						className: "pointer-events-none absolute inset-x-3 top-3 z-30",
						children: i
					}) : null
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				role: "toolbar",
				"aria-label": s ? "Layout canvas tools" : "Preview canvas tools",
				className: "flex min-h-10 shrink-0 flex-wrap items-center justify-center gap-x-3 gap-y-1 border-t bg-background px-2 py-1",
				children: [
					/* @__PURE__ */ (0, $.jsx)(je, {
						type: "single",
						variant: "outline",
						size: "sm",
						spacing: 0,
						value: R ? "hand" : "arrow",
						onValueChange: (e) => {
							(e === "hand" || e === "arrow") && g((t) => ({
								...t,
								tool: e
							}));
						},
						children: (s ? ["arrow", "hand"] : ["hand", "arrow"]).map((e) => /* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
							asChild: !0,
							children: /* @__PURE__ */ (0, $.jsx)(J, {
								value: e,
								"aria-label": e === "hand" ? "Hand" : "Arrow",
								className: "size-7 p-0 aria-[checked=true]:bg-primary aria-[checked=true]:text-primary-foreground",
								children: e === "hand" ? /* @__PURE__ */ (0, $.jsx)(Ct, { className: "size-4" }) : /* @__PURE__ */ (0, $.jsx)(Ne, { className: "size-4" })
							})
						}), /* @__PURE__ */ (0, $.jsx)(A, { children: e === "hand" ? "Hand — pan canvas · scroll to zoom · hold Space" : s ? "Arrow — edit layout containers" : "Arrow — interact with the App" })] }, e))
					}),
					/* @__PURE__ */ (0, $.jsxs)(Ae, {
						value: String(h.zoom),
						onValueChange: (e) => g((t) => {
							if (e === "fit" || e === "fit-app") return {
								...t,
								zoom: e,
								pan: {
									x: 0,
									y: 0
								}
							};
							let n = dt(Number(e));
							return {
								...t,
								zoom: n,
								pan: Le(L, {
									x: 0,
									y: 0
								}, I, n)
							};
						}),
						children: [/* @__PURE__ */ (0, $.jsx)(ke, {
							"aria-label": "Canvas zoom",
							size: "sm",
							className: "w-[156px]",
							children: typeof h.zoom == "number" ? `${Math.round(I * 100)}%` : `${h.zoom === "fit-app" ? "Fit app" : "Fit canvas"} · ${Math.round(I * 100)}%`
						}), /* @__PURE__ */ (0, $.jsxs)(Oe, {
							position: "popper",
							children: [
								/* @__PURE__ */ (0, $.jsx)(q, {
									value: "fit",
									children: "Fit canvas"
								}),
								/* @__PURE__ */ (0, $.jsx)(q, {
									value: "fit-app",
									children: "Fit app"
								}),
								tt.map((e) => /* @__PURE__ */ (0, $.jsxs)(q, {
									value: String(e),
									children: [e * 100, "%"]
								}, e)),
								typeof h.zoom == "number" && !tt.some((e) => e === h.zoom) ? /* @__PURE__ */ (0, $.jsxs)(q, {
									value: String(h.zoom),
									children: [Math.round(I * 100), "%"]
								}) : null
							]
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)(Ae, {
						value: String(N),
						disabled: t === "mobile",
						onValueChange: (e) => {
							let n = Number(e);
							t !== "mobile" && P.some((e) => e === n) && m((e) => ({
								...e,
								preview: {
									...e.preview,
									appWidths: {
										...e.preview.appWidths,
										[M]: n
									}
								}
							}));
						},
						children: [/* @__PURE__ */ (0, $.jsxs)(ke, {
							"aria-label": "App width",
							size: "sm",
							className: "w-[100px]",
							children: [
								"App · ",
								N,
								"%"
							]
						}), /* @__PURE__ */ (0, $.jsx)(Oe, {
							position: "popper",
							children: P.map((e) => /* @__PURE__ */ (0, $.jsxs)(q, {
								value: String(e),
								children: [e, "%"]
							}, e))
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)("span", {
						className: "text-xs text-muted-foreground tabular-nums",
						children: [
							j.width,
							" × ",
							j.height
						]
					})
				]
			})
		]
	});
}
//#endregion
//#region src/lib/legacy-svg-editor.ts
function en(e, t = document.baseURI) {
	let n = new URL(e, t);
	if (n.origin !== window.location.origin || !/^https?:$/.test(n.protocol)) throw Error("The SVG editor requires same-origin assets and SVG files.");
	return n.href;
}
function tn() {
	let e = Array.from(document.scripts), t = document.querySelector("script#jquery-core-js")?.src || e.find((e) => /\/jquery(?:\.min)?\.js(?:\?|$)/.test(e.src))?.src;
	if (t) return t;
	let n = e.find((e) => /\/wp-admin\/load-scripts\.php(?:\?|$)/.test(e.src))?.src, r = new URL(n ?? window.location.href), i = r.pathname.indexOf("/wp-admin/");
	if (i === -1) throw Error("The SVG editor could not find the WordPress jQuery asset.");
	return r.pathname = `${r.pathname.slice(0, i)}/wp-includes/js/jquery/jquery.min.js`, r.search = "", r.hash = "", r.href;
}
function nn(e) {
	return JSON.parse(JSON.stringify(e));
}
async function rn(e, t, n = {}) {
	let r = n.frontendParams ?? window.mapsvgFrontendParams;
	if (!r) throw Error("The SVG editor is missing its runtime configuration.");
	let i = nn(r);
	if (!i?.routes?.root || typeof t.source != "string") throw Error("The SVG editor is missing its runtime configuration or SVG file.");
	let a = en(n.pluginUrl ?? i.routes.root), o = en(t.source), s = en(n.jqueryUrl ?? tn());
	for (let e of Object.values(i.routes)) typeof e == "string" && e && en(e);
	i.styles = [], i.google_maps_api_key = "";
	let c = new AbortController(), l = !1, u = "frame", d = null, f = null, p = null, m = /* @__PURE__ */ new Set(), h, g = () => c.abort(n.signal?.reason), _ = () => {
		if (!l) {
			l = !0, h && clearTimeout(h), n.signal?.removeEventListener("abort", g), c.abort(new DOMException("SVG editor closed.", "AbortError"));
			try {
				p?.destroy();
			} catch {}
			for (let e of m) try {
				e.destroy();
			} catch {}
			m.clear();
			try {
				f?.destroy();
			} catch {}
			e.srcdoc = "", d = null, p = null, f = null;
		}
	};
	c.signal.addEventListener("abort", _, { once: !0 }), n.signal?.addEventListener("abort", g, { once: !0 }), n.signal?.aborted && g(), l || (h = setTimeout(() => c.abort(/* @__PURE__ */ Error(`The SVG editor took too long to load its ${u}.`)), n.timeoutMs ?? 3e4));
	function v() {
		if (l || c.signal.aborted) throw c.signal.reason ?? new DOMException("SVG editor closed.", "AbortError");
	}
	async function y(e) {
		v();
		let t = () => {};
		try {
			return await Promise.race([e, new Promise((e, n) => {
				t = () => n(c.signal.reason), c.signal.addEventListener("abort", t, { once: !0 });
			})]);
		} finally {
			c.signal.removeEventListener("abort", t);
		}
	}
	let b = (e) => {
		let t = new URL(en(e, a.endsWith("/") ? a : `${a}/`));
		return n.version && t.searchParams.set("v", n.version), t.href;
	};
	try {
		await y(new Promise((t, n) => {
			let r = () => {
				a(), t();
			}, i = () => {
				a(), n(/* @__PURE__ */ Error("The SVG editor frame could not load."));
			}, a = () => {
				e.removeEventListener("load", r), e.removeEventListener("error", i), c.signal.removeEventListener("abort", a);
			};
			e.addEventListener("load", r, { once: !0 }), e.addEventListener("error", i, { once: !0 }), c.signal.addEventListener("abort", a, { once: !0 }), e.srcdoc = "<!doctype html><html><head><meta charset=\"utf-8\"></head><body>\n        <div id=\"mapsvg-admin\" data-mode=\"draw\"><div id=\"mapsvg-container\"><div id=\"svg-editor-map\"></div></div>\n        <div id=\"tab_draw_region\" class=\"mapsvg-draw-controller\"></div></div></body></html>";
		})), v(), d = e.contentWindow;
		let r = e.contentDocument;
		if (!d || !r) throw Error("The SVG editor frame is unavailable.");
		r.addEventListener("keydown", (e) => {
			e.key === "Escape" && !l && n.onCloseRequest && (e.preventDefault(), e.stopImmediatePropagation(), n.onCloseRequest());
		}, !0), d.mapsvgFrontendParams = i;
		let a = (e, t = !1, n = !1) => y(new Promise((i, a) => {
			let o = t ? r.createElement("link") : r.createElement("script");
			if (o instanceof r.defaultView.HTMLLinkElement) o.rel = "stylesheet", o.href = e;
			else {
				let t = o;
				t.src = e, n && (t.type = "module");
			}
			o.onload = () => {
				o.onload = null, o.onerror = null, i();
			}, o.onerror = () => {
				o.onload = null, o.onerror = null, a(/* @__PURE__ */ Error(`The SVG editor could not load ${e}.`));
			}, r.head.appendChild(o);
		}));
		u = "styles", await Promise.all([
			"js/vendor/bootstrap/bootstrap.min.css",
			"js/vendor/bootstrap-icons/font/bootstrap-icons.css",
			"js/vendor/bootstrap-colorpicker/bootstrap-colorpicker.min.css",
			"js/vendor/select2/select2.min.css",
			"css/mapsvg-admin.css",
			"dist/mapsvg-bundle.css"
		].map((e) => a(b(e), !0)));
		let g = r.createElement("style");
		g.textContent = "html,body{height:100%;margin:0;overflow:hidden}#mapsvg-admin{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr) minmax(240px,30%);height:100%;padding:0;margin:0}\n      #mapsvg-admin[data-mode=draw] #mapsvg-container{position:relative;inset:auto;width:auto;min-width:0;min-height:0;padding:0 0 32px 52px;overflow:hidden}\n      #svg-editor-map{width:100%;height:100%}#mapsvg-container>.mapsvg-wrap-all{height:100%;width:100%}\n      #mapsvg-container>.mapsvg-view{position:absolute;inset:0;pointer-events:none}#mapsvg-draw-status-line{pointer-events:none}\n      #tab_draw_region{position:relative;min-width:0;overflow:auto;border-left:1px solid #ddd}#tab_draw_region .mapsvg-view,#tab_draw_region .mapsvg-view-wrap,#tab_draw_region .mapsvg-view-content{position:relative;height:auto;overflow:visible}\n      #tab_draw_region .form-group{margin-bottom:12px}#tab_draw_region .mapsvg-view-padding{padding:12px}", r.head.appendChild(g), u = "jQuery", await a(s), u = "vendor dependencies";
		for (let e of [
			"js/vendor/handlebars/handlebars.min.js",
			"js/vendor/handlebars/handlebars-helpers.js",
			"js/vendor/select2/select2.full.min.js",
			"js/vendor/nanoscroller/jquery.nanoscroller.min.js",
			"js/vendor/typeahead/bloodhound.js",
			"js/vendor/typeahead/typeahead.jquery.js",
			"js/vendor/popper/popper.min.js",
			"js/vendor/bootstrap/bootstrap.min.js",
			"js/vendor/bootstrap-colorpicker/bootstrap-colorpicker.min.js",
			"js/vendor/jquery-growl/jquery.growl.js",
			"dist/mapsvg-extension-host.js"
		]) await a(b(e));
		u = "runtime", await a(b("dist/mapsvg.js"), !1, !0), d.mapsvg?.initialized || await y(new Promise((e) => {
			d.addEventListener("mapsvgClientInitialized", () => e(), { once: !0 });
		})), u = "drawing tools";
		for (let e of [
			"js/mapsvg-admin/core/path-data-polyfill.js",
			"js/mapsvg-admin/core/controller.js",
			"js/mapsvg-admin/modules/draw/draw-controller.js",
			"js/mapsvg-admin/modules/draw/draw-region-controller.js"
		]) await a(b(e));
		let x = d.jQuery;
		u = "drawing templates";
		let S = {};
		for (let e of ["draw", "draw-region"]) {
			let t = await y(fetch(b(`js/mapsvg-admin/modules/draw/${e}.html`), {
				credentials: "same-origin",
				signal: c.signal
			}));
			if (!t.ok) throw Error(`The SVG editor could not load its ${e} template.`);
			let n = await y(t.text());
			S[e] = {};
			let i = r.createElement("template");
			i.innerHTML = n;
			for (let t of i.content.querySelectorAll("script[data-name]")) S[e][t.dataset.name] = d.Handlebars.compile(t.textContent);
		}
		d.MapSVGAdminController.prototype._init = function() {
			v(), this.scrollable = !1, this.templates = { ...S[this.name] }, this.templatesLoaded = !0, this.render();
		};
		let C = {
			async loadController(e, t) {
				if (v(), t !== "draw-region") throw Error("Unsupported SVG editor controller.");
				let n = new d.MapSVGAdminDrawRegionController(e, C, f);
				return m.add(n), n;
			},
			unloadController(e) {
				m.delete(e), e.destroy();
			}
		};
		return u = "SVG file", f = new d.mapsvg.map(r.getElementById("svg-editor-map"), {
			options: {
				source: o,
				width: t.width,
				height: t.height,
				viewBox: nn(t.viewBox ?? []),
				responsive: !0,
				useShadowRoot: !1,
				events: {},
				middlewares: {},
				menu: { on: !1 },
				filters: { on: !1 },
				layersControl: { on: !1 },
				googleMaps: { on: !1 }
			},
			version: n.version,
			svgFileLastChanged: n.svgFileLastChanged
		}, {
			prefetch: !1,
			inBackend: !1
		}), await y(new Promise((e) => f.events.once("afterInit", e))), v(), f.setDrawMode(!0), p = new d.MapSVGAdminDrawController("mapsvg-container", C, f), p.readOnly = !1, p.saveSvg = () => {
			throw Error("SVG persistence belongs to the React dialog.");
		}, p.viewDidAppear(), x(r.body).off("click.mapsvg-save-svg").off("click.mapsvg-save-copy"), h && clearTimeout(h), {
			get dirty() {
				return v(), !!(p.changes.length || p.editingShape?.unclosed);
			},
			exportSvg() {
				return v(), p.exportSvg();
			},
			dispose: _
		};
	} catch (e) {
		throw _(), !(e instanceof Error) && !(e instanceof DOMException) && e && typeof e == "object" && "message" in e && typeof e.message == "string" ? Error(e.message) : e;
	}
}
//#endregion
//#region src/lib/svg-editor-mode.ts
var an = "native";
function on() {
	return new URLSearchParams(window.location.search).get("mapsvg_svg_editor") === "legacy" ? "legacy" : an;
}
//#endregion
//#region src/components/settings/map/MapSvgDrawDialog.tsx
var sn = h(() => import("./SvgEditorWorkspace-BmAgbPNp.js").then((e) => ({ default: e.SvgEditorWorkspace })));
function cn({ map: e, iconOnly: t = !1 }) {
	let [r, a] = (0, Z.useState)(null), o = (0, Z.useRef)(null), [u, d] = (0, Z.useState)(null), [h, g] = (0, Z.useState)(null), [_, v] = (0, Z.useState)(null), [y, x] = (0, Z.useState)(!1), [S, T] = (0, Z.useState)(!1), [E, O] = (0, Z.useState)(!1), [j, M] = (0, Z.useState)(null), N = (0, Z.useCallback)((e) => o.current === e && !e.abort.signal.aborted && oe(e.owner), []), P = (0, Z.useCallback)(() => {
		let e = o.current;
		o.current = null, e?.abort.abort(), e?.viewport?.dispose(), e?.editor?.dispose(), d(null), g(null), a(null), x(!1), T(!1), O(!1), M(null);
	}, []), F = (0, Z.useCallback)(() => {
		o.current?.submitted || P();
	}, [P]), I = (0, Z.useCallback)(() => {
		let e = o.current;
		if (!(!e || e.submitted || !N(e))) try {
			(e.native ? e.native.getState().dirty : e.editor?.dirty) ? d(e) : F();
		} catch (e) {
			M(e instanceof Error ? e.message : "The SVG changes could not be checked.");
		}
	}, [F, N]);
	(0, Z.useLayoutEffect)(() => {
		o.current && o.current.owner.map !== e && P();
	}, [e, P]), (0, Z.useLayoutEffect)(() => () => {
		let e = o.current;
		o.current = null, e?.abort.abort(), e?.viewport?.dispose(), e?.editor?.dispose();
	}, []), (0, Z.useEffect)(() => {
		let e = () => {
			o.current && !N(o.current) && P();
		}, t = ae(e), n = te(e);
		return () => {
			t(), n();
		};
	}, [N, P]), (0, Z.useEffect)(() => {
		if (r) {
			if (r.mode === "native") {
				let e = p(r.owner.map.id);
				return import("./native-svg-editor-RTM022GK.js").then(({ createNativeSvgEditor: t }) => t(r.options, {
					signal: r.abort.signal,
					svgFileLastChanged: r.svgFileLastChanged,
					load: e.ready ? (t) => e.previewSvg(r.owner.source, r.svgFileLastChanged ?? 0, t) : void 0
				})).then((e) => {
					if (!N(r)) {
						e.dispose();
						return;
					}
					r.editor = e, r.native = e, g(e);
				}).catch((e) => {
					N(r) && M(e instanceof Error ? e.message : "The SVG editor could not load.");
				}), () => {
					r.abort.abort(), r.viewport?.dispose(), r.editor?.dispose();
				};
			}
			if (_) return rn(_, r.options, {
				signal: r.abort.signal,
				onCloseRequest: I,
				svgFileLastChanged: r.svgFileLastChanged
			}).then((e) => {
				if (!N(r)) {
					e.dispose();
					return;
				}
				r.editor = e, x(!0);
			}).catch((e) => {
				N(r) && M(e instanceof Error ? e.message : "The SVG editor could not load.");
			}), () => {
				r.abort.abort(), r.editor?.dispose();
			};
		}
	}, [
		r,
		_,
		N,
		I
	]);
	let L = () => {
		if (!(!e || G() !== e)) try {
			let t = {
				owner: xe(e),
				options: ue(e),
				mode: on(),
				svgFileLastChanged: e.svgFileLastChanged,
				abort: new AbortController(),
				busy: !1,
				submitted: !1
			};
			o.current = t, M(null), x(!1), a(t);
		} catch (e) {
			M(e instanceof Error ? e.message : "The SVG editor could not open.");
		}
	}, R = async () => {
		let e = o.current;
		if (!(!e?.editor || e.busy || !N(e))) {
			e.busy = !0, T(!0), M(null);
			try {
				e.viewport?.prepareSave();
				let t = e.editor.exportSvg();
				if (!N(e)) return;
				await he(e.owner, t, {
					signal: e.abort.signal,
					resetGeometry: e.editor.geometryChanged,
					onSubmitted: () => {
						N(e) && (e.submitted = !0, O(!0));
					}
				}), N(e) && P();
			} catch (t) {
				N(e) && M(t instanceof Error ? t.message : "The SVG could not be saved.");
			} finally {
				N(e) && (e.busy = !1, e.submitted = !1, T(!1), O(!1));
			}
		}
	}, z = /* @__PURE__ */ (0, $.jsx)(H, {
		type: "button",
		variant: "outline",
		size: t ? "icon-xs" : "default",
		className: t ? "size-6 p-0" : void 0,
		"aria-label": t ? "Draw" : void 0,
		"aria-haspopup": "dialog",
		disabled: !e || !e.options.source,
		onClick: L,
		children: t ? /* @__PURE__ */ (0, $.jsx)(Mt, { className: "size-3.5" }) : "Edit regions"
	});
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		t ? /* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
			asChild: !0,
			children: z
		}), /* @__PURE__ */ (0, $.jsx)(A, {
			side: "bottom",
			children: "Draw"
		})] }) : z,
		!r && j ? /* @__PURE__ */ (0, $.jsx)("p", {
			role: "alert",
			className: "text-xs text-destructive",
			children: j
		}) : null,
		/* @__PURE__ */ (0, $.jsx)(w, {
			open: r != null,
			onOpenChange: (e) => {
				e || F();
			},
			children: /* @__PURE__ */ (0, $.jsxs)(m, {
				"data-slot": "map-svg-draw-dialog",
				showCloseButton: !1,
				"aria-describedby": void 0,
				onEscapeKeyDown: (e) => {
					let t = e.composedPath()[0];
					e.preventDefault(), !(E || t?.closest?.("input,textarea,select,[contenteditable=true]") || o.current?.viewport?.cancelInteraction()) && I();
				},
				onPointerDownOutside: (e) => e.preventDefault(),
				onWheel: (e) => e.stopPropagation(),
				onTouchMove: (e) => e.stopPropagation(),
				className: "h-[calc(100%-2rem)] w-[calc(100%-2rem)] max-w-none grid-rows-[auto_minmax(0,1fr)_auto] gap-0 overflow-hidden p-0 sm:max-w-none",
				children: [
					/* @__PURE__ */ (0, $.jsx)(Ee, {
						className: "border-b px-4 py-3",
						children: /* @__PURE__ */ (0, $.jsx)(i, {
							className: "text-sm",
							children: "SVG editor"
						})
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "relative flex min-h-0 min-w-0 flex-col overflow-hidden",
						children: [
							!y && !j ? /* @__PURE__ */ (0, $.jsx)("p", {
								role: "status",
								className: "p-4 text-sm text-muted-foreground",
								children: "Loading SVG editor…"
							}) : null,
							j ? /* @__PURE__ */ (0, $.jsx)("p", {
								role: "alert",
								className: "p-4 text-sm text-destructive",
								children: j
							}) : null,
							r?.mode === "native" && h ? /* @__PURE__ */ (0, $.jsx)(sn, {
								editor: h,
								busy: S,
								onClose: I,
								onReady: (e) => {
									N(r) ? (r.viewport = e, x(!0)) : e.dispose();
								}
							}) : null,
							r?.mode === "legacy" ? /* @__PURE__ */ (0, $.jsx)("iframe", {
								ref: v,
								title: "SVG region editor",
								inert: S,
								className: "min-h-0 w-full flex-1 border-0"
							}) : null
						]
					}),
					/* @__PURE__ */ (0, $.jsxs)(D, {
						"data-slot": "map-svg-draw-footer",
						className: "border-t bg-background px-4 py-2",
						children: [/* @__PURE__ */ (0, $.jsx)(H, {
							type: "button",
							variant: "outline",
							size: "xs",
							disabled: E,
							onClick: F,
							children: "Close"
						}), /* @__PURE__ */ (0, $.jsx)(H, {
							type: "button",
							size: "xs",
							disabled: !y || S,
							onClick: () => void R(),
							children: S ? "Saving…" : "Save"
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, $.jsx)(k, {
			open: u !== null,
			onOpenChange: (e) => {
				e || d(null);
			},
			children: /* @__PURE__ */ (0, $.jsxs)(C, { children: [/* @__PURE__ */ (0, $.jsxs)(de, { children: [/* @__PURE__ */ (0, $.jsx)(b, { children: "Discard SVG changes?" }), /* @__PURE__ */ (0, $.jsx)(fe, { children: "Your SVG changes have not been saved. Closing the editor will discard them." })] }), /* @__PURE__ */ (0, $.jsxs)(n, { children: [/* @__PURE__ */ (0, $.jsx)(s, {
				size: "sm",
				children: "Cancel"
			}), /* @__PURE__ */ (0, $.jsx)(c, {
				size: "sm",
				variant: "destructive",
				onClick: () => {
					u && u === o.current && N(u) && !u.submitted && F();
				},
				children: "Discard changes"
			})] })] })
		})
	] });
}
//#endregion
//#region src/components/states/PageSceneSwitcher.tsx
function ln({ mapId: e }) {
	let n = pe(), r = (0, Z.useMemo)(() => n?.id === e ? V(n) : null, [n, e]), [, i] = (0, Z.useState)(0);
	return (0, Z.useEffect)(() => r?.subscribe(() => i((e) => e + 1)), [r]), r ? /* @__PURE__ */ (0, $.jsx)("footer", {
		"data-slot": "preview-context-toolbar",
		className: "flex h-9 shrink-0 items-center border-t border-border bg-background px-2",
		children: /* @__PURE__ */ (0, $.jsxs)(d, { children: [/* @__PURE__ */ (0, $.jsx)(ye, {
			asChild: !0,
			children: /* @__PURE__ */ (0, $.jsxs)(H, {
				type: "button",
				variant: "ghost",
				size: "sm",
				"aria-label": `Editing ${r.label()}`,
				className: "min-w-0 max-w-full justify-start gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsx)(xt, { className: "size-3.5 shrink-0" }),
					/* @__PURE__ */ (0, $.jsx)("span", {
						className: "truncate",
						children: r.label()
					}),
					/* @__PURE__ */ (0, $.jsx)(bt, { className: "size-3 shrink-0" })
				]
			})
		}), /* @__PURE__ */ (0, $.jsxs)(_e, {
			side: "top",
			align: "start",
			className: "max-w-[calc(100vw-2rem)] min-w-60",
			children: [
				/* @__PURE__ */ (0, $.jsxs)(L, {
					value: r.activeId,
					onValueChange: (e) => r.select(e),
					children: [/* @__PURE__ */ (0, $.jsx)(E, {
						value: Te,
						children: "App : Base"
					}), r.scenes().map((e) => /* @__PURE__ */ (0, $.jsxs)("div", { children: [
						/* @__PURE__ */ (0, $.jsx)(t, {}),
						/* @__PURE__ */ (0, $.jsx)(N, { children: o(e) }),
						/* @__PURE__ */ (0, $.jsx)(E, {
							value: O(e.id),
							"aria-label": `${o(e)} : Base`,
							children: "Base"
						}),
						r.graph.states.filter((t) => t.sceneId === e.id).map((t) => /* @__PURE__ */ (0, $.jsx)(E, {
							value: t.id,
							"aria-label": `${o(e)} : ${t.title}`,
							children: t.title
						}, t.id))
					] }, e.id))]
				}),
				/* @__PURE__ */ (0, $.jsx)(t, {}),
				/* @__PURE__ */ (0, $.jsx)(I, {
					onSelect: () => S.getState().patchMapSession(e, { settingsTab: "states" }),
					children: "Manage scenes"
				})
			]
		})] })
	}) : null;
}
//#endregion
//#region src/lib/action-map-targets.ts
function un(e, t, n) {
	if (!e || typeof e != "object" || Array.isArray(e)) return;
	let r = structuredClone(e), i = !1;
	for (let e of [
		"region",
		"marker",
		"directoryItem"
	]) {
		let a = r[e]?.click;
		a?.showAnotherMapNodeId === t && (a.showAnotherMapNodeId = n, i = !0);
	}
	return i ? r : void 0;
}
//#endregion
//#region src/components/MapPreviewPanel.tsx
var dn = "aria-[checked=true]:bg-primary aria-[checked=true]:text-primary-foreground aria-[checked=true]:hover:bg-primary/90 aria-[checked=true]:hover:text-primary-foreground data-[state=on]:bg-primary data-[state=on]:text-primary-foreground data-[state=on]:hover:bg-primary/90 data-[state=on]:hover:text-primary-foreground";
function fn({ mapId: e, className: t, onNewMap: n, chatId: i, onChatSaved: a, locationToolbarRef: o }) {
	let s = pe(), c = s?.id === e ? s : null, { requestMigration: u } = P(), d = S((t) => e ? t.mapSessions[String(e)] : void 0), p = S((e) => e.patchMapSession), m = S((e) => e.setMapScroll), h = r().globalQueriesEnabled, g = h && d?.recordRole != null, _ = g && d?.recordRole === "objects", v = g ? "preview" : d?.previewMode ?? "preview", b = d?.previewDevice ?? "desktop", x = d?.previewOrientations?.tablet ?? at("tablet"), C = d?.previewOrientations?.mobile ?? at("mobile"), w = b === "mobile" ? C : x, E = Je(b, w), [D, O] = (0, Z.useState)(null), k = D?.map === c ? D.breakpoint : vt(E.width);
	(0, Z.useEffect)(() => {
		if (!c || G() !== c) return;
		let e = () => {
			let e = c.getLayoutBreakpoint?.();
			e && O((t) => t?.map === c && t.breakpoint === e ? t : {
				map: c,
				breakpoint: e
			});
		};
		return e(), c.events?.on("layoutBreakpointChange", e), () => c.events?.off?.("layoutBreakpointChange", e);
	}, [c]);
	let M = (0, Z.useRef)(null), N = (0, Z.useRef)(null), F = d?.scrollPositions?.preview ?? 0, [I, L] = (0, Z.useState)(0), [z, B] = (0, Z.useState)(() => y(void 0));
	(0, Z.useEffect)(() => te(() => L((e) => e + 1)), []), (0, Z.useEffect)(() => {
		if (!c?.options || G() !== c) return;
		let e = y(c.options.layout);
		B(e);
		let t = c.options.layout;
		(typeof t != "object" || !t || !("grids" in t)) && T({ layout: e });
	}, [
		c,
		e,
		I
	]), (0, Z.useEffect)(() => {
		if (!e || !M.current) return;
		let t = F, n = window.requestAnimationFrame(() => {
			M.current && (M.current.scrollTop = t);
		});
		return () => window.cancelAnimationFrame(n);
	}, [e, F]), (0, Z.useEffect)(() => () => {
		N.current != null && window.clearTimeout(N.current);
	}, []);
	let V = !!c && c.id === e, ee = V && y(c.options?.layout).mountMode === "tree", ne = V && !ee, re = (0, Z.useMemo)(() => R("ai-start-screen"), [])?.Panel, ae = /* @__PURE__ */ (0, $.jsx)("div", {
		"data-slot": "start-screen-actions",
		role: "group",
		"aria-label": "Map creation",
		className: "flex flex-wrap justify-center gap-2 py-2",
		children: /* @__PURE__ */ (0, $.jsx)(H, {
			type: "button",
			variant: "outline",
			onClick: n,
			children: "Create new map manually"
		})
	}), oe = (0, Z.useCallback)((e, t, n) => {
		if (!c) return !1;
		let r = Ke(X(c), Xe(c), e, t, n);
		if (!r) return !1;
		let i = y(c.options.layout), a = {
			...i,
			mountMode: "tree",
			grids: {
				desktop: i.grids.desktop.map((n) => n.id === e ? {
					...n,
					id: t
				} : n),
				tablet: i.grids.tablet.map((n) => n.id === e ? {
					...n,
					id: t
				} : n),
				mobile: i.grids.mobile.map((n) => n.id === e ? {
					...n,
					id: t
				} : n)
			}
		}, o = un(c.options.actions, e, t), s = st(c.options.mobileView, e, t);
		return Y({
			nodes: Ze(r.nodes),
			scenes: r.scenes,
			layout: a,
			...o ? { actions: o } : {},
			...s ? { mobileView: s } : {}
		}), B(a), !0;
	}, [c]), se = () => u(() => {
		if (!c) return;
		let e = {
			...y(c.options.layout),
			mountMode: "tree"
		};
		T({ layout: e }), B(e);
	}), ce = (0, Z.useMemo)(() => {
		let e = z.grids[k] ?? [], t = c ? yt(X(c), "map") : void 0, n = X(c), r = Ve(n), i = /* @__PURE__ */ new Set(), a = n.find((e) => e.id === "map");
		for (; a && !i.has(a.id);) {
			if (i.add(a.id), ct(a, k, z)) return !1;
			a = n.find((e) => e.id === r.get(a.id));
		}
		return e.some((e) => (e.id === (t || "Main") || e.id === "Map") && !X(c).some((t) => t.id === e.id && ct(t, k, z)));
	}, [
		z,
		k,
		c,
		I
	]);
	return (0, Z.useEffect)(() => {
		c && G() === c && c.setLayoutPreviewBreakpoint?.(null);
	}, [
		c,
		v,
		b
	]), /* @__PURE__ */ (0, $.jsxs)("div", {
		"data-slot": "map-preview-panel",
		className: U("relative flex h-full min-h-0 flex-col overflow-hidden", t),
		children: [
			e ? /* @__PURE__ */ (0, $.jsxs)(j, {
				disableHoverableContent: !0,
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					"data-slot": "preview-toolbar",
					className: "flex h-10 shrink-0 items-center justify-between gap-1.5 border-b bg-transparent px-2",
					children: [/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex min-w-0 items-center gap-3",
						children: [/* @__PURE__ */ (0, $.jsx)(je, {
							type: "single",
							variant: "outline",
							size: "sm",
							spacing: 0,
							value: g ? d?.recordRole ?? "regions" : v,
							onValueChange: (t) => {
								(t === "regions" || t === "objects") && ot(e, t), (t === "layout" || t === "preview") && (h ? et(e, t) : p(e, { previewMode: t }));
							},
							className: "justify-start",
							children: [
								[
									"preview",
									"Preview",
									nt
								],
								[
									"layout",
									"Edit Layout",
									ht
								],
								[
									"regions",
									"Edit regions",
									pt
								],
								[
									"objects",
									"Edit locations",
									Tt
								]
							].filter(([e]) => h || e === "preview" || e === "layout").map(([e, t, n]) => /* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
								asChild: !0,
								children: /* @__PURE__ */ (0, $.jsx)(J, {
									value: e,
									"aria-label": t,
									className: U("size-6 p-0", dn),
									children: /* @__PURE__ */ (0, $.jsx)(n, { className: "size-3.5" })
								})
							}), /* @__PURE__ */ (0, $.jsx)(A, {
								side: "bottom",
								children: t
							})] }, e))
						}), /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex items-center gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsxs)(je, {
								type: "single",
								variant: "outline",
								size: "sm",
								spacing: 0,
								value: b,
								onValueChange: (t) => {
									(t === "desktop" || t === "tablet" || t === "mobile") && e && p(e, { previewDevice: t });
								},
								className: "justify-start",
								children: [
									/* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
										asChild: !0,
										children: /* @__PURE__ */ (0, $.jsx)(J, {
											value: "desktop",
											"aria-label": "Desktop",
											className: U("size-6 p-0", dn),
											children: /* @__PURE__ */ (0, $.jsx)(jt, { className: "size-3.5" })
										})
									}), /* @__PURE__ */ (0, $.jsx)(A, {
										side: "bottom",
										children: "Desktop"
									})] }),
									/* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
										asChild: !0,
										children: /* @__PURE__ */ (0, $.jsx)(J, {
											value: "tablet",
											"aria-label": "Tablet",
											className: U("size-6 p-0", dn),
											children: /* @__PURE__ */ (0, $.jsx)(Ft, { className: U("size-3.5", x === "landscape" && "rotate-90") })
										})
									}), /* @__PURE__ */ (0, $.jsx)(A, {
										side: "bottom",
										children: "Tablet"
									})] }),
									/* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
										asChild: !0,
										children: /* @__PURE__ */ (0, $.jsx)(J, {
											value: "mobile",
											"aria-label": "Mobile",
											className: U("size-6 p-0", dn),
											children: /* @__PURE__ */ (0, $.jsx)(Pt, { className: U("size-3.5", C === "landscape" && "rotate-90") })
										})
									}), /* @__PURE__ */ (0, $.jsx)(A, {
										side: "bottom",
										children: "Mobile"
									})] })
								]
							}), b === "desktop" ? null : /* @__PURE__ */ (0, $.jsxs)(f, { children: [/* @__PURE__ */ (0, $.jsx)(l, {
								asChild: !0,
								children: /* @__PURE__ */ (0, $.jsx)(H, {
									type: "button",
									size: "icon-xs",
									variant: "outline",
									className: "size-6 p-0",
									"aria-label": `Rotate to ${w === "landscape" ? "portrait" : "landscape"}`,
									onClick: () => {
										e && p(e, { previewOrientations: {
											...d?.previewOrientations,
											[b]: w === "landscape" ? "portrait" : "landscape"
										} });
									},
									children: /* @__PURE__ */ (0, $.jsx)(Nt, { className: "size-3.5" })
								})
							}), /* @__PURE__ */ (0, $.jsxs)(A, {
								side: "bottom",
								children: ["Rotate to ", w === "landscape" ? "portrait" : "landscape"]
							})] })]
						})]
					}), /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex min-w-0 flex-1 items-center justify-end gap-2",
						children: [!_ && v === "preview" && c && c.options.googleMaps?.on === !0 ? /* @__PURE__ */ (0, $.jsx)(mt, { map: c }) : null, /* @__PURE__ */ (0, $.jsx)(cn, {
							map: c,
							iconOnly: !0
						})]
					})]
				}), _ && /* @__PURE__ */ (0, $.jsx)("div", {
					ref: o,
					className: "shrink-0 empty:hidden"
				})]
			}) : null,
			/* @__PURE__ */ (0, $.jsx)("div", {
				ref: M,
				onScroll: (t) => {
					if (!e) return;
					N.current != null && window.clearTimeout(N.current);
					let n = t.currentTarget.scrollTop;
					N.current = window.setTimeout(() => {
						m(e, "preview", n);
					}, 150);
				},
				className: "relative min-h-0 flex-1 overflow-hidden",
				children: e ? /* @__PURE__ */ (0, $.jsx)($t, {
					mapId: e,
					recordRole: g ? d?.recordRole ?? "regions" : void 0,
					device: b,
					orientation: w,
					active: !0,
					notice: v === "preview" && V && !ce ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "rounded-md border border-amber-400/40 bg-amber-50 px-3 py-2 text-xs text-amber-800",
						children: [
							"The map is hidden or missing from the ",
							/* @__PURE__ */ (0, $.jsx)("span", {
								className: "font-semibold capitalize",
								children: k
							}),
							" layout. Add that slot to show the map in Preview."
						]
					}) : null,
					layout: v === "layout" ? /* @__PURE__ */ (0, $.jsxs)("div", {
						"data-slot": "preview-layout-editor",
						className: "contents",
						children: [ne ? /* @__PURE__ */ (0, $.jsxs)(Ot, {
							variant: "warning",
							className: "mb-3 shrink-0",
							children: [
								/* @__PURE__ */ (0, $.jsx)(ht, {}),
								/* @__PURE__ */ (0, $.jsx)(Dt, { children: "Legacy layout" }),
								/* @__PURE__ */ (0, $.jsxs)(Et, { children: [/* @__PURE__ */ (0, $.jsx)("p", { children: "This map still uses the old container layout. Migrate to place components in the new slots." }), /* @__PURE__ */ (0, $.jsx)(H, {
									type: "button",
									size: "sm",
									onClick: se,
									children: "Migrate"
								})] })
							]
						}) : null, ee ? /* @__PURE__ */ (0, $.jsx)(Zt, {
							breakpoint: k,
							onSlotRename: oe
						}) : null]
					}) : void 0
				}, e) : re ? /* @__PURE__ */ (0, $.jsx)(re, {
					mapId: null,
					chatId: i,
					onChatSaved: a,
					startScreenActions: ae
				}) : /* @__PURE__ */ (0, $.jsx)("div", {
					className: "flex h-full items-center justify-center p-6",
					children: /* @__PURE__ */ (0, $.jsxs)(ie, {
						className: "border-0 md:p-6",
						children: [/* @__PURE__ */ (0, $.jsxs)(me, { children: [/* @__PURE__ */ (0, $.jsx)(le, {
							className: "text-xl",
							children: "Welcome to MapSVG"
						}), /* @__PURE__ */ (0, $.jsx)(ge, { children: "Select a map from Maps, or create a new one to get started." })] }), ae]
					})
				})
			}),
			/* @__PURE__ */ (0, $.jsx)("div", {
				hidden: !0,
				children: e ? /* @__PURE__ */ (0, $.jsx)(ln, { mapId: e }) : null
			})
		]
	});
}
//#endregion
export { fn as MapPreviewPanel };

//# sourceMappingURL=MapPreviewPanel-9VWJnIlT.js.map