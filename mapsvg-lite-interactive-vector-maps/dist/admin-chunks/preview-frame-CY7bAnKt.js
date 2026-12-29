import { Bn as e } from "./admin-startup-_-9Ux1Go.js";
import { t } from "./admin-frame-DLpUw3yQ.js";
//#region src/lib/preview-frame.ts
async function n(n, r) {
	let i = e().previewScripts;
	if (!i?.length || !window.mapsvgFrontendParams) throw Error("Preview runtime configuration is unavailable. Reload the editor.");
	let a = window.setTimeout(() => l(/* @__PURE__ */ Error("The preview runtime took too long to load.")), 3e4), o, s = [], c;
	function l(e) {
		c = e, o?.(e);
	}
	let u = () => l(r.reason ?? new DOMException("Preview closed", "AbortError"));
	r.addEventListener("abort", u, { once: !0 });
	function d(e) {
		return r.aborted && u(), c ? Promise.reject(c) : new Promise((t, n) => {
			o = n, e(t, n);
		});
	}
	try {
		await d((e) => {
			t(n), e();
		});
		let e = n.contentWindow, r = n.contentDocument;
		if (!e || !r) throw Error("The preview frame is unavailable.");
		r.documentElement.style.height = "auto", r.body.style.cssText = "margin:0;min-height:100vh;height:auto;display:flex;flex-direction:column;padding:16px;box-sizing:border-box;background:#fff", e.mapsvgFrontendParams = JSON.parse(JSON.stringify(window.mapsvgFrontendParams)), Object.defineProperty(e, "mapsvgReactAdminParams", {
			configurable: !0,
			get: () => window.mapsvgReactAdminParams
		});
		let a = (e) => {
			let t = r.createElement("script");
			t.textContent = e, r.head.append(t);
		};
		for (let e of i) {
			for (let t of e.before) a(t);
			await d((t, n) => {
				let i = r.createElement("script");
				i.src = e.src, i.type = e.type, i.onload = () => t(), i.onerror = () => n(/* @__PURE__ */ Error(`Could not load preview asset: ${e.src}`)), r.head.append(i);
			});
			for (let t of e.after) a(t);
		}
		if (e.mapsvg?.map || await d((t) => {
			let n = () => t();
			e.addEventListener("mapsvgClientInitialized", n, { once: !0 }), s.push(() => e.removeEventListener("mapsvgClientInitialized", n));
		}), !e.mapsvg?.map) throw Error("The preview runtime did not initialize.");
		return e.mapsvg;
	} finally {
		window.clearTimeout(a), r.removeEventListener("abort", u);
		for (let e of s) e();
	}
}
//#endregion
export { n as t };

//# sourceMappingURL=preview-frame-CY7bAnKt.js.map