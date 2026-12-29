import { r as e } from "./admin-chunks/rolldown-runtime-Dqa2HsxW.js";
import { Bn as t, Ca as n, Cn as r, Hr as i, Wn as a, a as o, bn as s, i as c, n as l, r as u, t as d, va as f, vn as p, wn as m, xn as h } from "./admin-chunks/admin-startup-_-9Ux1Go.js";
//#region src/main.tsx
var g = /* @__PURE__ */ e(n(), 1), _ = r(), v = f(), y = "mapsvg-admin-react-root";
function b() {
	let e = t().cssUrl;
	if (e) return e;
	let n = document.querySelector("script[src*=\"mapsvg-admin-react.js\"]");
	return n?.src ? n.src.replace(/mapsvg-admin-react\.js(?:\?.*)?$/, "mapsvg-admin-react.css") : "";
}
async function x() {
	m(), h();
	let e = p();
	s(), o();
	let t = document.getElementById(y);
	if (!t) {
		console.error(`[mapsvg-admin-react] #${y} not found`);
		return;
	}
	document.body.classList.add("mapsvg-react-admin", "mapsvg-edit-screen");
	let n = t.shadowRoot?.querySelector("[data-mapsvg-admin-startup]") ?? t.querySelector("[data-mapsvg-admin-startup]"), r = t.shadowRoot ?? t.attachShadow({ mode: "open" });
	r.replaceChildren(...n ? [n] : []);
	{
		let t = b(), n = [...t ? [{
			id: "app",
			url: t
		}] : [], ...e];
		t || console.error("[mapsvg-admin-react] cssUrl missing — core styles will not load in shadow root");
		for (let e of n) try {
			d(r, await l(e.url), e.id);
		} catch (t) {
			console.error(`[mapsvg-admin-react] failed to inject CSS "${e.id}" into shadow root`, t);
		}
	}
	h().get("admin.panel", "code-editor")?.initialize?.(r);
	let f = document.createElement("div");
	f.id = "mapsvg-admin-react-app", r.appendChild(f);
	let x = document.createElement("div");
	x.id = "mapsvg-admin-react-portal", r.appendChild(x), (0, _.createRoot)(f).render(/* @__PURE__ */ (0, v.jsx)(g.StrictMode, { children: /* @__PURE__ */ (0, v.jsx)(i, {
		shadowRoot: r,
		portalContainer: x,
		children: /* @__PURE__ */ (0, v.jsxs)(a, {
			delayDuration: 400,
			children: [/* @__PURE__ */ (0, v.jsx)(c, {}), /* @__PURE__ */ (0, v.jsx)(u, {})]
		})
	}) }));
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => {
	x();
}) : x();
//#endregion

//# sourceMappingURL=mapsvg-admin-react.js.map