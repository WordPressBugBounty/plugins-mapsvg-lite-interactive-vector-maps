import { r as e } from "./admin-chunks/rolldown-runtime-Dqa2HsxW.js";
import { $t as t, Ci as n, Jt as r, Xt as i, Zt as a, a as o, en as s, gr as c, mn as l, n as u, o as d, r as f, t as p, vi as m, vn as h } from "./admin-chunks/admin-startup-JlPEOh6t.js";
//#region src/main.tsx
var g = /* @__PURE__ */ e(n(), 1), _ = t(), v = m(), y = "mapsvg-admin-react-root";
function b() {
	let e = l().cssUrl;
	if (e) return e;
	let t = document.querySelector("script[src*=\"mapsvg-admin-react.js\"]");
	return t?.src ? t.src.replace(/mapsvg-admin-react\.js(?:\?.*)?$/, "mapsvg-admin-react.css") : "";
}
async function x() {
	s(), a();
	let e = r();
	i(), d();
	let t = document.getElementById(y);
	if (!t) {
		console.error(`[mapsvg-admin-react] #${y} not found`);
		return;
	}
	document.body.classList.add("mapsvg-react-admin", "mapsvg-edit-screen");
	let n = t.shadowRoot?.querySelector("[data-mapsvg-admin-startup]") ?? t.querySelector("[data-mapsvg-admin-startup]"), l = t.shadowRoot ?? t.attachShadow({ mode: "open" });
	l.replaceChildren(...n ? [n] : []);
	{
		let t = b(), n = [...t ? [{
			id: "app",
			url: t
		}] : [], ...e];
		t || console.error("[mapsvg-admin-react] cssUrl missing — core styles will not load in shadow root");
		for (let e of n) try {
			p(l, await u(e.url), e.id);
		} catch (t) {
			console.error(`[mapsvg-admin-react] failed to inject CSS "${e.id}" into shadow root`, t);
		}
	}
	a().get("admin.panel", "code-editor")?.initialize?.(l);
	let m = document.createElement("div");
	m.id = "mapsvg-admin-react-app", l.appendChild(m);
	let x = document.createElement("div");
	x.id = "mapsvg-admin-react-portal", l.appendChild(x), (0, _.createRoot)(m).render(/* @__PURE__ */ (0, v.jsx)(g.StrictMode, { children: /* @__PURE__ */ (0, v.jsx)(c, {
		shadowRoot: l,
		portalContainer: x,
		children: /* @__PURE__ */ (0, v.jsxs)(h, {
			delayDuration: 400,
			children: [/* @__PURE__ */ (0, v.jsx)(o, {}), /* @__PURE__ */ (0, v.jsx)(f, {})]
		})
	}) }));
}
document.readyState === "loading" ? document.addEventListener("DOMContentLoaded", () => {
	x();
}) : x();
//#endregion

//# sourceMappingURL=mapsvg-admin-react.js.map