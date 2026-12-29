import "./rolldown-runtime-Dqa2HsxW.js";
import { Ca as e, Sa as t, ga as n, pi as r, va as i } from "./admin-startup-_-9Ux1Go.js";
e();
var a = i(), o = t("inline-flex w-fit shrink-0 items-center justify-center gap-1 overflow-hidden rounded-full border border-transparent px-2 py-0.5 text-xs font-medium whitespace-nowrap transition-[color,box-shadow] focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:aria-invalid:ring-destructive/40 [&>svg]:pointer-events-none [&>svg]:size-3", {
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
function s({ className: e, variant: t = "default", asChild: i = !1, ...s }) {
	return /* @__PURE__ */ (0, a.jsx)(i ? n : "span", {
		"data-slot": "badge",
		"data-variant": t,
		className: r(o({ variant: t }), e),
		...s
	});
}
//#endregion
//#region src/components/ui/table.tsx
function c({ className: e, ...t }) {
	return /* @__PURE__ */ (0, a.jsx)("div", {
		"data-slot": "table-container",
		className: "relative w-full overflow-x-auto",
		children: /* @__PURE__ */ (0, a.jsx)("table", {
			"data-slot": "table",
			className: r("w-full caption-bottom text-sm", e),
			...t
		})
	});
}
function l({ className: e, ...t }) {
	return /* @__PURE__ */ (0, a.jsx)("thead", {
		"data-slot": "table-header",
		className: r("[&_tr]:border-b", e),
		...t
	});
}
function u({ className: e, ...t }) {
	return /* @__PURE__ */ (0, a.jsx)("tbody", {
		"data-slot": "table-body",
		className: r("[&_tr:last-child]:border-0", e),
		...t
	});
}
function d({ className: e, ...t }) {
	return /* @__PURE__ */ (0, a.jsx)("tr", {
		"data-slot": "table-row",
		className: r("border-b transition-colors hover:bg-muted/50 has-aria-expanded:bg-muted/50 data-[state=selected]:bg-muted", e),
		...t
	});
}
function f({ className: e, ...t }) {
	return /* @__PURE__ */ (0, a.jsx)("th", {
		"data-slot": "table-head",
		className: r("h-10 px-2 text-left align-middle font-medium whitespace-nowrap text-foreground [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", e),
		...t
	});
}
function p({ className: e, ...t }) {
	return /* @__PURE__ */ (0, a.jsx)("td", {
		"data-slot": "table-cell",
		className: r("p-2 align-middle whitespace-nowrap [&:has([role=checkbox])]:pr-0 [&>[role=checkbox]]:translate-y-[2px]", e),
		...t
	});
}
//#endregion
export { l as a, f as i, u as n, d as o, p as r, s, c as t };

//# sourceMappingURL=table-BOxbfApq.js.map