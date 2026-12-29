import { Bn as e, Fn as t, Rn as n, gt as r } from "./admin-startup-_-9Ux1Go.js";
import { t as i } from "./preview-frame-CY7bAnKt.js";
import { t as a } from "./preview-map-fetch-C_b2mjeB.js";
//#region src/lib/project-capture.ts
async function o(t) {
	let { pluginUrl: n, version: r } = e(), i = new URL("js/vendor/html2canvas/html2canvas.min.js", new URL(n.replace(/\/?$/, "/"), document.baseURI));
	if (i.origin !== location.origin) throw Error("The canvas script must be local.");
	i.searchParams.set("v", r), await new Promise((e, n) => {
		let r = t.document.createElement("script");
		r.src = i.href, r.onload = () => e(), r.onerror = () => n(/* @__PURE__ */ Error("Could not load the canvas renderer.")), t.document.head.append(r);
	});
	let a = t.html2canvas;
	if (!a) throw Error("Canvas renderer unavailable.");
	return a;
}
function s(e) {
	let t = n(e, {});
	return t.useShadowRoot = !1, delete t.loadingText, t;
}
async function c(e, n, c) {
	let l = e.previewKey, [u, d, f] = l.split(":"), p, m, h;
	if (u === "draft" && Number(d)) {
		let i = await t(`/apps/${e.id}/drafts/${d}`, "GET", void 0, c);
		if (p = i.draft, m = i.previewNonce, p.map_id !== e.id || p.revision !== Number(f)) throw Error("Draft changed before capture.");
		if (h = r({
			...s(p.snapshot.options),
			svgFileLastChanged: p.snapshot.svgFileLastChanged
		}), n?.fingerprint === h) return {
			...n,
			key: l
		};
	}
	c.throwIfAborted();
	let g = document.createElement("iframe");
	g.setAttribute("aria-hidden", "true"), g.inert = !0, g.title = "Map thumbnail", g.style.cssText = "position:fixed;inset:0 auto auto 0;width:1280px;height:900px;opacity:0;pointer-events:none;z-index:-1;border:0", document.body.appendChild(g);
	let _ = new AbortController(), v = () => _.abort(), y = window.setTimeout(v, 25e3);
	c.addEventListener("abort", v, { once: !0 });
	let b;
	async function x() {
		let t = await i(g, _.signal), n = g.contentWindow, r = await o(n);
		_.signal.throwIfAborted();
		let c = n.document.createElement("div");
		c.id = `mapsvg-thumbnail-${e.id}`, c.className = "mapsvg", c.dataset.id = String(e.id), n.document.body.append(c), await new Promise((n, r) => {
			b = new t.map(c, {
				id: e.id,
				options: { id: e.id }
			}, {
				prefetch: !0,
				prefetchObjects: !0,
				svgImageBase: p?.svgImageBase,
				publishedVersionId: u === "live" && Number(d) > 0 ? Number(d) : void 0,
				fetchMapData: (t) => {
					let n = new URL(t, document.baseURI);
					return p && m && (n.searchParams.set("mapsvg_preview_app", String(e.id)), n.searchParams.set("mapsvg_preview_draft", d), n.searchParams.set("mapsvg_preview_nonce", m)), a(n.href, { signal: _.signal });
				},
				resolvePrefetchedOptions: (e) => (b && p?.snapshot.svgFileLastChanged && (b.svgFileLastChanged = Number(p.snapshot.svgFileLastChanged)), s(p?.snapshot.options ?? e)),
				onLoadError: r
			}), b.events.once("afterInit", () => n());
		}), await new Promise((e) => window.setTimeout(e, 650)), _.signal.throwIfAborted();
		let { width: f, height: v } = c.getBoundingClientRect();
		if (!f || !v) throw Error("Map has no visible viewport.");
		let y = await r(c, {
			logging: !1,
			useCORS: !0,
			backgroundColor: null,
			imageTimeout: 5e3,
			scale: Math.min(1, 640 / Math.max(f, v)),
			ignoreElements: (e) => e.classList.contains("mapsvg-loading") || e.classList.contains("mapsvg-buttons")
		});
		if (_.signal.throwIfAborted(), !y.width || !y.height) throw Error("Empty map canvas.");
		let x = document.createElement("canvas");
		x.width = x.height = 320;
		let S = 320 / Math.max(y.width, y.height), C = y.width * S, w = y.height * S, T = x.getContext("2d");
		return T.imageSmoothingQuality = "high", T.drawImage(y, (320 - C) / 2, (320 - w) / 2, C, w), {
			key: l,
			fingerprint: h,
			url: x.toDataURL("image/webp", .88)
		};
	}
	try {
		let e = new Promise((e, t) => {
			_.signal.addEventListener("abort", () => t(/* @__PURE__ */ Error("Map capture interrupted.")), { once: !0 });
		});
		return await Promise.race([x(), e]);
	} finally {
		clearTimeout(y), c.removeEventListener("abort", v), _.abort();
		try {
			b?.destroy();
		} finally {
			g.remove();
		}
	}
}
//#endregion
export { c as captureProject };

//# sourceMappingURL=project-capture-BIKdwIlv.js.map