import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { D as t, Dr as n, E as r, F as i, Fr as a, I as o, Ir as s, L as c, N as l, P as u, Rr as d, T as f, b as p, br as m, c as h, d as g, dr as _, dt as v, f as y, fr as b, ft as x, gi as S, gn as C, gt as w, h as T, hn as E, ht as D, i as O, in as k, j as A, jr as j, k as M, kt as N, l as P, ln as F, lr as I, lt as L, m as R, mt as ee, p as z, pn as te, pr as ne, pt as re, s as ie, sr as B, u as V, ur as ae, ut as H, v as oe, vn as se, vr as ce, x as le, xi as U, xr as ue, y as W } from "./admin-startup-DQljtyXz.js";
import { i as G, t as K } from "./SettingsControlField-DvIAmBWL.js";
import { t as q } from "./label-Bpblk8QA.js";
import { f as J, p as de } from "./select-CHjBY7Oq.js";
import { a as fe } from "./popover-D31GMkqh.js";
import { D as pe, F as Y, I as me, L as he, O as ge, R as X, S as _e, T as ve, a as ye, b as be, c as Z, d as xe, f as Se, g as Ce, i as we, l as Te, n as Ee, o as De, r as Oe, s as ke, t as Ae, u as je, w as Me, x as Ne } from "./collection-editor-defaults-CBxZbse7.js";
import { t as Pe } from "./chevron-right-BW_l-JRX.js";
import { l as Fe } from "./value-B1DSCB5d.js";
var Ie = a("database-arrow-down", [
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
]), Le = a("square-arrow-out-up-right", [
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
]), Q = /* @__PURE__ */ e(U(), 1), Re = (0, Q.createContext)(null);
function ze() {
	let e = (0, Q.useContext)(Re);
	if (!e) throw Error("useDatabaseNavigation must be used inside DatabaseNavigationProvider");
	return e;
}
//#endregion
//#region src/components/database/DatabaseNavigation.tsx
var $ = S();
function Be(e) {
	return [...e].sort((e, t) => u(e).localeCompare(u(t)));
}
function Ve({ children: e, initialQueryId: t = null }) {
	let [n, i] = (0, Q.useState)(t ? "queries" : "collections"), [a, o] = (0, Q.useState)([]), [s, c] = (0, Q.useState)(!1), [l, u] = (0, Q.useState)(!0), [d, p] = (0, Q.useState)(null), m = te().globalQueriesEnabled, [h, g] = (0, Q.useState)([]), [_, v] = (0, Q.useState)([]), [y, b] = (0, Q.useState)(!1), [x, S] = (0, Q.useState)(!1), [C, w] = (0, Q.useState)(null), [T, E] = (0, Q.useState)(t), [D, O] = (0, Q.useState)(!1), [k, A] = (0, Q.useState)(null);
	(0, Q.useLayoutEffect)(() => {
		E(t), i(t ? "queries" : "collections"), O(!1), A(null);
	}, [t]);
	let j = (0, Q.useRef)(!1), M = (0, Q.useRef)(0), N = (0, Q.useRef)(0);
	(0, Q.useLayoutEffect)(() => (j.current = !0, () => {
		j.current = !1, M.current++, N.current++;
	}), []);
	let P = (0, Q.useCallback)(async (e) => {
		let t = ++M.current, n = () => j.current && M.current === t;
		u(!0), p(null);
		try {
			let t = Be(await r());
			return n() && (!e || e()) && (o(t), c(!0)), t;
		} catch (t) {
			throw n() && (!e || e()) && p(t instanceof Error ? t.message : String(t)), t;
		} finally {
			n() && u(!1);
		}
	}, []), F = (0, Q.useCallback)(async (e, n) => {
		if (!m) return [];
		let r = ++N.current, i = () => j.current && N.current === r;
		b(!0), w(null);
		try {
			let [r, a] = await Promise.all([f(), le()]);
			return !i() || e && !e() ? a : (g(r), v(a), E((e) => e && (e === t || a.some((t) => t.id === e)) ? e : a[0]?.id ?? null), n?.(a), a);
		} catch (t) {
			throw i() && (!e || e()) && w(t instanceof Error ? t.message : String(t)), t;
		} finally {
			i() && (S(!0), b(!1));
		}
	}, [m, t]);
	(0, Q.useEffect)(() => {
		P().catch(() => {});
	}, [P]), (0, Q.useEffect)(() => {
		n === "queries" && !x && !y && F().catch(() => {});
	}, [
		n,
		x,
		y,
		F
	]), (0, Q.useEffect)(() => {
		let e = () => {
			P().catch(() => {});
		}, t = () => {
			F().catch(() => {});
		}, n = (e) => {
			let t = e.detail;
			(t?.action === "created" || t?.action === "duplicated") && P().catch(() => {}), t?.action === "created" && F().catch(() => {});
		};
		return window.addEventListener("mapsvg:schema-mutation", e), window.addEventListener("mapsvg:query-mutation", t), window.addEventListener("mapsvg:map-mutation", n), () => {
			window.removeEventListener("mapsvg:schema-mutation", e), window.removeEventListener("mapsvg:query-mutation", t), window.removeEventListener("mapsvg:map-mutation", n);
		};
	}, [F, P]);
	let I = (0, Q.useCallback)((e) => {
		O(!1), A(null), E(e);
	}, []), L = (0, Q.useCallback)((e = null) => {
		i("queries"), O(!0), A(e);
	}, []), R = (0, Q.useCallback)(() => {
		O(!1), A(null);
	}, []), ee = (0, Q.useMemo)(() => ({
		section: n,
		setSection: i,
		schemas: a,
		schemasLoaded: s,
		loading: l,
		error: d,
		refreshSchemas: P,
		queriesEnabled: m,
		folders: h,
		queries: _,
		loadingQueries: y,
		queriesLoaded: x,
		queryError: C,
		refreshQueries: F,
		selectedQueryId: T,
		setSelectedQueryId: I,
		creatingQuery: D,
		newQueryFolderId: k,
		startQuery: L,
		cancelQueryCreation: R
	}), [
		n,
		a,
		s,
		l,
		d,
		P,
		m,
		h,
		_,
		y,
		x,
		C,
		F,
		T,
		I,
		D,
		k,
		L,
		R
	]);
	return /* @__PURE__ */ (0, $.jsx)(Re.Provider, {
		value: ee,
		children: e
	});
}
//#endregion
//#region src/components/database/GlobalQuerySettings.tsx
function He(e) {
	return Oe(e);
}
function Ue({ schemas: e, folders: t, query: n, initialFolderId: r, onSave: i, onDelete: a, onCancel: o }) {
	let c = (0, Q.useMemo)(() => e.filter((e) => e.type !== "api" && !e.remote), [e]), [l, d] = (0, Q.useState)(n?.name ?? "newQuery"), [f, p] = (0, Q.useState)(String(n?.schemaId ?? c[0]?.id ?? "")), [m, h] = (0, Q.useState)(String(n?.folderId ?? r ?? "")), [g, v] = (0, Q.useState)(() => He(n?.builder ?? xe)), [y, x] = (0, Q.useState)(void 0), [S, C] = (0, Q.useState)(void 0), [w, T] = (0, Q.useState)(null), [E, D] = (0, Q.useState)(!1), [O, k] = (0, Q.useState)(!1), [A, j] = (0, Q.useState)(!1), P = (0, Q.useRef)(null), F = (0, Q.useRef)(null), L = (0, Q.useRef)(n ? Oe(n) : null), R = De(n), ee = n ? null : r, z = c.find((e) => String(e.id) === f) ?? null, te = !!z && M(z) && !n?.rpc, re = S === void 0 ? !te || n?.input.take !== void 0 : S !== null, ie = (0, Q.useMemo)(() => z ? Ce(z) : [], [z]);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return P.current = e, F.current = null, L.current = n ? Oe(n) : null, D(!1), j(!1), k(!1), d(n?.name ?? "newQuery"), p(String(n?.schemaId ?? c[0]?.id ?? "")), h(String(n?.folderId ?? r ?? "")), v(He(n?.builder ?? xe)), x(void 0), C(void 0), T(null), () => {
			P.current === e && (P.current = null);
		};
	}, [R, ee]), (0, Q.useEffect)(() => {
		!f && c[0] && p(String(c[0].id));
	}, [f, c]);
	let V = () => {
		if (!z) throw Error("Choose an available collection.");
		return we({
			query: L.current,
			originalSchema: c.find((e) => String(e.id) === String(L.current?.schemaId)),
			name: l,
			schema: z,
			folderId: m ? Number(m) : null,
			builder: g,
			orderBy: y,
			take: S === void 0 ? n ? void 0 : te ? null : 50 : S
		});
	}, H = (() => {
		try {
			return JSON.stringify(V().input, null, 2);
		} catch (e) {
			return e instanceof Error ? e.message : String(e);
		}
	})(), oe = async () => {
		let e = P.current;
		if (!(!e || F.current)) try {
			let t = V();
			F.current = e, D(!0), T(null), await i(t);
		} catch (t) {
			P.current === e && T(t instanceof Error ? t.message : String(t));
		} finally {
			P.current === e && F.current === e && (F.current = null, D(!1));
		}
	}, se = async () => {
		let e = P.current, t = L.current?.id;
		if (!(!e || !t || F.current)) {
			F.current = e;
			try {
				j(!0), T(null), await a(t), P.current === e && k(!1);
			} catch (t) {
				P.current === e && T(t instanceof Error ? t.message : String(t));
			} finally {
				P.current === e && F.current === e && (F.current = null, j(!1));
			}
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("fieldset", {
		disabled: E || A,
		className: "mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-5 overflow-auto p-4",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsx)(q, {
						htmlFor: "global-query-name",
						children: "System name"
					}),
					/* @__PURE__ */ (0, $.jsx)(N, {
						id: "global-query-name",
						value: l,
						maxLength: 120,
						readOnly: !!n,
						onChange: (e) => d(e.target.value)
					}),
					/* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-xs text-muted-foreground",
						children: n ? "System names are immutable after creation." : "Unique camelCase name for this installation."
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
						value: f,
						onValueChange: p,
						disabled: E || A,
						options: [...!z && f ? [{
							value: f,
							label: `Unavailable collection #${f}`
						}] : [], ...c.map((e) => ({
							value: String(e.id),
							label: u(e)
						}))]
					})]
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(q, {
						htmlFor: "global-query-folder",
						children: "Folder"
					}), /* @__PURE__ */ (0, $.jsx)(Y, {
						id: "global-query-folder",
						value: m,
						onValueChange: h,
						disabled: E || A,
						emptyLabel: "Unfiled",
						options: t.map((e) => ({
							value: String(e.id),
							label: e.title
						}))
					})]
				})]
			}),
			z && ie.length > 0 ? /* @__PURE__ */ (0, $.jsx)(be, {
				controlElements: je,
				disabled: E || A,
				fields: ie,
				operators: Se.map((e) => ({ ...e })),
				query: g,
				onQueryChange: v,
				enableMountQueryChange: !1,
				parseNumbers: "strict",
				listsAsArrays: !0,
				resetOnFieldChange: !0,
				controlClassnames: { queryBuilder: "mapsvg-saved-query-builder" }
			}) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "rounded-md border border-dashed p-4 text-sm text-muted-foreground",
				children: z ? "This collection has no supported scalar fields. The query will return all rows." : "The linked collection is unavailable. Choose another collection to edit this query."
			}),
			te && /* @__PURE__ */ (0, $.jsx)(K, {
				id: "query-pagination",
				label: "Pagination",
				checked: re,
				onCheckedChange: (e) => C(e ? Number(n?.input.take ?? 50) : null)
			}),
			re && /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(q, {
					htmlFor: "query-items-per-page",
					children: "Items per page"
				}), /* @__PURE__ */ (0, $.jsx)(N, {
					id: "query-items-per-page",
					type: "number",
					min: 1,
					max: 250,
					value: S ?? n?.input.take ?? 50,
					onChange: (e) => C(Number(e.target.value))
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(q, { children: "Default sort order" }), /* @__PURE__ */ (0, $.jsx)(_e, {
					value: y ?? (n?.input.orderBy ? Array.isArray(n.input.orderBy) ? n.input.orderBy : [n.input.orderBy] : []),
					fields: ie.map((e) => ({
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
					children: H
				})]
			}),
			w ? /* @__PURE__ */ (0, $.jsx)("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: w
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex items-center justify-between border-t pt-4",
				children: [/* @__PURE__ */ (0, $.jsx)("div", { children: n ? /* @__PURE__ */ (0, $.jsxs)(s, {
					type: "button",
					variant: "destructive",
					size: "sm",
					onClick: () => k(!0),
					children: [/* @__PURE__ */ (0, $.jsx)(ce, {}), "Delete"]
				}) : null }), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(s, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: o,
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsxs)(s, {
						type: "button",
						size: "sm",
						disabled: E || A || !z,
						onClick: () => void oe(),
						children: [/* @__PURE__ */ (0, $.jsx)(he, {}), "Save query"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(B, {
				open: O,
				onOpenChange: (e) => {
					A || k(e);
				},
				children: /* @__PURE__ */ (0, $.jsxs)(I, {
					className: "sm:max-w-md",
					children: [
						/* @__PURE__ */ (0, $.jsxs)(b, { children: [/* @__PURE__ */ (0, $.jsx)(ne, { children: "Delete query" }), /* @__PURE__ */ (0, $.jsxs)(ae, { children: [
							"Delete “",
							n?.name,
							"”? Queries used by maps must be rebound first."
						] })] }),
						w ? /* @__PURE__ */ (0, $.jsx)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: w
						}) : null,
						/* @__PURE__ */ (0, $.jsxs)(_, { children: [/* @__PURE__ */ (0, $.jsx)(s, {
							type: "button",
							variant: "outline",
							disabled: E || A,
							onClick: () => k(!1),
							children: "Cancel"
						}), /* @__PURE__ */ (0, $.jsx)(s, {
							type: "button",
							variant: "destructive",
							disabled: E || A,
							onClick: () => void se(),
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
	return ye(e.filter(M));
}
function Ge(e, t = { tableName: "" }) {
	let n = e.filter(M);
	if (!n.length) return;
	let r = new Map(n.map((e) => [e.name, e]));
	return {
		...t,
		sources: n.map((e) => ({
			tableName: e.name,
			title: u(e)
		})),
		async listRegions(e) {
			let t = e ? r.get(e) : void 0;
			if (!t) throw Error("Choose an available region collection.");
			return (await p(t, { perpage: 0 })).map((e) => {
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
	let { schemas: t, folders: n, queries: r, queriesEnabled: a, selectedQueryId: o, setSelectedQueryId: c, refreshQueries: u, creatingQuery: f, newQueryFolderId: p, cancelQueryCreation: m } = ze(), [h, g] = (0, Q.useState)(e);
	(0, Q.useEffect)(() => g(e), [e]);
	let _ = r.find((e) => e.id === o) ?? null, v = _?.input.take && Number.isInteger(_.input.take) ? Math.max(1, Math.min(250, _.input.take)) : 50, y = _ ? t.find((e) => Number(e.id) === _.schemaId) ?? null : null, b = Ee(y), x = JSON.stringify([
		a,
		f,
		p,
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
	let [E, D] = (0, Q.useState)({
		key: x,
		rows: [],
		count: 0,
		selected: null,
		loading: !1,
		error: null
	}), { rows: O, count: k, selected: A, loading: j, error: M } = E.key === x ? E : {
		key: x,
		rows: [],
		count: 0,
		selected: null,
		loading: !1,
		error: null
	}, N = (0, Q.useMemo)(() => ({}), [
		x,
		h,
		w
	]), P = (0, Q.useRef)(null), F = (0, Q.useRef)(null), I = (0, Q.useRef)(0), L = (0, Q.useRef)(0);
	(0, Q.useLayoutEffect)(() => {
		P.current && P.current.selected !== A && L.current++, P.current = {
			owner: N,
			page: w,
			selected: A
		};
	}), (0, Q.useLayoutEffect)(() => () => {
		P.current = null, F.current?.abort(), I.current++, L.current++;
	}, [N]);
	let R = (e) => {
		D((t) => ({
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
	}, ee = (e) => {
		C((t) => ({
			key: x,
			page: typeof e == "function" ? e(t.key === x ? t.page : 0) : e
		}));
	}, ne = (e) => R({ selected: e }), re = (0, Q.useMemo)(() => y?.fields ?? [], [y]), ie = We(t), B = (0, Q.useCallback)((e) => b.remember({ regionsTableName: e }), [b.remember]), V = (0, Q.useCallback)((e) => b.remember({ mapId: e }), [b.remember]), ae = (0, Q.useCallback)((e) => b.remember({ defaultMarkerImage: e }), [b.remember]), H = (0, Q.useMemo)(() => Ge(t, {
		tableName: b.defaults.regionsTableName ?? "",
		rememberSource: B,
		preferenceKey: String(y?.id),
		preferenceError: b.error
	}), [
		ie,
		b.defaults.regionsTableName,
		B,
		y?.id,
		b.error
	]), se = (0, Q.useMemo)(() => Fe({
		markerImages: te().markerImages,
		markerDefaults: {
			image: b.defaults.defaultMarkerImage,
			rememberImage: ae
		},
		picker: {
			mapId: b.defaults.mapId ?? 0,
			rememberMap: V,
			error: b.error
		}
	}), [
		b.defaults.mapId,
		b.defaults.defaultMarkerImage,
		ae,
		V,
		b.error
	]), ce = (0, Q.useMemo)(() => ({ [ve]: {
		media: pe(),
		posts: ge()
	} }), []), le = (0, Q.useMemo)(() => ({
		...ce,
		[Te]: se,
		[ve]: {
			...ce[ve],
			regions: H
		}
	}), [
		ce,
		H,
		se
	]);
	(0, Q.useEffect)(() => {
		f && g("settings");
	}, [f]), (0, Q.useEffect)(() => {
		let e = ++I.current;
		F.current?.abort();
		let t = new AbortController();
		F.current = t;
		let n = () => P.current?.owner === N && P.current.page === w && I.current === e;
		if (!a || !_ || !y || f || h !== "data") {
			R({
				loading: !1,
				error: null
			});
			return;
		}
		return R({
			loading: !0,
			error: null,
			rows: [],
			count: 0,
			selected: null
		}), T(_.id, {
			skip: w * v,
			take: v
		}, t.signal).then((e) => {
			n() && R({
				rows: e.rows,
				count: e.count,
				selected: e.rows[0] ?? null
			});
		}).catch((e) => {
			n() && R({
				rows: [],
				count: 0,
				selected: null,
				error: e instanceof Error ? e.message : String(e)
			});
		}).finally(() => {
			n() && R({ loading: !1 });
		}), () => {
			t.abort(), I.current === e && I.current++;
		};
	}, [
		f,
		h,
		w,
		N,
		a
	]);
	let [U, ue] = (0, Q.useState)(0), [G, K] = (0, Q.useState)(null), q = G?.owner === N ? G : null;
	(0, Q.useEffect)(() => {
		if (!y || h !== "data" || f || !a) return;
		let e = new AbortController(), t = !0, n = (e, n) => {
			t && P.current?.owner === N && K({
				owner: N,
				capabilities: e,
				error: n
			});
		};
		return n(null, null), oe(y, {
			page: 1,
			perpage: 1,
			search: ""
		}, e.signal).then((e) => n(e.capabilities, null)).catch((e) => n(null, e instanceof Error ? e.message : String(e))), () => {
			t = !1, e.abort();
		};
	}, [N, U]);
	let [J, de] = (0, Q.useState)(null), fe = J?.owner === N && J.selection === A ? J : null;
	return (0, Q.useEffect)(() => {
		if (!A || !y || h !== "data" || f || !a) return;
		let e = A, t = new AbortController(), n = !0, r = () => n && P.current?.owner === N && P.current.selected === e, i = (t, n, i) => {
			r() && de({
				owner: N,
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
		N,
		A,
		U
	]), a ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("header", {
				"data-slot": "database-toolbar",
				className: "grid h-10 shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 border-b border-border px-2",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 justify-self-start",
					children: _ && !f ? /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex rounded-md border p-0.5",
						role: "tablist",
						"aria-label": "Query view",
						children: ["data", "settings"].map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": h === e,
							onClick: () => g(e),
							className: d("rounded px-2 py-0.5 text-xs capitalize", h === e ? "bg-accent font-medium" : "text-muted-foreground"),
							children: e === "data" ? "Data" : "Settings"
						}, e))
					}) : null
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-slot": "database-title",
					className: "flex min-w-0 items-center justify-center gap-1.5 overflow-hidden text-xs",
					children: [!f && _ ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "shrink-0 text-muted-foreground",
						children: "Query"
					}) : null, /* @__PURE__ */ (0, $.jsx)("span", {
						className: "truncate font-medium",
						children: f ? "New query" : _?.name ?? "Queries"
					})]
				})]
			}),
			M ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "alert",
				className: "shrink-0 border-b border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive",
				children: M
			}) : null,
			f || _ && h === "settings" ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-h-0 flex-1 overflow-auto",
				children: /* @__PURE__ */ (0, $.jsx)(Ue, {
					schemas: t,
					folders: n,
					query: f ? null : _,
					initialFolderId: p,
					onSave: async (e) => {
						let t = ++L.current, n = () => P.current?.owner === N && L.current === t;
						try {
							let t = await l(e);
							if (!n()) return;
							await u(n, () => {
								n() && (c(t.id), ee(0), m(), g("data"));
							});
						} catch (e) {
							if (n()) throw e;
						}
					},
					onDelete: async (e) => {
						let t = ++L.current, n = () => P.current?.owner === N && L.current === t;
						try {
							if (await z(e), !n()) return;
							await u(n, (e) => {
								n() && (c(e[0]?.id ?? null), ee(0), g("data"));
							});
						} catch (e) {
							if (n()) throw e;
						}
					},
					onCancel: () => {
						m(), g("data");
					}
				}, f ? `new-${p}` : _?.id)
			}) : _ ? y ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid min-h-0 min-w-0 flex-1 grid-cols-2 overflow-hidden",
				children: [/* @__PURE__ */ (0, $.jsx)("section", {
					className: "min-h-0 min-w-0 overflow-hidden border-r border-border",
					children: /* @__PURE__ */ (0, $.jsx)(Ne, {
						variant: "pane",
						paginationState: {
							pageIndex: w,
							pageSize: v,
							count: k,
							onPageChange: ee,
							loading: j
						},
						schema: y,
						rows: O,
						loading: j,
						readOnly: !0,
						selectedRow: A,
						onRowClick: ne
					})
				}), /* @__PURE__ */ (0, $.jsxs)("section", {
					className: "flex min-h-0 min-w-0 flex-col overflow-hidden bg-muted",
					children: [/* @__PURE__ */ (0, $.jsx)("header", {
						className: "flex h-10 shrink-0 items-center border-b border-border bg-background px-3",
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							className: "text-sm font-medium",
							children: A?.id == null ? "Row editor" : `Edit row #${A.id}`
						})
					}), /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-h-0 flex-1 flex-col overflow-hidden",
						children: A && q?.error ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "alert",
							className: "overflow-auto p-3 space-y-2 text-sm",
							children: [/* @__PURE__ */ (0, $.jsx)("p", { children: q.error }), /* @__PURE__ */ (0, $.jsx)(s, {
								variant: "outline",
								onClick: () => ue((e) => e + 1),
								children: "Retry source permissions"
							})]
						}) : A && fe?.row && q?.capabilities ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [q.capabilities.canEdit ? null : /* @__PURE__ */ (0, $.jsx)("p", {
							role: "status",
							className: "shrink-0 p-3 text-sm text-muted-foreground",
							children: q.capabilities.reason ?? "This Collection is read-only."
						}), /* @__PURE__ */ (0, $.jsx)(ke, {
							variant: "pane",
							schema: {
								fields: re,
								zodSettings: y.zodSettings ?? null
							},
							value: fe.row,
							mode: "edit",
							controlContext: le,
							submitLabel: "Save row",
							disabled: !q.capabilities.canEdit,
							onSubmit: q.capabilities.canEdit ? async (e) => {
								if (!y || !_ || !fe?.row) return;
								if (!q?.capabilities?.canEdit) throw Error(q?.capabilities?.reason ?? "Collection editing is unavailable.");
								if (String(e.id) !== String(fe.row.id)) throw Error("The edited record id does not match the selected source row.");
								let t = ++L.current, n = A, r = () => P.current?.owner === N && P.current.page === w && P.current.selected === n && L.current === t;
								R({ error: null });
								try {
									if (await i(y, e), !r()) return;
									let t = ++I.current;
									F.current?.abort();
									let n = new AbortController();
									F.current = n;
									let a = await T(_.id, {
										skip: w * v,
										take: v
									}, n.signal);
									if (!r() || I.current !== t) return;
									let o = e.id;
									R({
										rows: a.rows,
										count: a.count,
										selected: o == null ? a.rows[0] ?? null : a.rows.find((e) => String(e.id) === String(o)) ?? a.rows[0] ?? null
									});
								} catch (e) {
									if (!r()) return;
									throw Z(e) || R({ error: e instanceof Error ? e.message : String(e) }), e;
								}
							} : void 0
						}, `${x}:${String(A.id ?? "")}`)] }) : A ? fe?.error ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "alert",
							className: "overflow-auto p-3 space-y-2 text-sm",
							children: [/* @__PURE__ */ (0, $.jsx)("p", { children: fe.error }), /* @__PURE__ */ (0, $.jsx)(s, {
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
function qe({ schemas: e, onClose: n, onCreated: r }) {
	let [i, a] = (0, Q.useState)(!1), o = k("data_source_posts"), [c, l] = (0, Q.useState)({
		type: "object",
		title: "",
		objectNameSingular: "item",
		objectNamePlural: "",
		postType: "",
		markerSupport: !0,
		regionSupport: !1
	}), [u, d] = (0, Q.useState)([]), [f, p] = (0, Q.useState)(!1), [m, g] = (0, Q.useState)(null), [v, y] = (0, Q.useState)(0), [x, S] = (0, Q.useState)(!1), [C, w] = (0, Q.useState)(null), [T, E] = (0, Q.useState)(null), D = (0, Q.useRef)(null), O = (0, Q.useRef)(!1);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return D.current = e, () => {
			D.current === e && (D.current = null);
		};
	}, []), (0, Q.useEffect)(() => {
		if (c.type !== "post" || !o) return;
		let e = new AbortController(), n = !0;
		return p(!0), g(null), t(e.signal).then((e) => {
			n && d(e);
		}).catch((e) => {
			n && g(e instanceof Error ? e.message : String(e));
		}).finally(() => {
			n && p(!1);
		}), () => {
			n = !1, e.abort();
		};
	}, [c.type, v]);
	let A = new Set(e.filter((e) => e.type === "post").map((e) => e.postType)), j = c.type === "post" && (f || !!m || !u.includes(c.postType ?? "") || A.has(c.postType)), M = x || !!T, P = (e) => {
		M || (l((t) => ({
			...t,
			...e
		})), w(null));
	}, F = async () => {
		if (c.type === "post" && !o) {
			a(!0);
			return;
		}
		let e = D.current;
		if (!e || O.current) return;
		if (!T) {
			if (!c.title.trim() || !c.objectNameSingular.trim() || !c.objectNamePlural.trim()) {
				w("Enter a title, singular name and plural name.");
				return;
			}
			if (j) {
				w("Choose an available WordPress post type.");
				return;
			}
			if (c.type === "post" && !c.markerSupport && !c.regionSupport) {
				w("Enable Marker support and/or Region support.");
				return;
			}
		}
		O.current = !0;
		let t = () => D.current === e;
		S(!0), w(null);
		try {
			let e = T ?? await h({ ...c });
			if (!t()) return;
			E(e), await r(e, t), t() && n();
		} catch (e) {
			t() && w(e instanceof Error ? e.message : String(e));
		} finally {
			O.current = !1, t() && S(!1);
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(J, {
		feature: "data_source_posts",
		open: i,
		onOpenChange: a
	}), /* @__PURE__ */ (0, $.jsx)(B, {
		open: !0,
		onOpenChange: (e) => {
			!e && !x && n();
		},
		children: /* @__PURE__ */ (0, $.jsxs)(I, {
			className: "max-h-[85vh] overflow-y-auto text-xs",
			showCloseButton: !x,
			children: [/* @__PURE__ */ (0, $.jsxs)(b, { children: [/* @__PURE__ */ (0, $.jsx)(ne, { children: "New Collection" }), /* @__PURE__ */ (0, $.jsx)(ae, { children: "Create a Collection or connect an existing WordPress post type." })] }), /* @__PURE__ */ (0, $.jsxs)("form", {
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
							disabled: M,
							onValueChange: (e) => {
								e === "post" && !o ? a(!0) : P({ type: e });
							},
							options: [{
								value: "object",
								label: "Collection"
							}, {
								value: "post",
								label: o ? "WordPress Post Type" : "WordPress Post Type · Premium"
							}]
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, $.jsx)(q, {
							htmlFor: "new-collection-title",
							children: "Title"
						}), /* @__PURE__ */ (0, $.jsx)(N, {
							id: "new-collection-title",
							value: c.title,
							disabled: M,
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
							}), /* @__PURE__ */ (0, $.jsx)(N, {
								id: "new-collection-singular",
								value: c.objectNameSingular,
								disabled: M,
								onChange: (e) => P({ objectNameSingular: e.target.value }),
								placeholder: "sales_rep"
							})]
						}), /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(q, {
								htmlFor: "new-collection-plural",
								children: "Plural name"
							}), /* @__PURE__ */ (0, $.jsx)(N, {
								id: "new-collection-plural",
								value: c.objectNamePlural,
								disabled: M,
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
								disabled: M || f || !!m,
								placeholder: f ? "Loading post types…" : "Choose post type",
								options: u.map((e) => ({
									value: e,
									label: A.has(e) ? `${e} (already connected)` : e,
									disabled: A.has(e)
								}))
							}),
							m ? /* @__PURE__ */ (0, $.jsxs)("div", { children: [/* @__PURE__ */ (0, $.jsx)("p", {
								role: "alert",
								className: "text-destructive",
								children: m
							}), /* @__PURE__ */ (0, $.jsx)(s, {
								type: "button",
								size: "xs",
								variant: "outline",
								disabled: M,
								onClick: () => y((e) => e + 1),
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
								disabled: M,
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
								disabled: M,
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
					C ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "alert",
						className: "text-destructive",
						children: C
					}) : null,
					/* @__PURE__ */ (0, $.jsxs)(_, { children: [/* @__PURE__ */ (0, $.jsx)(s, {
						type: "button",
						size: "sm",
						variant: "outline",
						disabled: x,
						onClick: n,
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsx)(s, {
						type: "submit",
						size: "sm",
						disabled: x || !T && j,
						children: x ? "Saving…" : T ? "Reload catalog" : "Create"
					})] })
				]
			})]
		})
	})] });
}
//#endregion
//#region src/components/database/DatabaseSecondarySidebar.tsx
function Je({ selectedSchemaId: e, onSelectSchema: t, onSelectQuery: r, onOpenSchemaTab: i, onOpenQueryTab: a, onSectionChange: o, onCatalogReady: c, onQueryCatalogReady: l }) {
	let { section: f, setSection: p, schemas: h, schemasLoaded: g, loading: v, error: y, refreshSchemas: x, folders: S, queries: w, loadingQueries: T, queriesLoaded: D, queryError: O, refreshQueries: k, selectedQueryId: j, setSelectedQueryId: M, startQuery: P, queriesEnabled: F } = ze(), [L, ee] = (0, Q.useState)(""), [z, re] = (0, Q.useState)(!1), [ie, H] = (0, Q.useState)(""), [oe, le] = (0, Q.useState)(/* @__PURE__ */ new Set()), [U, W] = (0, Q.useState)(null), [G, K] = (0, Q.useState)(""), [J, de] = (0, Q.useState)(null), [pe, Y] = (0, Q.useState)(!1), [he, ge] = (0, Q.useState)(!1), X = (0, Q.useRef)(null), _e = (0, Q.useRef)(null), ve = (0, Q.useRef)([]);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return X.current = e, () => {
			X.current === e && (X.current = null);
		};
	}, []), (0, Q.useEffect)(() => {
		g && !v && !y && c?.(h, w);
	}, [
		g,
		v,
		y,
		c,
		w,
		h
	]), (0, Q.useEffect)(() => {
		D && !T && !O && l?.(w);
	}, [
		D,
		T,
		O,
		w,
		l
	]);
	let ye = w.find((e) => e.id === j)?.folderId;
	(0, Q.useEffect)(() => {
		ye != null && le((e) => new Set(e).add(ye));
	}, [ye, j]);
	let be = f === "collections" ? L : ie, Z = be.trim().toLowerCase(), xe = (0, Q.useMemo)(() => Z ? h.filter((e) => u(e).toLowerCase().includes(Z) || e.name.toLowerCase().includes(Z)) : h, [h, Z]), Se = (0, Q.useMemo)(() => w.filter((e) => !Z || e.name.toLowerCase().includes(Z)), [w, Z]), Ce = S.map((e) => ({
		folder: e,
		items: (Z && e.title.toLowerCase().includes(Z) ? w : Se).filter((t) => t.folderId === e.id)
	})).filter(({ folder: e, items: t }) => !Z || e.title.toLowerCase().includes(Z) || t.length > 0), we = (Z && "unfiled".includes(Z) ? w : Se).filter((e) => e.folderId === null || !S.some((t) => t.id === e.folderId)), Te = (e) => {
		re(!1), p(e), o?.(e);
	}, Ee = (e) => {
		M(e.id), re(!1), p("queries"), r ? r(e) : o?.("queries");
	}, De = (e) => {
		P(e), o?.("queries");
	}, Oe = (e) => le((t) => {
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
				if (t.type === "create" ? await V(n) : t.type === "rename" ? await A(t.folder.id, n) : await R(t.folder.id), !i()) return;
				ge(!0);
			}
			if (await k(i), !i()) return;
			W(null), ge(!1), de(null);
		} catch (e) {
			i() && de(e instanceof Error ? e.message : String(e));
		} finally {
			i() && (_e.current = null, Y(!1));
		}
	}, je = (e) => /* @__PURE__ */ (0, $.jsxs)("div", {
		className: d("group/database-resource relative rounded-md hover:bg-accent", j === e.id && "bg-accent font-medium"),
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			onClick: () => Ee(e),
			className: d("flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-1.5 pr-8 text-left text-sm", j === e.id && "bg-accent font-medium"),
			title: e.name,
			"data-query-id": e.id,
			"aria-current": j === e.id ? "true" : void 0,
			children: [/* @__PURE__ */ (0, $.jsx)(Ie, { className: "size-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate font-mono text-xs",
				children: e.name
			})]
		}), a ? /* @__PURE__ */ (0, $.jsxs)(E, { children: [/* @__PURE__ */ (0, $.jsx)(se, {
			asChild: !0,
			children: /* @__PURE__ */ (0, $.jsx)(s, {
				type: "button",
				variant: "ghost",
				size: "icon-xs",
				className: "absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground opacity-0 hover:text-foreground group-hover/database-resource:opacity-100 group-focus-within/database-resource:opacity-100",
				"aria-label": `Open query ${e.name} in new tab`,
				onClick: (t) => {
					t.stopPropagation(), a(e);
				},
				children: /* @__PURE__ */ (0, $.jsx)(Le, { className: "size-3.5" })
			})
		}), /* @__PURE__ */ (0, $.jsx)(C, { children: "Open in new MapSVG tab" })] }) : null]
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
						className: d("flex-1 rounded-md px-2 py-1.5 text-xs font-medium hover:bg-accent", f === e ? "bg-accent text-foreground" : "text-muted-foreground"),
						children: e === "collections" ? "Collections" : "Queries"
					}, e))
				}),
				/* @__PURE__ */ (0, $.jsx)("div", {
					"data-slot": "database-search-toolbar",
					className: "flex h-10 shrink-0 items-center border-b border-border px-2",
					children: /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "relative w-full min-w-0",
						children: [/* @__PURE__ */ (0, $.jsx)(m, { className: "pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, $.jsx)(N, {
							value: be,
							onChange: (e) => f === "collections" ? ee(e.target.value) : H(e.target.value),
							"aria-label": f === "collections" ? "Search collections" : "Search queries",
							placeholder: f === "collections" ? void 0 : "Search queries…",
							className: "h-7! pl-8! text-xs!"
						})]
					})
				}),
				f === "collections" && te().user?.isAdmin ? /* @__PURE__ */ (0, $.jsx)("div", {
					className: "border-b border-border p-2",
					children: /* @__PURE__ */ (0, $.jsxs)(s, {
						type: "button",
						variant: "outline",
						size: "xs",
						className: "w-full",
						onClick: () => re(!0),
						children: [/* @__PURE__ */ (0, $.jsx)(fe, {}), " New"]
					})
				}) : null,
				f === "queries" && F ? /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex gap-1 border-b border-border p-2",
					children: [/* @__PURE__ */ (0, $.jsxs)(s, {
						type: "button",
						variant: "outline",
						size: "xs",
						className: "flex-1",
						onClick: () => ke({ type: "create" }),
						children: [/* @__PURE__ */ (0, $.jsx)(fe, {}), "Folder"]
					}), /* @__PURE__ */ (0, $.jsxs)(s, {
						type: "button",
						variant: "outline",
						size: "xs",
						className: "flex-1",
						onClick: () => De(null),
						children: [/* @__PURE__ */ (0, $.jsx)(fe, {}), "Query"]
					})]
				}) : null,
				/* @__PURE__ */ (0, $.jsx)("nav", {
					className: d("min-h-0 flex-1 overflow-y-auto", f === "collections" ? "p-1.5" : "p-2"),
					"aria-label": f === "collections" ? "Database tables" : "Database queries",
					children: f === "collections" ? v ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "px-2 py-2 text-xs text-muted-foreground",
						children: "Loading…"
					}) : y ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "px-2 py-2 text-xs",
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							role: "alert",
							className: "text-destructive",
							children: y
						}), /* @__PURE__ */ (0, $.jsx)(s, {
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
							let r = String(n.id), a = u(n);
							return /* @__PURE__ */ (0, $.jsxs)("div", {
								className: d("group/database-resource relative rounded-md hover:bg-accent", e === r && "bg-accent font-medium"),
								children: [/* @__PURE__ */ (0, $.jsxs)("button", {
									type: "button",
									onClick: () => {
										p("collections"), t(n);
									},
									className: d("flex w-full min-w-0 items-center gap-1.5 rounded-md px-1.5 py-1 pr-8 text-left text-xs", e === r && "bg-accent font-medium"),
									title: n.name,
									"data-schema-id": r,
									"aria-current": e === r ? "true" : void 0,
									children: [/* @__PURE__ */ (0, $.jsx)(me, { className: "size-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, $.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, $.jsx)("span", {
											className: "block truncate",
											children: a
										}), a === n.name ? null : /* @__PURE__ */ (0, $.jsx)("span", {
											className: "block truncate font-mono text-[10px] text-muted-foreground",
											children: n.name
										})]
									})]
								}), i ? /* @__PURE__ */ (0, $.jsxs)(E, { children: [/* @__PURE__ */ (0, $.jsx)(se, {
									asChild: !0,
									children: /* @__PURE__ */ (0, $.jsx)(s, {
										type: "button",
										variant: "ghost",
										size: "icon-xs",
										className: "absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground opacity-0 hover:text-foreground group-hover/database-resource:opacity-100 group-focus-within/database-resource:opacity-100",
										"aria-label": `Open collection ${a} in new tab`,
										onClick: (e) => {
											e.stopPropagation(), i(n);
										},
										children: /* @__PURE__ */ (0, $.jsx)(Le, { className: "size-3.5" })
									})
								}), /* @__PURE__ */ (0, $.jsx)(C, { children: "Open in new MapSVG tab" })] }) : null]
							}, r);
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
						}), /* @__PURE__ */ (0, $.jsx)(s, {
							size: "xs",
							variant: "outline",
							onClick: () => void k().catch(() => {}),
							children: "Retry queries"
						})]
					}) : /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [
							Ce.map(({ folder: e, items: t }) => {
								let r = Z ? !0 : oe.has(e.id);
								return /* @__PURE__ */ (0, $.jsxs)("div", {
									"data-query-folder-id": e.id,
									children: [/* @__PURE__ */ (0, $.jsxs)("div", {
										className: "group flex items-center rounded-md hover:bg-accent",
										children: [
											/* @__PURE__ */ (0, $.jsxs)("button", {
												type: "button",
												className: "flex min-w-0 flex-1 items-center gap-1.5 px-1 py-1.5 text-left text-sm",
												"aria-expanded": r,
												onClick: () => Oe(e.id),
												children: [
													/* @__PURE__ */ (0, $.jsx)(Pe, { className: d("size-3.5 shrink-0 text-muted-foreground", r && "rotate-90") }),
													/* @__PURE__ */ (0, $.jsx)(n, { className: "size-3.5 shrink-0 text-muted-foreground" }),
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
												children: /* @__PURE__ */ (0, $.jsx)(ue, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, $.jsx)("button", {
												type: "button",
												className: "hidden p-1 text-muted-foreground hover:text-destructive group-hover:block group-focus-within:block focus:block",
												"aria-label": `Delete ${e.title}`,
												onClick: () => ke({
													type: "delete",
													folder: e
												}),
												children: /* @__PURE__ */ (0, $.jsx)(ce, { className: "size-3.5" })
											})
										]
									}), r ? /* @__PURE__ */ (0, $.jsx)("div", {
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
		z && f === "collections" ? /* @__PURE__ */ (0, $.jsx)(qe, {
			schemas: h,
			onClose: () => re(!1),
			onCreated: async (e, n) => {
				let r = await x(n);
				if (!n()) return;
				let i = r.find((t) => String(t.id) === String(e.id));
				if (!i) throw Error("The created Collection is not in the catalog. Reload the catalog to continue.");
				ee(""), t(i);
			}
		}) : null,
		/* @__PURE__ */ (0, $.jsx)(B, {
			open: U !== null,
			onOpenChange: (e) => {
				!e && !_e.current && W(null);
			},
			children: /* @__PURE__ */ (0, $.jsxs)(I, {
				className: "sm:max-w-md",
				children: [
					/* @__PURE__ */ (0, $.jsxs)(b, { children: [/* @__PURE__ */ (0, $.jsx)(ne, { children: U?.type === "create" ? "New folder" : U?.type === "rename" ? "Rename folder" : "Delete folder" }), U?.type === "delete" ? /* @__PURE__ */ (0, $.jsxs)(ae, { children: [
						"Queries in “",
						U.folder.title,
						"” will move to Unfiled."
					] }) : null] }),
					U && U.type !== "delete" ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)(q, {
							htmlFor: "global-query-folder-title",
							children: "Folder title"
						}), /* @__PURE__ */ (0, $.jsx)(N, {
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
					/* @__PURE__ */ (0, $.jsxs)(_, { children: [/* @__PURE__ */ (0, $.jsx)(s, {
						type: "button",
						variant: "outline",
						disabled: pe,
						onClick: () => W(null),
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsx)(s, {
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
	let [n, r] = (0, Q.useState)(() => ({
		title: e.title ?? "",
		objectNameSingular: e.objectNameSingular ?? "",
		objectNamePlural: e.objectNamePlural ?? "",
		markerSupport: Xe(e.markerSupport, !0),
		regionSupport: Xe(e.regionSupport, !1)
	})), [i, a] = (0, Q.useState)(null), [c, l] = (0, Q.useState)(!1), [d, f] = (0, Q.useState)(null), [p, m] = (0, Q.useState)(null), h = (0, Q.useRef)(null), _ = (0, Q.useRef)(!1);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return h.current = e, () => {
			h.current === e && (h.current = null);
		};
	}, []);
	let y = te().user?.isAdmin === !0, b = e.type !== "api", S = e.type !== "region" && !e.bindings?.svg, C = !y || c || !!d, T = (e) => {
		C || (r((t) => ({
			...t,
			...e
		})), m(null));
	}, E = async (r) => {
		let i = h.current;
		if (!i || _.current || !y) return;
		let s = d ?? r;
		if (!d) {
			if (s === "clear" && !b || s === "delete" && !S) return;
			if (s === "save") {
				if (!n.title.trim() || !n.objectNameSingular.trim() || !n.objectNamePlural.trim()) {
					m("Enter a title, singular name and plural name.");
					return;
				}
				if (e.type === "post" && !n.markerSupport && !n.regionSupport) {
					m("Enable Marker support and/or Region support.");
					return;
				}
			}
		}
		_.current = !0;
		let c = () => h.current === i;
		l(!0), m(null);
		try {
			if (!d) {
				if (s === "save" ? await o(e, { ...n }) : s === "clear" ? await ie(e) : await g(e), !c()) return;
				if (window.dispatchEvent(new CustomEvent("mapsvg:repository-mutation", { detail: {
					schema: e.name,
					action: s === "clear" ? "cleared" : s === "delete" ? "deleted" : "updated"
				} })), O.success(s === "save" ? "Collection settings saved." : s === "clear" ? "Table cleared." : "Collection deleted."), s === "clear") {
					a(null);
					return;
				}
				f(s);
			}
			if (await t(c), !c()) return;
			f(null), a(null);
		} catch (e) {
			c() && m(e instanceof Error ? e.message : String(e));
		} finally {
			_.current = !1, c() && l(!1);
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "min-h-0 flex-1 overflow-y-auto p-4",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "mx-auto grid w-full max-w-xl gap-6 text-xs",
			children: [/* @__PURE__ */ (0, $.jsxs)("form", {
				className: "grid gap-4",
				onSubmit: (e) => {
					e.preventDefault(), E("save");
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
					y ? null : /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-muted-foreground",
						children: "Only administrators can change Collection settings."
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, $.jsx)(q, {
							htmlFor: "collection-settings-title",
							children: "Title"
						}), /* @__PURE__ */ (0, $.jsx)(N, {
							id: "collection-settings-title",
							value: n.title,
							disabled: C,
							onChange: (e) => T({ title: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(q, {
								htmlFor: "collection-settings-singular",
								children: "Singular name"
							}), /* @__PURE__ */ (0, $.jsx)(N, {
								id: "collection-settings-singular",
								value: n.objectNameSingular,
								disabled: C,
								onChange: (e) => T({ objectNameSingular: e.target.value })
							})]
						}), /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(q, {
								htmlFor: "collection-settings-plural",
								children: "Plural name"
							}), /* @__PURE__ */ (0, $.jsx)(N, {
								id: "collection-settings-plural",
								value: n.objectNamePlural,
								disabled: C,
								onChange: (e) => T({ objectNamePlural: e.target.value })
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
								checked: !!n.markerSupport,
								disabled: C,
								onCheckedChange: (e) => T({ markerSupport: e === !0 })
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
								checked: !!n.regionSupport,
								disabled: C,
								onCheckedChange: (e) => T({ regionSupport: e === !0 })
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
					p && !i ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "alert",
						className: "text-destructive",
						children: p
					}) : null,
					/* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(s, {
						type: "submit",
						size: "sm",
						disabled: !y || c,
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
						] }), /* @__PURE__ */ (0, $.jsx)(s, {
							type: "button",
							size: "sm",
							variant: "outline",
							className: "shrink-0 text-destructive hover:text-destructive",
							disabled: C || !b,
							onClick: () => {
								m(null), a("clear");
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
							S ? null : /* @__PURE__ */ (0, $.jsx)("p", {
								className: "mt-1 text-muted-foreground",
								children: "SVG-bound region Collections cannot be deleted."
							})
						] }), /* @__PURE__ */ (0, $.jsx)(s, {
							type: "button",
							size: "sm",
							variant: "destructive",
							className: "shrink-0",
							disabled: C || !S,
							onClick: () => {
								m(null), a("delete");
							},
							children: "Delete table"
						})]
					})
				]
			})]
		}), /* @__PURE__ */ (0, $.jsx)(L, {
			open: i !== null,
			onOpenChange: (e) => {
				!e && !c && a(null);
			},
			children: /* @__PURE__ */ (0, $.jsxs)(x, { children: [
				/* @__PURE__ */ (0, $.jsxs)(D, { children: [/* @__PURE__ */ (0, $.jsx)(w, { children: i === "clear" ? "Clear table?" : "Delete table?" }), /* @__PURE__ */ (0, $.jsxs)(re, { children: [
					i === "clear" ? `Delete every record in “${u(e)}”? Its fields and settings will remain.` : `Delete “${u(e)}”, its fields and all records? Queries using this Collection must be rebound first.`,
					e.type === "post" ? " WordPress posts and their metadata will remain." : null,
					e.type === "post" && i === "clear" ? " Saving a post again may recreate its MapSVG record." : null,
					e.type === "api" ? " External API data will remain." : null,
					" This action cannot be undone."
				] })] }),
				p ? /* @__PURE__ */ (0, $.jsx)("p", {
					role: "alert",
					className: "text-xs text-destructive",
					children: p
				}) : null,
				/* @__PURE__ */ (0, $.jsxs)(ee, { children: [/* @__PURE__ */ (0, $.jsx)(v, {
					size: "sm",
					disabled: c,
					children: "Cancel"
				}), /* @__PURE__ */ (0, $.jsx)(H, {
					size: "sm",
					variant: "destructive",
					disabled: c,
					onClick: (e) => {
						e.preventDefault(), i && E(i);
					},
					children: c ? "Working…" : d ? "Reload catalog" : i === "clear" ? "Clear table" : "Delete table"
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
	let t = te().databaseImportEnabled, { schemas: n, loading: r, error: a, refreshSchemas: o } = ze(), [l, f] = (0, Q.useState)("rows"), p = l, [m, h] = (0, Q.useState)([]), [g, _] = (0, Q.useState)(null), [v, b] = (0, Q.useState)(null), [x, S] = (0, Q.useState)(!1), [w, T] = (0, Q.useState)(null), [D, O] = (0, Q.useState)({
		key: "",
		pageIndex: 0,
		search: ""
	}), [A, M] = (0, Q.useState)(0), [N, I] = (0, Q.useState)(null), [L, R] = (0, Q.useState)(null), [ee, z] = (0, Q.useState)({
		dirty: !1,
		valid: !0
	}), ne = n.find((t) => String(t.id) === e) ?? null, re = F(ne) && !k("data_source_posts"), ie = Ae(ne), B = Ee(ne), V = (0, Q.useMemo)(() => ne, [ie]), ae = (0, Q.useMemo)(() => ({}), [e, ie]), H = v?.collection === ae, le = `${e}:${ie}`, U = D.key === le ? D.pageIndex : 0, ue = D.key === le ? D.search : "", W = (0, Q.useMemo)(() => ({}), [
		ae,
		U,
		ue
	]), G = w?.owner === W ? w.result : null, K = (e) => T(e ? {
		owner: W,
		result: e
	} : null), q = {
		page: U + 1,
		perpage: 50,
		search: ue
	}, J = (0, Q.useMemo)(() => ({}), [
		W,
		p,
		H,
		p === "rows" ? g?.id : null
	]), Y = (0, Q.useRef)(null), me = (0, Q.useRef)(p);
	(0, Q.useEffect)(() => {
		me.current === "import" && p === "rows" && M((e) => e + 1), me.current = p;
	}, [p]);
	let X = (0, Q.useRef)(0), _e = (0, Q.useRef)(0);
	(0, Q.useLayoutEffect)(() => (Y.current = {
		collection: ae,
		query: W,
		view: J,
		creating: H
	}, () => {
		Y.current = null, _e.current++;
	}), [
		ae,
		W,
		J
	]);
	let ye = (0, Q.useMemo)(() => V?.fields ?? [], [V]), be = We(n), xe = (0, Q.useCallback)((e) => B.remember({ regionsTableName: e }), [B.remember]), Se = (0, Q.useCallback)((e) => B.remember({ mapId: e }), [B.remember]), Ce = (0, Q.useCallback)((e) => B.remember({ defaultMarkerImage: e }), [B.remember]), we = (0, Q.useMemo)(() => Ge(n, {
		tableName: B.defaults.regionsTableName ?? "",
		rememberSource: xe,
		preferenceKey: String(e),
		preferenceError: B.error
	}), [
		be,
		B.defaults.regionsTableName,
		xe,
		e,
		B.error
	]), De = (0, Q.useMemo)(() => Fe({
		markerImages: te().markerImages,
		markerDefaults: {
			image: B.defaults.defaultMarkerImage,
			rememberImage: Ce
		},
		picker: {
			mapId: B.defaults.mapId ?? 0,
			rememberMap: Se,
			error: B.error
		}
	}), [
		B.defaults.mapId,
		B.defaults.defaultMarkerImage,
		Ce,
		Se,
		B.error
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
		f("rows"), b(null), z({
			dirty: !1,
			valid: !0
		});
	}, [e]);
	let Pe = (0, Q.useCallback)((e) => {
		z((t) => t.dirty === e.dirty && t.valid === e.valid ? t : e);
	}, []);
	(0, Q.useEffect)(() => {
		let e = ++X.current;
		if (!V || re) {
			h([]), _(null), S(!1), R(null);
			return;
		}
		let t = !1, n = () => !t && Y.current?.query === W && X.current === e;
		S(!0), R(null), _(null), b(null), K(null);
		let r = new AbortController();
		return oe(V, q, r.signal).then((e) => {
			let t = e.items;
			n() && K(e), n() && (h(t), _(t[0] ?? null));
		}).catch((e) => {
			n() && (h([]), R(e instanceof Error ? e.message : String(e)));
		}).finally(() => {
			n() && S(!1);
		}), () => {
			t = !0, r.abort();
		};
	}, [
		W,
		V,
		A,
		re
	]), (0, Q.useEffect)(() => {
		if (!V) return;
		let e = (e) => {
			let t = e.detail;
			if (t?.schema !== V.name) return;
			if (t.action === "cleared" || t.action === "deleted") {
				X.current++, h([]), _(null), b(null), K(null), S(!1), R(null), t.action === "cleared" && (O({
					key: le,
					pageIndex: 0,
					search: ""
				}), M((e) => e + 1));
				return;
			}
			let n = ++X.current, r = () => Y.current?.query === W && X.current === n, i = () => r() && Y.current?.view === J;
			oe(V, q).then((e) => {
				if (!r()) return;
				let t = e.items;
				if (K(e), h(t), !i()) {
					Y.current?.creating || _((e) => e ?? t[0] ?? null);
					return;
				}
				_((e) => {
					let n = e?.id;
					return n == null ? t[0] ?? null : t.find((e) => String(e.id) === String(n)) ?? t[0] ?? null;
				}), R(null);
			}).catch((e) => {
				r() && (K(null), R(e instanceof Error ? e.message : String(e)));
			}).finally(() => {
				r() && S(!1);
			});
		};
		return window.addEventListener("mapsvg:repository-mutation", e), () => window.removeEventListener("mapsvg:repository-mutation", e);
	}, [
		J,
		V,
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
		if (!V || !G?.capabilities.canCreate || N === J) return;
		let { ownsMutation: t, beginRead: n } = Ie();
		I(J), R(null);
		try {
			let r = await P(V, e);
			if (!t()) return;
			n();
			let i = await oe(V, q);
			if (!t()) return;
			let a = i.items;
			K(i);
			let o = r.id;
			h(a), _(o == null ? a[0] ?? r : a.find((e) => String(e.id) === String(o)) ?? r), b(null);
		} catch (e) {
			if (!t()) return;
			throw Z(e) || (K(null), R(e instanceof Error ? e.message : String(e))), e;
		} finally {
			I((e) => e === J ? null : e);
		}
	}, Re = async (e) => {
		if (!V || !G?.capabilities.canEdit || N === J) return;
		let { ownsMutation: t, beginRead: n } = Ie();
		I(J), R(null);
		try {
			if (await i(V, e), !t()) return;
			n();
			let r = await oe(V, q);
			if (!t()) return;
			let a = r.items;
			K(r), h(a);
			let o = e.id;
			_(o == null ? a[0] ?? null : a.find((e) => String(e.id) === String(o)) ?? a[0] ?? null);
		} catch (e) {
			if (!t()) return;
			throw Z(e) || (K(null), R(e instanceof Error ? e.message : String(e))), e;
		} finally {
			I((e) => e === J ? null : e);
		}
	}, Be = async () => {
		if (!V || !G?.capabilities.canDelete || N === J || g?.id == null || !window.confirm("Delete this record?")) return;
		let { ownsMutation: e, beginRead: t } = Ie(), n = g.id;
		I(J), R(null);
		try {
			if (await y(V, n), !e()) return;
			t();
			let r = await oe(V, q);
			if (!e()) return;
			K(r), h(r.items), _(r.items[0] ?? null), U > 0 && r.items.length === 0 && O({
				key: le,
				search: ue,
				pageIndex: Math.max(0, r.count === null ? U - 1 : Math.ceil(r.count / 50) - 1)
			});
		} catch (t) {
			e() && (K(null), R(t instanceof Error ? t.message : String(t)));
		} finally {
			I((e) => e === J ? null : e);
		}
	};
	return re ? /* @__PURE__ */ (0, $.jsx)(de, { feature: "data_source_posts" }) : e ? r && !V ? /* @__PURE__ */ (0, $.jsx)("div", {
		className: "flex min-h-0 min-w-0 flex-1 items-center justify-center p-6",
		children: /* @__PURE__ */ (0, $.jsx)("p", {
			className: "text-sm text-muted-foreground",
			children: "Loading table…"
		})
	}) : V ? /* @__PURE__ */ (0, $.jsxs)("div", {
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
								"aria-selected": p === e,
								onClick: () => {
									b(null), f(e);
								},
								className: d("rounded px-2 py-0.5 text-xs capitalize", p === e ? "bg-accent font-medium" : "text-muted-foreground"),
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
							children: u(V)
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-w-0 items-center justify-end",
						children: p === "rows" ? /* @__PURE__ */ (0, $.jsxs)(s, {
							type: "button",
							size: "xs",
							variant: "outline",
							disabled: x || H || !G?.capabilities.canCreate || N === J,
							onClick: () => {
								R(null), b({
									collection: ae,
									value: {}
								});
							},
							children: [/* @__PURE__ */ (0, $.jsx)(fe, {}), "Add record"]
						}) : p === "fields" ? /* @__PURE__ */ (0, $.jsxs)(s, {
							type: "submit",
							form: tt,
							size: "xs",
							disabled: !ee.dirty || !ee.valid,
							children: [/* @__PURE__ */ (0, $.jsx)(he, {}), "Publish schema"]
						}) : null
					})
				]
			}),
			L ? /* @__PURE__ */ (0, $.jsxs)("div", {
				role: "alert",
				className: "shrink-0 border-b border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive",
				children: [L, p === "rows" ? /* @__PURE__ */ (0, $.jsx)(s, {
					variant: "outline",
					size: "xs",
					onClick: () => M((e) => e + 1),
					children: "Retry records"
				}) : null]
			}) : null,
			p === "rows" && G?.capabilities.reason ? /* @__PURE__ */ (0, $.jsx)("p", {
				className: "border-b px-3 py-2 text-sm text-muted-foreground",
				children: G.capabilities.reason
			}) : null,
			p === "settings" ? /* @__PURE__ */ (0, $.jsx)(Ze, {
				schema: V,
				refreshCatalog: o
			}, `${V.id}:${ie}`) : p === "import" ? t ? /* @__PURE__ */ (0, $.jsx)(Ye, {
				schema: V,
				onSchemaSaved: o
			}, String(V.id)) : /* @__PURE__ */ (0, $.jsx)(de, { feature: "csv" }) : p === "fields" ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-h-0 flex-1 p-3",
				children: /* @__PURE__ */ (0, $.jsx)(Me, {
					className: "h-full",
					fields: ye,
					hiddenFieldNames: V.type === "region" ? ["orphaned"] : void 0,
					zodSettings: V.zodSettings ?? null,
					settingsContext: je,
					onSave: async (e, t) => {
						if (!V) return;
						let { ownsMutation: n } = Ie();
						R(null);
						try {
							if (await c(V, e, t), !n()) return;
							await o(n);
						} catch (e) {
							if (!n()) return;
							throw R(e instanceof Error ? e.message : String(e)), e;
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
						schema: V,
						rows: m,
						loading: x,
						serverState: {
							pageIndex: U,
							pageSize: 50,
							count: G ? G.count : 0,
							hasMore: G?.hasMore,
							search: ue,
							loading: x,
							onSearchChange: (e) => O({
								key: le,
								pageIndex: 0,
								search: e
							}),
							onPageChange: (e) => O({
								key: le,
								pageIndex: e,
								search: ue
							})
						},
						readOnly: !0,
						selectedRow: g,
						onRowClick: (e) => {
							x || !G || (b(null), _(e));
						}
					})
				}), /* @__PURE__ */ (0, $.jsxs)("section", {
					className: "flex min-h-0 min-w-0 flex-col overflow-hidden bg-muted",
					children: [/* @__PURE__ */ (0, $.jsxs)("header", {
						className: "flex h-10 shrink-0 items-center border-b border-border bg-background px-3",
						children: [
							/* @__PURE__ */ (0, $.jsx)("span", {
								className: "min-w-0 truncate text-sm font-medium",
								children: H ? "New row" : g?.id == null ? "Row editor" : `Edit row #${g.id}`
							}),
							!H && g ? /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "ml-auto flex items-center gap-1",
								children: [/* @__PURE__ */ (0, $.jsxs)(E, { children: [/* @__PURE__ */ (0, $.jsx)(se, {
									asChild: !0,
									children: /* @__PURE__ */ (0, $.jsx)("span", {
										className: "inline-flex",
										children: /* @__PURE__ */ (0, $.jsx)(s, {
											type: "button",
											size: "icon-xs",
											variant: "ghost",
											"aria-label": "Duplicate record",
											disabled: x || !G?.capabilities.canCreate || N === J,
											onClick: () => {
												!V || !g || x || !G?.capabilities.canCreate || N === J || (R(null), b({
													collection: ae,
													value: $e(V, g)
												}));
											},
											children: /* @__PURE__ */ (0, $.jsx)(j, {})
										})
									})
								}), /* @__PURE__ */ (0, $.jsx)(C, { children: "Duplicate record" })] }), /* @__PURE__ */ (0, $.jsxs)(E, { children: [/* @__PURE__ */ (0, $.jsx)(se, {
									asChild: !0,
									children: /* @__PURE__ */ (0, $.jsx)("span", {
										className: "inline-flex",
										children: /* @__PURE__ */ (0, $.jsx)(s, {
											type: "button",
											size: "icon-xs",
											variant: "ghost",
											"aria-label": "Delete record",
											disabled: x || !G?.capabilities.canDelete || N === J,
											onClick: () => void Be(),
											children: /* @__PURE__ */ (0, $.jsx)(ce, {})
										})
									})
								}), /* @__PURE__ */ (0, $.jsx)(C, { children: "Delete record" })] })]
							}) : null,
							H ? /* @__PURE__ */ (0, $.jsx)(s, {
								type: "button",
								size: "xs",
								variant: "ghost",
								className: "ml-auto",
								onClick: () => b(null),
								children: "Cancel"
							}) : null
						]
					}), /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-h-0 flex-1 flex-col overflow-hidden",
						children: H || g ? /* @__PURE__ */ (0, $.jsx)(ke, {
							variant: "pane",
							schema: {
								fields: ye,
								zodSettings: V.zodSettings ?? null
							},
							value: H ? v.value : g ?? et,
							mode: H ? "create" : "edit",
							controlContext: je,
							submitLabel: H ? "Create row" : "Save row",
							disabled: x || N === J || !(H ? G?.capabilities.canCreate : G?.capabilities.canEdit),
							onSubmit: (H ? G?.capabilities.canCreate : G?.capabilities.canEdit) ? H ? Le : Re : void 0
						}, H ? `new:${V.id}` : `${V.id}:${String(g?.id ?? "")}`) : /* @__PURE__ */ (0, $.jsx)("p", {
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

//# sourceMappingURL=DeferredDatabaseWorkspace-DH2Vd9tD.js.map