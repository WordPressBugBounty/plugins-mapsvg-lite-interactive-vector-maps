import { Bn as e, Ln as t, ui as n, zn as r } from "./admin-startup-_-9Ux1Go.js";
import { t as i } from "./google-maps-loader-DfEye-DY.js";
var a = n("map-pin", [["path", {
	d: "M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0",
	key: "1r0f0z"
}], ["circle", {
	cx: "12",
	cy: "10",
	r: "3",
	key: "ilqhr7"
}]]);
//#endregion
//#region src/components/form-builder/location-field/adapter.ts
async function o(e, t) {
	let n = window.google;
	if (!n?.maps?.Geocoder) return null;
	let r = new n.maps.Geocoder();
	return await new Promise((n, i) => {
		r.geocode({
			address: e,
			...t ? { language: t } : {}
		}, (e, t) => {
			if (t === "OK") {
				n(Array.isArray(e) ? e : []);
				return;
			}
			if (t === "ZERO_RESULTS") {
				n([]);
				return;
			}
			i(/* @__PURE__ */ Error(`Google geocoding failed: ${t}`));
		});
	});
}
async function s(n, r) {
	let i = e(), a = t(i.apiUrl, "/geocoding"), o = new URLSearchParams({
		address: n,
		...r ? { language: r } : {}
	}), s = await fetch(a + (a.includes("?") ? "&" : "?") + o.toString(), {
		credentials: "same-origin",
		headers: {
			Accept: "application/json",
			"X-WP-Nonce": i.nonce
		}
	});
	if (!s.ok) throw Error(`MapSVG geocoding failed: ${s.status}`);
	let c = await s.json();
	if (c.error_message) throw Error(c.error_message);
	return Array.isArray(c.results) ? c.results : [];
}
async function c(e, t) {
	let n = await o(e, t);
	return n === null ? await s(e, t) : n;
}
async function l(e, t) {
	try {
		await i();
		let n = await o(e, t);
		if (n !== null) return n;
	} catch {}
	return await s(e, t);
}
async function u(n) {
	let i = e(), a = t(i.apiUrl, "/markers"), o = new FormData();
	o.append("file", n);
	let s = await r(a, {
		method: "POST",
		credentials: "same-origin",
		headers: { "X-WP-Nonce": i.nonce },
		body: o
	});
	if (!s.ok) throw Error(`Marker upload failed: ${s.status}`);
	let c = await s.json();
	if (c.error || !c.marker) throw Error(c.error || "Marker upload returned no marker.");
	let l = window.mapsvgReactAdminParams;
	if (l) {
		let e = l.markerImages ??= [];
		e.some((e) => e.relativeUrl === c.marker.relativeUrl) || e.push({
			name: n.name,
			relativeUrl: c.marker.relativeUrl,
			pathShort: c.marker.relativeUrl
		});
	}
	return c.marker;
}
function d(e, t) {
	(t.img || t.imagePath || t.markerImagePath) && e.setImage?.(t.img || t.markerImagePath || t.imagePath), t.address && e.setAddress?.(t.address), t.geoPoint && e.setGeoPoint?.(t.geoPoint), t.svgPoint && e.setSvgPoint?.(t.svgPoint);
}
function f(e = {}) {
	let t = [...e.markerImages ?? []];
	return {
		isGeo: !0,
		markerDefaults: e.markerDefaults,
		picker: e.picker,
		hasMapInteraction: !!e.picker,
		search: l,
		markerImages: () => [...t],
		async uploadMarker(e) {
			let n = await u(e);
			return t.push(n), n;
		},
		async getMarkerFields() {
			return [];
		},
		async getMarkerFieldOptions() {
			return [];
		},
		bind() {
			return () => void 0;
		},
		sync() {}
	};
}
function p(e, t = {}) {
	let n = [...t.markerImages ?? []], r, i, a, o, s = () => {
		a?.events && o && a.events.off("change", o), a = void 0, o = void 0;
	}, l = (e) => {
		if (s(), !e?.events || !e.location) return;
		a = e;
		let t = i;
		o = () => {
			!t || i !== t || e.isMoving?.() || r?.(e.location?.getData?.() ?? null);
		}, e.events.on("change", o);
	}, f = (n) => {
		e.setMarkerEditHandler?.((a) => {
			if (i !== n) return;
			let o = a?.marker;
			o && (e.setEditingMarker?.(o), t.markerDefaults?.image && a.setImage?.(t.markerDefaults.image), o.setImage?.(), l(o)), r?.(a?.getData?.() ?? null);
		});
		let a = e.getEditingMarker?.();
		a && l(a);
	};
	return {
		isGeo: !!e.isGeo?.(),
		markerDefaults: t.markerDefaults,
		hasMapInteraction: !0,
		search: c,
		markerImages: () => [...n],
		async uploadMarker(e) {
			let t = await u(e);
			return n.push(t), t;
		},
		setDefaultMarkerPath(t) {
			e.setDefaultMarkerImage?.(t);
		},
		async getMarkerFields() {
			return [...t.filterableFields ?? []];
		},
		async getMarkerFieldOptions(t) {
			if (!t || !e.objectsRepository?.getOptionsByField) return [];
			let n = t.startsWith("Object.") ? t.slice(7) : t, r = await Promise.resolve(e.objectsRepository.getOptionsByField(n));
			return Array.isArray(r) ? r.map((e) => ({
				label: String(e.label ?? e.value ?? ""),
				value: e.value
			})) : [];
		},
		bind(t) {
			let n = {};
			return i = n, r = t, f(n), () => {
				i === n && (i = void 0, r = void 0, s(), e.setMarkerEditHandler?.(null), e.unsetEditingMarker?.());
			};
		},
		sync(n) {
			let r = e.getEditingMarker?.();
			if (!n) {
				r && e.markerDelete?.(r), e.unsetEditingMarker?.(), s();
				return;
			}
			if (r?.location) {
				d(r.location, n), r.setImage?.(), l(r);
				return;
			}
			let i = t.runtimeClient ?? window.mapsvg;
			if (!i?.location || !i?.marker) return;
			let a = new i.location(n), o = new i.marker({
				location: a,
				mapsvg: e
			});
			!o.svgPoint && n.geoPoint && e.isGeo?.() && o.setSvgPoint(e.converter.convertGeoToSVG(n.geoPoint)), e.setEditingMarker?.(o), l(o);
		}
	};
}
//#endregion
export { a as i, f as n, u as r, p as t };

//# sourceMappingURL=adapter-CETBGk-R.js.map