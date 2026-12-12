import "./rolldown-runtime-Dqa2HsxW.js";
import { Br as e, Ci as t, Si as n, gi as r, vi as i } from "./admin-startup-JlPEOh6t.js";
t();
var a = i(), o = n("inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3", {
	variants: { variant: {
		default: "bg-primary text-primary-foreground [a&]:hover:bg-primary/90",
		secondary: "bg-secondary text-secondary-foreground [a&]:hover:bg-secondary/90",
		destructive: "bg-destructive text-white focus-visible:ring-destructive/20 dark:bg-destructive/60 dark:focus-visible:ring-destructive/40 [a&]:hover:bg-destructive/90",
		outline: "border-border text-foreground [a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
		ghost: "[a&]:hover:bg-accent [a&]:hover:text-accent-foreground",
		link: "text-primary underline-offset-4 [a&]:hover:underline"
	} },
	defaultVariants: { variant: "default" }
});
function s({ className: t, variant: n = "default", asChild: i = !1, ...s }) {
	return /* @__PURE__ */ (0, a.jsx)(i ? r : "span", {
		"data-slot": "badge",
		"data-variant": n,
		className: e(o({ variant: n }), t),
		...s
	});
}
//#endregion
//#region src/components/ui/table.tsx
function c({ className: t, ...n }) {
	return /* @__PURE__ */ (0, a.jsx)("div", {
		"data-slot": "table-container",
		className: "relative w-full overflow-x-auto",
		children: /* @__PURE__ */ (0, a.jsx)("table", {
			"data-slot": "table",
			className: e("w-full caption-bottom text-sm", t),
			...n
		})
	});
}
function l({ className: t, ...n }) {
	return /* @__PURE__ */ (0, a.jsx)("thead", {
		"data-slot": "table-header",
		className: e("[&_tr]:border-b", t),
		...n
	});
}
function u({ className: t, ...n }) {
	return /* @__PURE__ */ (0, a.jsx)("tbody", {
		"data-slot": "table-body",
		className: e("[&_tr:last-child]:border-0", t),
		...n
	});
}
function d({ className: t, ...n }) {
	return /* @__PURE__ */ (0, a.jsx)("tr", {
		"data-slot": "table-row",
		className: e("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted", t),
		...n
	});
}
function f({ className: t, ...n }) {
	return /* @__PURE__ */ (0, a.jsx)("th", {
		"data-slot": "table-head",
		className: e("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", t),
		...n
	});
}
function p({ className: t, ...n }) {
	return /* @__PURE__ */ (0, a.jsx)("td", {
		"data-slot": "table-cell",
		className: e("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", t),
		...n
	});
}
//#endregion
export { l as a, f as i, u as n, d as o, p as r, s, c as t };

//# sourceMappingURL=table-BEC3yE7N.js.map