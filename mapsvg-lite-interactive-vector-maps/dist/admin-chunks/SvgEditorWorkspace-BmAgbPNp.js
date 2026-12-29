import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Ca as t, Ct as n, Gn as r, Gr as i, Hn as a, Jr as o, St as s, Un as c, Wn as l, Xr as u, di as d, dn as f, in as p, ln as m, on as h, qr as g, rn as _, ui as v, va as y, wt as b, xt as x } from "./admin-startup-_-9Ux1Go.js";
import { n as S, r as C, t as w } from "./collapsible-CGLKPwx4.js";
import { t as T } from "./label-BvkObKit.js";
import { i as E, n as D, o as ee, t as te } from "./select-BJT9avnG.js";
import { o as ne } from "./ResponsiveLayout-DYXH7WH6.js";
import { t as re } from "./chevron-down-Bxu8_VK0.js";
import { t as O } from "./chevron-right-bT3cx1eX.js";
import { t as ie } from "./code-xml-DOTD3QJc.js";
import { n as ae, r as oe, t as se } from "./undo-2-CzsspL4H.js";
import { t as k } from "./upload-BVRvnkD1.js";
import { s as A } from "./table-BOxbfApq.js";
import { t as j } from "./ColorInput-XqmWKugs.js";
import { S as M, _ as N, b as P, d as ce, f as F, g as I, h as L, i as R, m as z, n as B, p as V, r as le, t as H, u as ue, v as de, x as U, y as fe } from "./svgRegion-DESta_IR.js";
var pe = v("magnet", [
	["path", {
		d: "m12 15 4 4",
		key: "lnac28"
	}],
	["path", {
		d: "M2.352 10.648a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.029-6.029a1 1 0 1 1 3 3l-6.029 6.029a1.205 1.205 0 0 0 0 1.704l2.296 2.296a1.205 1.205 0 0 0 1.704 0l6.365-6.367A1 1 0 0 0 8.716 4.282z",
		key: "nlhkjb"
	}],
	["path", {
		d: "m5 8 4 4",
		key: "j6kj7e"
	}]
]), me = v("panel-right", [["rect", {
	width: "18",
	height: "18",
	x: "3",
	y: "3",
	rx: "2",
	key: "afitv7"
}], ["path", {
	d: "M15 3v18",
	key: "14nvp0"
}]]), he = v("pen-tool", [
	["path", {
		d: "M15.707 21.293a1 1 0 0 1-1.414 0l-1.586-1.586a1 1 0 0 1 0-1.414l5.586-5.586a1 1 0 0 1 1.414 0l1.586 1.586a1 1 0 0 1 0 1.414z",
		key: "nt11vn"
	}],
	["path", {
		d: "m18 13-1.375-6.874a1 1 0 0 0-.746-.776L3.235 2.028a1 1 0 0 0-1.207 1.207L5.35 15.879a1 1 0 0 0 .776.746L13 18",
		key: "15qc1e"
	}],
	["path", {
		d: "m2.3 2.3 7.286 7.286",
		key: "1wuzzi"
	}],
	["circle", {
		cx: "11",
		cy: "11",
		r: "2",
		key: "xmgehs"
	}]
]), ge = v("scan", [
	["path", {
		d: "M3 7V5a2 2 0 0 1 2-2h2",
		key: "aa7l1z"
	}],
	["path", {
		d: "M17 3h2a2 2 0 0 1 2 2v2",
		key: "4qcy5o"
	}],
	["path", {
		d: "M21 17v2a2 2 0 0 1-2 2h-2",
		key: "6vwrx8"
	}],
	["path", {
		d: "M7 21H5a2 2 0 0 1-2-2v-2",
		key: "ioqczr"
	}]
]), _e = v("shapes", [
	["path", {
		d: "M8.3 10a.7.7 0 0 1-.626-1.079L11.4 3a.7.7 0 0 1 1.198-.043L16.3 8.9a.7.7 0 0 1-.572 1.1Z",
		key: "1bo67w"
	}],
	["rect", {
		x: "3",
		y: "14",
		width: "7",
		height: "7",
		rx: "1",
		key: "1bkyp8"
	}],
	["circle", {
		cx: "17.5",
		cy: "17.5",
		r: "3.5",
		key: "w3z12y"
	}]
]);
//#endregion
//#region ../svg-editor/src/viewport/coordinates.ts
function W(e, t) {
	return {
		x: t.a * e.x + t.c * e.y + t.e,
		y: t.b * e.x + t.d * e.y + t.f
	};
}
function G(e, t) {
	let n = e.getScreenCTM();
	if (!n) throw Error("SVG coordinates are unavailable.");
	return W(t, n.inverse());
}
function K(e, t, n) {
	let r = t.getScreenCTM(), i = n.getScreenCTM();
	return !r || !i ? e : W(W(e, r), i.inverse());
}
var q = (e) => e.map((e) => `${U(e.x)},${U(e.y)}`).join(" ");
//#endregion
//#region ../svg-editor/src/viewport/overlay.ts
function ve({ overlay: e, svg: t, selected: n, handles: r, active: i, unit: a, tool: o, drawing: s, hover: c }) {
	e.replaceChildren();
	let l = (t, n) => {
		let r = e.ownerDocument.createElementNS(M, t);
		for (let [e, t] of Object.entries(n)) r.setAttribute(e, t);
		r.style.cssText = `fill:${n.fill ?? "none"}!important;stroke:${n.stroke ?? "#2563eb"}!important;stroke-width:${a * Number(n["stroke-width"] ?? 1)}!important;opacity:1!important;display:inline!important;visibility:visible!important;${n["data-handle"] == null ? "pointer-events:none!important" : "pointer-events:all!important;cursor:crosshair"}`, e.appendChild(r);
	};
	if (n && n !== t && n.getBBox) try {
		let e = n.getBBox();
		l("polygon", {
			points: q([
				{
					x: e.x,
					y: e.y
				},
				{
					x: e.x + e.width,
					y: e.y
				},
				{
					x: e.x + e.width,
					y: e.y + e.height
				},
				{
					x: e.x,
					y: e.y + e.height
				}
			].map((e) => K(e, n, t))),
			"stroke-dasharray": `${3 * a} ${3 * a}`
		}), o === "select" && r.forEach((e, r) => {
			let o = K(e.point, n, t);
			if (e.anchor) {
				let r = K(e.anchor, n, t);
				l("line", {
					x1: String(o.x),
					y1: String(o.y),
					x2: String(r.x),
					y2: String(r.y),
					stroke: "#94a3b8"
				});
			}
			l("circle", {
				cx: String(o.x),
				cy: String(o.y),
				r: String(a * (e.kind === "anchor" ? 3.5 : 3)),
				fill: i?.segment === e.segment && i?.offset === e.offset ? "#2563eb" : e.kind === "control" ? "#bfdbfe" : "#fff",
				"data-handle": String(r)
			});
		});
	} catch {}
	s.length && (l("polyline", {
		points: q([...s, ...c ? [c] : []]),
		fill: "#2563eb18",
		"stroke-width": "1.5"
	}), s.forEach((e) => l("circle", {
		cx: String(e.x),
		cy: String(e.y),
		r: String(a * 3.5),
		fill: "#fff"
	})));
}
//#endregion
//#region ../svg-editor/src/viewport/SvgViewport.ts
var ye = "<!doctype html><html><head><meta charset=\"utf-8\"><meta http-equiv=\"Content-Security-Policy\" content=\"default-src 'none'; img-src http: https: data: blob:; style-src 'unsafe-inline'; font-src http: https: data:;\"><style>html,body{margin:0;width:100%;height:100%;overflow:hidden}body{background:#fafafa;background-image:radial-gradient(#d4d4d4 .7px,transparent .7px);background-size:16px 16px;user-select:none}svg{touch-action:none}</style></head><body></body></html>", be = class {
	constructor(e, t, n = {}) {
		this.editor = e, this.frame = t, this.options = n, this.svg = null, this.overlay = null, this.cleanups = [], this.camera = null, this.initial = null, this.revision = -1, this.selected = null, this.gesture = null, this.drawing = [], this.hover = null, this.activeHandle = null, this.space = !1, this.disposed = !1, this.resolveLoad = null, this.tool = "select", this.snap = !0, this.unsubscribe = e.subscribe(() => this.render());
	}
	async mount() {
		if (this.frame.setAttribute("sandbox", "allow-same-origin"), await new Promise((e) => {
			let t = () => {
				this.frame.removeEventListener("load", t), this.resolveLoad = null, e();
			};
			this.resolveLoad = t, this.frame.addEventListener("load", t), this.frame.srcdoc = ye;
		}), this.disposed) return;
		let e = this.frame.contentDocument;
		e.body.tabIndex = -1;
		let t = e.createElement("base");
		t.href = document.baseURI, e.head.prepend(t);
		let n = (t, n, r) => {
			e.addEventListener(t, n, r), this.cleanups.push(() => e.removeEventListener(t, n, r));
		};
		n("pointerdown", (e) => this.safely(() => this.down(e))), n("pointermove", (e) => this.safely(() => this.move(e))), n("pointerup", (e) => this.safely(() => this.up(e))), n("pointercancel", () => this.cancelInteraction()), n("dblclick", (e) => this.safely(() => this.doubleClick(e))), n("wheel", (e) => {
			e.preventDefault(), this.svg && this.zoomBy(Math.exp(-Math.max(-100, Math.min(100, e.deltaY)) * .008), {
				x: e.clientX,
				y: e.clientY
			});
		}, { passive: !1 }), n("keydown", (e) => this.keyDown(e)), n("keyup", (e) => {
			e.code === "Space" && (this.space = !1, this.cursor());
		});
		let r = () => {
			this.space = !1, this.cancelGesture(), this.cursor();
		};
		e.defaultView?.addEventListener("blur", r), this.cleanups.push(() => e.defaultView?.removeEventListener("blur", r));
		let i = new ResizeObserver(() => {
			this.drawOverlay(), this.reportZoom();
		});
		i.observe(this.frame), this.cleanups.push(() => i.disconnect()), this.render(), this.fit();
	}
	safely(e) {
		try {
			e();
		} catch (e) {
			this.cancelGesture(), this.options.onError?.(e instanceof Error ? e : Error(String(e)));
		}
	}
	render() {
		if (this.disposed || !this.frame.contentDocument) return;
		let e = this.editor.getState();
		if (this.revision !== e.revision || !this.svg) {
			let t = this.editor.clonePreview();
			if (t.style.width = "100%", t.style.height = "100%", t.style.display = "block", t.style.maxWidth = "none", t.style.maxHeight = "none", t.removeAttribute("x"), t.removeAttribute("y"), this.frame.contentDocument.body.replaceChildren(t), this.svg = t, this.overlay = this.frame.contentDocument.createElementNS(M, "g"), this.overlay.setAttribute("data-svg-editor-overlay", ""), this.overlay.style.cssText = "display:inline!important;opacity:1!important;visibility:visible!important;pointer-events:none", t.appendChild(this.overlay), this.revision = e.revision, !this.initial) {
				let e = (this.editor.root.getAttribute("viewBox") ?? "").trim().split(/[\s,]+/).map(Number), n = parseFloat(this.editor.root.getAttribute("width") ?? ""), r = parseFloat(this.editor.root.getAttribute("height") ?? ""), i = {
					x: 0,
					y: 0,
					width: n || 1e3,
					height: r || 700
				};
				if (e.length === 4 && e.every(Number.isFinite) && e[2] > 0 && e[3] > 0) i = {
					x: e[0],
					y: e[1],
					width: e[2],
					height: e[3]
				};
				else if (!n || !r) try {
					let e = t.getBBox();
					e.width && e.height && (i = {
						x: e.x,
						y: e.y,
						width: e.width,
						height: e.height
					});
				} catch {}
				this.initial = i, this.camera = { ...i };
			}
			this.applyCamera();
		}
		this.selected !== e.selected && (this.activeHandle = null, this.selected = e.selected), this.drawOverlay(), this.cursor();
	}
	display(e = this.editor.getState().selected) {
		return e && this.svg ? this.svg.querySelector(`[data-svg-editor-key="${e}"]`) ?? (this.svg.getAttribute("data-svg-editor-key") === e ? this.svg : null) : null;
	}
	applyCamera() {
		this.svg && this.camera && this.svg.setAttribute("viewBox", `${this.camera.x} ${this.camera.y} ${this.camera.width} ${this.camera.height}`), this.drawOverlay(), this.reportZoom();
	}
	reportZoom() {
		let e = this.svg?.getScreenCTM();
		e && this.options.onZoom?.(Math.hypot(e.a, e.b));
	}
	unit() {
		let e = this.svg?.getScreenCTM();
		return e ? 1 / Math.max(1e-4, Math.hypot(e.a, e.b)) : 1;
	}
	fit() {
		this.initial && (this.camera = {
			x: this.initial.x - this.initial.width * .05,
			y: this.initial.y - this.initial.height * .05,
			width: this.initial.width * 1.1,
			height: this.initial.height * 1.1
		}, this.applyCamera());
	}
	setZoom(e) {
		let t = this.svg?.getScreenCTM();
		t && this.zoomBy(e / Math.hypot(t.a, t.b));
	}
	zoomBy(e, t) {
		if (!this.svg || !this.camera) return;
		let n = this.svg.getScreenCTM(), r = n ? Math.hypot(n.a, n.b) : 1;
		e = Math.max(.01 / r, Math.min(64 / r, e));
		let i = t ? G(this.svg, t) : {
			x: this.camera.x + this.camera.width / 2,
			y: this.camera.y + this.camera.height / 2
		};
		this.camera = {
			x: i.x - (i.x - this.camera.x) / e,
			y: i.y - (i.y - this.camera.y) / e,
			width: this.camera.width / e,
			height: this.camera.height / e
		}, this.applyCamera();
	}
	setTool(e) {
		this.cancelInteraction(), this.tool = e, this.options.onTool?.(e), this.cursor();
	}
	cursor() {
		this.frame.contentDocument && (this.frame.contentDocument.body.style.cursor = this.space || this.tool === "hand" ? this.gesture ? "grabbing" : "grab" : this.tool === "draw" ? "crosshair" : "default");
	}
	rootPoint(e) {
		return G(this.svg, {
			x: e.clientX,
			y: e.clientY
		});
	}
	target(e) {
		let t = e.target;
		return R(t) ? t.closest("[data-svg-editor-key]") : null;
	}
	snapshotSnapping(e) {
		if (!this.snap || !this.svg) return;
		let t = [];
		for (let n of Array.from(this.svg.querySelectorAll("path,polygon,polyline,circle,ellipse,rect,line,image"))) if (!(n.closest("defs,[data-svg-editor-overlay]") || n.getAttribute("data-svg-editor-key") === e || this.display(e)?.contains(n))) try {
			let e;
			if (n.localName === "path") e = L(V(n.getAttribute("d") ?? "")).filter((e) => e.kind === "anchor").map((e) => e.point);
			else if (["polygon", "polyline"].includes(n.localName)) e = z(n.getAttribute("points") ?? "");
			else {
				let t = n.getBBox();
				e = [
					{
						x: t.x,
						y: t.y
					},
					{
						x: t.x + t.width,
						y: t.y + t.height
					},
					{
						x: t.x + t.width / 2,
						y: t.y + t.height / 2
					}
				];
			}
			t.push(...e.map((e) => K(e, n, this.svg)));
		} catch {}
		return new fe(8 * this.unit(), t);
	}
	down(e) {
		if (!this.svg || e.button > 1 || this.gesture) return;
		e.preventDefault(), this.frame.contentDocument?.body.focus({ preventScroll: !0 });
		let t = this.rootPoint(e), n = this.target(e), r = e.target;
		if (this.tool === "hand" || this.space || e.button === 1) this.gesture = {
			id: e.pointerId,
			kind: "pan",
			start: {
				x: e.clientX,
				y: e.clientY
			},
			camera: { ...this.camera },
			moved: !1
		};
		else if (this.tool === "draw") {
			this.drawing.length || (this.drawingSnap = this.snapshotSnapping(null));
			let e = this.snap ? this.drawingSnap?.nearest(t) ?? t : t;
			this.drawing.length >= 3 && P(t, this.drawing[0]) < (10 * this.unit()) ** 2 ? this.finishDrawing() : (!this.drawing.length || P(e, this.drawing[this.drawing.length - 1]) > (2 * this.unit()) ** 2) && this.drawing.push(e), this.drawOverlay();
			return;
		} else {
			let i = r.getAttribute?.("data-handle"), a = this.display(), o = this.editor.getState().selected;
			if (i != null && a && o) {
				let n = this.handles(a), r = n[Number(i)];
				if (!r) return;
				this.activeHandle = r;
				for (let e of Array.from(this.overlay?.querySelectorAll("[data-handle]") ?? [])) {
					let t = e.getAttribute("data-handle") === i, r = n[Number(e.getAttribute("data-handle"))];
					e.style.setProperty("fill", t ? "#2563eb" : r?.kind === "control" ? "#bfdbfe" : "#fff", "important");
				}
				this.editor.begin(), this.gesture = {
					id: e.pointerId,
					kind: "point",
					start: t,
					key: o,
					handle: r,
					segments: a.localName === "path" ? V(a.getAttribute("d") ?? "") : void 0,
					points: a.localName === "path" ? void 0 : z(a.getAttribute("points") ?? ""),
					snap: this.snapshotSnapping(o),
					moved: !1
				};
			} else {
				let t = a && a !== this.svg && n && a.contains(n) ? a : n, r = t?.getAttribute("data-svg-editor-key") ?? null;
				if (this.editor.select(r), this.options.onSelection?.(), this.activeHandle = null, !t || t === this.svg || !r || !t.getScreenCTM) {
					this.drawOverlay();
					return;
				}
				this.editor.begin(), this.gesture = {
					id: e.pointerId,
					kind: "move",
					start: G(t.parentElement, {
						x: e.clientX,
						y: e.clientY
					}),
					key: r,
					original: this.editor.element(r)?.getAttribute("transform") ?? "",
					moved: !1
				};
			}
		}
		this.gesture && (this.gesture.screenStart = {
			x: e.clientX,
			y: e.clientY
		}, this.gesture.kind === "pan" && this.svg.setPointerCapture(e.pointerId)), this.cursor();
	}
	move(e) {
		if (!this.svg) return;
		if (!this.gesture) {
			if (this.tool === "draw" && this.drawing.length) {
				let t = this.rootPoint(e);
				this.hover = this.snap ? this.drawingSnap?.nearest(t) ?? t : t, this.drawOverlay();
			}
			return;
		}
		let t = this.gesture;
		if (e.pointerId !== t.id) return;
		if (t.kind === "pan") {
			let n = this.svg.getScreenCTM();
			if (!n || !t.camera) return;
			let r = Math.hypot(n.a, n.b);
			this.camera = {
				...t.camera,
				x: t.camera.x - (e.clientX - t.start.x) / r,
				y: t.camera.y - (e.clientY - t.start.y) / r
			}, this.applyCamera();
			return;
		}
		if (!t.moved) {
			if (t.screenStart && P(t.screenStart, {
				x: e.clientX,
				y: e.clientY
			}) < 4) return;
			this.svg.setPointerCapture(e.pointerId), t.moved = !0;
		}
		let n = this.display(t.key), r = this.editor.element(t.key);
		if (!(!n || !r)) {
			if (t.kind === "move") {
				let i = G(n.parentElement, {
					x: e.clientX,
					y: e.clientY
				}), a = i.x - t.start.x, o = i.y - t.start.y;
				e.shiftKey && (Math.abs(a) > Math.abs(o) ? o = 0 : a = 0), Math.abs(a) + Math.abs(o) > 1e-8 && (t.moved = !0);
				let s = `translate(${U(a)} ${U(o)})${t.original ? ` ${t.original}` : ""}`;
				r.setAttribute("transform", s), n.setAttribute("transform", s);
			} else if (t.handle) {
				let i = this.rootPoint(e);
				!e.altKey && t.snap && (i = t.snap.nearest(i)), i = K(i, this.svg, n);
				let a = t.segments ? I(ce(t.segments, t.handle, i)) : N(t.points.map((e, n) => n === t.handle.segment ? i : e)), o = t.segments ? "d" : "points";
				r.setAttribute(o, a), n.setAttribute(o, a), t.moved = !0;
			}
			this.drawOverlay();
		}
	}
	up(e) {
		let t = this.gesture;
		!t || t.id !== e.pointerId || (this.gesture = null, t.kind !== "pan" && (t.moved ? this.editor.commit(t.kind === "point" ? "Move path point" : "Move shape") : this.editor.cancel()), this.cursor());
	}
	doubleClick(e) {
		if (this.tool === "draw") {
			this.finishDrawing();
			return;
		}
		if (this.tool !== "select" || !this.svg) return;
		let t = this.display(), n = this.editor.getState().selected;
		if (!t || !n || ![
			"path",
			"polygon",
			"polyline"
		].includes(t.localName)) return;
		if (e.target.getAttribute?.("data-handle") != null) {
			this.deletePoint();
			return;
		}
		let r = G(t, {
			x: e.clientX,
			y: e.clientY
		});
		if (t.localName === "path") {
			let i = V(t.getAttribute("d") ?? ""), a = F(i, r);
			if (a.segment < 0 || a.t < .001 || a.t > .999 || P(K(a.point, t, this.svg), this.rootPoint(e)) > (12 * this.unit()) ** 2) return;
			this.editor.updateAttribute(n, "d", I(de(i, a.segment, a.t)));
		} else {
			let e = z(t.getAttribute("points") ?? ""), i = e.map((e, t) => ({
				type: t ? "L" : "M",
				values: [e.x, e.y]
			}));
			t.localName === "polygon" && i.push({
				type: "Z",
				values: []
			});
			let a = F(i, r);
			if (a.segment < 0) return;
			e.splice(a.segment, 0, a.point), this.editor.updateAttribute(n, "points", N(e));
		}
		this.activeHandle = null;
	}
	handles(e) {
		try {
			if (e.localName === "path") return L(V(e.getAttribute("d") ?? ""));
			if (["polygon", "polyline"].includes(e.localName)) return z(e.getAttribute("points") ?? "").map((e, t) => ({
				segment: t,
				offset: 0,
				point: e,
				kind: "anchor"
			}));
		} catch {}
		return [];
	}
	deletePoint() {
		let e = this.display(), t = this.activeHandle, n = this.editor.getState().selected;
		if (!e || !n || !t || t.kind !== "anchor") return !1;
		if (e.localName === "path") {
			let r = ue(V(e.getAttribute("d") ?? ""), t.segment);
			r.some((e) => e.type !== "M" && e.type !== "Z") ? this.editor.updateAttribute(n, "d", I(r)) : this.editor.deleteNode(n);
		} else {
			let r = z(e.getAttribute("points") ?? "");
			r.splice(t.segment, 1), r.length < 2 ? this.editor.deleteNode(n) : this.editor.updateAttribute(n, "points", N(r));
		}
		return this.activeHandle = null, this.drawOverlay(), !0;
	}
	finishDrawing() {
		if (this.drawing.length < 3) return;
		let e = this.drawing.map((e, t) => `${t ? "L" : "M"}${U(e.x)} ${U(e.y)}`).join(" ") + " Z";
		this.drawing = [], this.drawingSnap = void 0, this.hover = null, this.editor.addPath(e), this.options.onSelection?.(), this.drawOverlay();
	}
	keyDown(e) {
		if (e.target?.closest?.("input,textarea,select,[contenteditable=true]") || e.defaultPrevented) return;
		let t = e.ctrlKey || e.metaKey;
		if (e.key === "Escape") {
			e.preventDefault(), this.cancelInteraction() || this.options.onCloseRequest?.();
			return;
		}
		if (e.code === "Space") {
			e.preventDefault(), this.space = !0, this.cursor();
			return;
		}
		if (t && e.key.toLowerCase() === "z") {
			e.preventDefault(), this.cancelGesture(), e.shiftKey ? this.editor.redo() : this.editor.undo();
			return;
		}
		if (t && e.key.toLowerCase() === "y") {
			e.preventDefault(), this.editor.redo();
			return;
		}
		if (e.key === "Enter" && this.tool === "draw") {
			e.preventDefault(), this.safely(() => this.finishDrawing());
			return;
		}
		if (e.key === "Delete" || e.key === "Backspace") {
			e.preventDefault(), this.safely(() => {
				this.deletePoint() || this.editor.deleteNode();
			});
			return;
		}
		!t && e.key.toLowerCase() === "v" && this.setTool("select"), !t && e.key.toLowerCase() === "h" && this.setTool("hand"), !t && e.key.toLowerCase() === "p" && this.setTool("draw");
	}
	cancelGesture() {
		if (!this.gesture) return !1;
		let e = this.gesture.kind !== "pan";
		return this.gesture = null, e && this.editor.cancel(), this.cursor(), !0;
	}
	cancelInteraction() {
		return this.cancelGesture() ? !0 : this.drawing.length ? (this.drawing = [], this.drawingSnap = void 0, this.hover = null, this.drawOverlay(), !0) : this.activeHandle ? (this.activeHandle = null, this.drawOverlay(), !0) : this.editor.getState().selected ? (this.editor.select(null), !0) : !1;
	}
	prepareSave() {
		if (this.gesture) throw Error("Finish the current gesture before saving.");
		if (this.drawing.length >= 3) this.finishDrawing();
		else if (this.drawing.length) throw Error("Add at least three points to the region, or press Escape to cancel it.");
	}
	drawOverlay() {
		if (!this.overlay || !this.svg) return;
		let e = this.display();
		ve({
			overlay: this.overlay,
			svg: this.svg,
			selected: e,
			handles: e ? this.handles(e) : [],
			active: this.activeHandle,
			unit: this.unit(),
			tool: this.tool,
			drawing: this.drawing,
			hover: this.hover
		});
	}
	dispose() {
		this.disposed || (this.disposed = !0, this.cancelGesture(), this.unsubscribe(), this.cleanups.forEach((e) => e()), this.resolveLoad?.(), this.resolveLoad = null, this.frame.srcdoc = "", this.svg = null, this.overlay = null);
	}
}, J = /* @__PURE__ */ e(t(), 1);
function xe(e, t, n) {
	let r = e.element(t);
	if (!r || !B(r)) throw Error("This SVG node cannot be a region.");
	e.change(n ? "Turn into region" : "Exclude region", () => {
		if (!n) {
			e.setAttribute(t, H, "true");
			return;
		}
		e.setAttribute(t, H, null);
		let i = new Set([e.root, ...Array.from(e.root.querySelectorAll("[id]"))].filter((e) => e !== r).map((e) => e.getAttribute("id"))), a = r.getAttribute("id") ?? "", o = a.startsWith(e.idPrefix) ? a : `${e.idPrefix}${a}`;
		if (!a || /\s/.test(o) || i.has(o)) {
			let n = 1;
			for (; i.has(`${e.idPrefix}${r.localName}-${n}`);) n++;
			e.setAttribute(t, "id", `${e.idPrefix}${r.localName}-${n}`);
		} else o !== a && e.setAttribute(t, "id", o);
		if (!r.getAttribute("fill") && !r.style?.getPropertyValue("fill") && e.setAttribute(t, "fill", "#cbd5e1"), !le(r, e.idPrefix)) throw Error("This SVG node cannot be a region.");
	});
}
//#endregion
//#region src/components/svg-editor/InspectorField.tsx
var Y = y();
function X({ label: e, value: t, placeholder: n, multiline: r, color: i, onCommit: a }) {
	let o = (0, J.useId)(), [s, c] = (0, J.useState)(t), [l, u] = (0, J.useState)(""), d = (0, J.useRef)(!1);
	(0, J.useEffect)(() => {
		c(t), u("");
	}, [t]);
	let p = (e = s) => {
		if (e !== t) try {
			a(e), u("");
		} catch (e) {
			u(e instanceof Error ? e.message : String(e));
		}
	};
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "min-w-0 space-y-1",
		onBlur: (e) => {
			if (d.current) {
				d.current = !1;
				return;
			}
			e.currentTarget.contains(e.relatedTarget) || p();
		},
		children: [
			/* @__PURE__ */ (0, Y.jsx)(T, {
				htmlFor: o,
				className: "text-[11px] font-normal text-muted-foreground",
				children: e
			}),
			/* @__PURE__ */ (0, Y.jsx)("div", {
				onKeyDown: (e) => {
					e.key === "Escape" && (e.stopPropagation(), d.current = !0, c(t), u(""), e.target.blur()), e.key === "Enter" && !r && (e.preventDefault(), p());
				},
				children: i ? /* @__PURE__ */ (0, Y.jsx)(j, {
					id: o,
					label: e,
					value: s,
					placeholder: n,
					compact: !0,
					onChange: (e) => {
						c(e), p(e);
					}
				}) : r ? /* @__PURE__ */ (0, Y.jsx)(m, {
					id: o,
					value: s,
					placeholder: n,
					rows: 3,
					className: "min-h-16 max-h-32 overflow-auto [field-sizing:fixed] resize-y font-mono text-[11px]",
					spellCheck: !1,
					onChange: (e) => c(e.target.value)
				}) : /* @__PURE__ */ (0, Y.jsx)(f, {
					id: o,
					value: s,
					placeholder: n,
					className: "h-7 text-xs",
					spellCheck: !1,
					onChange: (e) => c(e.target.value)
				})
			}),
			l ? /* @__PURE__ */ (0, Y.jsx)("p", {
				role: "alert",
				className: "text-[11px] text-destructive",
				children: l
			}) : null
		]
	});
}
//#endregion
//#region src/components/svg-editor/NodeInspector.tsx
var Z = {
	svg: [
		"viewBox",
		"width",
		"height",
		"preserveAspectRatio"
	],
	path: ["d", "pathLength"],
	polygon: ["points", "pathLength"],
	polyline: ["points", "pathLength"],
	rect: [
		"x",
		"y",
		"width",
		"height",
		"rx",
		"ry"
	],
	circle: [
		"cx",
		"cy",
		"r"
	],
	ellipse: [
		"cx",
		"cy",
		"rx",
		"ry"
	],
	line: [
		"x1",
		"y1",
		"x2",
		"y2"
	],
	image: [
		"x",
		"y",
		"width",
		"height",
		"preserveAspectRatio"
	],
	text: [
		"x",
		"y",
		"dx",
		"dy",
		"rotate",
		"textLength",
		"lengthAdjust"
	],
	tspan: [
		"x",
		"y",
		"dx",
		"dy",
		"rotate"
	],
	use: [
		"x",
		"y",
		"width",
		"height"
	]
}, Se = [
	"fill",
	"stroke",
	"stroke-width",
	"opacity",
	"fill-opacity",
	"stroke-opacity",
	"stroke-dasharray",
	"stroke-linecap",
	"stroke-linejoin",
	"fill-rule",
	"vector-effect",
	"display",
	"visibility"
];
function Q({ title: e, children: t }) {
	return /* @__PURE__ */ (0, Y.jsxs)("section", {
		className: "space-y-3 border-b p-3",
		children: [/* @__PURE__ */ (0, Y.jsx)("h3", {
			className: "text-xs font-medium",
			children: e
		}), t]
	});
}
function $({ title: e, children: t }) {
	return /* @__PURE__ */ (0, Y.jsxs)(w, {
		className: "border-b",
		children: [/* @__PURE__ */ (0, Y.jsxs)(C, {
			className: "group flex w-full items-center justify-between p-3 text-left text-xs font-medium hover:bg-muted/50",
			children: [e, /* @__PURE__ */ (0, Y.jsx)(O, { className: "size-3 text-muted-foreground transition-transform group-data-[state=open]:rotate-90" })]
		}), /* @__PURE__ */ (0, Y.jsx)(S, {
			className: "space-y-3 px-3 pb-3",
			children: t
		})]
	});
}
function Ce({ editor: e }) {
	let t = (0, J.useSyncExternalStore)(e.subscribe, e.getState), n = e.node(), s = e.element(), [l, u] = (0, J.useState)(""), [p, m] = (0, J.useState)(""), [h, g] = (0, J.useState)(""), _ = (0, J.useRef)(null), v = (0, J.useRef)(!0);
	if ((0, J.useEffect)(() => (v.current = !0, () => {
		v.current = !1;
	}), []), !n || !t.selected) return /* @__PURE__ */ (0, Y.jsxs)("aside", {
		className: "flex h-full min-w-0 flex-col items-center justify-center gap-2 p-6 text-center text-xs text-muted-foreground",
		children: [/* @__PURE__ */ (0, Y.jsx)("p", { children: "Select a shape or XML node" }), /* @__PURE__ */ (0, Y.jsx)("p", {
			className: "text-[11px]",
			children: "Edit geometry, appearance and attributes here."
		})]
	});
	let y = t.selected, b = (t, n = !1) => {
		let r = n ? s?.style?.getPropertyValue(t) : "";
		return /* @__PURE__ */ (0, Y.jsx)(X, {
			label: t,
			value: r || s?.getAttribute(t) || "",
			multiline: [
				"d",
				"points",
				"style"
			].includes(t),
			color: t === "fill" || t === "stroke",
			placeholder: n ? "Inherited" : void 0,
			onCommit: (n) => {
				r && s ? e.change(`Set ${t}`, () => {
					let e = s.style;
					n ? e.setProperty(t, n) : e.removeProperty(t), s.getAttribute("style") || s.removeAttribute("style");
				}) : e.updateAttribute(y, t, n || null);
			}
		}, `${y}:${t}`);
	}, x = /* @__PURE__ */ new Set([
		"id",
		"class",
		"title",
		H,
		"transform",
		...Z[s?.localName ?? ""] ?? [],
		...Se,
		...s?.localName === "image" ? ["href", "xlink:href"] : [],
		...["text", "tspan"].includes(s?.localName ?? "") ? [
			"font-family",
			"font-size",
			"font-weight",
			"text-anchor",
			"dominant-baseline",
			"letter-spacing"
		] : []
	]), S = (e) => {
		try {
			e(), u("");
		} catch (e) {
			u(e instanceof Error ? e.message : String(e));
		}
	}, C = async (t) => {
		try {
			if (!t.type.startsWith("image/")) throw Error("Choose an image file.");
			let n = await new Promise((e, n) => {
				let r = new FileReader();
				r.onload = () => e(String(r.result)), r.onerror = () => n(/* @__PURE__ */ Error("The image could not be read.")), r.readAsDataURL(t);
			}), r = await new Promise((e, t) => {
				let r = new Image();
				r.onload = () => e({
					width: r.naturalWidth,
					height: r.naturalHeight
				}), r.onerror = () => t(/* @__PURE__ */ Error("The image could not load.")), r.src = n;
			});
			if (!v.current || e.getState().selected !== y || !e.element(y)) return;
			e.change("Replace image", () => {
				let t = e.element(y);
				e.setAttribute(y, t.hasAttribute("xlink:href") ? "xlink:href" : "href", n), t.hasAttribute("href") && t.hasAttribute("xlink:href") && e.setAttribute(y, "href", n), e.setAttribute(y, "width", String(r.width)), e.setAttribute(y, "height", String(r.height));
			}), u("");
		} catch (e) {
			u(e instanceof Error ? e.message : String(e));
		}
	}, w = !R(n) || !Array.from(n.childNodes).some(R);
	return /* @__PURE__ */ (0, Y.jsxs)("aside", {
		className: "h-full min-h-0 min-w-0 overflow-y-auto overscroll-contain text-xs",
		"aria-label": "SVG node inspector",
		children: [
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "sticky top-0 z-10 flex h-10 items-center justify-between gap-2 border-b bg-background px-3",
				children: [/* @__PURE__ */ (0, Y.jsx)("span", {
					className: "truncate font-mono text-xs",
					children: s ? `<${s.tagName}>` : n.nodeName
				}), /* @__PURE__ */ (0, Y.jsxs)("div", {
					className: "flex items-center gap-2",
					children: [
						s && e.isRegion(s) ? /* @__PURE__ */ (0, Y.jsx)(A, {
							variant: "secondary",
							className: "text-[10px]",
							children: "Region"
						}) : null,
						s && B(s) ? /* @__PURE__ */ (0, Y.jsxs)(a, { children: [/* @__PURE__ */ (0, Y.jsx)(r, {
							asChild: !0,
							children: /* @__PURE__ */ (0, Y.jsx)(d, {
								size: "xs",
								variant: "ghost",
								onClick: () => S(() => xe(e, y, !e.isRegion(s))),
								children: e.isRegion(s) ? "Exclude" : "Turn into region"
							})
						}), e.isRegion(s) ? /* @__PURE__ */ (0, Y.jsx)(c, { children: "Exclude from MapSVG Regions" }) : null] }) : null,
						n === e.root ? null : /* @__PURE__ */ (0, Y.jsx)(d, {
							size: "icon-xs",
							variant: "ghost",
							"aria-label": "Delete selected node",
							title: "Delete selected node",
							onClick: () => e.deleteNode(),
							children: /* @__PURE__ */ (0, Y.jsx)(i, {})
						})
					]
				})]
			}),
			l ? /* @__PURE__ */ (0, Y.jsx)("p", {
				role: "alert",
				className: "p-3 text-destructive",
				children: l
			}) : null,
			s ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [
				/* @__PURE__ */ (0, Y.jsxs)(Q, {
					title: "Node",
					children: [b("title"), /* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [b("id"), b("class")]
					})]
				}),
				s.localName === "image" ? /* @__PURE__ */ (0, Y.jsxs)(Q, {
					title: "Image",
					children: [
						b(s.hasAttribute("xlink:href") ? "xlink:href" : "href"),
						/* @__PURE__ */ (0, Y.jsx)("input", {
							ref: _,
							type: "file",
							accept: "image/*",
							className: "hidden",
							"aria-label": "Replace SVG image",
							onChange: (e) => {
								let t = e.target.files?.[0];
								t && C(t), e.target.value = "";
							}
						}),
						/* @__PURE__ */ (0, Y.jsxs)(d, {
							variant: "outline",
							size: "xs",
							onClick: () => _.current?.click(),
							children: [/* @__PURE__ */ (0, Y.jsx)(k, {}), "Replace image"]
						})
					]
				}) : null,
				/* @__PURE__ */ (0, Y.jsx)(Q, {
					title: "Appearance",
					children: /* @__PURE__ */ (0, Y.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: Se.map((e) => /* @__PURE__ */ (0, Y.jsx)("div", {
							className: e === "fill" || e === "stroke" ? "col-span-2" : "",
							children: b(e, !0)
						}, e))
					})
				}),
				["text", "tspan"].includes(s.localName) ? /* @__PURE__ */ (0, Y.jsx)(Q, {
					title: "Typography",
					children: /* @__PURE__ */ (0, Y.jsx)("div", {
						className: "grid grid-cols-2 gap-2",
						children: [
							"font-family",
							"font-size",
							"font-weight",
							"text-anchor",
							"dominant-baseline",
							"letter-spacing"
						].map((e) => /* @__PURE__ */ (0, Y.jsx)("div", { children: b(e, !0) }, e))
					})
				}) : null
			] }) : null,
			w && (!s || [
				"text",
				"tspan",
				"title",
				"desc",
				"style"
			].includes(s.localName)) ? /* @__PURE__ */ (0, Y.jsx)(Q, {
				title: "Content",
				children: /* @__PURE__ */ (0, Y.jsx)(X, {
					label: s?.localName === "style" ? "CSS" : "Text",
					multiline: !0,
					value: n.textContent ?? "",
					onCommit: (t) => e.updateText(y, t)
				}, `${y}:text`)
			}) : null,
			s ? /* @__PURE__ */ (0, Y.jsxs)($, {
				title: "XML attributes",
				children: [
					/* @__PURE__ */ (0, Y.jsx)("p", {
						className: "text-[11px] text-muted-foreground",
						children: "Additional attributes are preserved as written."
					}),
					Array.from(s.attributes).filter((e) => !x.has(e.name)).map((t) => /* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "flex items-end gap-1",
						children: [/* @__PURE__ */ (0, Y.jsx)("div", {
							className: "min-w-0 flex-1",
							children: b(t.name)
						}), /* @__PURE__ */ (0, Y.jsx)(d, {
							variant: "ghost",
							size: "icon-xs",
							className: "mb-0.5",
							title: `Remove ${t.name}`,
							"aria-label": `Remove ${t.name}`,
							onClick: () => S(() => e.updateAttribute(y, t.name, null)),
							children: /* @__PURE__ */ (0, Y.jsx)(i, {})
						})]
					}, t.name)),
					/* @__PURE__ */ (0, Y.jsxs)("div", {
						className: "flex items-center gap-1",
						children: [
							/* @__PURE__ */ (0, Y.jsx)(f, {
								className: "h-7 min-w-0 flex-1 text-xs",
								placeholder: "Attribute",
								"aria-label": "New attribute name",
								value: p,
								onChange: (e) => m(e.target.value)
							}),
							/* @__PURE__ */ (0, Y.jsx)(f, {
								className: "h-7 min-w-0 flex-1 text-xs",
								placeholder: "Value",
								"aria-label": "New attribute value",
								value: h,
								onChange: (e) => g(e.target.value)
							}),
							/* @__PURE__ */ (0, Y.jsx)(d, {
								size: "icon-xs",
								variant: "outline",
								"aria-label": "Add XML attribute",
								disabled: !p.trim(),
								onClick: () => S(() => {
									e.updateAttribute(y, p.trim(), h), m(""), g("");
								}),
								children: /* @__PURE__ */ (0, Y.jsx)(o, {})
							})
						]
					})
				]
			}) : null,
			s ? /* @__PURE__ */ (0, Y.jsxs)(Y.Fragment, { children: [(Z[s.localName]?.length ?? 0) > 0 ? /* @__PURE__ */ (0, Y.jsx)($, {
				title: "Geometry",
				children: /* @__PURE__ */ (0, Y.jsx)("div", {
					className: "grid grid-cols-2 gap-2",
					children: Z[s.localName].map((e) => /* @__PURE__ */ (0, Y.jsx)("div", {
						className: [
							"d",
							"points",
							"viewBox",
							"preserveAspectRatio"
						].includes(e) ? "col-span-2" : "",
						children: b(e)
					}, e))
				})
			}) : null, /* @__PURE__ */ (0, Y.jsx)($, {
				title: "Transform",
				children: b("transform")
			})] }) : null
		]
	}, y);
}
//#endregion
//#region src/components/svg-editor/XmlTree.tsx
function we({ editor: e }) {
	let t = (0, J.useSyncExternalStore)(e.subscribe, e.getState), n = (0, J.useMemo)(() => e.tree(), [e, t.revision]), [r, i] = (0, J.useState)(!0), [a, o] = (0, J.useState)(""), s = a.trim().toLowerCase(), [c, l] = (0, J.useState)(() => /* @__PURE__ */ new Set([n[0]?.key])), [u, f] = (0, J.useState)(0), [m, v] = (0, J.useState)(600), y = (0, J.useRef)(null), { all: b, searchIndex: x, nodeTitles: S } = (0, J.useMemo)(() => {
		let t = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Map(), i = /* @__PURE__ */ new Map(), a = (n) => n.forEach((n) => {
			t.set(n.key, n);
			let o = e.element(n.key), s = o ? Array.from(o.children).filter((e) => e.localName === "title").map((e) => e.textContent ?? "") : [];
			i.set(n.key, o?.getAttribute("title")?.trim() || s.find((e) => e.trim())?.trim() || ""), r.set(n.key, [
				n.id,
				o?.getAttribute("title") ?? "",
				...s
			].map((e) => e.toLowerCase())), a(n.children);
		});
		return a(n), {
			all: t,
			searchIndex: r,
			nodeTitles: i
		};
	}, [e, n]), C = (0, J.useMemo)(() => {
		let e = [], t = (n, i) => n.forEach((n) => {
			(!r || n.region) && (!s || x.get(n.key)?.some((e) => e.includes(s))) && e.push({
				entry: n,
				depth: r || s ? 0 : i
			}), (s || r || c.has(n.key)) && t(n.children, i + 1);
		});
		return t(n, 0), e;
	}, [
		n,
		c,
		r,
		s,
		x
	]);
	(0, J.useEffect)(() => {
		!t.selected || r || l((e) => {
			let n = new Set(e), r = b.get(t.selected)?.parent;
			for (; r;) n.add(r), r = b.get(r)?.parent;
			return n.size === e.size ? e : n;
		});
	}, [
		b,
		t.selected,
		r
	]), (0, J.useEffect)(() => {
		let e = y.current;
		if (!e) return;
		let t = new ResizeObserver(() => v(e.clientHeight));
		return t.observe(e), () => t.disconnect();
	}, []), (0, J.useEffect)(() => {
		let e = C.findIndex((e) => e.entry.key === t.selected), n = y.current;
		e < 0 || !n || n.clientHeight === 0 || (e * 28 < n.scrollTop ? n.scrollTop = e * 28 : (e + 1) * 28 > n.scrollTop + n.clientHeight && (n.scrollTop = (e + 1) * 28 - n.clientHeight));
	}, [
		C,
		t.selected,
		m
	]);
	let w = (e) => l((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	}), T = () => {
		y.current && (y.current.scrollTop = 0), f(0);
	}, E = Math.max(0, Math.floor(u / 28) - 12), D = Math.min(C.length, E + Math.ceil(m / 28) + 24);
	return /* @__PURE__ */ (0, Y.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col",
		children: [
			/* @__PURE__ */ (0, Y.jsx)("div", {
				className: "flex h-10 shrink-0 items-center border-b px-3",
				children: /* @__PURE__ */ (0, Y.jsxs)(_, {
					className: "h-6",
					children: [/* @__PURE__ */ (0, Y.jsx)(p, {
						className: "pl-2",
						children: /* @__PURE__ */ (0, Y.jsx)(g, {
							"aria-hidden": "true",
							className: "size-3"
						})
					}), /* @__PURE__ */ (0, Y.jsx)(h, {
						type: "search",
						"aria-label": "Search SVG nodes by ID or title",
						autoComplete: "off",
						className: "h-6",
						value: a,
						onChange: (e) => {
							o(e.target.value), T();
						}
					})]
				})
			}),
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				className: "flex shrink-0 items-center gap-2 border-b px-3 py-2",
				children: [/* @__PURE__ */ (0, Y.jsxs)("div", {
					className: "flex rounded-md bg-muted p-0.5",
					"aria-label": "XML node filter",
					children: [/* @__PURE__ */ (0, Y.jsx)(d, {
						size: "xs",
						variant: r ? "ghost" : "outline",
						onClick: () => {
							i(!1), T();
						},
						"aria-pressed": !r,
						children: "All"
					}), /* @__PURE__ */ (0, Y.jsx)(d, {
						size: "xs",
						variant: r ? "outline" : "ghost",
						onClick: () => {
							i(!0), T();
						},
						"aria-pressed": r,
						children: "Regions"
					})]
				}), /* @__PURE__ */ (0, Y.jsxs)("span", {
					className: "text-[11px] text-muted-foreground",
					children: [
						C.length,
						" ",
						r ? C.length === 1 ? "region" : "regions" : C.length === 1 ? "node" : "nodes"
					]
				})]
			}),
			/* @__PURE__ */ (0, Y.jsxs)("div", {
				ref: y,
				role: "tree",
				"aria-label": "SVG XML tree",
				tabIndex: 0,
				"aria-activedescendant": C.slice(E, D).some((e) => e.entry.key === t.selected) ? `svg-tree-${t.selected}` : void 0,
				className: "min-h-0 flex-1 overflow-x-hidden overflow-y-auto outline-none",
				onScroll: (e) => f(e.currentTarget.scrollTop),
				onKeyDown: (n) => {
					let r = C.findIndex((e) => e.entry.key === t.selected), i = C[r];
					(n.key === "ArrowDown" || n.key === "ArrowUp") && (n.preventDefault(), e.select(C[Math.max(0, Math.min(C.length - 1, r + (n.key === "ArrowDown" ? 1 : -1)))]?.entry.key ?? null)), !s && n.key === "ArrowRight" && i?.entry.children.length && (n.preventDefault(), c.has(i.entry.key) ? e.select(i.entry.children[0].key) : w(i.entry.key)), !s && n.key === "ArrowLeft" && i && (n.preventDefault(), c.has(i.entry.key) ? w(i.entry.key) : e.select(i.entry.parent));
				},
				children: [/* @__PURE__ */ (0, Y.jsx)("div", {
					style: {
						height: C.length * 28,
						position: "relative",
						minWidth: "100%",
						width: "100%"
					},
					children: C.slice(E, D).map(({ entry: n, depth: i }, a) => {
						let o = S.get(n.key) ?? "", l = n.id ? `#${n.id}${o ? ` ${o}` : ""}` : o || n.text.slice(0, 90);
						return /* @__PURE__ */ (0, Y.jsxs)("div", {
							id: `svg-tree-${n.key}`,
							role: "treeitem",
							"aria-level": i + 1,
							"aria-selected": t.selected === n.key,
							"aria-expanded": n.children.length && !r && !s ? c.has(n.key) : void 0,
							className: `absolute left-0 flex h-7 w-full cursor-pointer items-center gap-1 pr-3 text-xs ${t.selected === n.key ? "bg-accent text-accent-foreground" : "hover:bg-muted/60"}`,
							style: {
								top: (E + a) * 28,
								paddingLeft: 8 + i * 16
							},
							onClick: () => e.select(n.key),
							children: [n.children.length && !r && !s ? /* @__PURE__ */ (0, Y.jsx)("button", {
								type: "button",
								tabIndex: -1,
								className: "flex size-4 shrink-0 cursor-pointer items-center justify-center text-muted-foreground",
								"aria-label": `${c.has(n.key) ? "Collapse" : "Expand"} ${n.name}${n.id ? ` ${n.id}` : ""}`,
								onClick: (e) => {
									e.stopPropagation(), w(n.key);
								},
								children: c.has(n.key) ? /* @__PURE__ */ (0, Y.jsx)(re, { className: "size-3" }) : /* @__PURE__ */ (0, Y.jsx)(O, { className: "size-3" })
							}) : /* @__PURE__ */ (0, Y.jsx)("span", { className: "size-4 shrink-0" }), /* @__PURE__ */ (0, Y.jsxs)("button", {
								type: "button",
								tabIndex: -1,
								"aria-label": `${n.name.startsWith("#") ? n.name : `<${n.name}>`}${n.id ? ` #${n.id}` : n.text ? ` ${n.text.slice(0, 90)}` : ""}`,
								className: "flex h-full min-w-0 flex-1 cursor-pointer items-center gap-1.5 overflow-hidden text-left whitespace-nowrap",
								title: o ? l : n.text || `<${n.name}${n.id ? ` id="${n.id}"` : ""}>`,
								children: [
									n.region ? /* @__PURE__ */ (0, Y.jsx)(_e, { className: "size-3 shrink-0 text-emerald-600" }) : /* @__PURE__ */ (0, Y.jsx)(ie, { className: "size-3 shrink-0 text-muted-foreground" }),
									/* @__PURE__ */ (0, Y.jsx)("span", {
										className: "shrink-0 font-mono",
										children: n.name.startsWith("#") ? n.name : `<${n.name}>`
									}),
									/* @__PURE__ */ (0, Y.jsx)("span", {
										className: "min-w-0 flex-1 truncate text-muted-foreground",
										children: l
									})
								]
							})]
						}, n.key);
					})
				}), C.length ? null : /* @__PURE__ */ (0, Y.jsx)("p", {
					className: "p-4 text-xs text-muted-foreground",
					children: s ? "No matching nodes." : "No regions. Regions are shapes with an ID matching the map’s region prefix."
				})]
			})
		]
	});
}
//#endregion
//#region src/components/svg-editor/SvgEditorWorkspace.tsx
var Te = [
	.25,
	.5,
	.75,
	1,
	1.5,
	2,
	4,
	8
];
function Ee(e) {
	e?.isCollapsed() ? e.expand() : e?.collapse();
}
function De({ editor: e, busy: t, onReady: i, onClose: o }) {
	let f = (0, J.useSyncExternalStore)(e.subscribe, e.getState), [p, m] = (0, J.useState)("select"), [h, g] = (0, J.useState)(!0), [_, v] = (0, J.useState)(1), [y, S] = (0, J.useState)(""), C = b(), w = b(), [T, re] = (0, J.useState)(!1), [O, ie] = (0, J.useState)(!1), [k, A] = (0, J.useState)(null), j = (0, J.useRef)(null), M = (0, J.useRef)(i), N = (0, J.useRef)(o);
	M.current = i, N.current = o, (0, J.useEffect)(() => {
		if (!k) return;
		let t = new be(e, k, {
			onZoom: v,
			onTool: m,
			onError: (e) => S(e.message),
			onCloseRequest: () => N.current()
		});
		return j.current = t, t.mount().then(() => {
			j.current === t && M.current(t);
		}).catch((e) => S(e instanceof Error ? e.message : String(e))), () => {
			j.current = null, t.dispose();
		};
	}, [e, k]);
	let P = (e, t, n, i, o = !1, s) => /* @__PURE__ */ (0, Y.jsxs)(a, { children: [/* @__PURE__ */ (0, Y.jsx)(r, {
		asChild: !0,
		children: /* @__PURE__ */ (0, Y.jsx)(d, {
			size: "icon-xs",
			variant: !s && i ? "secondary" : "ghost",
			"aria-label": e,
			"aria-pressed": s ? void 0 : i,
			"aria-expanded": s ? i : void 0,
			"aria-controls": s,
			disabled: o,
			onClick: n,
			children: t
		})
	}), /* @__PURE__ */ (0, Y.jsx)(c, { children: e })] });
	return /* @__PURE__ */ (0, Y.jsx)(l, {
		delayDuration: 250,
		children: /* @__PURE__ */ (0, Y.jsxs)("div", {
			className: "flex min-h-0 min-w-0 flex-1 flex-col text-xs",
			inert: t,
			onKeyDown: (e) => {
				e.key !== "Escape" && e.key !== "ArrowUp" && e.key !== "ArrowDown" && e.key !== "ArrowLeft" && e.key !== "ArrowRight" && j.current?.keyDown(e.nativeEvent);
			},
			children: [y ? /* @__PURE__ */ (0, Y.jsxs)("div", {
				role: "alert",
				className: "flex items-center justify-between gap-2 border-b px-3 py-2 text-destructive",
				children: [y, /* @__PURE__ */ (0, Y.jsx)(d, {
					size: "xs",
					variant: "ghost",
					onClick: () => S(""),
					children: "Dismiss"
				})]
			}) : null, /* @__PURE__ */ (0, Y.jsxs)(n, {
				orientation: "horizontal",
				children: [
					/* @__PURE__ */ (0, Y.jsx)(s, {
						id: "svg-xml",
						panelRef: C,
						defaultSize: "22%",
						minSize: "200px",
						collapsible: !0,
						collapsedSize: "0%",
						onResize: (e) => re(e.asPercentage === 0),
						children: /* @__PURE__ */ (0, Y.jsx)("aside", {
							id: "svg-editor-xml",
							"aria-label": "SVG XML sidebar",
							"aria-hidden": T || void 0,
							inert: T,
							className: "flex h-full min-h-0 min-w-0 flex-col",
							children: /* @__PURE__ */ (0, Y.jsx)(we, { editor: e })
						})
					}),
					/* @__PURE__ */ (0, Y.jsx)(x, { withHandle: !0 }),
					/* @__PURE__ */ (0, Y.jsx)(s, {
						id: "svg-preview",
						defaultSize: "50%",
						minSize: "30%",
						children: /* @__PURE__ */ (0, Y.jsxs)("div", {
							className: "flex h-full min-h-0 min-w-0 flex-col",
							children: [
								/* @__PURE__ */ (0, Y.jsxs)("div", {
									role: "toolbar",
									"aria-label": "SVG preview toolbar",
									className: "flex h-10 shrink-0 items-center justify-between gap-2 border-b px-3",
									children: [P(T ? "Expand left sidebar" : "Collapse left sidebar", /* @__PURE__ */ (0, Y.jsx)(u, {}), () => Ee(C.current), !T, !1, "svg-editor-xml"), P(O ? "Expand right sidebar" : "Collapse right sidebar", /* @__PURE__ */ (0, Y.jsx)(me, {}), () => Ee(w.current), !O, !1, "svg-editor-inspector")]
								}),
								/* @__PURE__ */ (0, Y.jsx)("div", {
									className: "flex min-h-0 flex-1",
									children: /* @__PURE__ */ (0, Y.jsx)("iframe", {
										ref: A,
										title: "SVG region editor",
										className: "min-h-0 w-full flex-1 border-0"
									})
								}),
								/* @__PURE__ */ (0, Y.jsxs)("div", {
									role: "toolbar",
									"aria-label": "SVG editor tools",
									className: "flex min-h-10 shrink-0 flex-wrap items-center justify-between gap-2 border-t bg-background px-3 py-1.5",
									children: [
										/* @__PURE__ */ (0, Y.jsxs)("div", {
											className: "flex items-center gap-1",
											children: [
												P("Undo (⌘/Ctrl Z)", /* @__PURE__ */ (0, Y.jsx)(se, {}), () => e.undo(), void 0, !f.canUndo),
												P("Redo (⌘/Ctrl Shift Z)", /* @__PURE__ */ (0, Y.jsx)(ae, {}), () => e.redo(), void 0, !f.canRedo),
												/* @__PURE__ */ (0, Y.jsx)("span", { className: "mx-1 h-4 border-l" }),
												[
													[
														"select",
														ne,
														"Select (V)"
													],
													[
														"hand",
														oe,
														"Hand (H / Space)"
													],
													[
														"draw",
														he,
														"Draw region (P)"
													]
												].map(([e, t, n]) => /* @__PURE__ */ (0, Y.jsx)("span", { children: P(n, /* @__PURE__ */ (0, Y.jsx)(t, {}), () => {
													j.current?.setTool(e), m(e);
												}, p === e) }, e)),
												/* @__PURE__ */ (0, Y.jsx)("span", { className: "mx-1 h-4 border-l" }),
												P("Snap to points (hold Alt to bypass)", /* @__PURE__ */ (0, Y.jsx)(pe, {}), () => {
													j.current && (j.current.snap = !h), g(!h);
												}, h)
											]
										}),
										/* @__PURE__ */ (0, Y.jsx)("span", {
											className: "hidden min-w-0 flex-1 truncate text-[10px] text-muted-foreground 2xl:inline",
											children: p === "draw" ? "Click points · Click first point or Enter to close" : "Double-click path to add a point · Delete removes selection"
										}),
										/* @__PURE__ */ (0, Y.jsxs)("div", {
											className: "flex items-center gap-1",
											children: [P("Fit SVG", /* @__PURE__ */ (0, Y.jsx)(ge, {}), () => j.current?.fit()), /* @__PURE__ */ (0, Y.jsxs)(te, {
												disabled: t,
												value: String(_),
												onValueChange: (e) => {
													e === "fit" ? j.current?.fit() : j.current?.setZoom(Number(e));
												},
												children: [/* @__PURE__ */ (0, Y.jsxs)(ee, {
													"aria-label": "SVG editor zoom",
													size: "sm",
													className: "w-[90px]",
													onKeyDown: (e) => e.stopPropagation(),
													children: [Math.round(_ * 100), "%"]
												}), /* @__PURE__ */ (0, Y.jsxs)(D, {
													position: "popper",
													align: "end",
													side: "top",
													onKeyDown: (e) => e.stopPropagation(),
													children: [
														/* @__PURE__ */ (0, Y.jsx)(E, {
															value: "fit",
															children: "Fit SVG"
														}),
														Te.map((e) => /* @__PURE__ */ (0, Y.jsxs)(E, {
															value: String(e),
															children: [e * 100, "%"]
														}, e)),
														Te.includes(_) ? null : /* @__PURE__ */ (0, Y.jsxs)(E, {
															value: String(_),
															children: [Math.round(_ * 100), "%"]
														})
													]
												})]
											})]
										})
									]
								})
							]
						})
					}),
					/* @__PURE__ */ (0, Y.jsx)(x, { withHandle: !0 }),
					/* @__PURE__ */ (0, Y.jsx)(s, {
						id: "svg-inspector",
						panelRef: w,
						defaultSize: "28%",
						minSize: "250px",
						collapsible: !0,
						collapsedSize: "0%",
						onResize: (e) => ie(e.asPercentage === 0),
						children: /* @__PURE__ */ (0, Y.jsx)("aside", {
							id: "svg-editor-inspector",
							"aria-label": "SVG inspector sidebar",
							"aria-hidden": O || void 0,
							inert: O,
							className: "flex h-full min-h-0 min-w-0 flex-col",
							children: /* @__PURE__ */ (0, Y.jsx)(Ce, { editor: e }, f.selected ?? "none")
						})
					})
				]
			})]
		})
	});
}
//#endregion
export { De as SvgEditorWorkspace };

//# sourceMappingURL=SvgEditorWorkspace-BmAgbPNp.js.map