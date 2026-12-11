import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { A as t, At as n, Br as r, Ci as i, D as a, E as o, F as s, I as c, L as l, Lr as u, M as d, Nr as f, P as p, R as m, Rr as h, Sr as g, T as _, _n as v, _t as y, an as b, b as x, c as S, cr as C, d as w, dr as ee, dt as T, f as E, fr as D, ft as O, gn as k, gt as A, h as j, ht as M, i as N, kr as P, l as F, m as I, mn as te, mr as L, mt as ne, p as R, pr as re, pt as ie, s as z, u as B, un as ae, ur as oe, ut as V, v as se, vi as H, x as U, xr as ce, y as W, yn as le, yr as ue } from "./admin-startup-DR7ZXM3e.js";
import { i as G, t as K } from "./SettingsControlField-CL0IeLpX.js";
import { t as q } from "./label-CTdSRWj5.js";
import { f as J, p as de } from "./select-BWD8Bq_Z.js";
import { a as fe } from "./popover-BuXv9L7e.js";
import { D as pe, F as Y, I as me, L as he, O as ge, R as X, S as _e, T as ve, a as ye, b as be, c as Z, d as xe, f as Se, g as Ce, i as we, l as Te, n as Ee, o as De, r as Oe, s as ke, t as Ae, u as je, w as Me, x as Ne } from "./collection-editor-defaults-CwByr7e5.js";
import { t as Pe } from "./chevron-right-BDeeW1jV.js";
import { l as Fe } from "./value-Byr8WlM4.js";
var Ie = u("database-arrow-down", [
	["path", {
		d: "m16 19 3 3 3-3",
		key: "1ibux0"
	}],
	["path", {
		d: "M19 16v6",
		key: "tddt3s"
	}],
	["path", {
		d: "M21 12.536V5",
		key: "zeza6i"
	}],
	["path", {
		d: "M3 12A9 3 0 0 0 15.182 14.806",
		key: "11e5wb"
	}],
	["path", {
		d: "M3 5V19A9 3 0 0 0 13.318 21.968",
		key: "1lyu4j"
	}],
	["ellipse", {
		cx: "12",
		cy: "5",
		rx: "9",
		ry: "3",
		key: "msslwz"
	}]
]), Le = u("square-arrow-out-up-right", [
	["path", {
		d: "M21 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h6",
		key: "y09zxi"
	}],
	["path", {
		d: "m21 3-9 9",
		key: "mpx6sq"
	}],
	["path", {
		d: "M15 3h6v6",
		key: "1q9fwt"
	}]
]), Q = /* @__PURE__ */ e(i(), 1), Re = (0, Q.createContext)(null);
function ze() {
	let e = (0, Q.useContext)(Re);
	if (!e) throw Error("useDatabaseNavigation must be used inside DatabaseNavigationProvider");
	return e;
}
//#endregion
//#region src/components/database/DatabaseNavigation.tsx
var $ = H();
function Be(e) {
	return [...e].sort((e, t) => s(e).localeCompare(s(t)));
}
function Ve({ children: e, initialQueryId: t = null }) {
	let [n, r] = (0, Q.useState)(t ? "queries" : "collections"), [i, a] = (0, Q.useState)([]), [s, c] = (0, Q.useState)(!1), [l, u] = (0, Q.useState)(!0), [d, f] = (0, Q.useState)(null), p = te().globalQueriesEnabled, [m, h] = (0, Q.useState)([]), [g, v] = (0, Q.useState)([]), [y, b] = (0, Q.useState)(!1), [x, S] = (0, Q.useState)(!1), [C, w] = (0, Q.useState)(null), [ee, T] = (0, Q.useState)(t), [E, D] = (0, Q.useState)(!1), [O, k] = (0, Q.useState)(null);
	(0, Q.useLayoutEffect)(() => {
		T(t), r(t ? "queries" : "collections"), D(!1), k(null);
	}, [t]);
	let A = (0, Q.useRef)(!1), j = (0, Q.useRef)(0), M = (0, Q.useRef)(0);
	(0, Q.useLayoutEffect)(() => (A.current = !0, () => {
		A.current = !1, j.current++, M.current++;
	}), []);
	let N = (0, Q.useCallback)(async (e) => {
		let t = ++j.current, n = () => A.current && j.current === t;
		u(!0), f(null);
		try {
			let t = Be(await o());
			return n() && (!e || e()) && (a(t), c(!0)), t;
		} catch (t) {
			throw n() && (!e || e()) && f(t instanceof Error ? t.message : String(t)), t;
		} finally {
			n() && u(!1);
		}
	}, []), P = (0, Q.useCallback)(async (e, n) => {
		if (!p) return [];
		let r = ++M.current, i = () => A.current && M.current === r;
		b(!0), w(null);
		try {
			let [r, a] = await Promise.all([_(), U()]);
			return !i() || e && !e() ? a : (h(r), v(a), T((e) => e && (e === t || a.some((t) => t.id === e)) ? e : a[0]?.id ?? null), n?.(a), a);
		} catch (t) {
			throw i() && (!e || e()) && w(t instanceof Error ? t.message : String(t)), t;
		} finally {
			i() && (S(!0), b(!1));
		}
	}, [p, t]);
	(0, Q.useEffect)(() => {
		N().catch(() => {});
	}, [N]), (0, Q.useEffect)(() => {
		n === "queries" && !x && !y && P().catch(() => {});
	}, [
		n,
		x,
		y,
		P
	]), (0, Q.useEffect)(() => {
		let e = () => {
			N().catch(() => {});
		}, t = () => {
			P().catch(() => {});
		}, n = (e) => {
			let t = e.detail;
			(t?.action === "created" || t?.action === "duplicated") && N().catch(() => {}), t?.action === "created" && P().catch(() => {});
		};
		return window.addEventListener("mapsvg:schema-mutation", e), window.addEventListener("mapsvg:query-mutation", t), window.addEventListener("mapsvg:map-mutation", n), () => {
			window.removeEventListener("mapsvg:schema-mutation", e), window.removeEventListener("mapsvg:query-mutation", t), window.removeEventListener("mapsvg:map-mutation", n);
		};
	}, [P, N]);
	let F = (0, Q.useCallback)((e) => {
		D(!1), k(null), T(e);
	}, []), I = (0, Q.useCallback)((e = null) => {
		r("queries"), D(!0), k(e);
	}, []), L = (0, Q.useCallback)(() => {
		D(!1), k(null);
	}, []), ne = (0, Q.useMemo)(() => ({
		section: n,
		setSection: r,
		schemas: i,
		schemasLoaded: s,
		loading: l,
		error: d,
		refreshSchemas: N,
		queriesEnabled: p,
		folders: m,
		queries: g,
		loadingQueries: y,
		queriesLoaded: x,
		queryError: C,
		refreshQueries: P,
		selectedQueryId: ee,
		setSelectedQueryId: F,
		creatingQuery: E,
		newQueryFolderId: O,
		startQuery: I,
		cancelQueryCreation: L
	}), [
		n,
		i,
		s,
		l,
		d,
		N,
		p,
		m,
		g,
		y,
		x,
		C,
		P,
		ee,
		F,
		E,
		O,
		I,
		L
	]);
	return /* @__PURE__ */ (0, $.jsx)(Re.Provider, {
		value: ne,
		children: e
	});
}
//#endregion
//#region src/components/database/GlobalQuerySettings.tsx
function He(e) {
	return Oe(e);
}
function Ue({ schemas: e, folders: r, query: i, initialFolderId: a, onSave: o, onDelete: c, onCancel: l }) {
	let u = (0, Q.useMemo)(() => e.filter((e) => e.type !== "api" && !e.remote), [e]), [d, f] = (0, Q.useState)(i?.name ?? "newQuery"), [p, m] = (0, Q.useState)(String(i?.schemaId ?? u[0]?.id ?? "")), [g, _] = (0, Q.useState)(String(i?.folderId ?? a ?? "")), [v, y] = (0, Q.useState)(() => He(i?.builder ?? xe)), [b, x] = (0, Q.useState)(void 0), [S, w] = (0, Q.useState)(void 0), [T, E] = (0, Q.useState)(null), [O, k] = (0, Q.useState)(!1), [A, j] = (0, Q.useState)(!1), [M, N] = (0, Q.useState)(!1), P = (0, Q.useRef)(null), F = (0, Q.useRef)(null), I = (0, Q.useRef)(i ? Oe(i) : null), te = De(i), ne = i ? null : a, R = u.find((e) => String(e.id) === p) ?? null, ie = !!R && t(R) && !i?.rpc, z = S === void 0 ? !ie || i?.input.take !== void 0 : S !== null, B = (0, Q.useMemo)(() => R ? Ce(R) : [], [R]);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return P.current = e, F.current = null, I.current = i ? Oe(i) : null, k(!1), N(!1), j(!1), f(i?.name ?? "newQuery"), m(String(i?.schemaId ?? u[0]?.id ?? "")), _(String(i?.folderId ?? a ?? "")), y(He(i?.builder ?? xe)), x(void 0), w(void 0), E(null), () => {
			P.current === e && (P.current = null);
		};
	}, [te, ne]), (0, Q.useEffect)(() => {
		!p && u[0] && m(String(u[0].id));
	}, [p, u]);
	let ae = () => {
		if (!R) throw Error("Choose an available collection.");
		return we({
			query: I.current,
			originalSchema: u.find((e) => String(e.id) === String(I.current?.schemaId)),
			name: d,
			schema: R,
			folderId: g ? Number(g) : null,
			builder: v,
			orderBy: b,
			take: S === void 0 ? i ? void 0 : ie ? null : 50 : S
		});
	}, V = (() => {
		try {
			return JSON.stringify(ae().input, null, 2);
		} catch (e) {
			return e instanceof Error ? e.message : String(e);
		}
	})(), se = async () => {
		let e = P.current;
		if (!(!e || F.current)) try {
			let t = ae();
			F.current = e, k(!0), E(null), await o(t);
		} catch (t) {
			P.current === e && E(t instanceof Error ? t.message : String(t));
		} finally {
			P.current === e && F.current === e && (F.current = null, k(!1));
		}
	}, H = async () => {
		let e = P.current, t = I.current?.id;
		if (!(!e || !t || F.current)) {
			F.current = e;
			try {
				N(!0), E(null), await c(t), P.current === e && j(!1);
			} catch (t) {
				P.current === e && E(t instanceof Error ? t.message : String(t));
			} finally {
				P.current === e && F.current === e && (F.current = null, N(!1));
			}
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("fieldset", {
		disabled: O || M,
		className: "mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-5 overflow-auto p-4",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsx)(q, {
						htmlFor: "global-query-name",
						children: "System name"
					}),
					/* @__PURE__ */ (0, $.jsx)(n, {
						id: "global-query-name",
						value: d,
						maxLength: 120,
						readOnly: !!i,
						onChange: (e) => f(e.target.value)
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: i ? "System names are immutable after creation." : "Unique camelCase name for this installation."
					})
				]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-4 sm:grid-cols-2",
				children: [/* @__PURE__ */ (0, $.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(q, {
						htmlFor: "global-query-schema",
						children: "Collection"
					}), /* @__PURE__ */ (0, $.jsx)(Y, {
						id: "global-query-schema",
						value: p,
						onValueChange: m,
						disabled: O || M,
						options: [...!R && p ? [{
							value: p,
							label: `Unavailable collection #${p}`
						}] : [], ...u.map((e) => ({
							value: String(e.id),
							label: s(e)
						}))]
					})]
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(q, {
						htmlFor: "global-query-folder",
						children: "Folder"
					}), /* @__PURE__ */ (0, $.jsx)(Y, {
						id: "global-query-folder",
						value: g,
						onValueChange: _,
						disabled: O || M,
						emptyLabel: "Unfiled",
						options: r.map((e) => ({
							value: String(e.id),
							label: e.title
						}))
					})]
				})]
			}),
			R && B.length > 0 ? /* @__PURE__ */ (0, $.jsx)(be, {
				controlElements: je,
				disabled: O || M,
				fields: B,
				operators: Se.map((e) => ({ ...e })),
				query: v,
				onQueryChange: y,
				enableMountQueryChange: !1,
				parseNumbers: "strict",
				listsAsArrays: !0,
				resetOnFieldChange: !0,
				controlClassnames: { queryBuilder: "mapsvg-saved-query-builder" }
			}) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "rounded-md border border-dashed p-4 text-sm text-muted-foreground",
				children: R ? "This collection has no supported scalar fields. The query will return all rows." : "The linked collection is unavailable. Choose another collection to edit this query."
			}),
			ie && /* @__PURE__ */ (0, $.jsx)(K, {
				id: "query-pagination",
				label: "Pagination",
				checked: z,
				onCheckedChange: (e) => w(e ? Number(i?.input.take ?? 50) : null)
			}),
			z && /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(q, {
					htmlFor: "query-items-per-page",
					children: "Items per page"
				}), /* @__PURE__ */ (0, $.jsx)(n, {
					id: "query-items-per-page",
					type: "number",
					min: 1,
					max: 250,
					value: S ?? i?.input.take ?? 50,
					onChange: (e) => w(Number(e.target.value))
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(q, { children: "Default sort order" }), /* @__PURE__ */ (0, $.jsx)(_e, {
					value: b ?? (i?.input.orderBy ? Array.isArray(i.input.orderBy) ? i.input.orderBy : [i.input.orderBy] : []),
					fields: B.map((e) => ({
						value: e.name,
						label: String(e.label ?? e.name)
					})),
					onChange: x
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("details", {
				className: "rounded-md border bg-muted/20",
				children: [/* @__PURE__ */ (0, $.jsxs)("summary", {
					className: "flex cursor-pointer items-center gap-2 px-3 py-2 text-sm font-medium",
					children: [/* @__PURE__ */ (0, $.jsx)(X, { className: "size-4" }), "Prisma input"]
				}), /* @__PURE__ */ (0, $.jsx)("pre", {
					className: "max-h-72 overflow-auto border-t p-3 text-xs leading-relaxed",
					children: V
				})]
			}),
			T ? /* @__PURE__ */ (0, $.jsx)("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: T
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex items-center justify-between border-t pt-4",
				children: [/* @__PURE__ */ (0, $.jsx)("div", { children: i ? /* @__PURE__ */ (0, $.jsxs)(h, {
					type: "button",
					variant: "destructive",
					size: "sm",
					onClick: () => j(!0),
					children: [/* @__PURE__ */ (0, $.jsx)(ue, {}), "Delete"]
				}) : null }), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(h, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: l,
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsxs)(h, {
						type: "button",
						size: "sm",
						disabled: O || M || !R,
						onClick: () => void se(),
						children: [/* @__PURE__ */ (0, $.jsx)(he, {}), "Save query"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(C, {
				open: A,
				onOpenChange: (e) => {
					M || j(e);
				},
				children: /* @__PURE__ */ (0, $.jsxs)(oe, {
					className: "sm:max-w-md",
					children: [
						/* @__PURE__ */ (0, $.jsxs)(re, { children: [/* @__PURE__ */ (0, $.jsx)(L, { children: "Delete query" }), /* @__PURE__ */ (0, $.jsxs)(ee, { children: [
							"Delete “",
							i?.name,
							"”? Queries used by maps must be rebound first."
						] })] }),
						T ? /* @__PURE__ */ (0, $.jsx)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: T
						}) : null,
						/* @__PURE__ */ (0, $.jsxs)(D, { children: [/* @__PURE__ */ (0, $.jsx)(h, {
							type: "button",
							variant: "outline",
							disabled: O || M,
							onClick: () => j(!1),
							children: "Cancel"
						}), /* @__PURE__ */ (0, $.jsx)(h, {
							type: "button",
							variant: "destructive",
							disabled: O || M,
							onClick: () => void H(),
							children: "Delete"
						})] })
					]
				})
			})
		]
	});
}
//#endregion
//#region src/components/form-builder/complex-fields/collectionRegionAdapter.ts
function We(e) {
	return ye(e.filter(t));
}
function Ge(e, n = { tableName: "" }) {
	let r = e.filter(t);
	if (!r.length) return;
	let i = new Map(r.map((e) => [e.name, e]));
	return {
		...n,
		sources: r.map((e) => ({
			tableName: e.name,
			title: s(e)
		})),
		async listRegions(e) {
			let t = e ? i.get(e) : void 0;
			if (!t) throw Error("Choose an available region collection.");
			return (await x(t, { perpage: 0 })).map((e) => {
				if (e.id == null) throw Error("The region collection returned a record without an id.");
				return {
					id: String(e.id),
					title: e.title == null ? String(e.id) : String(e.title)
				};
			});
		}
	};
}
//#endregion
//#region src/components/database/DatabaseQueriesWorkspace.tsx
function Ke({ initialMode: e = "data" }) {
	let { schemas: t, folders: n, queries: i, queriesEnabled: a, selectedQueryId: o, setSelectedQueryId: s, refreshQueries: l, creatingQuery: u, newQueryFolderId: d, cancelQueryCreation: f } = ze(), [m, g] = (0, Q.useState)(e);
	(0, Q.useEffect)(() => g(e), [e]);
	let _ = i.find((e) => e.id === o) ?? null, v = _?.input.take && Number.isInteger(_.input.take) ? Math.max(1, Math.min(250, _.input.take)) : 50, y = _ ? t.find((e) => Number(e.id) === _.schemaId) ?? null : null, b = Ee(y), x = JSON.stringify([
		a,
		u,
		d,
		o,
		De(_),
		Ae(y)
	]), [S, C] = (0, Q.useState)({
		key: x,
		page: 0
	}), w = S.key === x ? S.page : 0;
	(0, Q.useLayoutEffect)(() => {
		C((e) => e.key === x ? e : {
			key: x,
			page: 0
		});
	}, [x]);
	let [ee, T] = (0, Q.useState)({
		key: x,
		rows: [],
		count: 0,
		selected: null,
		loading: !1,
		error: null
	}), { rows: E, count: D, selected: O, loading: k, error: A } = ee.key === x ? ee : {
		key: x,
		rows: [],
		count: 0,
		selected: null,
		loading: !1,
		error: null
	}, M = (0, Q.useMemo)(() => ({}), [
		x,
		m,
		w
	]), N = (0, Q.useRef)(null), P = (0, Q.useRef)(null), F = (0, Q.useRef)(0), I = (0, Q.useRef)(0);
	(0, Q.useLayoutEffect)(() => {
		N.current && N.current.selected !== O && I.current++, N.current = {
			owner: M,
			page: w,
			selected: O
		};
	}), (0, Q.useLayoutEffect)(() => () => {
		N.current = null, P.current?.abort(), F.current++, I.current++;
	}, [M]);
	let L = (e) => {
		T((t) => ({
			...t.key === x ? t : {
				key: x,
				rows: [],
				count: 0,
				selected: null,
				loading: !1,
				error: null
			},
			...e
		}));
	}, ne = (e) => {
		C((t) => ({
			key: x,
			page: typeof e == "function" ? e(t.key === x ? t.page : 0) : e
		}));
	}, re = (e) => L({ selected: e }), ie = (0, Q.useMemo)(() => y?.fields ?? [], [y]), z = We(t), B = (0, Q.useCallback)((e) => b.remember({ regionsTableName: e }), [b.remember]), ae = (0, Q.useCallback)((e) => b.remember({ mapId: e }), [b.remember]), oe = (0, Q.useCallback)((e) => b.remember({ defaultMarkerImage: e }), [b.remember]), V = (0, Q.useMemo)(() => Ge(t, {
		tableName: b.defaults.regionsTableName ?? "",
		rememberSource: B,
		preferenceKey: String(y?.id),
		preferenceError: b.error
	}), [
		z,
		b.defaults.regionsTableName,
		B,
		y?.id,
		b.error
	]), H = (0, Q.useMemo)(() => Fe({
		markerImages: te().markerImages,
		markerDefaults: {
			image: b.defaults.defaultMarkerImage,
			rememberImage: oe
		},
		picker: {
			mapId: b.defaults.mapId ?? 0,
			rememberMap: ae,
			error: b.error
		}
	}), [
		b.defaults.mapId,
		b.defaults.defaultMarkerImage,
		oe,
		ae,
		b.error
	]), U = (0, Q.useMemo)(() => ({ [ve]: {
		media: pe(),
		posts: ge()
	} }), []), ce = (0, Q.useMemo)(() => ({
		...U,
		[Te]: H,
		[ve]: {
			...U[ve],
			regions: V
		}
	}), [
		U,
		V,
		H
	]);
	(0, Q.useEffect)(() => {
		u && g("settings");
	}, [u]), (0, Q.useEffect)(() => {
		let e = ++F.current;
		P.current?.abort();
		let t = new AbortController();
		P.current = t;
		let n = () => N.current?.owner === M && N.current.page === w && F.current === e;
		if (!a || !_ || !y || u || m !== "data") {
			L({
				loading: !1,
				error: null
			});
			return;
		}
		return L({
			loading: !0,
			error: null,
			rows: [],
			count: 0,
			selected: null
		}), j(_.id, {
			skip: w * v,
			take: v
		}, t.signal).then((e) => {
			n() && L({
				rows: e.rows,
				count: e.count,
				selected: e.rows[0] ?? null
			});
		}).catch((e) => {
			n() && L({
				rows: [],
				count: 0,
				selected: null,
				error: e instanceof Error ? e.message : String(e)
			});
		}).finally(() => {
			n() && L({ loading: !1 });
		}), () => {
			t.abort(), F.current === e && F.current++;
		};
	}, [
		u,
		m,
		w,
		M,
		a
	]);
	let [le, ue] = (0, Q.useState)(0), [G, K] = (0, Q.useState)(null), q = G?.owner === M ? G : null;
	(0, Q.useEffect)(() => {
		if (!y || m !== "data" || u || !a) return;
		let e = new AbortController(), t = !0, n = (e, n) => {
			t && N.current?.owner === M && K({
				owner: M,
				capabilities: e,
				error: n
			});
		};
		return n(null, null), se(y, {
			page: 1,
			perpage: 1,
			search: ""
		}, e.signal).then((e) => n(e.capabilities, null)).catch((e) => n(null, e instanceof Error ? e.message : String(e))), () => {
			t = !1, e.abort();
		};
	}, [M, le]);
	let [J, de] = (0, Q.useState)(null), fe = J?.owner === M && J.selection === O ? J : null;
	return (0, Q.useEffect)(() => {
		if (!O || !y || m !== "data" || u || !a) return;
		let e = O, t = new AbortController(), n = !0, r = () => n && N.current?.owner === M && N.current.selected === e, i = (t, n, i) => {
			r() && de({
				owner: M,
				selection: e,
				row: t,
				loading: n,
				error: i
			});
		}, o = e.id;
		return typeof o != "string" && typeof o != "number" || o === "" || typeof o == "number" && !Number.isFinite(o) ? i(null, !1, "This result has no record id. Include id in the Query projection to edit it.") : (i(null, !0, null), W(y, o, t.signal).then((e) => i(e, !1, null)).catch((e) => i(null, !1, e instanceof Error ? e.message : String(e)))), () => {
			n = !1, t.abort();
		};
	}, [
		M,
		O,
		le
	]), a ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("header", {
				"data-slot": "database-toolbar",
				className: "grid h-10 shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 border-b border-border px-2",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 justify-self-start",
					children: _ && !u ? /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex rounded-md border p-0.5",
						role: "tablist",
						"aria-label": "Query view",
						children: ["data", "settings"].map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": m === e,
							onClick: () => g(e),
							className: r("rounded px-2 py-0.5 text-xs capitalize", m === e ? "bg-accent font-medium" : "text-muted-foreground"),
							children: e === "data" ? "Data" : "Settings"
						}, e))
					}) : null
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-slot": "database-title",
					className: "flex min-w-0 items-center justify-center gap-1.5 overflow-hidden text-xs",
					children: [!u && _ ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "shrink-0 text-muted-foreground",
						children: "Query"
					}) : null, /* @__PURE__ */ (0, $.jsx)("span", {
						className: "truncate font-medium",
						children: u ? "New query" : _?.name ?? "Queries"
					})]
				})]
			}),
			A ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "alert",
				className: "shrink-0 border-b border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive",
				children: A
			}) : null,
			u || _ && m === "settings" ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-h-0 flex-1 overflow-auto",
				children: /* @__PURE__ */ (0, $.jsx)(Ue, {
					schemas: t,
					folders: n,
					query: u ? null : _,
					initialFolderId: d,
					onSave: async (e) => {
						let t = ++I.current, n = () => N.current?.owner === M && I.current === t;
						try {
							let t = await p(e);
							if (!n()) return;
							await l(n, () => {
								n() && (s(t.id), ne(0), f(), g("data"));
							});
						} catch (e) {
							if (n()) throw e;
						}
					},
					onDelete: async (e) => {
						let t = ++I.current, n = () => N.current?.owner === M && I.current === t;
						try {
							if (await R(e), !n()) return;
							await l(n, (e) => {
								n() && (s(e[0]?.id ?? null), ne(0), g("data"));
							});
						} catch (e) {
							if (n()) throw e;
						}
					},
					onCancel: () => {
						f(), g("data");
					}
				}, u ? `new-${d}` : _?.id)
			}) : _ ? y ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid min-h-0 min-w-0 flex-1 grid-cols-2 overflow-hidden",
				children: [/* @__PURE__ */ (0, $.jsx)("section", {
					className: "min-h-0 min-w-0 overflow-hidden border-r border-border",
					children: /* @__PURE__ */ (0, $.jsx)(Ne, {
						variant: "pane",
						paginationState: {
							pageIndex: w,
							pageSize: v,
							count: D,
							onPageChange: ne,
							loading: k
						},
						schema: y,
						rows: E,
						loading: k,
						readOnly: !0,
						selectedRow: O,
						onRowClick: re
					})
				}), /* @__PURE__ */ (0, $.jsxs)("section", {
					className: "flex min-h-0 min-w-0 flex-col overflow-hidden bg-muted",
					children: [/* @__PURE__ */ (0, $.jsx)("header", {
						className: "flex h-10 shrink-0 items-center border-b border-border bg-background px-3",
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							className: "text-sm font-medium",
							children: O?.id == null ? "Row editor" : `Edit row #${O.id}`
						})
					}), /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-h-0 flex-1 flex-col overflow-hidden",
						children: O && q?.error ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "alert",
							className: "overflow-auto p-3 space-y-2 text-sm",
							children: [/* @__PURE__ */ (0, $.jsx)("p", { children: q.error }), /* @__PURE__ */ (0, $.jsx)(h, {
								variant: "outline",
								onClick: () => ue((e) => e + 1),
								children: "Retry source permissions"
							})]
						}) : O && fe?.row && q?.capabilities ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [q.capabilities.canEdit ? null : /* @__PURE__ */ (0, $.jsx)("p", {
							role: "status",
							className: "shrink-0 p-3 text-sm text-muted-foreground",
							children: q.capabilities.reason ?? "This Collection is read-only."
						}), /* @__PURE__ */ (0, $.jsx)(ke, {
							variant: "pane",
							schema: {
								fields: ie,
								zodSettings: y.zodSettings ?? null
							},
							value: fe.row,
							mode: "edit",
							controlContext: ce,
							submitLabel: "Save row",
							disabled: !q.capabilities.canEdit,
							onSubmit: q.capabilities.canEdit ? async (e) => {
								if (!y || !_ || !fe?.row) return;
								if (!q?.capabilities?.canEdit) throw Error(q?.capabilities?.reason ?? "Collection editing is unavailable.");
								if (String(e.id) !== String(fe.row.id)) throw Error("The edited record id does not match the selected source row.");
								let t = ++I.current, n = O, r = () => N.current?.owner === M && N.current.page === w && N.current.selected === n && I.current === t;
								L({ error: null });
								try {
									if (await c(y, e), !r()) return;
									let t = ++F.current;
									P.current?.abort();
									let n = new AbortController();
									P.current = n;
									let i = await j(_.id, {
										skip: w * v,
										take: v
									}, n.signal);
									if (!r() || F.current !== t) return;
									let a = e.id;
									L({
										rows: i.rows,
										count: i.count,
										selected: a == null ? i.rows[0] ?? null : i.rows.find((e) => String(e.id) === String(a)) ?? i.rows[0] ?? null
									});
								} catch (e) {
									if (!r()) return;
									throw Z(e) || L({ error: e instanceof Error ? e.message : String(e) }), e;
								}
							} : void 0
						}, `${x}:${String(O.id ?? "")}`)] }) : O ? fe?.error ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "alert",
							className: "overflow-auto p-3 space-y-2 text-sm",
							children: [/* @__PURE__ */ (0, $.jsx)("p", { children: fe.error }), /* @__PURE__ */ (0, $.jsx)(h, {
								variant: "outline",
								onClick: () => ue((e) => e + 1),
								children: "Retry source row"
							})]
						}) : /* @__PURE__ */ (0, $.jsx)("p", {
							role: "status",
							className: "p-3 text-sm text-muted-foreground",
							children: "Loading source row…"
						}) : /* @__PURE__ */ (0, $.jsx)("p", {
							className: "p-3 text-sm text-muted-foreground",
							children: "Select a row to edit its fields."
						})
					})]
				})]
			}) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "p-4 text-sm text-destructive",
				children: "The linked collection is unavailable. Open Settings to select another collection."
			}) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "p-4 text-sm text-muted-foreground",
				children: "Select a query or create one."
			})
		]
	}) : /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background",
		children: [/* @__PURE__ */ (0, $.jsx)("header", {
			"data-slot": "database-toolbar",
			className: "flex h-10 shrink-0 items-center justify-center gap-1.5 border-b border-border px-2 text-xs",
			children: /* @__PURE__ */ (0, $.jsx)("span", {
				className: "font-medium",
				children: "Queries"
			})
		}), /* @__PURE__ */ (0, $.jsx)("p", {
			className: "p-4 text-sm text-muted-foreground",
			children: "Queries require Data Layer v2 and Global Queries to be enabled."
		})]
	});
}
//#endregion
//#region src/components/database/CreateCollectionDialog.tsx
function qe({ schemas: e, onClose: t, onCreated: r }) {
	let [i, o] = (0, Q.useState)(!1), s = b("data_source_posts"), [c, l] = (0, Q.useState)({
		type: "object",
		title: "",
		objectNameSingular: "item",
		objectNamePlural: "",
		postType: "",
		markerSupport: !0,
		regionSupport: !1
	}), [u, d] = (0, Q.useState)([]), [f, p] = (0, Q.useState)(!1), [m, g] = (0, Q.useState)(null), [_, v] = (0, Q.useState)(0), [y, x] = (0, Q.useState)(!1), [w, T] = (0, Q.useState)(null), [E, O] = (0, Q.useState)(null), k = (0, Q.useRef)(null), A = (0, Q.useRef)(!1);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return k.current = e, () => {
			k.current === e && (k.current = null);
		};
	}, []), (0, Q.useEffect)(() => {
		if (c.type !== "post" || !s) return;
		let e = new AbortController(), t = !0;
		return p(!0), g(null), a(e.signal).then((e) => {
			t && d(e);
		}).catch((e) => {
			t && g(e instanceof Error ? e.message : String(e));
		}).finally(() => {
			t && p(!1);
		}), () => {
			t = !1, e.abort();
		};
	}, [c.type, _]);
	let j = new Set(e.filter((e) => e.type === "post").map((e) => e.postType)), M = c.type === "post" && (f || !!m || !u.includes(c.postType ?? "") || j.has(c.postType)), N = y || !!E, P = (e) => {
		N || (l((t) => ({
			...t,
			...e
		})), T(null));
	}, F = async () => {
		if (c.type === "post" && !s) {
			o(!0);
			return;
		}
		let e = k.current;
		if (!e || A.current) return;
		if (!E) {
			if (!c.title.trim() || !c.objectNameSingular.trim() || !c.objectNamePlural.trim()) {
				T("Enter a title, singular name and plural name.");
				return;
			}
			if (M) {
				T("Choose an available WordPress post type.");
				return;
			}
			if (c.type === "post" && !c.markerSupport && !c.regionSupport) {
				T("Enable Marker support and/or Region support.");
				return;
			}
		}
		A.current = !0;
		let n = () => k.current === e;
		x(!0), T(null);
		try {
			let e = E ?? await S({ ...c });
			if (!n()) return;
			O(e), await r(e, n), n() && t();
		} catch (e) {
			n() && T(e instanceof Error ? e.message : String(e));
		} finally {
			A.current = !1, n() && x(!1);
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(J, {
		feature: "data_source_posts",
		open: i,
		onOpenChange: o
	}), /* @__PURE__ */ (0, $.jsx)(C, {
		open: !0,
		onOpenChange: (e) => {
			!e && !y && t();
		},
		children: /* @__PURE__ */ (0, $.jsxs)(oe, {
			className: "max-h-[85vh] overflow-y-auto text-xs",
			showCloseButton: !y,
			children: [/* @__PURE__ */ (0, $.jsxs)(re, { children: [/* @__PURE__ */ (0, $.jsx)(L, { children: "New Collection" }), /* @__PURE__ */ (0, $.jsx)(ee, { children: "Create a Collection or connect an existing WordPress post type." })] }), /* @__PURE__ */ (0, $.jsxs)("form", {
				className: "grid gap-4",
				onSubmit: (e) => {
					e.preventDefault(), F();
				},
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, $.jsx)(q, {
							htmlFor: "new-collection-type",
							children: "Type"
						}), /* @__PURE__ */ (0, $.jsx)(Y, {
							id: "new-collection-type",
							value: c.type,
							disabled: N,
							onValueChange: (e) => {
								e === "post" && !s ? o(!0) : P({ type: e });
							},
							options: [{
								value: "object",
								label: "Collection"
							}, {
								value: "post",
								label: s ? "WordPress Post Type" : "WordPress Post Type · Premium"
							}]
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, $.jsx)(q, {
							htmlFor: "new-collection-title",
							children: "Title"
						}), /* @__PURE__ */ (0, $.jsx)(n, {
							id: "new-collection-title",
							value: c.title,
							disabled: N,
							onChange: (e) => P({ title: e.target.value }),
							placeholder: "Sales representatives"
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(q, {
								htmlFor: "new-collection-singular",
								children: "Singular name"
							}), /* @__PURE__ */ (0, $.jsx)(n, {
								id: "new-collection-singular",
								value: c.objectNameSingular,
								disabled: N,
								onChange: (e) => P({ objectNameSingular: e.target.value }),
								placeholder: "sales_rep"
							})]
						}), /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(q, {
								htmlFor: "new-collection-plural",
								children: "Plural name"
							}), /* @__PURE__ */ (0, $.jsx)(n, {
								id: "new-collection-plural",
								value: c.objectNamePlural,
								disabled: N,
								onChange: (e) => P({ objectNamePlural: e.target.value }),
								placeholder: "sales_reps"
							})]
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "-mt-2 text-muted-foreground",
						children: "The Collection name is generated from the plural name and cannot be changed later."
					}),
					c.type === "post" ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-1.5",
						children: [
							/* @__PURE__ */ (0, $.jsx)(q, {
								htmlFor: "new-collection-post-type",
								children: "Post type"
							}),
							/* @__PURE__ */ (0, $.jsx)(Y, {
								id: "new-collection-post-type",
								value: c.postType ?? "",
								onValueChange: (e) => P({ postType: e }),
								disabled: N || f || !!m,
								placeholder: f ? "Loading post types…" : "Choose post type",
								options: u.map((e) => ({
									value: e,
									label: j.has(e) ? `${e} (already connected)` : e,
									disabled: j.has(e)
								}))
							}),
							m ? /* @__PURE__ */ (0, $.jsxs)("div", { children: [/* @__PURE__ */ (0, $.jsx)("p", {
								role: "alert",
								className: "text-destructive",
								children: m
							}), /* @__PURE__ */ (0, $.jsx)(h, {
								type: "button",
								size: "xs",
								variant: "outline",
								disabled: N,
								onClick: () => v((e) => e + 1),
								children: "Retry post types"
							})] }) : null
						]
					}), /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-3",
						children: [/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(G, {
								id: "new-collection-marker",
								checked: !!c.markerSupport,
								disabled: N,
								onCheckedChange: (e) => P({ markerSupport: e === !0 })
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "grid gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(q, {
									htmlFor: "new-collection-marker",
									children: "Marker support"
								}), /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-muted-foreground",
									children: "Set a map location on the WordPress edit screen."
								})]
							})]
						}), /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(G, {
								id: "new-collection-regions",
								checked: !!c.regionSupport,
								disabled: N,
								onCheckedChange: (e) => P({ regionSupport: e === !0 })
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "grid gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(q, {
									htmlFor: "new-collection-regions",
									children: "Region support"
								}), /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-muted-foreground",
									children: "Link posts to map regions from the WordPress edit screen."
								})]
							})]
						})]
					})] }) : null,
					w ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "alert",
						className: "text-destructive",
						children: w
					}) : null,
					/* @__PURE__ */ (0, $.jsxs)(D, { children: [/* @__PURE__ */ (0, $.jsx)(h, {
						type: "button",
						size: "sm",
						variant: "outline",
						disabled: y,
						onClick: t,
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsx)(h, {
						type: "submit",
						size: "sm",
						disabled: y || !E && M,
						children: y ? "Saving…" : E ? "Reload catalog" : "Create"
					})] })
				]
			})]
		})
	})] });
}
//#endregion
//#region src/components/database/DatabaseSecondarySidebar.tsx
function Je({ selectedSchemaId: e, onSelectSchema: t, onSelectQuery: i, onOpenSchemaTab: a, onOpenQueryTab: o, onSectionChange: c, onCatalogReady: l, onQueryCatalogReady: u }) {
	let { section: f, setSection: p, schemas: m, schemasLoaded: _, loading: y, error: b, refreshSchemas: x, folders: S, queries: w, loadingQueries: T, queriesLoaded: E, queryError: O, refreshQueries: A, selectedQueryId: j, setSelectedQueryId: M, startQuery: N, queriesEnabled: F } = ze(), [ne, R] = (0, Q.useState)(""), [ie, z] = (0, Q.useState)(!1), [ae, V] = (0, Q.useState)(""), [se, H] = (0, Q.useState)(/* @__PURE__ */ new Set()), [U, W] = (0, Q.useState)(null), [G, K] = (0, Q.useState)(""), [J, de] = (0, Q.useState)(null), [pe, Y] = (0, Q.useState)(!1), [he, ge] = (0, Q.useState)(!1), X = (0, Q.useRef)(null), _e = (0, Q.useRef)(null), ve = (0, Q.useRef)([]);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return X.current = e, () => {
			X.current === e && (X.current = null);
		};
	}, []), (0, Q.useEffect)(() => {
		_ && !y && !b && l?.(m, w);
	}, [
		_,
		y,
		b,
		l,
		w,
		m
	]), (0, Q.useEffect)(() => {
		E && !T && !O && u?.(w);
	}, [
		E,
		T,
		O,
		w,
		u
	]);
	let ye = w.find((e) => e.id === j)?.folderId;
	(0, Q.useEffect)(() => {
		ye != null && H((e) => new Set(e).add(ye));
	}, [ye, j]);
	let be = f === "collections" ? ne : ae, Z = be.trim().toLowerCase(), xe = (0, Q.useMemo)(() => Z ? m.filter((e) => s(e).toLowerCase().includes(Z) || e.name.toLowerCase().includes(Z)) : m, [m, Z]), Se = (0, Q.useMemo)(() => w.filter((e) => !Z || e.name.toLowerCase().includes(Z)), [w, Z]), Ce = S.map((e) => ({
		folder: e,
		items: (Z && e.title.toLowerCase().includes(Z) ? w : Se).filter((t) => t.folderId === e.id)
	})).filter(({ folder: e, items: t }) => !Z || e.title.toLowerCase().includes(Z) || t.length > 0), we = (Z && "unfiled".includes(Z) ? w : Se).filter((e) => e.folderId === null || !S.some((t) => t.id === e.folderId)), Te = (e) => {
		z(!1), p(e), c?.(e);
	}, Ee = (e) => {
		M(e.id), z(!1), p("queries"), i ? i(e) : c?.("queries");
	}, De = (e) => {
		N(e), c?.("queries");
	}, Oe = (e) => H((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	}), ke = (e) => {
		_e.current || (W(e), K(e.type === "create" ? "" : e.folder.title), de(null), ge(!1));
	}, Ae = async () => {
		let e = X.current;
		if (!e || !U || _e.current) return;
		let t = U, n = G.trim(), r = {}, i = () => X.current === e && _e.current === r;
		_e.current = r;
		try {
			if (!he && t.type !== "delete" && !n) throw Error("Enter a folder title.");
			if (Y(!0), de(null), !he) {
				if (t.type === "create" ? await B(n) : t.type === "rename" ? await d(t.folder.id, n) : await I(t.folder.id), !i()) return;
				ge(!0);
			}
			if (await A(i), !i()) return;
			W(null), ge(!1), de(null);
		} catch (e) {
			i() && de(e instanceof Error ? e.message : String(e));
		} finally {
			i() && (_e.current = null, Y(!1));
		}
	}, je = (e) => /* @__PURE__ */ (0, $.jsxs)("div", {
		className: r("group/database-resource relative rounded-md hover:bg-accent", j === e.id && "bg-accent font-medium"),
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			onClick: () => Ee(e),
			className: r("flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-1.5 pr-8 text-left text-sm", j === e.id && "bg-accent font-medium"),
			title: e.name,
			"data-query-id": e.id,
			"aria-current": j === e.id ? "true" : void 0,
			children: [/* @__PURE__ */ (0, $.jsx)(Ie, { className: "size-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate font-mono text-xs",
				children: e.name
			})]
		}), o ? /* @__PURE__ */ (0, $.jsxs)(k, { children: [/* @__PURE__ */ (0, $.jsx)(le, {
			asChild: !0,
			children: /* @__PURE__ */ (0, $.jsx)(h, {
				type: "button",
				variant: "ghost",
				size: "icon-xs",
				className: "absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground opacity-0 hover:text-foreground group-hover/database-resource:opacity-100 group-focus-within/database-resource:opacity-100",
				"aria-label": `Open query ${e.name} in new tab`,
				onClick: (t) => {
					t.stopPropagation(), o(e);
				},
				children: /* @__PURE__ */ (0, $.jsx)(Le, { className: "size-3.5" })
			})
		}), /* @__PURE__ */ (0, $.jsx)(v, { children: "Open in new MapSVG tab" })] }) : null]
	}, e.id);
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
		/* @__PURE__ */ (0, $.jsxs)("aside", {
			className: "flex h-full w-56 shrink-0 flex-col border-r border-border bg-background",
			children: [
				/* @__PURE__ */ (0, $.jsx)("header", {
					className: "flex h-10 shrink-0 gap-1 border-b border-border p-1.5",
					role: "tablist",
					"aria-label": "Database sections",
					children: ["collections", "queries"].map((e, t) => /* @__PURE__ */ (0, $.jsx)("button", {
						type: "button",
						role: "tab",
						ref: (e) => {
							ve.current[t] = e;
						},
						tabIndex: f === e ? 0 : -1,
						onKeyDown: (e) => {
							let n = e.key === "Home" ? 0 : e.key === "End" ? 1 : e.key === "ArrowRight" || e.key === "ArrowLeft" ? 1 - t : null;
							n !== null && (e.preventDefault(), Te(n === 0 ? "collections" : "queries"), ve.current[n]?.focus());
						},
						"aria-selected": f === e,
						onClick: () => Te(e),
						className: r("flex-1 rounded-md px-2 py-1.5 text-xs font-medium hover:bg-accent", f === e ? "bg-accent text-foreground" : "text-muted-foreground"),
						children: e === "collections" ? "Collections" : "Queries"
					}, e))
				}),
				/* @__PURE__ */ (0, $.jsx)("div", {
					"data-slot": "database-search-toolbar",
					className: "flex h-10 shrink-0 items-center border-b border-border px-2",
					children: /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "relative w-full min-w-0",
						children: [/* @__PURE__ */ (0, $.jsx)(ce, { className: "pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, $.jsx)(n, {
							value: be,
							onChange: (e) => f === "collections" ? R(e.target.value) : V(e.target.value),
							"aria-label": f === "collections" ? "Search collections" : "Search queries",
							placeholder: f === "collections" ? void 0 : "Search queries…",
							className: "h-7! pl-8! text-xs!"
						})]
					})
				}),
				f === "collections" && te().user?.isAdmin ? /* @__PURE__ */ (0, $.jsx)("div", {
					className: "border-b border-border p-2",
					children: /* @__PURE__ */ (0, $.jsxs)(h, {
						type: "button",
						variant: "outline",
						size: "xs",
						className: "w-full",
						onClick: () => z(!0),
						children: [/* @__PURE__ */ (0, $.jsx)(fe, {}), " New"]
					})
				}) : null,
				f === "queries" && F ? /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex gap-1 border-b border-border p-2",
					children: [/* @__PURE__ */ (0, $.jsxs)(h, {
						type: "button",
						variant: "outline",
						size: "xs",
						className: "flex-1",
						onClick: () => ke({ type: "create" }),
						children: [/* @__PURE__ */ (0, $.jsx)(fe, {}), "Folder"]
					}), /* @__PURE__ */ (0, $.jsxs)(h, {
						type: "button",
						variant: "outline",
						size: "xs",
						className: "flex-1",
						onClick: () => De(null),
						children: [/* @__PURE__ */ (0, $.jsx)(fe, {}), "Query"]
					})]
				}) : null,
				/* @__PURE__ */ (0, $.jsx)("nav", {
					className: r("min-h-0 flex-1 overflow-y-auto", f === "collections" ? "p-1.5" : "p-2"),
					"aria-label": f === "collections" ? "Database tables" : "Database queries",
					children: f === "collections" ? y ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "px-2 py-2 text-xs text-muted-foreground",
						children: "Loading…"
					}) : b ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "px-2 py-2 text-xs",
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							role: "alert",
							className: "text-destructive",
							children: b
						}), /* @__PURE__ */ (0, $.jsx)(h, {
							size: "xs",
							variant: "outline",
							onClick: () => void x().catch(() => {}),
							children: "Retry collections"
						})]
					}) : xe.length === 0 ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "px-2 py-2 text-xs text-muted-foreground",
						children: "No tables."
					}) : /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex flex-col gap-0.5",
						children: xe.map((n) => {
							let i = String(n.id), o = s(n);
							return /* @__PURE__ */ (0, $.jsxs)("div", {
								className: r("group/database-resource relative rounded-md hover:bg-accent", e === i && "bg-accent font-medium"),
								children: [/* @__PURE__ */ (0, $.jsxs)("button", {
									type: "button",
									onClick: () => {
										p("collections"), t(n);
									},
									className: r("flex w-full min-w-0 items-center gap-1.5 rounded-md px-1.5 py-1 pr-8 text-left text-xs", e === i && "bg-accent font-medium"),
									title: n.name,
									"data-schema-id": i,
									"aria-current": e === i ? "true" : void 0,
									children: [/* @__PURE__ */ (0, $.jsx)(me, { className: "size-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, $.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, $.jsx)("span", {
											className: "block truncate",
											children: o
										}), o === n.name ? null : /* @__PURE__ */ (0, $.jsx)("span", {
											className: "block truncate font-mono text-[10px] text-muted-foreground",
											children: n.name
										})]
									})]
								}), a ? /* @__PURE__ */ (0, $.jsxs)(k, { children: [/* @__PURE__ */ (0, $.jsx)(le, {
									asChild: !0,
									children: /* @__PURE__ */ (0, $.jsx)(h, {
										type: "button",
										variant: "ghost",
										size: "icon-xs",
										className: "absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground opacity-0 hover:text-foreground group-hover/database-resource:opacity-100 group-focus-within/database-resource:opacity-100",
										"aria-label": `Open collection ${o} in new tab`,
										onClick: (e) => {
											e.stopPropagation(), a(n);
										},
										children: /* @__PURE__ */ (0, $.jsx)(Le, { className: "size-3.5" })
									})
								}), /* @__PURE__ */ (0, $.jsx)(v, { children: "Open in new MapSVG tab" })] }) : null]
							}, i);
						})
					}) : F ? T ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "px-2 py-2 text-xs text-muted-foreground",
						children: "Loading…"
					}) : O ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "px-2 py-2 text-xs",
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							role: "alert",
							className: "text-destructive",
							children: O
						}), /* @__PURE__ */ (0, $.jsx)(h, {
							size: "xs",
							variant: "outline",
							onClick: () => void A().catch(() => {}),
							children: "Retry queries"
						})]
					}) : /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [
							Ce.map(({ folder: e, items: t }) => {
								let n = Z ? !0 : se.has(e.id);
								return /* @__PURE__ */ (0, $.jsxs)("div", {
									"data-query-folder-id": e.id,
									children: [/* @__PURE__ */ (0, $.jsxs)("div", {
										className: "group flex items-center rounded-md hover:bg-accent",
										children: [
											/* @__PURE__ */ (0, $.jsxs)("button", {
												type: "button",
												className: "flex min-w-0 flex-1 items-center gap-1.5 px-1 py-1.5 text-left text-sm",
												"aria-expanded": n,
												onClick: () => Oe(e.id),
												children: [
													/* @__PURE__ */ (0, $.jsx)(Pe, { className: r("size-3.5 shrink-0 text-muted-foreground", n && "rotate-90") }),
													/* @__PURE__ */ (0, $.jsx)(P, { className: "size-3.5 shrink-0 text-muted-foreground" }),
													/* @__PURE__ */ (0, $.jsx)("span", {
														className: "truncate",
														title: e.title,
														children: e.title
													})
												]
											}),
											/* @__PURE__ */ (0, $.jsx)("button", {
												type: "button",
												className: "hidden p-1 text-muted-foreground hover:text-foreground group-hover:block group-focus-within:block focus:block",
												"aria-label": `New query in ${e.title}`,
												onClick: () => De(e.id),
												children: /* @__PURE__ */ (0, $.jsx)(fe, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, $.jsx)("button", {
												type: "button",
												className: "hidden p-1 text-muted-foreground hover:text-foreground group-hover:block group-focus-within:block focus:block",
												"aria-label": `Rename ${e.title}`,
												onClick: () => ke({
													type: "rename",
													folder: e
												}),
												children: /* @__PURE__ */ (0, $.jsx)(g, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, $.jsx)("button", {
												type: "button",
												className: "hidden p-1 text-muted-foreground hover:text-destructive group-hover:block group-focus-within:block focus:block",
												"aria-label": `Delete ${e.title}`,
												onClick: () => ke({
													type: "delete",
													folder: e
												}),
												children: /* @__PURE__ */ (0, $.jsx)(ue, { className: "size-3.5" })
											})
										]
									}), n ? /* @__PURE__ */ (0, $.jsx)("div", {
										className: "ml-3 border-l pl-2",
										children: t.length ? t.map(je) : /* @__PURE__ */ (0, $.jsx)("p", {
											className: "px-2 py-1 text-xs text-muted-foreground",
											children: "Empty folder"
										})
									}) : null]
								}, e.id);
							}),
							we.length > 0 ? /* @__PURE__ */ (0, $.jsxs)("div", { children: [/* @__PURE__ */ (0, $.jsx)("div", {
								className: "px-2 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground",
								children: "Unfiled"
							}), we.map(je)] }) : null,
							Z && Ce.length === 0 && we.length === 0 ? /* @__PURE__ */ (0, $.jsx)("p", {
								className: "px-2 py-2 text-xs text-muted-foreground",
								children: "No matching queries or folders."
							}) : null,
							!Z && w.length === 0 && S.length === 0 ? /* @__PURE__ */ (0, $.jsx)("p", {
								className: "px-2 py-2 text-xs text-muted-foreground",
								children: "No queries yet."
							}) : null
						]
					}) : /* @__PURE__ */ (0, $.jsx)("p", {
						className: "px-2 py-2 text-xs text-muted-foreground",
						children: "Queries require Global Queries to be enabled."
					})
				})
			]
		}),
		ie && f === "collections" ? /* @__PURE__ */ (0, $.jsx)(qe, {
			schemas: m,
			onClose: () => z(!1),
			onCreated: async (e, n) => {
				let r = await x(n);
				if (!n()) return;
				let i = r.find((t) => String(t.id) === String(e.id));
				if (!i) throw Error("The created Collection is not in the catalog. Reload the catalog to continue.");
				R(""), t(i);
			}
		}) : null,
		/* @__PURE__ */ (0, $.jsx)(C, {
			open: U !== null,
			onOpenChange: (e) => {
				!e && !_e.current && W(null);
			},
			children: /* @__PURE__ */ (0, $.jsxs)(oe, {
				className: "sm:max-w-md",
				children: [
					/* @__PURE__ */ (0, $.jsxs)(re, { children: [/* @__PURE__ */ (0, $.jsx)(L, { children: U?.type === "create" ? "New folder" : U?.type === "rename" ? "Rename folder" : "Delete folder" }), U?.type === "delete" ? /* @__PURE__ */ (0, $.jsxs)(ee, { children: [
						"Queries in “",
						U.folder.title,
						"” will move to Unfiled."
					] }) : null] }),
					U && U.type !== "delete" ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)(q, {
							htmlFor: "global-query-folder-title",
							children: "Folder title"
						}), /* @__PURE__ */ (0, $.jsx)(n, {
							id: "global-query-folder-title",
							autoFocus: !0,
							disabled: pe || he,
							value: G,
							onChange: (e) => {
								K(e.target.value), de(null);
							},
							onKeyDown: (e) => {
								e.key === "Enter" && (e.preventDefault(), Ae());
							}
						})]
					}) : null,
					J ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "alert",
						className: "text-sm text-destructive",
						children: J
					}) : null,
					/* @__PURE__ */ (0, $.jsxs)(D, { children: [/* @__PURE__ */ (0, $.jsx)(h, {
						type: "button",
						variant: "outline",
						disabled: pe,
						onClick: () => W(null),
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsx)(h, {
						type: "button",
						variant: U?.type === "delete" ? "destructive" : "default",
						disabled: pe,
						onClick: () => void Ae(),
						children: he ? "Reload catalog" : U?.type === "create" ? "Create" : U?.type === "rename" ? "Save" : "Delete"
					})] })
				]
			})
		})
	] });
}
//#endregion
//#region src/components/database/import/DatabaseCsvImport.tsx
function Ye(e) {
	let t = window.MapSVG?.extensions?.get("admin.panel", "database-import");
	return t ? /* @__PURE__ */ (0, $.jsx)(t.Panel, { ...e }) : null;
}
//#endregion
//#region src/components/database/CollectionSettings.tsx
var Xe = (e, t) => e == null ? t : e === !0 || e === 1 || [
	"true",
	"1",
	"yes",
	"on"
].includes(String(e).toLowerCase());
function Ze({ schema: e, refreshCatalog: t }) {
	let [r, i] = (0, Q.useState)(() => ({
		title: e.title ?? "",
		objectNameSingular: e.objectNameSingular ?? "",
		objectNamePlural: e.objectNamePlural ?? "",
		markerSupport: Xe(e.markerSupport, !0),
		regionSupport: Xe(e.regionSupport, !1)
	})), [a, o] = (0, Q.useState)(null), [c, u] = (0, Q.useState)(!1), [d, f] = (0, Q.useState)(null), [p, m] = (0, Q.useState)(null), g = (0, Q.useRef)(null), _ = (0, Q.useRef)(!1);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return g.current = e, () => {
			g.current === e && (g.current = null);
		};
	}, []);
	let v = te().user?.isAdmin === !0, b = e.type !== "api", x = e.type !== "region" && !e.bindings?.svg, S = !v || c || !!d, C = (e) => {
		S || (i((t) => ({
			...t,
			...e
		})), m(null));
	}, ee = async (n) => {
		let i = g.current;
		if (!i || _.current || !v) return;
		let a = d ?? n;
		if (!d) {
			if (a === "clear" && !b || a === "delete" && !x) return;
			if (a === "save") {
				if (!r.title.trim() || !r.objectNameSingular.trim() || !r.objectNamePlural.trim()) {
					m("Enter a title, singular name and plural name.");
					return;
				}
				if (e.type === "post" && !r.markerSupport && !r.regionSupport) {
					m("Enable Marker support and/or Region support.");
					return;
				}
			}
		}
		_.current = !0;
		let s = () => g.current === i;
		u(!0), m(null);
		try {
			if (!d) {
				if (a === "save" ? await l(e, { ...r }) : a === "clear" ? await z(e) : await w(e), !s()) return;
				if (window.dispatchEvent(new CustomEvent("mapsvg:repository-mutation", { detail: {
					schema: e.name,
					action: a === "clear" ? "cleared" : a === "delete" ? "deleted" : "updated"
				} })), N.success(a === "save" ? "Collection settings saved." : a === "clear" ? "Table cleared." : "Collection deleted."), a === "clear") {
					o(null);
					return;
				}
				f(a);
			}
			if (await t(s), !s()) return;
			f(null), o(null);
		} catch (e) {
			s() && m(e instanceof Error ? e.message : String(e));
		} finally {
			_.current = !1, s() && u(!1);
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "min-h-0 flex-1 overflow-y-auto p-4",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "mx-auto grid w-full max-w-xl gap-6 text-xs",
			children: [/* @__PURE__ */ (0, $.jsxs)("form", {
				className: "grid gap-4",
				onSubmit: (e) => {
					e.preventDefault(), ee("save");
				},
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", { children: [/* @__PURE__ */ (0, $.jsx)("h2", {
						className: "text-sm font-medium",
						children: "Collection settings"
					}), /* @__PURE__ */ (0, $.jsxs)("p", {
						className: "mt-1 text-muted-foreground",
						children: ["Collection name: ", /* @__PURE__ */ (0, $.jsx)("span", {
							className: "font-mono",
							children: e.name
						})]
					})] }),
					v ? null : /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-muted-foreground",
						children: "Only administrators can change Collection settings."
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, $.jsx)(q, {
							htmlFor: "collection-settings-title",
							children: "Title"
						}), /* @__PURE__ */ (0, $.jsx)(n, {
							id: "collection-settings-title",
							value: r.title,
							disabled: S,
							onChange: (e) => C({ title: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(q, {
								htmlFor: "collection-settings-singular",
								children: "Singular name"
							}), /* @__PURE__ */ (0, $.jsx)(n, {
								id: "collection-settings-singular",
								value: r.objectNameSingular,
								disabled: S,
								onChange: (e) => C({ objectNameSingular: e.target.value })
							})]
						}), /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(q, {
								htmlFor: "collection-settings-plural",
								children: "Plural name"
							}), /* @__PURE__ */ (0, $.jsx)(n, {
								id: "collection-settings-plural",
								value: r.objectNamePlural,
								disabled: S,
								onChange: (e) => C({ objectNamePlural: e.target.value })
							})]
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "-mt-2 text-muted-foreground",
						children: "Changing these labels does not rename the Collection or its table."
					}),
					e.type === "post" ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [
						/* @__PURE__ */ (0, $.jsxs)("p", {
							className: "text-muted-foreground",
							children: ["WordPress post type: ", /* @__PURE__ */ (0, $.jsx)("span", {
								className: "font-mono",
								children: e.postType
							})]
						}),
						/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(G, {
								id: "collection-settings-marker",
								checked: !!r.markerSupport,
								disabled: S,
								onCheckedChange: (e) => C({ markerSupport: e === !0 })
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "grid gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(q, {
									htmlFor: "collection-settings-marker",
									children: "Marker support"
								}), /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-muted-foreground",
									children: "Set a map location on the WordPress edit screen."
								})]
							})]
						}),
						/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(G, {
								id: "collection-settings-region",
								checked: !!r.regionSupport,
								disabled: S,
								onCheckedChange: (e) => C({ regionSupport: e === !0 })
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "grid gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(q, {
									htmlFor: "collection-settings-region",
									children: "Region support"
								}), /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-muted-foreground",
									children: "Link posts to map regions from the WordPress edit screen."
								})]
							})]
						})
					] }) : null,
					p && !a ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "alert",
						className: "text-destructive",
						children: p
					}) : null,
					/* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(h, {
						type: "submit",
						size: "sm",
						disabled: !v || c,
						children: c ? "Saving…" : d ? "Reload catalog" : "Save changes"
					}) })
				]
			}), /* @__PURE__ */ (0, $.jsxs)("section", {
				className: "rounded-md border border-destructive/30 p-4",
				children: [
					/* @__PURE__ */ (0, $.jsx)("h2", {
						className: "mb-4 text-sm font-medium text-destructive",
						children: "Danger zone"
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex items-center justify-between gap-4",
						children: [/* @__PURE__ */ (0, $.jsxs)("div", { children: [
							/* @__PURE__ */ (0, $.jsx)("p", {
								className: "font-medium",
								children: "Clear table"
							}),
							/* @__PURE__ */ (0, $.jsx)("p", {
								className: "mt-1 text-muted-foreground",
								children: "Delete all records and keep the Collection and its fields."
							}),
							b ? null : /* @__PURE__ */ (0, $.jsx)("p", {
								className: "mt-1 text-muted-foreground",
								children: "API sources do not have a local table to clear."
							})
						] }), /* @__PURE__ */ (0, $.jsx)(h, {
							type: "button",
							size: "sm",
							variant: "outline",
							className: "shrink-0 text-destructive hover:text-destructive",
							disabled: S || !b,
							onClick: () => {
								m(null), o("clear");
							},
							children: "Clear table"
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "mt-4 flex items-center justify-between gap-4 border-t border-destructive/20 pt-4",
						children: [/* @__PURE__ */ (0, $.jsxs)("div", { children: [
							/* @__PURE__ */ (0, $.jsx)("p", {
								className: "font-medium",
								children: "Delete table"
							}),
							/* @__PURE__ */ (0, $.jsx)("p", {
								className: "mt-1 text-muted-foreground",
								children: "Delete this Collection, its fields and all records."
							}),
							x ? null : /* @__PURE__ */ (0, $.jsx)("p", {
								className: "mt-1 text-muted-foreground",
								children: "SVG-bound region Collections cannot be deleted."
							})
						] }), /* @__PURE__ */ (0, $.jsx)(h, {
							type: "button",
							size: "sm",
							variant: "destructive",
							className: "shrink-0",
							disabled: S || !x,
							onClick: () => {
								m(null), o("delete");
							},
							children: "Delete table"
						})]
					})
				]
			})]
		}), /* @__PURE__ */ (0, $.jsx)(V, {
			open: a !== null,
			onOpenChange: (e) => {
				!e && !c && o(null);
			},
			children: /* @__PURE__ */ (0, $.jsxs)(ie, { children: [
				/* @__PURE__ */ (0, $.jsxs)(A, { children: [/* @__PURE__ */ (0, $.jsx)(y, { children: a === "clear" ? "Clear table?" : "Delete table?" }), /* @__PURE__ */ (0, $.jsxs)(ne, { children: [
					a === "clear" ? `Delete every record in “${s(e)}”? Its fields and settings will remain.` : `Delete “${s(e)}”, its fields and all records? Queries using this Collection must be rebound first.`,
					e.type === "post" ? " WordPress posts and their metadata will remain." : null,
					e.type === "post" && a === "clear" ? " Saving a post again may recreate its MapSVG record." : null,
					e.type === "api" ? " External API data will remain." : null,
					" This action cannot be undone."
				] })] }),
				p ? /* @__PURE__ */ (0, $.jsx)("p", {
					role: "alert",
					className: "text-xs text-destructive",
					children: p
				}) : null,
				/* @__PURE__ */ (0, $.jsxs)(M, { children: [/* @__PURE__ */ (0, $.jsx)(O, {
					size: "sm",
					disabled: c,
					children: "Cancel"
				}), /* @__PURE__ */ (0, $.jsx)(T, {
					size: "sm",
					variant: "destructive",
					disabled: c,
					onClick: (e) => {
						e.preventDefault(), a && ee(a);
					},
					children: c ? "Working…" : d ? "Reload catalog" : a === "clear" ? "Clear table" : "Delete table"
				})] })
			] })
		})]
	});
}
//#endregion
//#region src/lib/duplicate-collection-record.ts
var Qe = (e) => e === !0 || e === 1 || typeof e == "string" && [
	"1",
	"true",
	"on",
	"yes"
].includes(e.trim().toLowerCase());
function $e(e, t) {
	return structuredClone(Object.fromEntries((e.fields ?? []).filter((e) => e.name !== "id" && e.type?.toLowerCase() !== "id" && !Qe(e.readonly) && Object.prototype.hasOwnProperty.call(t, e.name)).map((e) => [e.name, t[e.name]])));
}
//#endregion
//#region src/components/database/DatabaseTableWorkspace.tsx
var et = {}, tt = "database-table-schema-form";
function nt({ schemaId: e }) {
	let t = te().databaseImportEnabled, { schemas: n, loading: i, error: a, refreshSchemas: o } = ze(), [l, u] = (0, Q.useState)("rows"), d = l, [p, g] = (0, Q.useState)([]), [_, y] = (0, Q.useState)(null), [x, S] = (0, Q.useState)(null), [C, w] = (0, Q.useState)(!1), [ee, T] = (0, Q.useState)(null), [D, O] = (0, Q.useState)({
		key: "",
		pageIndex: 0,
		search: ""
	}), [A, j] = (0, Q.useState)(0), [M, N] = (0, Q.useState)(null), [P, I] = (0, Q.useState)(null), [L, ne] = (0, Q.useState)({
		dirty: !1,
		valid: !0
	}), R = n.find((t) => String(t.id) === e) ?? null, re = ae(R) && !b("data_source_posts"), ie = Ae(R), z = Ee(R), B = (0, Q.useMemo)(() => R, [ie]), oe = (0, Q.useMemo)(() => ({}), [e, ie]), V = x?.collection === oe, H = `${e}:${ie}`, U = D.key === H ? D.pageIndex : 0, ce = D.key === H ? D.search : "", W = (0, Q.useMemo)(() => ({}), [
		oe,
		U,
		ce
	]), G = ee?.owner === W ? ee.result : null, K = (e) => T(e ? {
		owner: W,
		result: e
	} : null), q = {
		page: U + 1,
		perpage: 50,
		search: ce
	}, J = (0, Q.useMemo)(() => ({}), [
		W,
		d,
		V,
		d === "rows" ? _?.id : null
	]), Y = (0, Q.useRef)(null), me = (0, Q.useRef)(d);
	(0, Q.useEffect)(() => {
		me.current === "import" && d === "rows" && j((e) => e + 1), me.current = d;
	}, [d]);
	let X = (0, Q.useRef)(0), _e = (0, Q.useRef)(0);
	(0, Q.useLayoutEffect)(() => (Y.current = {
		collection: oe,
		query: W,
		view: J,
		creating: V
	}, () => {
		Y.current = null, _e.current++;
	}), [
		oe,
		W,
		J
	]);
	let ye = (0, Q.useMemo)(() => B?.fields ?? [], [B]), be = We(n), xe = (0, Q.useCallback)((e) => z.remember({ regionsTableName: e }), [z.remember]), Se = (0, Q.useCallback)((e) => z.remember({ mapId: e }), [z.remember]), Ce = (0, Q.useCallback)((e) => z.remember({ defaultMarkerImage: e }), [z.remember]), we = (0, Q.useMemo)(() => Ge(n, {
		tableName: z.defaults.regionsTableName ?? "",
		rememberSource: xe,
		preferenceKey: String(e),
		preferenceError: z.error
	}), [
		be,
		z.defaults.regionsTableName,
		xe,
		e,
		z.error
	]), De = (0, Q.useMemo)(() => Fe({
		markerImages: te().markerImages,
		markerDefaults: {
			image: z.defaults.defaultMarkerImage,
			rememberImage: Ce
		},
		picker: {
			mapId: z.defaults.mapId ?? 0,
			rememberMap: Se,
			error: z.error
		}
	}), [
		z.defaults.mapId,
		z.defaults.defaultMarkerImage,
		Ce,
		Se,
		z.error
	]), Oe = (0, Q.useMemo)(() => ({ [ve]: {
		media: pe(),
		posts: ge()
	} }), []), je = (0, Q.useMemo)(() => ({
		...Oe,
		[Te]: De,
		[ve]: {
			...Oe[ve],
			regions: we
		}
	}), [
		Oe,
		we,
		De
	]);
	(0, Q.useEffect)(() => {
		u("rows"), S(null), ne({
			dirty: !1,
			valid: !0
		});
	}, [e]);
	let Pe = (0, Q.useCallback)((e) => {
		ne((t) => t.dirty === e.dirty && t.valid === e.valid ? t : e);
	}, []);
	(0, Q.useEffect)(() => {
		let e = ++X.current;
		if (!B || re) {
			g([]), y(null), w(!1), I(null);
			return;
		}
		let t = !1, n = () => !t && Y.current?.query === W && X.current === e;
		w(!0), I(null), y(null), S(null), K(null);
		let r = new AbortController();
		return se(B, q, r.signal).then((e) => {
			let t = e.items;
			n() && K(e), n() && (g(t), y(t[0] ?? null));
		}).catch((e) => {
			n() && (g([]), I(e instanceof Error ? e.message : String(e)));
		}).finally(() => {
			n() && w(!1);
		}), () => {
			t = !0, r.abort();
		};
	}, [
		W,
		B,
		A,
		re
	]), (0, Q.useEffect)(() => {
		if (!B) return;
		let e = (e) => {
			let t = e.detail;
			if (t?.schema !== B.name) return;
			if (t.action === "cleared" || t.action === "deleted") {
				X.current++, g([]), y(null), S(null), K(null), w(!1), I(null), t.action === "cleared" && (O({
					key: H,
					pageIndex: 0,
					search: ""
				}), j((e) => e + 1));
				return;
			}
			let n = ++X.current, r = () => Y.current?.query === W && X.current === n, i = () => r() && Y.current?.view === J;
			se(B, q).then((e) => {
				if (!r()) return;
				let t = e.items;
				if (K(e), g(t), !i()) {
					Y.current?.creating || y((e) => e ?? t[0] ?? null);
					return;
				}
				y((e) => {
					let n = e?.id;
					return n == null ? t[0] ?? null : t.find((e) => String(e.id) === String(n)) ?? t[0] ?? null;
				}), I(null);
			}).catch((e) => {
				r() && (K(null), I(e instanceof Error ? e.message : String(e)));
			}).finally(() => {
				r() && w(!1);
			});
		};
		return window.addEventListener("mapsvg:repository-mutation", e), () => window.removeEventListener("mapsvg:repository-mutation", e);
	}, [
		J,
		B,
		W
	]);
	let Ie = () => {
		let e = ++_e.current, t = null;
		return {
			ownsMutation: () => Y.current?.view === J && _e.current === e && (t === null || X.current === t),
			beginRead: () => {
				t = ++X.current;
			}
		};
	}, Le = async (e) => {
		if (!B || !G?.capabilities.canCreate || M === J) return;
		let { ownsMutation: t, beginRead: n } = Ie();
		N(J), I(null);
		try {
			let r = await F(B, e);
			if (!t()) return;
			n();
			let i = await se(B, q);
			if (!t()) return;
			let a = i.items;
			K(i);
			let o = r.id;
			g(a), y(o == null ? a[0] ?? r : a.find((e) => String(e.id) === String(o)) ?? r), S(null);
		} catch (e) {
			if (!t()) return;
			throw Z(e) || (K(null), I(e instanceof Error ? e.message : String(e))), e;
		} finally {
			N((e) => e === J ? null : e);
		}
	}, Re = async (e) => {
		if (!B || !G?.capabilities.canEdit || M === J) return;
		let { ownsMutation: t, beginRead: n } = Ie();
		N(J), I(null);
		try {
			if (await c(B, e), !t()) return;
			n();
			let r = await se(B, q);
			if (!t()) return;
			let i = r.items;
			K(r), g(i);
			let a = e.id;
			y(a == null ? i[0] ?? null : i.find((e) => String(e.id) === String(a)) ?? i[0] ?? null);
		} catch (e) {
			if (!t()) return;
			throw Z(e) || (K(null), I(e instanceof Error ? e.message : String(e))), e;
		} finally {
			N((e) => e === J ? null : e);
		}
	}, Be = async () => {
		if (!B || !G?.capabilities.canDelete || M === J || _?.id == null || !window.confirm("Delete this record?")) return;
		let { ownsMutation: e, beginRead: t } = Ie(), n = _.id;
		N(J), I(null);
		try {
			if (await E(B, n), !e()) return;
			t();
			let r = await se(B, q);
			if (!e()) return;
			K(r), g(r.items), y(r.items[0] ?? null), U > 0 && r.items.length === 0 && O({
				key: H,
				search: ce,
				pageIndex: Math.max(0, r.count === null ? U - 1 : Math.ceil(r.count / 50) - 1)
			});
		} catch (t) {
			e() && (K(null), I(t instanceof Error ? t.message : String(t)));
		} finally {
			N((e) => e === J ? null : e);
		}
	};
	return re ? /* @__PURE__ */ (0, $.jsx)(de, { feature: "data_source_posts" }) : e ? i && !B ? /* @__PURE__ */ (0, $.jsx)("div", {
		className: "flex min-h-0 min-w-0 flex-1 items-center justify-center p-6",
		children: /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading table…"
		})
	}) : B ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("header", {
				"data-slot": "database-toolbar",
				className: "grid h-10 shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 border-b border-border px-2",
				children: [
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "min-w-0 justify-self-start",
						children: /* @__PURE__ */ (0, $.jsx)("div", {
							className: "flex rounded-md border p-0.5",
							role: "tablist",
							"aria-label": "Collection view",
							children: [
								"rows",
								"fields",
								"import",
								"settings"
							].map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
								type: "button",
								role: "tab",
								"aria-selected": d === e,
								onClick: () => {
									S(null), u(e);
								},
								className: r("rounded px-2 py-0.5 text-xs capitalize", d === e ? "bg-accent font-medium" : "text-muted-foreground"),
								children: e === "rows" ? "Data" : e === "fields" ? "Fields" : e === "import" ? "Import" : "Settings"
							}, e))
						})
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						"data-slot": "database-title",
						className: "flex min-w-0 items-center justify-center gap-1.5 overflow-hidden text-xs",
						children: [/* @__PURE__ */ (0, $.jsx)("span", {
							className: "shrink-0 text-muted-foreground",
							children: "Collection"
						}), /* @__PURE__ */ (0, $.jsx)("span", {
							className: "truncate font-medium",
							children: s(B)
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-w-0 items-center justify-end",
						children: d === "rows" ? /* @__PURE__ */ (0, $.jsxs)(h, {
							type: "button",
							size: "xs",
							variant: "outline",
							disabled: C || V || !G?.capabilities.canCreate || M === J,
							onClick: () => {
								I(null), S({
									collection: oe,
									value: {}
								});
							},
							children: [/* @__PURE__ */ (0, $.jsx)(fe, {}), "Add record"]
						}) : d === "fields" ? /* @__PURE__ */ (0, $.jsxs)(h, {
							type: "submit",
							form: tt,
							size: "xs",
							disabled: !L.dirty || !L.valid,
							children: [/* @__PURE__ */ (0, $.jsx)(he, {}), "Publish schema"]
						}) : null
					})
				]
			}),
			P ? /* @__PURE__ */ (0, $.jsxs)("div", {
				role: "alert",
				className: "shrink-0 border-b border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive",
				children: [P, d === "rows" ? /* @__PURE__ */ (0, $.jsx)(h, {
					variant: "outline",
					size: "xs",
					onClick: () => j((e) => e + 1),
					children: "Retry records"
				}) : null]
			}) : null,
			d === "rows" && G?.capabilities.reason ? /* @__PURE__ */ (0, $.jsx)("p", {
				className: "border-b px-3 py-2 text-sm text-muted-foreground",
				children: G.capabilities.reason
			}) : null,
			d === "settings" ? /* @__PURE__ */ (0, $.jsx)(Ze, {
				schema: B,
				refreshCatalog: o
			}, `${B.id}:${ie}`) : d === "import" ? t ? /* @__PURE__ */ (0, $.jsx)(Ye, {
				schema: B,
				onSchemaSaved: o
			}, String(B.id)) : /* @__PURE__ */ (0, $.jsx)(de, { feature: "csv" }) : d === "fields" ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-h-0 flex-1 p-3",
				children: /* @__PURE__ */ (0, $.jsx)(Me, {
					className: "h-full",
					fields: ye,
					hiddenFieldNames: B.type === "region" ? ["orphaned"] : void 0,
					zodSettings: B.zodSettings ?? null,
					settingsContext: je,
					onSave: async (e, t) => {
						if (!B) return;
						let { ownsMutation: n } = Ie();
						I(null);
						try {
							if (await m(B, e, t), !n()) return;
							await o(n);
						} catch (e) {
							if (!n()) return;
							throw I(e instanceof Error ? e.message : String(e)), e;
						}
					},
					formId: tt,
					showSaveButton: !1,
					onSaveStateChange: Pe
				})
			}) : /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid min-h-0 min-w-0 flex-1 grid-cols-2 overflow-hidden",
				children: [/* @__PURE__ */ (0, $.jsx)("section", {
					className: "min-h-0 min-w-0 overflow-hidden border-r border-border",
					children: /* @__PURE__ */ (0, $.jsx)(Ne, {
						variant: "pane",
						schema: B,
						rows: p,
						loading: C,
						serverState: {
							pageIndex: U,
							pageSize: 50,
							count: G ? G.count : 0,
							hasMore: G?.hasMore,
							search: ce,
							loading: C,
							onSearchChange: (e) => O({
								key: H,
								pageIndex: 0,
								search: e
							}),
							onPageChange: (e) => O({
								key: H,
								pageIndex: e,
								search: ce
							})
						},
						readOnly: !0,
						selectedRow: _,
						onRowClick: (e) => {
							C || !G || (S(null), y(e));
						}
					})
				}), /* @__PURE__ */ (0, $.jsxs)("section", {
					className: "flex min-h-0 min-w-0 flex-col overflow-hidden bg-muted",
					children: [/* @__PURE__ */ (0, $.jsxs)("header", {
						className: "flex h-10 shrink-0 items-center border-b border-border bg-background px-3",
						children: [
							/* @__PURE__ */ (0, $.jsx)("span", {
								className: "min-w-0 truncate text-sm font-medium",
								children: V ? "New row" : _?.id == null ? "Row editor" : `Edit row #${_.id}`
							}),
							!V && _ ? /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "ml-auto flex items-center gap-1",
								children: [/* @__PURE__ */ (0, $.jsxs)(k, { children: [/* @__PURE__ */ (0, $.jsx)(le, {
									asChild: !0,
									children: /* @__PURE__ */ (0, $.jsx)("span", {
										className: "inline-flex",
										children: /* @__PURE__ */ (0, $.jsx)(h, {
											type: "button",
											size: "icon-xs",
											variant: "ghost",
											"aria-label": "Duplicate record",
											disabled: C || !G?.capabilities.canCreate || M === J,
											onClick: () => {
												!B || !_ || C || !G?.capabilities.canCreate || M === J || (I(null), S({
													collection: oe,
													value: $e(B, _)
												}));
											},
											children: /* @__PURE__ */ (0, $.jsx)(f, {})
										})
									})
								}), /* @__PURE__ */ (0, $.jsx)(v, { children: "Duplicate record" })] }), /* @__PURE__ */ (0, $.jsxs)(k, { children: [/* @__PURE__ */ (0, $.jsx)(le, {
									asChild: !0,
									children: /* @__PURE__ */ (0, $.jsx)("span", {
										className: "inline-flex",
										children: /* @__PURE__ */ (0, $.jsx)(h, {
											type: "button",
											size: "icon-xs",
											variant: "ghost",
											"aria-label": "Delete record",
											disabled: C || !G?.capabilities.canDelete || M === J,
											onClick: () => void Be(),
											children: /* @__PURE__ */ (0, $.jsx)(ue, {})
										})
									})
								}), /* @__PURE__ */ (0, $.jsx)(v, { children: "Delete record" })] })]
							}) : null,
							V ? /* @__PURE__ */ (0, $.jsx)(h, {
								type: "button",
								size: "xs",
								variant: "ghost",
								className: "ml-auto",
								onClick: () => S(null),
								children: "Cancel"
							}) : null
						]
					}), /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-h-0 flex-1 flex-col overflow-hidden",
						children: V || _ ? /* @__PURE__ */ (0, $.jsx)(ke, {
							variant: "pane",
							schema: {
								fields: ye,
								zodSettings: B.zodSettings ?? null
							},
							value: V ? x.value : _ ?? et,
							mode: V ? "create" : "edit",
							controlContext: je,
							submitLabel: V ? "Create row" : "Save row",
							disabled: C || M === J || !(V ? G?.capabilities.canCreate : G?.capabilities.canEdit),
							onSubmit: (V ? G?.capabilities.canCreate : G?.capabilities.canEdit) ? V ? Le : Re : void 0
						}, V ? `new:${B.id}` : `${B.id}:${String(_?.id ?? "")}`) : /* @__PURE__ */ (0, $.jsx)("p", {
							className: "p-3 text-sm text-muted-foreground",
							children: "Select a row to edit its fields."
						})
					})]
				})]
			})
		]
	}) : /* @__PURE__ */ (0, $.jsx)("div", {
		className: "flex min-h-0 min-w-0 flex-1 items-center justify-center p-6",
		children: /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-sm text-destructive",
			children: a ?? "This table is unavailable."
		})
	}) : /* @__PURE__ */ (0, $.jsx)("div", {
		className: "flex min-h-0 min-w-0 flex-1 items-center justify-center p-6",
		children: /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Select a table from Database."
		})
	});
}
//#endregion
//#region src/components/database/DatabaseWorkspace.tsx
function rt({ initialQuerySettings: e = !1, selectedSchemaId: t, onSelectSchema: n, onSelectQuery: r, onOpenSchemaTab: i, onOpenQueryTab: a, onOpenQueries: o, onCatalogReady: s, onQueryCatalogReady: c }) {
	let { section: l, setSection: u, schemas: d, schemasLoaded: f, loading: p, error: m } = ze(), [h, g] = (0, Q.useState)(t), _ = d.find((e) => String(e.id) === h), v = t ?? (_ ? h : null);
	return (0, Q.useLayoutEffect)(() => {
		t != null && (g(t), u("collections"));
	}, [t, u]), (0, Q.useLayoutEffect)(() => {
		f && !p && !m && h && !_ && g(null);
	}, [
		f,
		p,
		m,
		h,
		_
	]), /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-h-0 min-w-0 flex-1 overflow-hidden",
		children: [/* @__PURE__ */ (0, $.jsx)(Je, {
			selectedSchemaId: v,
			onSelectSchema: n,
			onSelectQuery: r,
			onOpenSchemaTab: i,
			onOpenQueryTab: a,
			onSectionChange: (e) => {
				e === "queries" ? o() : t === null && f && !p && !m && _ && n(_);
			},
			onCatalogReady: s,
			onQueryCatalogReady: c
		}), l === "queries" ? /* @__PURE__ */ (0, $.jsx)(Ke, { initialMode: e ? "settings" : "data" }) : /* @__PURE__ */ (0, $.jsx)(nt, { schemaId: v })]
	});
}
//#endregion
//#region src/components/database/DeferredDatabaseWorkspace.tsx
function it({ initialQueryId: e, ...t }) {
	return /* @__PURE__ */ (0, $.jsx)(Ve, {
		initialQueryId: e,
		children: /* @__PURE__ */ (0, $.jsx)(rt, { ...t })
	});
}
//#endregion
export { it as DeferredDatabaseWorkspace };

//# sourceMappingURL=DeferredDatabaseWorkspace-Dc4lZxTX.js.map