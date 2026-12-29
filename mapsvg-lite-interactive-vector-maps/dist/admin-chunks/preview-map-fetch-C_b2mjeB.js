import { Bn as e, zn as t } from "./admin-startup-_-9Ux1Go.js";
//#region src/lib/preview-map-fetch.ts
function n(n, r = {}) {
	if (new URL(n, window.location.href).origin !== window.location.origin) throw Error("The editor can only load MapSVG data from this WordPress site.");
	let i = new Headers(r.headers);
	return i.set("X-WP-Nonce", e().nonce), t(n, {
		...r,
		credentials: "same-origin",
		cache: "no-store",
		headers: i
	});
}
//#endregion
export { n as t };

//# sourceMappingURL=preview-map-fetch-C_b2mjeB.js.map