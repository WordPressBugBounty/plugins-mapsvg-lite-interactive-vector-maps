import { Bn as e } from "./admin-startup-_-9Ux1Go.js";
//#region src/lib/admin-frame.html?raw
var t = "<!doctype html>\n<html>\n<head>\n  <meta charset=\"utf-8\">\n  <meta name=\"viewport\" content=\"width=device-width, initial-scale=1\">\n  <title>MapSVG preview</title>\n  <style>\n    html, body { width: 100%; height: 100%; margin: 0; background: #fff; }\n    *, *::before, *::after { box-sizing: border-box; }\n  </style>\n</head>\n<body></body>\n</html>\n";
//#endregion
//#region src/lib/admin-frame.ts
function n() {
	let { pluginUrl: t, version: n } = e();
	if (!t) throw Error("The preview frame URL is unavailable. Reload the editor.");
	let r = new URL(t.replace(/\/?$/, "/"), document.baseURI);
	if (r.origin !== window.location.origin || !["http:", "https:"].includes(r.protocol)) throw Error("The preview frame must use this site's origin.");
	let i = new URL("js/mapsvg-admin-frame.html", r);
	return n && i.searchParams.set("v", n), i.href;
}
function r(e) {
	let r = n(), i = e.contentDocument, a = e.contentWindow;
	if (!i || !a) throw Error("The preview frame is unavailable.");
	if (e.removeAttribute("srcdoc"), i.open(), i.write(t), i.close(), a.history.replaceState(null, "", r), i.URL !== r) throw Error("The preview frame URL could not initialize.");
}
//#endregion
export { r as t };

//# sourceMappingURL=admin-frame-DLpUw3yQ.js.map