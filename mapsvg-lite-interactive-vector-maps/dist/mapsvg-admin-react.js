import { r as e } from "./admin-chunks/rolldown-runtime-Dqa2HsxW.js";
import { $t as t, Qt as n, Xt as r, Yt as i, _n as a, a as o, gi as s, hr as c, n as l, o as u, pn as d, qt as f, r as p, t as m, xi as h } from "./admin-chunks/admin-startup-DQljtyXz.js";
//#region src/main.tsx
var g = /* @__PURE__ */ e(h(), 1), _ = n(), v = s(), y = "mapsvg-admin-react-root";
function b() {
	let e = d().cssUrl;
	if (e) return e;
	let t = document.querySelector("script[src*=\"mapsvg-admin-react.js\"]");
	return t?.src ? t.src.replace(/mapsvg-admin-react\.js(?:\?.*)?$/, "mapsvg-admin-react.css") : "";
}
async function x() {
	t(), r();
	let e = f();
	i(), u();
	let n = document.getElementById(y);
	if (!n) {
		console.error(`[mapsvg-admin-react] #${y} not found`);
		return;
	}
	document.body.classList.add("mapsvg-react-admin", "mapsvg-edit-screen");
	let s = n.shadowRoot?.querySelector("[data-mapsvg-admin-startup]") ?? n.querySelector("[data-mapsvg-admin-startup]"), d = n.shadowRoot ?? n.attachShadow({ mode: "open" });
	d.replaceChildren(...s ? [s] : []);
	{
		let t = b(), n = [...t ? [{
			id: "app",
			url: t
		}] : [], ...e];
		t || console.error("[mapsvg-admin-react] cssUrl missing — core styles will not load in shadow root");
		for (let e of n) try {
			m(d, await l(e.url), e.id);
		} catch (t) {
			console.error(`[mapsvg-admin-react] failed to inject CSS "${e.id}" into shadow root`, t);
		}
	}
	r().get("admin.panel", "code-editor")?.initialize?.(d);
	let h = document.createElement("div");
	h.id = "mapsvg-admin-react-app", d.appendChild(h);
	let x = document.createElement("div");
	x.id = "mapsvg-admin-react-portal", d.appendChild(x), (0, _.createRoot)(h).render(/* @__PURE__ */ (0, v.jsx)(g.StrictMode, { children: /* @__PURE__ */ (0, v.jsx)(c, {
		shadowRoot: d,
		portalContainer: x,
		children: /* @__PURE__ */ (0, v.jsxs)(a, {
			delayDuration: 400,
			children: [/* @__PURE__ */ (0, v.jsx)(o, {}), /* @__PURE__ */ (0, v.jsx)(p, {})]
		})
	}) }));
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => {
	x();
}) : x();
//#endregion

//# sourceMappingURL=mapsvg-admin-react.js.map