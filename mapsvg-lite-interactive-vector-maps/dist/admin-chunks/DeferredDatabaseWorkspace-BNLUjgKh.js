import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { At as t, Bn as n, Br as r, Ca as i, Dt as a, E as o, Et as s, Gn as c, Gr as l, Hn as u, Ir as d, Jr as f, L as p, Lr as m, Mt as h, N as g, Ot as _, P as v, Pn as y, Pr as b, R as x, Rr as S, T as C, Tt as w, Un as T, Yr as E, _ as D, b as O, c as k, d as A, di as j, dn as M, f as N, j as P, jt as F, k as I, kn as L, kt as R, l as z, m as ee, ni as te, o as B, p as V, pi as ne, qr as H, s as re, u as ie, ui as U, un as W, v as G, va as K, w as q, z as ae, zr as J } from "./admin-startup-_-9Ux1Go.js";
import { i as Y, t as oe } from "./SettingsControlField-DvufAbiA.js";
import { t as X } from "./label-BvkObKit.js";
import { h as se, m as ce } from "./select-BJT9avnG.js";
import { A as le, J as ue, L as de, Q as fe, T as pe, X as me, Y as he, _ as ge, a as _e, b as ve, d as ye, g as be, i as Z, k as xe, n as Se, o as Ce, r as we, s as Te, t as Ee, v as De, x as Oe, y as ke } from "./schema-builder-DpUsr14m.js";
import { t as Ae } from "./chevron-right-bT3cx1eX.js";
var je = U("database-arrow-down", [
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
]), Me = U("square-arrow-out-up-right", [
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
]), Q = /* @__PURE__ */ e(i(), 1), Ne = (0, Q.createContext)(null);
function Pe() {
	let e = (0, Q.useContext)(Ne);
	if (!e) throw Error("useDatabaseNavigation must be used inside DatabaseNavigationProvider");
	return e;
}
//#endregion
//#region src/components/database/DatabaseNavigation.tsx
var $ = K();
function Fe(e) {
	return [...e].sort((e, t) => v(e).localeCompare(v(t)));
}
function Ie({ children: e, initialQueryId: t = null }) {
	let [r, i] = (0, Q.useState)(t ? "queries" : "collections"), [a, o] = (0, Q.useState)([]), [s, c] = (0, Q.useState)(!1), [l, u] = (0, Q.useState)(!0), [d, f] = (0, Q.useState)(null), p = n().globalQueriesEnabled, [m, h] = (0, Q.useState)([]), [g, _] = (0, Q.useState)([]), [v, y] = (0, Q.useState)(!1), [b, x] = (0, Q.useState)(!1), [S, w] = (0, Q.useState)(null), [T, E] = (0, Q.useState)(t), [D, k] = (0, Q.useState)(!1), [A, j] = (0, Q.useState)(null);
	(0, Q.useLayoutEffect)(() => {
		E(t), i(t ? "queries" : "collections"), k(!1), j(null);
	}, [t]);
	let M = (0, Q.useRef)(!1), N = (0, Q.useRef)(0), P = (0, Q.useRef)(0);
	(0, Q.useLayoutEffect)(() => (M.current = !0, () => {
		M.current = !1, N.current++, P.current++;
	}), []);
	let F = (0, Q.useCallback)(async (e) => {
		let t = ++N.current, n = () => M.current && N.current === t;
		u(!0), f(null);
		try {
			let t = Fe(await C());
			return n() && (!e || e()) && (be(t), o(t), c(!0)), t;
		} catch (t) {
			throw n() && (!e || e()) && f(t instanceof Error ? t.message : String(t)), t;
		} finally {
			n() && u(!1);
		}
	}, []), I = (0, Q.useCallback)(async (e, n) => {
		if (!p) return [];
		let r = ++P.current, i = () => M.current && P.current === r;
		y(!0), w(null);
		try {
			let [r, a] = await Promise.all([q(), O()]);
			return !i() || e && !e() ? a : (h(r), _(a), E((e) => e && (e === t || a.some((t) => t.id === e)) ? e : a[0]?.id ?? null), n?.(a), a);
		} catch (t) {
			throw i() && (!e || e()) && w(t instanceof Error ? t.message : String(t)), t;
		} finally {
			i() && (x(!0), y(!1));
		}
	}, [p, t]);
	(0, Q.useEffect)(() => {
		F().catch(() => {});
	}, [F]), (0, Q.useEffect)(() => {
		r === "queries" && !b && !v && I().catch(() => {});
	}, [
		r,
		b,
		v,
		I
	]), (0, Q.useEffect)(() => {
		let e = () => {
			F().catch(() => {});
		}, t = () => {
			I().catch(() => {});
		}, n = (e) => {
			let t = e.detail;
			(t?.action === "created" || t?.action === "duplicated") && F().catch(() => {}), t?.action === "created" && I().catch(() => {});
		};
		return window.addEventListener("mapsvg:schema-mutation", e), window.addEventListener("mapsvg:query-mutation", t), window.addEventListener("mapsvg:map-mutation", n), () => {
			window.removeEventListener("mapsvg:schema-mutation", e), window.removeEventListener("mapsvg:query-mutation", t), window.removeEventListener("mapsvg:map-mutation", n);
		};
	}, [I, F]);
	let L = (0, Q.useCallback)((e) => {
		k(!1), j(null), E(e);
	}, []), R = (0, Q.useCallback)((e = null) => {
		i("queries"), k(!0), j(e);
	}, []), z = (0, Q.useCallback)(() => {
		k(!1), j(null);
	}, []), ee = (0, Q.useMemo)(() => ({
		section: r,
		setSection: i,
		schemas: a,
		schemasLoaded: s,
		loading: l,
		error: d,
		refreshSchemas: F,
		queriesEnabled: p,
		folders: m,
		queries: g,
		loadingQueries: v,
		queriesLoaded: b,
		queryError: S,
		refreshQueries: I,
		selectedQueryId: T,
		setSelectedQueryId: L,
		creatingQuery: D,
		newQueryFolderId: A,
		startQuery: R,
		cancelQueryCreation: z
	}), [
		r,
		a,
		s,
		l,
		d,
		F,
		p,
		m,
		g,
		v,
		b,
		S,
		I,
		T,
		L,
		D,
		A,
		R,
		z
	]);
	return /* @__PURE__ */ (0, $.jsx)(Ne.Provider, {
		value: ee,
		children: e
	});
}
//#endregion
//#region src/components/database/use-status-edit.ts
function Le(e, t, n, r, i) {
	let a = (0, Q.useRef)(null), [o, s] = (0, Q.useState)(null), [c, l] = (0, Q.useState)(null), [u, d] = (0, Q.useState)(null);
	return (0, Q.useLayoutEffect)(() => (a.current = e, () => {
		a.current = null;
	}), [e]), {
		change: n ? async (c, u, f) => {
			if (!t || !n || o === e || a.current !== e) return;
			let m = u.options?.find((e) => String(e?.value) === f);
			if (!m || m.premium === !0) return;
			s(e), l(null);
			let h = !1;
			try {
				if (await p(t, {
					id: c.id,
					[u.name]: f
				}), a.current !== e) return;
				h = !0, r && String(r.id) === String(c.id) && d({
					record: r,
					name: u.name,
					value: f,
					label: m.label ?? f
				});
				let n = { [u.name]: f }, o = `${u.name}_text`;
				Object.hasOwn(c, o) && (n[o] = m.label ?? f), await i(c, n);
			} catch (t) {
				if (a.current !== e) return;
				let n = t instanceof Error ? t.message : String(t);
				l({
					owner: e,
					message: h ? "Status saved. Could not refresh records. " + n : n
				});
			} finally {
				s((t) => t === e ? null : t);
			}
		} : void 0,
		pending: o === e,
		error: c?.owner === e ? c.message : null,
		saved: u?.record === r ? u : void 0
	};
}
//#endregion
//#region src/components/database/GlobalQuerySettings.tsx
function Re(e) {
	return ge(e);
}
function ze({ schemas: e, folders: t, query: n, initialFolderId: i, onSave: a, onDelete: o, onCancel: s }) {
	let c = (0, Q.useMemo)(() => e.filter((e) => e.type !== "api" && !e.remote), [e]), [u, f] = (0, Q.useState)(n?.name ?? "newQuery"), [p, h] = (0, Q.useState)(String(n?.schemaId ?? c[0]?.id ?? "")), [g, _] = (0, Q.useState)(String(n?.folderId ?? i ?? "")), [y, x] = (0, Q.useState)(() => Re(n?.builder ?? ve)), [C, w] = (0, Q.useState)(void 0), [T, E] = (0, Q.useState)(void 0), [D, O] = (0, Q.useState)(null), [k, A] = (0, Q.useState)(!1), [N, P] = (0, Q.useState)(!1), [F, L] = (0, Q.useState)(!1), R = (0, Q.useRef)(null), z = (0, Q.useRef)(null), ee = (0, Q.useRef)(n ? ge(n) : null), te = ke(n), B = n ? null : i, V = c.find((e) => String(e.id) === p) ?? null, ne = !!V && I(V) && !n?.rpc, H = T === void 0 ? !ne || n?.input.take !== void 0 : T !== null, re = (0, Q.useMemo)(() => V ? pe(V) : [], [V]);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return R.current = e, z.current = null, ee.current = n ? ge(n) : null, A(!1), L(!1), P(!1), f(n?.name ?? "newQuery"), h(String(n?.schemaId ?? c[0]?.id ?? "")), _(String(n?.folderId ?? i ?? "")), x(Re(n?.builder ?? ve)), w(void 0), E(void 0), O(null), () => {
			R.current === e && (R.current = null);
		};
	}, [te, B]), (0, Q.useEffect)(() => {
		!p && c[0] && h(String(c[0].id));
	}, [p, c]);
	let ie = () => {
		if (!V) throw Error("Choose an available collection.");
		return De({
			query: ee.current,
			originalSchema: c.find((e) => String(e.id) === String(ee.current?.schemaId)),
			name: u,
			schema: V,
			folderId: g ? Number(g) : null,
			builder: y,
			orderBy: C,
			take: T === void 0 ? n ? void 0 : ne ? null : 50 : T
		});
	}, U = (() => {
		try {
			return JSON.stringify(ie().input, null, 2);
		} catch (e) {
			return e instanceof Error ? e.message : String(e);
		}
	})(), W = async () => {
		let e = R.current;
		if (!(!e || z.current)) try {
			let t = ie();
			z.current = e, A(!0), O(null), await a(t);
		} catch (t) {
			R.current === e && O(t instanceof Error ? t.message : String(t));
		} finally {
			R.current === e && z.current === e && (z.current = null, A(!1));
		}
	}, G = async () => {
		let e = R.current, t = ee.current?.id;
		if (!(!e || !t || z.current)) {
			z.current = e;
			try {
				L(!0), O(null), await o(t), R.current === e && P(!1);
			} catch (t) {
				R.current === e && O(t instanceof Error ? t.message : String(t));
			} finally {
				R.current === e && z.current === e && (z.current = null, L(!1));
			}
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("fieldset", {
		disabled: k || F,
		className: "mx-auto flex w-full min-w-0 max-w-6xl flex-col gap-5 overflow-auto p-4",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-2",
				children: [
					/* @__PURE__ */ (0, $.jsx)(X, {
						htmlFor: "global-query-name",
						children: "System name"
					}),
					/* @__PURE__ */ (0, $.jsx)(M, {
						id: "global-query-name",
						value: u,
						maxLength: 120,
						readOnly: !!n,
						onChange: (e) => f(e.target.value)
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
					children: [/* @__PURE__ */ (0, $.jsx)(X, {
						htmlFor: "global-query-schema",
						children: "Collection"
					}), /* @__PURE__ */ (0, $.jsx)(ue, {
						id: "global-query-schema",
						value: p,
						onValueChange: h,
						disabled: k || F,
						options: [...!V && p ? [{
							value: p,
							label: `Unavailable collection #${p}`
						}] : [], ...c.map((e) => ({
							value: String(e.id),
							label: v(e)
						}))]
					})]
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "grid gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(X, {
						htmlFor: "global-query-folder",
						children: "Folder"
					}), /* @__PURE__ */ (0, $.jsx)(ue, {
						id: "global-query-folder",
						value: g,
						onValueChange: _,
						disabled: k || F,
						emptyLabel: "Unfiled",
						options: t.map((e) => ({
							value: String(e.id),
							label: e.title
						}))
					})]
				})]
			}),
			V && re.length > 0 ? /* @__PURE__ */ (0, $.jsx)(xe, {
				controlElements: Ee,
				disabled: k || F,
				fields: re,
				operators: Oe.map((e) => ({ ...e })),
				query: y,
				onQueryChange: x,
				enableMountQueryChange: !1,
				parseNumbers: "strict",
				listsAsArrays: !0,
				resetOnFieldChange: !0,
				controlClassnames: { queryBuilder: "mapsvg-saved-query-builder" }
			}) : /* @__PURE__ */ (0, $.jsx)("p", {
				className: "rounded-md border border-dashed p-4 text-sm text-muted-foreground",
				children: V ? "This collection has no supported scalar fields. The query will return all rows." : "The linked collection is unavailable. Choose another collection to edit this query."
			}),
			ne && /* @__PURE__ */ (0, $.jsx)(oe, {
				id: "query-pagination",
				label: "Pagination",
				checked: H,
				onCheckedChange: (e) => E(e ? Number(n?.input.take ?? 50) : null)
			}),
			H && /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(X, {
					htmlFor: "query-items-per-page",
					children: "Items per page"
				}), /* @__PURE__ */ (0, $.jsx)(M, {
					id: "query-items-per-page",
					type: "number",
					min: 1,
					max: 250,
					value: T ?? n?.input.take ?? 50,
					onChange: (e) => E(Number(e.target.value))
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid gap-2",
				children: [/* @__PURE__ */ (0, $.jsx)(X, { children: "Default sort order" }), /* @__PURE__ */ (0, $.jsx)(le, {
					value: C ?? (n?.input.orderBy ? Array.isArray(n.input.orderBy) ? n.input.orderBy : [n.input.orderBy] : []),
					fields: re.map((e) => ({
						value: e.name,
						label: String(e.label ?? e.name)
					})),
					onChange: w
				})]
			}),
			/* @__PURE__ */ (0, $.jsxs)("details", {
				className: "rounded-md border bg-muted/20",
				children: [/* @__PURE__ */ (0, $.jsxs)("summary", {
					className: "flex cursor-pointer items-center gap-2 px-3 py-2 text-sm font-medium",
					children: [/* @__PURE__ */ (0, $.jsx)(fe, { className: "size-4" }), "Prisma input"]
				}), /* @__PURE__ */ (0, $.jsx)("pre", {
					className: "max-h-72 overflow-auto border-t p-3 text-xs leading-relaxed",
					children: U
				})]
			}),
			D ? /* @__PURE__ */ (0, $.jsx)("p", {
				role: "alert",
				className: "text-sm text-destructive",
				children: D
			}) : null,
			/* @__PURE__ */ (0, $.jsxs)("div", {
				className: "flex items-center justify-between border-t pt-4",
				children: [/* @__PURE__ */ (0, $.jsx)("div", { children: n ? /* @__PURE__ */ (0, $.jsxs)(j, {
					type: "button",
					variant: "destructive",
					size: "sm",
					onClick: () => P(!0),
					children: [/* @__PURE__ */ (0, $.jsx)(l, {}), "Delete"]
				}) : null }), /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex gap-2",
					children: [/* @__PURE__ */ (0, $.jsx)(j, {
						type: "button",
						variant: "outline",
						size: "sm",
						onClick: s,
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsxs)(j, {
						type: "button",
						size: "sm",
						disabled: k || F || !V,
						onClick: () => void W(),
						children: [/* @__PURE__ */ (0, $.jsx)(me, {}), "Save query"]
					})]
				})]
			}),
			/* @__PURE__ */ (0, $.jsx)(b, {
				open: N,
				onOpenChange: (e) => {
					F || P(e);
				},
				children: /* @__PURE__ */ (0, $.jsxs)(d, {
					className: "sm:max-w-md",
					children: [
						/* @__PURE__ */ (0, $.jsxs)(J, { children: [/* @__PURE__ */ (0, $.jsx)(r, { children: "Delete query" }), /* @__PURE__ */ (0, $.jsxs)(m, { children: [
							"Delete “",
							n?.name,
							"”? Queries used by maps must be rebound first."
						] })] }),
						D ? /* @__PURE__ */ (0, $.jsx)("p", {
							role: "alert",
							className: "text-sm text-destructive",
							children: D
						}) : null,
						/* @__PURE__ */ (0, $.jsxs)(S, { children: [/* @__PURE__ */ (0, $.jsx)(j, {
							type: "button",
							variant: "outline",
							disabled: k || F,
							onClick: () => P(!1),
							children: "Cancel"
						}), /* @__PURE__ */ (0, $.jsx)(j, {
							type: "button",
							variant: "destructive",
							disabled: k || F,
							onClick: () => void G(),
							children: "Delete"
						})] })
					]
				})
			})
		]
	});
}
//#endregion
//#region src/components/database/DatabaseQueriesWorkspace.tsx
function Be({ initialMode: e = "data" }) {
	let { schemas: t, folders: n, queries: r, queriesEnabled: i, selectedQueryId: a, setSelectedQueryId: o, refreshQueries: s, creatingQuery: c, newQueryFolderId: l, cancelQueryCreation: u } = Pe(), [d, f] = (0, Q.useState)(e);
	(0, Q.useEffect)(() => f(e), [e]);
	let m = r.find((e) => e.id === a) ?? null, h = m?.input.take && Number.isInteger(m.input.take) ? Math.max(1, Math.min(250, m.input.take)) : 50, _ = m ? t.find((e) => Number(e.id) === m.schemaId) ?? null : null, v = JSON.stringify([
		i,
		c,
		l,
		a,
		ke(m),
		ye(_)
	]), [y, b] = (0, Q.useState)({
		key: v,
		page: 0
	}), x = y.key === v ? y.page : 0;
	(0, Q.useLayoutEffect)(() => {
		b((e) => e.key === v ? e : {
			key: v,
			page: 0
		});
	}, [v]);
	let [S, C] = (0, Q.useState)({
		key: v,
		rows: [],
		count: 0,
		selected: null,
		loading: !1,
		error: null
	}), { rows: w, count: T, selected: E, loading: O, error: k } = S.key === v ? S : {
		key: v,
		rows: [],
		count: 0,
		selected: null,
		loading: !1,
		error: null
	}, A = (0, Q.useMemo)(() => ({}), [
		v,
		d,
		x
	]), M = (0, Q.useRef)(null), P = (0, Q.useRef)(null), F = (0, Q.useRef)(0), I = (0, Q.useRef)(0);
	(0, Q.useLayoutEffect)(() => {
		M.current && M.current.selected !== E && I.current++, M.current = {
			owner: A,
			page: x,
			selected: E
		};
	}), (0, Q.useLayoutEffect)(() => () => {
		M.current = null, P.current?.abort(), F.current++, I.current++;
	}, [A]);
	let L = (e) => {
		C((t) => ({
			...t.key === v ? t : {
				key: v,
				rows: [],
				count: 0,
				selected: null,
				loading: !1,
				error: null
			},
			...e
		}));
	}, R = (e) => {
		b((t) => ({
			key: v,
			page: typeof e == "function" ? e(t.key === v ? t.page : 0) : e
		}));
	}, z = (e) => L({ selected: e }), te = (0, Q.useMemo)(() => _?.fields ?? [], [_]), B = Te(t, _);
	(0, Q.useEffect)(() => {
		c && f("settings");
	}, [c]), (0, Q.useEffect)(() => {
		let e = ++F.current;
		P.current?.abort();
		let t = new AbortController();
		P.current = t;
		let n = () => M.current?.owner === A && M.current.page === x && F.current === e;
		if (!i || !m || !_ || c || d !== "data") {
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
		}), ee(m.id, {
			skip: x * h,
			take: h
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
		c,
		d,
		x,
		A,
		i
	]);
	let [V, H] = (0, Q.useState)(0), [re, ie] = (0, Q.useState)(null), U = re?.owner === A ? re : null;
	(0, Q.useEffect)(() => {
		if (!_ || d !== "data" || c || !i) return;
		let e = new AbortController(), t = !0, n = (e, n) => {
			t && M.current?.owner === A && ie({
				owner: A,
				capabilities: e,
				error: n
			});
		};
		return n(null, null), D(_, {
			page: 1,
			perpage: 1,
			search: ""
		}, e.signal).then((e) => n(e.capabilities, null)).catch((e) => n(null, e instanceof Error ? e.message : String(e))), () => {
			t = !1, e.abort();
		};
	}, [A, V]);
	let [W, K] = (0, Q.useState)(null), q = W?.owner === A && W.selection === E ? W : null;
	(0, Q.useEffect)(() => {
		if (!E || !_ || d !== "data" || c || !i) return;
		let e = E, t = new AbortController(), n = !0, r = () => n && M.current?.owner === A && M.current.selected === e, a = (t, n, i) => {
			r() && K({
				owner: A,
				selection: e,
				row: t,
				loading: n,
				error: i
			});
		}, o = e.id;
		return typeof o != "string" && typeof o != "number" || o === "" || typeof o == "number" && !Number.isFinite(o) ? a(null, !1, "This result has no record id. Include id in the Query projection to edit it.") : (a(null, !0, null), G(_, o, t.signal).then((e) => a(e, !1, null)).catch((e) => a(null, !1, e instanceof Error ? e.message : String(e)))), () => {
			n = !1, t.abort();
		};
	}, [
		A,
		E,
		V
	]);
	let ae = async (e) => {
		let t = ++I.current, n = () => M.current?.owner === A && I.current === t;
		try {
			let t = await g(e);
			if (!n()) return;
			await s(n, () => {
				n() && (o(t.id), R(0), u(), f("data"));
			});
		} catch (e) {
			if (n()) throw e;
		}
	}, J = async (e) => {
		let t = ++I.current, n = () => M.current?.owner === A && I.current === t;
		try {
			if (await N(e), !n()) return;
			await s(n, (e) => {
				n() && (o(e[0]?.id ?? null), R(0), f("data"));
			});
		} catch (e) {
			if (n()) throw e;
		}
	}, [Y, oe] = (0, Q.useState)(null), X = Le(A, _, !!U?.capabilities?.canEdit && !O && !!q && !q.loading && Y !== A, q?.row ?? null, async (e, t) => {
		if (!m) return;
		L({ rows: w.map((n) => n === e ? {
			...n,
			...t
		} : n) });
		let n = ++F.current, r = await ee(m.id, {
			skip: x * h,
			take: h
		});
		M.current?.owner !== A || F.current !== n || L({
			rows: r.rows,
			count: r.count
		});
	});
	return i ? /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "flex min-h-0 min-w-0 flex-1 flex-col overflow-hidden bg-background",
		children: [
			/* @__PURE__ */ (0, $.jsxs)("header", {
				"data-slot": "database-toolbar",
				className: "grid h-10 shrink-0 grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)] items-center gap-2 border-b border-border px-2",
				children: [/* @__PURE__ */ (0, $.jsx)("div", {
					className: "min-w-0 justify-self-start",
					children: m && !c ? /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex rounded-md border p-0.5",
						role: "tablist",
						"aria-label": "Query view",
						children: ["data", "settings"].map((e) => /* @__PURE__ */ (0, $.jsx)("button", {
							type: "button",
							role: "tab",
							"aria-selected": d === e,
							onClick: () => f(e),
							className: ne("rounded px-2 py-0.5 text-xs capitalize", d === e ? "bg-accent font-medium" : "text-muted-foreground"),
							children: e === "data" ? "Data" : "Settings"
						}, e))
					}) : null
				}), /* @__PURE__ */ (0, $.jsxs)("div", {
					"data-slot": "database-title",
					className: "flex min-w-0 items-center justify-center gap-1.5 overflow-hidden text-xs",
					children: [!c && m ? /* @__PURE__ */ (0, $.jsx)("span", {
						className: "shrink-0 text-muted-foreground",
						children: "Query"
					}) : null, /* @__PURE__ */ (0, $.jsx)("span", {
						className: "truncate font-medium",
						children: c ? "New query" : m?.name ?? "Queries"
					})]
				})]
			}),
			X.error && /* @__PURE__ */ (0, $.jsx)("p", {
				role: "alert",
				className: "px-3 py-2 text-sm text-destructive",
				children: X.error
			}),
			k ? /* @__PURE__ */ (0, $.jsx)("div", {
				role: "alert",
				className: "shrink-0 border-b border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive",
				children: k
			}) : null,
			c || m && d === "settings" ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-h-0 flex-1 overflow-auto",
				children: /* @__PURE__ */ (0, $.jsx)(ze, {
					schemas: t,
					folders: n,
					query: c ? null : m,
					initialFolderId: l,
					onSave: ae,
					onDelete: J,
					onCancel: () => {
						u(), f("data");
					}
				}, c ? `new-${l}` : m?.id)
			}) : m ? _ ? /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid min-h-0 min-w-0 flex-1 grid-cols-2 overflow-hidden",
				children: [/* @__PURE__ */ (0, $.jsx)("section", {
					className: "min-h-0 min-w-0 overflow-hidden border-r border-border",
					children: /* @__PURE__ */ (0, $.jsx)(we, {
						variant: "pane",
						paginationState: {
							pageIndex: x,
							pageSize: h,
							count: T,
							onPageChange: R,
							loading: O
						},
						schema: _,
						rows: w,
						loading: O,
						readOnly: !0,
						selectedRow: E,
						onStatusChange: X.change,
						statusPending: X.pending,
						onRowClick: X.pending ? void 0 : z
					})
				}), /* @__PURE__ */ (0, $.jsxs)("section", {
					className: "flex min-h-0 min-w-0 flex-col overflow-hidden bg-muted",
					children: [/* @__PURE__ */ (0, $.jsx)("header", {
						className: "flex h-10 shrink-0 items-center border-b border-border bg-background px-3",
						children: /* @__PURE__ */ (0, $.jsx)("span", {
							className: "text-sm font-medium",
							children: E?.id == null ? "Row editor" : `Edit row #${E.id}`
						})
					}), /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-h-0 flex-1 flex-col overflow-hidden",
						children: E && U?.error ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "alert",
							className: "overflow-auto p-3 space-y-2 text-sm",
							children: [/* @__PURE__ */ (0, $.jsx)("p", { children: U.error }), /* @__PURE__ */ (0, $.jsx)(j, {
								variant: "outline",
								onClick: () => H((e) => e + 1),
								children: "Retry source permissions"
							})]
						}) : E && q?.row && U?.capabilities ? /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [U.capabilities.canEdit ? null : /* @__PURE__ */ (0, $.jsx)("p", {
							role: "status",
							className: "shrink-0 p-3 text-sm text-muted-foreground",
							children: U.capabilities.reason ?? "This Collection is read-only."
						}), /* @__PURE__ */ (0, $.jsx)(Z, {
							variant: "pane",
							schema: {
								fields: te,
								zodSettings: _.zodSettings ?? null
							},
							value: q.row,
							mode: "edit",
							controlContext: B,
							savedStatus: X.saved,
							disabled: X.pending || !U.capabilities.canEdit,
							onSubmit: U.capabilities.canEdit ? async (e) => {
								if (!_ || !m || !q?.row) return;
								if (!U?.capabilities?.canEdit) throw Error(U?.capabilities?.reason ?? "Collection editing is unavailable.");
								if (String(e.id) !== String(q.row.id)) throw Error("The edited record id does not match the selected source row.");
								let t = ++I.current, n = E, r = () => M.current?.owner === A && M.current.page === x && M.current.selected === n && I.current === t;
								L({ error: null }), oe(A);
								try {
									if (await p(_, e), !r()) return;
									let t = ++F.current;
									P.current?.abort();
									let n = new AbortController();
									P.current = n;
									let i = await ee(m.id, {
										skip: x * h,
										take: h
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
									throw _e(e) || L({ error: e instanceof Error ? e.message : String(e) }), e;
								} finally {
									oe((e) => e === A ? null : e);
								}
							} : void 0
						}, `${v}:${String(E.id ?? "")}`)] }) : E ? q?.error ? /* @__PURE__ */ (0, $.jsxs)("div", {
							role: "alert",
							className: "overflow-auto p-3 space-y-2 text-sm",
							children: [/* @__PURE__ */ (0, $.jsx)("p", { children: q.error }), /* @__PURE__ */ (0, $.jsx)(j, {
								variant: "outline",
								onClick: () => H((e) => e + 1),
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
function Ve({ schemas: e, onClose: t, onCreated: n }) {
	let [i, a] = (0, Q.useState)(!1), s = L("data_source_posts"), [c, l] = (0, Q.useState)({
		type: "object",
		title: "",
		objectNameSingular: "item",
		objectNamePlural: "",
		postType: "",
		markerSupport: !0,
		regionSupport: !1
	}), [u, f] = (0, Q.useState)([]), [p, h] = (0, Q.useState)(!1), [g, _] = (0, Q.useState)(null), [v, y] = (0, Q.useState)(0), [x, C] = (0, Q.useState)(!1), [w, T] = (0, Q.useState)(null), [E, D] = (0, Q.useState)(null), O = (0, Q.useRef)(null), k = (0, Q.useRef)(!1);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return O.current = e, () => {
			O.current === e && (O.current = null);
		};
	}, []), (0, Q.useEffect)(() => {
		if (c.type !== "post" || !s) return;
		let e = new AbortController(), t = !0;
		return h(!0), _(null), o(e.signal).then((e) => {
			t && f(e);
		}).catch((e) => {
			t && _(e instanceof Error ? e.message : String(e));
		}).finally(() => {
			t && h(!1);
		}), () => {
			t = !1, e.abort();
		};
	}, [c.type, v]);
	let A = new Set(e.filter((e) => e.type === "post").map((e) => e.postType)), N = c.type === "post" && (p || !!g || !u.includes(c.postType ?? "") || A.has(c.postType)), P = x || !!E, F = (e) => {
		P || (l((t) => ({
			...t,
			...e
		})), T(null));
	}, I = async () => {
		if (c.type === "post" && !s) {
			a(!0);
			return;
		}
		let e = O.current;
		if (!e || k.current) return;
		if (!E) {
			if (!c.title.trim() || !c.objectNameSingular.trim() || !c.objectNamePlural.trim()) {
				T("Enter a title, singular name and plural name.");
				return;
			}
			if (N) {
				T("Choose an available WordPress post type.");
				return;
			}
			if (c.type === "post" && !c.markerSupport && !c.regionSupport) {
				T("Enable Marker support and/or Region support.");
				return;
			}
		}
		k.current = !0;
		let r = () => O.current === e;
		C(!0), T(null);
		try {
			let e = E ?? await re({ ...c });
			if (!r()) return;
			D(e), await n(e, r), r() && t();
		} catch (e) {
			r() && T(e instanceof Error ? e.message : String(e));
		} finally {
			k.current = !1, r() && C(!1);
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)($.Fragment, { children: [/* @__PURE__ */ (0, $.jsx)(ce, {
		feature: "data_source_posts",
		open: i,
		onOpenChange: a
	}), /* @__PURE__ */ (0, $.jsx)(b, {
		open: !0,
		onOpenChange: (e) => {
			!e && !x && t();
		},
		children: /* @__PURE__ */ (0, $.jsxs)(d, {
			className: "max-h-[85vh] overflow-y-auto text-xs",
			showCloseButton: !x,
			children: [/* @__PURE__ */ (0, $.jsxs)(J, { children: [/* @__PURE__ */ (0, $.jsx)(r, { children: "New Collection" }), /* @__PURE__ */ (0, $.jsx)(m, { children: "Create a Collection or connect an existing WordPress post type." })] }), /* @__PURE__ */ (0, $.jsxs)("form", {
				className: "grid gap-4",
				onSubmit: (e) => {
					e.preventDefault(), I();
				},
				children: [
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, $.jsx)(X, {
							htmlFor: "new-collection-type",
							children: "Type"
						}), /* @__PURE__ */ (0, $.jsx)(ue, {
							id: "new-collection-type",
							value: c.type,
							disabled: P,
							onValueChange: (e) => {
								e === "post" && !s ? a(!0) : F({ type: e });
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
						children: [/* @__PURE__ */ (0, $.jsx)(X, {
							htmlFor: "new-collection-title",
							children: "Title"
						}), /* @__PURE__ */ (0, $.jsx)(M, {
							id: "new-collection-title",
							value: c.title,
							disabled: P,
							onChange: (e) => F({ title: e.target.value }),
							placeholder: "Sales representatives"
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(X, {
								htmlFor: "new-collection-singular",
								children: "Singular name"
							}), /* @__PURE__ */ (0, $.jsx)(M, {
								id: "new-collection-singular",
								value: c.objectNameSingular,
								disabled: P,
								onChange: (e) => F({ objectNameSingular: e.target.value }),
								placeholder: "sales_rep"
							})]
						}), /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(X, {
								htmlFor: "new-collection-plural",
								children: "Plural name"
							}), /* @__PURE__ */ (0, $.jsx)(M, {
								id: "new-collection-plural",
								value: c.objectNamePlural,
								disabled: P,
								onChange: (e) => F({ objectNamePlural: e.target.value }),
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
							/* @__PURE__ */ (0, $.jsx)(X, {
								htmlFor: "new-collection-post-type",
								children: "Post type"
							}),
							/* @__PURE__ */ (0, $.jsx)(ue, {
								id: "new-collection-post-type",
								value: c.postType ?? "",
								onValueChange: (e) => F({ postType: e }),
								disabled: P || p || !!g,
								placeholder: p ? "Loading post types…" : "Choose post type",
								options: u.map((e) => ({
									value: e,
									label: A.has(e) ? `${e} (already connected)` : e,
									disabled: A.has(e)
								}))
							}),
							g ? /* @__PURE__ */ (0, $.jsxs)("div", { children: [/* @__PURE__ */ (0, $.jsx)("p", {
								role: "alert",
								className: "text-destructive",
								children: g
							}), /* @__PURE__ */ (0, $.jsx)(j, {
								type: "button",
								size: "xs",
								variant: "outline",
								disabled: P,
								onClick: () => y((e) => e + 1),
								children: "Retry post types"
							})] }) : null
						]
					}), /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-3",
						children: [/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(Y, {
								id: "new-collection-marker",
								checked: !!c.markerSupport,
								disabled: P,
								onCheckedChange: (e) => F({ markerSupport: e === !0 })
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "grid gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(X, {
									htmlFor: "new-collection-marker",
									children: "Marker support"
								}), /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-muted-foreground",
									children: "Set a map location on the WordPress edit screen."
								})]
							})]
						}), /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "flex items-start gap-2",
							children: [/* @__PURE__ */ (0, $.jsx)(Y, {
								id: "new-collection-regions",
								checked: !!c.regionSupport,
								disabled: P,
								onCheckedChange: (e) => F({ regionSupport: e === !0 })
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "grid gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(X, {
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
					/* @__PURE__ */ (0, $.jsxs)(S, { children: [/* @__PURE__ */ (0, $.jsx)(j, {
						type: "button",
						size: "sm",
						variant: "outline",
						disabled: x,
						onClick: t,
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsx)(j, {
						type: "submit",
						size: "sm",
						disabled: x || !E && N,
						children: x ? "Saving…" : E ? "Reload catalog" : "Create"
					})] })
				]
			})]
		})
	})] });
}
//#endregion
//#region src/components/database/DatabaseSecondarySidebar.tsx
function He({ selectedSchemaId: e, onSelectSchema: t, onSelectQuery: i, onOpenSchemaTab: a, onOpenQueryTab: o, onSectionChange: s, onCatalogReady: p, onQueryCatalogReady: h }) {
	let { section: g, setSection: _, schemas: y, schemasLoaded: x, loading: C, error: w, refreshSchemas: D, folders: O, queries: k, loadingQueries: A, queriesLoaded: N, queryError: F, refreshQueries: I, selectedQueryId: L, setSelectedQueryId: R, startQuery: ee, queriesEnabled: B } = Pe(), [re, ie] = (0, Q.useState)(""), [U, W] = (0, Q.useState)(!1), [G, K] = (0, Q.useState)(""), [q, ae] = (0, Q.useState)(/* @__PURE__ */ new Set()), [Y, oe] = (0, Q.useState)(null), [se, ce] = (0, Q.useState)(""), [le, ue] = (0, Q.useState)(null), [de, fe] = (0, Q.useState)(!1), [pe, me] = (0, Q.useState)(!1), ge = (0, Q.useRef)(null), _e = (0, Q.useRef)(null), ve = (0, Q.useRef)([]);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return ge.current = e, () => {
			ge.current === e && (ge.current = null);
		};
	}, []), (0, Q.useEffect)(() => {
		x && !C && !w && p?.(y, k);
	}, [
		x,
		C,
		w,
		p,
		k,
		y
	]), (0, Q.useEffect)(() => {
		N && !A && !F && h?.(k);
	}, [
		N,
		A,
		F,
		k,
		h
	]);
	let ye = k.find((e) => e.id === L)?.folderId;
	(0, Q.useEffect)(() => {
		ye != null && ae((e) => new Set(e).add(ye));
	}, [ye, L]);
	let be = g === "collections" ? re : G, Z = be.trim().toLowerCase(), xe = (0, Q.useMemo)(() => Z ? y.filter((e) => v(e).toLowerCase().includes(Z) || e.name.toLowerCase().includes(Z)) : y, [y, Z]), Se = (0, Q.useMemo)(() => k.filter((e) => !Z || e.name.toLowerCase().includes(Z)), [k, Z]), Ce = O.map((e) => ({
		folder: e,
		items: (Z && e.title.toLowerCase().includes(Z) ? k : Se).filter((t) => t.folderId === e.id)
	})).filter(({ folder: e, items: t }) => !Z || e.title.toLowerCase().includes(Z) || t.length > 0), we = (Z && "unfiled".includes(Z) ? k : Se).filter((e) => e.folderId === null || !O.some((t) => t.id === e.folderId)), Te = (e) => {
		W(!1), _(e), s?.(e);
	}, Ee = (e) => {
		R(e.id), W(!1), _("queries"), i ? i(e) : s?.("queries");
	}, De = (e) => {
		ee(e), s?.("queries");
	}, Oe = (e) => ae((t) => {
		let n = new Set(t);
		return n.has(e) ? n.delete(e) : n.add(e), n;
	}), ke = (e) => {
		_e.current || (oe(e), ce(e.type === "create" ? "" : e.folder.title), ue(null), me(!1));
	}, Ne = async () => {
		let e = ge.current;
		if (!e || !Y || _e.current) return;
		let t = Y, n = se.trim(), r = {}, i = () => ge.current === e && _e.current === r;
		_e.current = r;
		try {
			if (!pe && t.type !== "delete" && !n) throw Error("Enter a folder title.");
			if (fe(!0), ue(null), !pe) {
				if (t.type === "create" ? await z(n) : t.type === "rename" ? await P(t.folder.id, n) : await V(t.folder.id), !i()) return;
				me(!0);
			}
			if (await I(i), !i()) return;
			oe(null), me(!1), ue(null);
		} catch (e) {
			i() && ue(e instanceof Error ? e.message : String(e));
		} finally {
			i() && (_e.current = null, fe(!1));
		}
	}, Fe = (e) => /* @__PURE__ */ (0, $.jsxs)("div", {
		className: ne("group/database-resource relative rounded-md hover:bg-accent", L === e.id && "bg-accent font-medium"),
		children: [/* @__PURE__ */ (0, $.jsxs)("button", {
			type: "button",
			onClick: () => Ee(e),
			className: ne("flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-1.5 pr-8 text-left text-sm", L === e.id && "bg-accent font-medium"),
			title: e.name,
			"data-query-id": e.id,
			"aria-current": L === e.id ? "true" : void 0,
			children: [/* @__PURE__ */ (0, $.jsx)(je, { className: "size-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, $.jsx)("span", {
				className: "truncate font-mono text-xs",
				children: e.name
			})]
		}), o ? /* @__PURE__ */ (0, $.jsxs)(u, { children: [/* @__PURE__ */ (0, $.jsx)(c, {
			asChild: !0,
			children: /* @__PURE__ */ (0, $.jsx)(j, {
				type: "button",
				variant: "ghost",
				size: "icon-xs",
				className: "absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground opacity-0 hover:text-foreground group-hover/database-resource:opacity-100 group-focus-within/database-resource:opacity-100",
				"aria-label": `Open query ${e.name} in new tab`,
				onClick: (t) => {
					t.stopPropagation(), o(e);
				},
				children: /* @__PURE__ */ (0, $.jsx)(Me, { className: "size-3.5" })
			})
		}), /* @__PURE__ */ (0, $.jsx)(T, { children: "Open in new MapSVG tab" })] }) : null]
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
						tabIndex: g === e ? 0 : -1,
						onKeyDown: (e) => {
							let n = e.key === "Home" ? 0 : e.key === "End" ? 1 : e.key === "ArrowRight" || e.key === "ArrowLeft" ? 1 - t : null;
							n !== null && (e.preventDefault(), Te(n === 0 ? "collections" : "queries"), ve.current[n]?.focus());
						},
						"aria-selected": g === e,
						onClick: () => Te(e),
						className: ne("flex-1 rounded-md px-2 py-1.5 text-xs font-medium hover:bg-accent", g === e ? "bg-accent text-foreground" : "text-muted-foreground"),
						children: e === "collections" ? "Collections" : "Queries"
					}, e))
				}),
				/* @__PURE__ */ (0, $.jsx)("div", {
					"data-slot": "database-search-toolbar",
					className: "flex h-10 shrink-0 items-center border-b border-border px-2",
					children: /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "relative w-full min-w-0",
						children: [/* @__PURE__ */ (0, $.jsx)(H, { className: "pointer-events-none absolute left-2.5 top-1/2 size-3.5 -translate-y-1/2 text-muted-foreground" }), /* @__PURE__ */ (0, $.jsx)(M, {
							value: be,
							onChange: (e) => g === "collections" ? ie(e.target.value) : K(e.target.value),
							"aria-label": g === "collections" ? "Search collections" : "Search queries",
							placeholder: g === "collections" ? void 0 : "Search queries…",
							className: "h-7! pl-8! text-xs!"
						})]
					})
				}),
				g === "collections" && n().user?.isAdmin ? /* @__PURE__ */ (0, $.jsx)("div", {
					className: "border-b border-border p-2",
					children: /* @__PURE__ */ (0, $.jsxs)(j, {
						type: "button",
						variant: "outline",
						size: "xs",
						className: "w-full",
						onClick: () => W(!0),
						children: [/* @__PURE__ */ (0, $.jsx)(f, {}), " New"]
					})
				}) : null,
				g === "queries" && B ? /* @__PURE__ */ (0, $.jsxs)("div", {
					className: "flex gap-1 border-b border-border p-2",
					children: [/* @__PURE__ */ (0, $.jsxs)(j, {
						type: "button",
						variant: "outline",
						size: "xs",
						className: "flex-1",
						onClick: () => ke({ type: "create" }),
						children: [/* @__PURE__ */ (0, $.jsx)(f, {}), "Folder"]
					}), /* @__PURE__ */ (0, $.jsxs)(j, {
						type: "button",
						variant: "outline",
						size: "xs",
						className: "flex-1",
						onClick: () => De(null),
						children: [/* @__PURE__ */ (0, $.jsx)(f, {}), "Query"]
					})]
				}) : null,
				/* @__PURE__ */ (0, $.jsx)("nav", {
					className: ne("min-h-0 flex-1 overflow-y-auto", g === "collections" ? "p-1.5" : "p-2"),
					"aria-label": g === "collections" ? "Database tables" : "Database queries",
					children: g === "collections" ? C ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "px-2 py-2 text-xs text-muted-foreground",
						children: "Loading…"
					}) : w ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "px-2 py-2 text-xs",
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							role: "alert",
							className: "text-destructive",
							children: w
						}), /* @__PURE__ */ (0, $.jsx)(j, {
							size: "xs",
							variant: "outline",
							onClick: () => void D().catch(() => {}),
							children: "Retry collections"
						})]
					}) : xe.length === 0 ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "px-2 py-2 text-xs text-muted-foreground",
						children: "No tables."
					}) : /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex flex-col gap-0.5",
						children: xe.map((n) => {
							let r = String(n.id), i = v(n);
							return /* @__PURE__ */ (0, $.jsxs)("div", {
								className: ne("group/database-resource relative rounded-md hover:bg-accent", e === r && "bg-accent font-medium"),
								children: [/* @__PURE__ */ (0, $.jsxs)("button", {
									type: "button",
									onClick: () => {
										_("collections"), t(n);
									},
									className: ne("flex w-full min-w-0 items-center gap-1.5 rounded-md px-1.5 py-1 pr-8 text-left text-xs", e === r && "bg-accent font-medium"),
									title: n.name,
									"data-schema-id": r,
									"aria-current": e === r ? "true" : void 0,
									children: [/* @__PURE__ */ (0, $.jsx)(he, { className: "size-3.5 shrink-0 text-muted-foreground" }), /* @__PURE__ */ (0, $.jsxs)("span", {
										className: "min-w-0 flex-1",
										children: [/* @__PURE__ */ (0, $.jsx)("span", {
											className: "block truncate",
											children: i
										}), i === n.name ? null : /* @__PURE__ */ (0, $.jsx)("span", {
											className: "block truncate font-mono text-[10px] text-muted-foreground",
											children: n.name
										})]
									})]
								}), a ? /* @__PURE__ */ (0, $.jsxs)(u, { children: [/* @__PURE__ */ (0, $.jsx)(c, {
									asChild: !0,
									children: /* @__PURE__ */ (0, $.jsx)(j, {
										type: "button",
										variant: "ghost",
										size: "icon-xs",
										className: "absolute right-1 top-1/2 -translate-y-1/2 text-muted-foreground opacity-0 hover:text-foreground group-hover/database-resource:opacity-100 group-focus-within/database-resource:opacity-100",
										"aria-label": `Open collection ${i} in new tab`,
										onClick: (e) => {
											e.stopPropagation(), a(n);
										},
										children: /* @__PURE__ */ (0, $.jsx)(Me, { className: "size-3.5" })
									})
								}), /* @__PURE__ */ (0, $.jsx)(T, { children: "Open in new MapSVG tab" })] }) : null]
							}, r);
						})
					}) : B ? A ? /* @__PURE__ */ (0, $.jsx)("p", {
						className: "px-2 py-2 text-xs text-muted-foreground",
						children: "Loading…"
					}) : F ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "px-2 py-2 text-xs",
						children: [/* @__PURE__ */ (0, $.jsx)("p", {
							role: "alert",
							className: "text-destructive",
							children: F
						}), /* @__PURE__ */ (0, $.jsx)(j, {
							size: "xs",
							variant: "outline",
							onClick: () => void I().catch(() => {}),
							children: "Retry queries"
						})]
					}) : /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "flex flex-col gap-1",
						children: [
							Ce.map(({ folder: e, items: t }) => {
								let n = Z ? !0 : q.has(e.id);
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
													/* @__PURE__ */ (0, $.jsx)(Ae, { className: ne("size-3.5 shrink-0 text-muted-foreground", n && "rotate-90") }),
													/* @__PURE__ */ (0, $.jsx)(te, { className: "size-3.5 shrink-0 text-muted-foreground" }),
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
												children: /* @__PURE__ */ (0, $.jsx)(f, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, $.jsx)("button", {
												type: "button",
												className: "hidden p-1 text-muted-foreground hover:text-foreground group-hover:block group-focus-within:block focus:block",
												"aria-label": `Rename ${e.title}`,
												onClick: () => ke({
													type: "rename",
													folder: e
												}),
												children: /* @__PURE__ */ (0, $.jsx)(E, { className: "size-3.5" })
											}),
											/* @__PURE__ */ (0, $.jsx)("button", {
												type: "button",
												className: "hidden p-1 text-muted-foreground hover:text-destructive group-hover:block group-focus-within:block focus:block",
												"aria-label": `Delete ${e.title}`,
												onClick: () => ke({
													type: "delete",
													folder: e
												}),
												children: /* @__PURE__ */ (0, $.jsx)(l, { className: "size-3.5" })
											})
										]
									}), n ? /* @__PURE__ */ (0, $.jsx)("div", {
										className: "ml-3 border-l pl-2",
										children: t.length ? t.map(Fe) : /* @__PURE__ */ (0, $.jsx)("p", {
											className: "px-2 py-1 text-xs text-muted-foreground",
											children: "Empty folder"
										})
									}) : null]
								}, e.id);
							}),
							we.length > 0 ? /* @__PURE__ */ (0, $.jsxs)("div", { children: [/* @__PURE__ */ (0, $.jsx)("div", {
								className: "px-2 py-1 text-xs font-medium uppercase tracking-wide text-muted-foreground",
								children: "Unfiled"
							}), we.map(Fe)] }) : null,
							Z && Ce.length === 0 && we.length === 0 ? /* @__PURE__ */ (0, $.jsx)("p", {
								className: "px-2 py-2 text-xs text-muted-foreground",
								children: "No matching queries or folders."
							}) : null,
							!Z && k.length === 0 && O.length === 0 ? /* @__PURE__ */ (0, $.jsx)("p", {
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
		U && g === "collections" ? /* @__PURE__ */ (0, $.jsx)(Ve, {
			schemas: y,
			onClose: () => W(!1),
			onCreated: async (e, n) => {
				let r = await D(n);
				if (!n()) return;
				let i = r.find((t) => String(t.id) === String(e.id));
				if (!i) throw Error("The created Collection is not in the catalog. Reload the catalog to continue.");
				ie(""), t(i);
			}
		}) : null,
		/* @__PURE__ */ (0, $.jsx)(b, {
			open: Y !== null,
			onOpenChange: (e) => {
				!e && !_e.current && oe(null);
			},
			children: /* @__PURE__ */ (0, $.jsxs)(d, {
				className: "sm:max-w-md",
				children: [
					/* @__PURE__ */ (0, $.jsxs)(J, { children: [/* @__PURE__ */ (0, $.jsx)(r, { children: Y?.type === "create" ? "New folder" : Y?.type === "rename" ? "Rename folder" : "Delete folder" }), Y?.type === "delete" ? /* @__PURE__ */ (0, $.jsxs)(m, { children: [
						"Queries in “",
						Y.folder.title,
						"” will move to Unfiled."
					] }) : null] }),
					Y && Y.type !== "delete" ? /* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-2",
						children: [/* @__PURE__ */ (0, $.jsx)(X, {
							htmlFor: "global-query-folder-title",
							children: "Folder title"
						}), /* @__PURE__ */ (0, $.jsx)(M, {
							id: "global-query-folder-title",
							autoFocus: !0,
							disabled: de || pe,
							value: se,
							onChange: (e) => {
								ce(e.target.value), ue(null);
							},
							onKeyDown: (e) => {
								e.key === "Enter" && (e.preventDefault(), Ne());
							}
						})]
					}) : null,
					le ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "alert",
						className: "text-sm text-destructive",
						children: le
					}) : null,
					/* @__PURE__ */ (0, $.jsxs)(S, { children: [/* @__PURE__ */ (0, $.jsx)(j, {
						type: "button",
						variant: "outline",
						disabled: de,
						onClick: () => oe(null),
						children: "Cancel"
					}), /* @__PURE__ */ (0, $.jsx)(j, {
						type: "button",
						variant: Y?.type === "delete" ? "destructive" : "default",
						disabled: de,
						onClick: () => void Ne(),
						children: pe ? "Reload catalog" : Y?.type === "create" ? "Create" : Y?.type === "rename" ? "Save" : "Delete"
					})] })
				]
			})
		})
	] });
}
//#endregion
//#region src/components/database/import/DatabaseCsvImport.tsx
function Ue(e) {
	let t = window.MapSVG?.extensions?.get("admin.panel", "database-import");
	return t ? /* @__PURE__ */ (0, $.jsx)(t.Panel, { ...e }) : null;
}
//#endregion
//#region src/components/database/CollectionSettings.tsx
var We = (e, t) => e == null ? t : e === !0 || e === 1 || [
	"true",
	"1",
	"yes",
	"on"
].includes(String(e).toLowerCase());
function Ge({ schema: e, refreshCatalog: r }) {
	let [i, o] = (0, Q.useState)(() => ({
		title: e.title ?? "",
		objectNameSingular: e.objectNameSingular ?? "",
		objectNamePlural: e.objectNamePlural ?? "",
		markerSupport: We(e.markerSupport, !0),
		regionSupport: We(e.regionSupport, !1)
	})), [c, l] = (0, Q.useState)(null), [u, d] = (0, Q.useState)(!1), [f, p] = (0, Q.useState)(null), [m, g] = (0, Q.useState)(null), y = (0, Q.useRef)(null), b = (0, Q.useRef)(!1);
	(0, Q.useLayoutEffect)(() => {
		let e = {};
		return y.current = e, () => {
			y.current === e && (y.current = null);
		};
	}, []);
	let S = n().user?.isAdmin === !0, C = e.type !== "api", T = e.type !== "region" && !e.bindings?.svg, E = !S || u || !!f, D = (e) => {
		E || (o((t) => ({
			...t,
			...e
		})), g(null));
	}, O = async (t) => {
		let n = y.current;
		if (!n || b.current || !S) return;
		let a = f ?? t;
		if (!f) {
			if (a === "clear" && !C || a === "delete" && !T) return;
			if (a === "save") {
				if (!i.title.trim() || !i.objectNameSingular.trim() || !i.objectNamePlural.trim()) {
					g("Enter a title, singular name and plural name.");
					return;
				}
				if (e.type === "post" && !i.markerSupport && !i.regionSupport) {
					g("Enable Marker support and/or Region support.");
					return;
				}
			}
		}
		b.current = !0;
		let o = () => y.current === n;
		d(!0), g(null);
		try {
			if (!f) {
				if (a === "save" ? await x(e, { ...i }) : a === "clear" ? await B(e) : await ie(e), !o()) return;
				if (window.dispatchEvent(new CustomEvent("mapsvg:repository-mutation", { detail: {
					schema: e.name,
					action: a === "clear" ? "cleared" : a === "delete" ? "deleted" : "updated"
				} })), W.success(a === "save" ? "Collection settings saved." : a === "clear" ? "Table cleared." : "Collection deleted."), a === "clear") {
					l(null);
					return;
				}
				p(a);
			}
			if (await r(o), !o()) return;
			p(null), l(null);
		} catch (e) {
			o() && g(e instanceof Error ? e.message : String(e));
		} finally {
			b.current = !1, o() && d(!1);
		}
	};
	return /* @__PURE__ */ (0, $.jsxs)("div", {
		className: "min-h-0 flex-1 overflow-y-auto p-4",
		children: [/* @__PURE__ */ (0, $.jsxs)("div", {
			className: "mx-auto grid w-full max-w-xl gap-6 text-xs",
			children: [/* @__PURE__ */ (0, $.jsxs)("form", {
				className: "grid gap-4",
				onSubmit: (e) => {
					e.preventDefault(), O("save");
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
					S ? null : /* @__PURE__ */ (0, $.jsx)("p", {
						className: "text-muted-foreground",
						children: "Only administrators can change Collection settings."
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid gap-1.5",
						children: [/* @__PURE__ */ (0, $.jsx)(X, {
							htmlFor: "collection-settings-title",
							children: "Title"
						}), /* @__PURE__ */ (0, $.jsx)(M, {
							id: "collection-settings-title",
							value: i.title,
							disabled: E,
							onChange: (e) => D({ title: e.target.value })
						})]
					}),
					/* @__PURE__ */ (0, $.jsxs)("div", {
						className: "grid grid-cols-2 gap-3",
						children: [/* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(X, {
								htmlFor: "collection-settings-singular",
								children: "Singular name"
							}), /* @__PURE__ */ (0, $.jsx)(M, {
								id: "collection-settings-singular",
								value: i.objectNameSingular,
								disabled: E,
								onChange: (e) => D({ objectNameSingular: e.target.value })
							})]
						}), /* @__PURE__ */ (0, $.jsxs)("div", {
							className: "grid gap-1.5",
							children: [/* @__PURE__ */ (0, $.jsx)(X, {
								htmlFor: "collection-settings-plural",
								children: "Plural name"
							}), /* @__PURE__ */ (0, $.jsx)(M, {
								id: "collection-settings-plural",
								value: i.objectNamePlural,
								disabled: E,
								onChange: (e) => D({ objectNamePlural: e.target.value })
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
							children: [/* @__PURE__ */ (0, $.jsx)(Y, {
								id: "collection-settings-marker",
								checked: !!i.markerSupport,
								disabled: E,
								onCheckedChange: (e) => D({ markerSupport: e === !0 })
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "grid gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(X, {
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
							children: [/* @__PURE__ */ (0, $.jsx)(Y, {
								id: "collection-settings-region",
								checked: !!i.regionSupport,
								disabled: E,
								onCheckedChange: (e) => D({ regionSupport: e === !0 })
							}), /* @__PURE__ */ (0, $.jsxs)("div", {
								className: "grid gap-1",
								children: [/* @__PURE__ */ (0, $.jsx)(X, {
									htmlFor: "collection-settings-region",
									children: "Region support"
								}), /* @__PURE__ */ (0, $.jsx)("p", {
									className: "text-muted-foreground",
									children: "Link posts to map regions from the WordPress edit screen."
								})]
							})]
						})
					] }) : null,
					m && !c ? /* @__PURE__ */ (0, $.jsx)("p", {
						role: "alert",
						className: "text-destructive",
						children: m
					}) : null,
					/* @__PURE__ */ (0, $.jsx)("div", { children: /* @__PURE__ */ (0, $.jsx)(j, {
						type: "submit",
						size: "sm",
						disabled: !S || u,
						children: u ? "Saving…" : f ? "Reload catalog" : "Save changes"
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
							C ? null : /* @__PURE__ */ (0, $.jsx)("p", {
								className: "mt-1 text-muted-foreground",
								children: "API sources do not have a local table to clear."
							})
						] }), /* @__PURE__ */ (0, $.jsx)(j, {
							type: "button",
							size: "sm",
							variant: "outline",
							className: "shrink-0 text-destructive hover:text-destructive",
							disabled: E || !C,
							onClick: () => {
								g(null), l("clear");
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
							T ? null : /* @__PURE__ */ (0, $.jsx)("p", {
								className: "mt-1 text-muted-foreground",
								children: "SVG-bound region Collections cannot be deleted."
							})
						] }), /* @__PURE__ */ (0, $.jsx)(j, {
							type: "button",
							size: "sm",
							variant: "destructive",
							className: "shrink-0",
							disabled: E || !T,
							onClick: () => {
								g(null), l("delete");
							},
							children: "Delete table"
						})]
					})
				]
			})]
		}), /* @__PURE__ */ (0, $.jsx)(w, {
			open: c !== null,
			onOpenChange: (e) => {
				!e && !u && l(null);
			},
			children: /* @__PURE__ */ (0, $.jsxs)(_, { children: [
				/* @__PURE__ */ (0, $.jsxs)(F, { children: [/* @__PURE__ */ (0, $.jsx)(h, { children: c === "clear" ? "Clear table?" : "Delete table?" }), /* @__PURE__ */ (0, $.jsxs)(R, { children: [
					c === "clear" ? `Delete every record in “${v(e)}”? Its fields and settings will remain.` : `Delete “${v(e)}”, its fields and all records? Queries using this Collection must be rebound first.`,
					e.type === "post" ? " WordPress posts and their metadata will remain." : null,
					e.type === "post" && c === "clear" ? " Saving a post again may recreate its MapSVG record." : null,
					e.type === "api" ? " External API data will remain." : null,
					" This action cannot be undone."
				] })] }),
				m ? /* @__PURE__ */ (0, $.jsx)("p", {
					role: "alert",
					className: "text-xs text-destructive",
					children: m
				}) : null,
				/* @__PURE__ */ (0, $.jsxs)(t, { children: [/* @__PURE__ */ (0, $.jsx)(a, {
					size: "sm",
					disabled: u,
					children: "Cancel"
				}), /* @__PURE__ */ (0, $.jsx)(s, {
					size: "sm",
					variant: "destructive",
					disabled: u,
					onClick: (e) => {
						e.preventDefault(), c && O(c);
					},
					children: u ? "Working…" : f ? "Reload catalog" : c === "clear" ? "Clear table" : "Delete table"
				})] })
			] })
		})]
	});
}
//#endregion
//#region src/components/database/DatabaseTableWorkspace.tsx
var Ke = {}, qe = "database-table-schema-form";
function Je({ schemaId: e }) {
	let t = n().databaseImportEnabled, { schemas: r, loading: i, error: a, refreshSchemas: o } = Pe(), [s, c] = (0, Q.useState)("rows"), l = s, [u, d] = (0, Q.useState)([]), [m, h] = (0, Q.useState)(null), [g, _] = (0, Q.useState)(null), [b, x] = (0, Q.useState)(!1), [S, C] = (0, Q.useState)(null), [w, T] = (0, Q.useState)({
		key: "",
		pageIndex: 0,
		search: ""
	}), [E, O] = (0, Q.useState)(0), [M, N] = (0, Q.useState)(null), [P, F] = (0, Q.useState)(null), [I, R] = (0, Q.useState)({
		dirty: !1,
		valid: !0
	}), z = r.find((t) => String(t.id) === e) ?? null, ee = y(z) && !L("data_source_posts"), te = ye(z), B = (0, Q.useMemo)(() => z, [te]), V = (0, Q.useMemo)(() => ({}), [e, te]), H = g?.collection === V, re = `${e}:${te}`, ie = w.key === re ? w.pageIndex : 0, U = w.key === re ? w.search : "", W = (0, Q.useMemo)(() => ({}), [
		V,
		ie,
		U
	]), G = S?.owner === W ? S.result : null, K = (e) => C(e ? {
		owner: W,
		result: e
	} : null), q = {
		page: ie + 1,
		perpage: 50,
		search: U
	}, J = (0, Q.useMemo)(() => ({}), [
		W,
		l,
		H,
		l === "rows" ? m?.id : null
	]), Y = (0, Q.useRef)(null), oe = (0, Q.useRef)(l);
	(0, Q.useEffect)(() => {
		oe.current === "import" && l === "rows" && O((e) => e + 1), oe.current = l;
	}, [l]);
	let X = (0, Q.useRef)(0), ce = (0, Q.useRef)(0);
	(0, Q.useLayoutEffect)(() => (Y.current = {
		collection: V,
		query: W,
		view: J,
		creating: H
	}, () => {
		Y.current = null, ce.current++;
	}), [
		V,
		W,
		J
	]);
	let le = (0, Q.useMemo)(() => B?.fields ?? [], [B]), ue = Te(r, z);
	(0, Q.useEffect)(() => {
		c("rows"), _(null), R({
			dirty: !1,
			valid: !0
		});
	}, [e]);
	let fe = (0, Q.useCallback)((e) => {
		R((t) => t.dirty === e.dirty && t.valid === e.valid ? t : e);
	}, []);
	(0, Q.useEffect)(() => {
		let e = ++X.current;
		if (!B || ee) {
			d([]), h(null), x(!1), F(null);
			return;
		}
		let t = !1, n = () => !t && Y.current?.query === W && X.current === e;
		x(!0), F(null), h(null), _(null), K(null);
		let r = new AbortController();
		return D(B, q, r.signal).then((e) => {
			let t = e.items;
			n() && K(e), n() && (d(t), h(t[0] ?? null));
		}).catch((e) => {
			n() && (d([]), F(e instanceof Error ? e.message : String(e)));
		}).finally(() => {
			n() && x(!1);
		}), () => {
			t = !0, r.abort();
		};
	}, [
		W,
		B,
		E,
		ee
	]), (0, Q.useEffect)(() => {
		if (!B) return;
		let e = (e) => {
			let t = e.detail;
			if (t?.schema !== B.name) return;
			if (t.action === "cleared" || t.action === "deleted") {
				X.current++, d([]), h(null), _(null), K(null), x(!1), F(null), t.action === "cleared" && (T({
					key: re,
					pageIndex: 0,
					search: ""
				}), O((e) => e + 1));
				return;
			}
			let n = ++X.current, r = () => Y.current?.query === W && X.current === n, i = () => r() && Y.current?.view === J;
			D(B, q).then((e) => {
				if (!r()) return;
				let t = e.items;
				if (K(e), d(t), !i()) {
					Y.current?.creating || h((e) => e ?? t[0] ?? null);
					return;
				}
				h((e) => {
					let n = e?.id;
					return n == null ? t[0] ?? null : t.find((e) => String(e.id) === String(n)) ?? t[0] ?? null;
				}), F(null);
			}).catch((e) => {
				r() && (K(null), F(e instanceof Error ? e.message : String(e)));
			}).finally(() => {
				r() && x(!1);
			});
		};
		return window.addEventListener("mapsvg:repository-mutation", e), () => window.removeEventListener("mapsvg:repository-mutation", e);
	}, [
		J,
		B,
		W
	]);
	let pe = () => {
		let e = ++ce.current, t = null;
		return {
			ownsMutation: () => Y.current?.view === J && ce.current === e && (t === null || X.current === t),
			beginRead: () => {
				t = ++X.current;
			}
		};
	}, he = Le(J, B, !!G?.capabilities.canEdit && !H && !b && M !== J, m, async (e, t) => {
		if (!B) return;
		d((n) => n.map((n) => n === e ? {
			...n,
			...t
		} : n));
		let n = ++X.current, r = await D(B, q);
		Y.current?.view !== J || X.current !== n || (K(r), d(r.items));
	});
	return ee ? /* @__PURE__ */ (0, $.jsx)(se, { feature: "data_source_posts" }) : e ? i && !B ? /* @__PURE__ */ (0, $.jsx)("div", {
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
								"aria-selected": l === e,
								onClick: () => {
									_(null), c(e);
								},
								className: ne("rounded px-2 py-0.5 text-xs capitalize", l === e ? "bg-accent font-medium" : "text-muted-foreground"),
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
							children: v(B)
						})]
					}),
					/* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-w-0 items-center justify-end",
						children: l === "rows" ? /* @__PURE__ */ (0, $.jsxs)(j, {
							type: "button",
							size: "xs",
							variant: "outline",
							disabled: he.pending || b || H || !G?.capabilities.canCreate || M === J,
							onClick: () => {
								F(null), _({
									collection: V,
									value: {}
								});
							},
							children: [/* @__PURE__ */ (0, $.jsx)(f, {}), "Add record"]
						}) : l === "fields" ? /* @__PURE__ */ (0, $.jsxs)(j, {
							type: "submit",
							form: qe,
							size: "xs",
							disabled: !I.dirty || !I.valid,
							children: [/* @__PURE__ */ (0, $.jsx)(me, {}), "Publish schema"]
						}) : null
					})
				]
			}),
			he.error && /* @__PURE__ */ (0, $.jsx)("p", {
				role: "alert",
				className: "px-3 py-2 text-sm text-destructive",
				children: he.error
			}),
			P ? /* @__PURE__ */ (0, $.jsxs)("div", {
				role: "alert",
				className: "shrink-0 border-b border-destructive/20 bg-destructive/5 px-3 py-2 text-sm text-destructive",
				children: [P, l === "rows" ? /* @__PURE__ */ (0, $.jsx)(j, {
					variant: "outline",
					size: "xs",
					onClick: () => O((e) => e + 1),
					children: "Retry records"
				}) : null]
			}) : null,
			l === "rows" && G?.capabilities.reason ? /* @__PURE__ */ (0, $.jsx)("p", {
				className: "border-b px-3 py-2 text-sm text-muted-foreground",
				children: G.capabilities.reason
			}) : null,
			l === "settings" ? /* @__PURE__ */ (0, $.jsx)(Ge, {
				schema: B,
				refreshCatalog: o
			}, `${B.id}:${te}`) : l === "import" ? t ? /* @__PURE__ */ (0, $.jsx)(Ue, {
				schema: B,
				onSchemaSaved: o
			}, String(B.id)) : /* @__PURE__ */ (0, $.jsx)(se, { feature: "csv" }) : l === "fields" ? /* @__PURE__ */ (0, $.jsx)("div", {
				className: "min-h-0 flex-1 p-3",
				children: /* @__PURE__ */ (0, $.jsx)(de, {
					className: "h-full",
					fields: le,
					hiddenFieldNames: B.type === "region" ? ["orphaned"] : void 0,
					zodSettings: B.zodSettings ?? null,
					settingsContext: ue,
					onSave: async (e, t) => {
						if (!B) return;
						let { ownsMutation: n } = pe();
						F(null);
						try {
							if (await ae(B, e, t), !n()) return;
							await o(n);
						} catch (e) {
							if (!n()) return;
							throw F(e instanceof Error ? e.message : String(e)), e;
						}
					},
					formId: qe,
					showSaveButton: !1,
					onSaveStateChange: fe
				})
			}) : /* @__PURE__ */ (0, $.jsxs)("div", {
				className: "grid min-h-0 min-w-0 flex-1 grid-cols-2 overflow-hidden",
				children: [/* @__PURE__ */ (0, $.jsx)("section", {
					className: "min-h-0 min-w-0 overflow-hidden border-r border-border",
					children: /* @__PURE__ */ (0, $.jsx)(we, {
						variant: "pane",
						schema: B,
						rows: u,
						loading: b,
						serverState: {
							pageIndex: ie,
							pageSize: 50,
							count: G ? G.count : 0,
							hasMore: G?.hasMore,
							search: U,
							loading: b,
							onSearchChange: (e) => T({
								key: re,
								pageIndex: 0,
								search: e
							}),
							onPageChange: (e) => T({
								key: re,
								pageIndex: e,
								search: U
							})
						},
						readOnly: !0,
						selectedRow: m,
						onStatusChange: he.change,
						statusPending: he.pending,
						onRowClick: (e) => {
							he.pending || b || !G || (_(null), h(e));
						}
					})
				}), /* @__PURE__ */ (0, $.jsxs)("section", {
					className: "flex min-h-0 min-w-0 flex-col overflow-hidden bg-muted",
					children: [/* @__PURE__ */ (0, $.jsxs)("header", {
						className: "flex h-10 shrink-0 items-center border-b border-border bg-background px-3",
						children: [
							/* @__PURE__ */ (0, $.jsx)("span", {
								className: "min-w-0 truncate text-sm font-medium",
								children: H ? "New row" : m?.id == null ? "Row editor" : `Edit row #${m.id}`
							}),
							!H && m && /* @__PURE__ */ (0, $.jsx)(Ce, {
								disabled: he.pending || b || M === J,
								onDuplicate: G?.capabilities.canCreate ? () => {
									B && (F(null), _({
										collection: V,
										value: Se(B, u.find((e) => e.id === m.id) ?? m)
									}));
								} : void 0,
								onDelete: G?.capabilities.canDelete ? async () => {
									if (!B || !G?.capabilities.canDelete || M === J || m?.id == null || !window.confirm("Delete this record?")) return;
									let { ownsMutation: e, beginRead: t } = pe(), n = m.id;
									N(J), F(null);
									try {
										if (await A(B, n), !e()) return;
										t();
										let r = await D(B, q);
										if (!e()) return;
										K(r), d(r.items), h(r.items[0] ?? null), ie > 0 && r.items.length === 0 && T({
											key: re,
											search: U,
											pageIndex: Math.max(0, r.count === null ? ie - 1 : Math.ceil(r.count / 50) - 1)
										});
									} catch (t) {
										e() && (K(null), F(t instanceof Error ? t.message : String(t)));
									} finally {
										N((e) => e === J ? null : e);
									}
								} : void 0
							}),
							H ? /* @__PURE__ */ (0, $.jsx)(j, {
								type: "button",
								size: "xs",
								variant: "ghost",
								className: "ml-auto",
								onClick: () => _(null),
								children: "Cancel"
							}) : null
						]
					}), /* @__PURE__ */ (0, $.jsx)("div", {
						className: "flex min-h-0 flex-1 flex-col overflow-hidden",
						children: H || m ? /* @__PURE__ */ (0, $.jsx)(Z, {
							variant: "pane",
							schema: {
								fields: le,
								zodSettings: B.zodSettings ?? null
							},
							value: H ? g.value : m ?? Ke,
							mode: H ? "create" : "edit",
							controlContext: ue,
							savedStatus: H ? void 0 : he.saved,
							submitLabel: H ? "Create" : void 0,
							disabled: he.pending || b || M === J || !(H ? G?.capabilities.canCreate : G?.capabilities.canEdit),
							onSubmit: (H ? G?.capabilities.canCreate : G?.capabilities.canEdit) ? H ? async (e) => {
								if (!B || !G?.capabilities.canCreate || M === J) return;
								let { ownsMutation: t, beginRead: n } = pe();
								N(J), F(null);
								try {
									let r = await k(B, e);
									if (!t()) return;
									n();
									let i = await D(B, q);
									if (!t()) return;
									let a = i.items;
									K(i);
									let o = r.id;
									d(a), h(o == null ? a[0] ?? r : a.find((e) => String(e.id) === String(o)) ?? r), _(null);
								} catch (e) {
									if (!t()) return;
									throw _e(e) || (K(null), F(e instanceof Error ? e.message : String(e))), e;
								} finally {
									N((e) => e === J ? null : e);
								}
							} : async (e) => {
								if (!B || !G?.capabilities.canEdit || M === J) return;
								let { ownsMutation: t, beginRead: n } = pe();
								N(J), F(null);
								try {
									if (await p(B, e), !t()) return;
									n();
									let r = await D(B, q);
									if (!t()) return;
									let i = r.items;
									K(r), d(i);
									let a = e.id;
									h(a == null ? i[0] ?? null : i.find((e) => String(e.id) === String(a)) ?? i[0] ?? null);
								} catch (e) {
									if (!t()) return;
									throw _e(e) || (K(null), F(e instanceof Error ? e.message : String(e))), e;
								} finally {
									N((e) => e === J ? null : e);
								}
							} : void 0
						}, H ? `new:${B.id}` : `${B.id}:${String(m?.id ?? "")}`) : /* @__PURE__ */ (0, $.jsx)("p", {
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
function Ye({ initialQuerySettings: e = !1, selectedSchemaId: t, onSelectSchema: n, onSelectQuery: r, onOpenSchemaTab: i, onOpenQueryTab: a, onOpenQueries: o, onCatalogReady: s, onQueryCatalogReady: c }) {
	let { section: l, setSection: u, schemas: d, schemasLoaded: f, loading: p, error: m } = Pe(), [h, g] = (0, Q.useState)(t), _ = d.find((e) => String(e.id) === h), v = t ?? (_ ? h : null);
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
		children: [/* @__PURE__ */ (0, $.jsx)(He, {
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
		}), l === "queries" ? /* @__PURE__ */ (0, $.jsx)(Be, { initialMode: e ? "settings" : "data" }) : /* @__PURE__ */ (0, $.jsx)(Je, { schemaId: v })]
	});
}
//#endregion
//#region src/components/database/DeferredDatabaseWorkspace.tsx
function Xe({ initialQueryId: e, ...t }) {
	return /* @__PURE__ */ (0, $.jsx)(Ie, {
		initialQueryId: e,
		children: /* @__PURE__ */ (0, $.jsx)(Ye, { ...t })
	});
}
//#endregion
export { Xe as DeferredDatabaseWorkspace };

//# sourceMappingURL=DeferredDatabaseWorkspace-BNLUjgKh.js.map