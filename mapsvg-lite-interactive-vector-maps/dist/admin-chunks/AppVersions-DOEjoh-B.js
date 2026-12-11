import { n as e, r as t } from "./rolldown-runtime-Dqa2HsxW.js";
import { At as n, Br as r, Ci as i, Er as a, Fr as o, Lr as s, Mr as c, Rn as l, Rr as u, Sr as ee, _n as d, _t as te, cr as ne, dr as re, dt as ie, fr as ae, ft as oe, gn as f, gt as se, ht as ce, i as p, mr as le, mt as ue, pr as de, pt as fe, ur as pe, ut as me, vi as he, yn as m, yr as ge } from "./admin-startup-DR7ZXM3e.js";
import { a as _e, i as ve, n as ye, r as be, t as xe } from "./popover-BuXv9L7e.js";
import { t as Se } from "./circle-alert-87RwRNbF.js";
import { t as h } from "./external-link-CtRkXIsR.js";
import { t as g } from "./git-branch-DVadWQtj.js";
import { a as Ce, i as _, n as we, o as v, r as y, s as Te, t as Ee } from "./table-DCA5DehG.js";
var De = s("arrow-down-to-line", [
	["path", {
		d: "M12 17V3",
		key: "1cwfxf"
	}],
	["path", {
		d: "m6 11 6 6 6-6",
		key: "12ii2o"
	}],
	["path", {
		d: "M19 21H5",
		key: "150jfl"
	}]
]), b = s("arrow-up-from-line", [
	["path", {
		d: "m18 9-6-6-6 6",
		key: "kcunyi"
	}],
	["path", {
		d: "M12 3v14",
		key: "7cf3v8"
	}],
	["path", {
		d: "M5 21h14",
		key: "11awu3"
	}]
]), x = s("clock", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}]]), Oe = s("cloud-off", [
	["path", {
		d: "M10.94 5.274A7 7 0 0 1 15.71 10h1.79a4.5 4.5 0 0 1 4.222 6.057",
		key: "1uxyv8"
	}],
	["path", {
		d: "M18.796 18.81A4.5 4.5 0 0 1 17.5 19H9A7 7 0 0 1 5.79 5.78",
		key: "99tcn7"
	}],
	["path", {
		d: "m2 2 20 20",
		key: "1ooewy"
	}]
]), ke = s("diff", [
	["path", {
		d: "M12 3v14",
		key: "7cf3v8"
	}],
	["path", {
		d: "M5 10h14",
		key: "elsbfy"
	}],
	["path", {
		d: "M5 21h14",
		key: "11awu3"
	}]
]), S = s("git-pull-request-arrow", [
	["circle", {
		cx: "5",
		cy: "6",
		r: "3",
		key: "1qnov2"
	}],
	["path", {
		d: "M5 9v12",
		key: "ih889a"
	}],
	["circle", {
		cx: "19",
		cy: "18",
		r: "3",
		key: "1qljk2"
	}],
	["path", {
		d: "m15 9-3-3 3-3",
		key: "1lwv8l"
	}],
	["path", {
		d: "M12 6h5a2 2 0 0 1 2 2v7",
		key: "1yj91y"
	}]
]), C = /* @__PURE__ */ t(i(), 1), w = "mapsvg:preview-pointerdown";
function Ae(e, t) {
	if (t.aborted) return;
	let n = () => window.dispatchEvent(new CustomEvent(w));
	e.addEventListener("pointerdown", n, !0), t.addEventListener("abort", () => e.removeEventListener("pointerdown", n, !0), { once: !0 });
}
//#endregion
//#region src/lib/app-options-delta.ts
function je(e, t) {
	let n = [];
	function r(e, t, i) {
		if (e === t) return;
		let a = (e) => typeof e == "object" && !!e && !Array.isArray(e);
		if (a(e) && a(t)) for (let n of [.../* @__PURE__ */ new Set([...Object.keys(e), ...Object.keys(t)])].sort()) r(e[n], t[n], `${i}/${n.replace(/~/g, "~0").replace(/\//g, "~1")}`);
		else if (Array.isArray(e) && Array.isArray(t)) for (let n = 0; n < Math.max(e.length, t.length); n++) r(e[n], t[n], `${i}/${n}`);
		else n.push({
			path: i,
			before: e,
			after: t
		});
	}
	return r(e, t, ""), n;
}
//#endregion
//#region src/components/AppVersions.tsx
var Me = /* @__PURE__ */ e({
	AppDraftConflictActions: () => Pe,
	AppVersions: () => A
}), T = he();
function Ne(e) {
	let t = l();
	t?.id === e.mapId && e.capture(t.getData());
}
var E = "bg-transparent text-muted-foreground shadow-none transition-colors hover:bg-transparent hover:text-foreground focus-visible:bg-transparent focus-visible:text-foreground data-[state=open]:text-foreground dark:hover:bg-transparent", D = /* @__PURE__ */ new WeakSet(), O = "Saved on this device. Waiting to sync with the server.";
function k({ label: e, tooltip: t = e, children: n, className: i, ...a }) {
	return /* @__PURE__ */ (0, T.jsxs)(f, { children: [/* @__PURE__ */ (0, T.jsx)(m, {
		asChild: !0,
		children: /* @__PURE__ */ (0, T.jsx)(u, {
			type: "button",
			size: "icon-xs",
			variant: "ghost",
			"aria-label": e,
			className: r(E, i),
			...a,
			children: n
		})
	}), /* @__PURE__ */ (0, T.jsx)(d, { children: t })] });
}
function Pe({ disabled: e, onPull: t, onBranch: n }) {
	return /* @__PURE__ */ (0, T.jsxs)("div", {
		className: "flex shrink-0 flex-wrap gap-2",
		children: [/* @__PURE__ */ (0, T.jsxs)(u, {
			type: "button",
			size: "xs",
			variant: "outline",
			disabled: e,
			onClick: t,
			children: [/* @__PURE__ */ (0, T.jsx)(S, { "aria-hidden": "true" }), "Pull changes"]
		}), /* @__PURE__ */ (0, T.jsxs)(u, {
			type: "button",
			size: "xs",
			variant: "outline",
			disabled: e,
			onClick: n,
			children: [/* @__PURE__ */ (0, T.jsx)(g, { "aria-hidden": "true" }), "Branch into a new draft"]
		})]
	});
}
function Fe({ href: e, size: t = "xs", className: n }) {
	return /* @__PURE__ */ (0, T.jsx)(u, {
		asChild: !0,
		size: t,
		variant: "secondary",
		className: r("bg-blue-50 font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-200 dark:hover:bg-blue-900", n),
		children: /* @__PURE__ */ (0, T.jsxs)("a", {
			href: e,
			children: [/* @__PURE__ */ (0, T.jsx)(h, { "aria-hidden": "true" }), "Open in old editor"]
		})
	});
}
var Ie = "pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5 opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100", Le = "pr-2 group-hover:pr-28 group-focus-within:pr-28 [@media(hover:none)]:pr-28";
function Re({ title: e, label: t, disabled: r, onSave: i, onCancel: a }) {
	let [o, s] = (0, C.useState)(e), c = (0, C.useRef)(!1), l = (0, C.useRef)(!1);
	async function u() {
		if (c.current || l.current) return;
		let t = o.trim();
		if (!t || t === e) {
			l.current = !0, a();
			return;
		}
		c.current = !0;
		try {
			await i(t) && (l.current = !0);
		} finally {
			c.current = !1;
		}
	}
	return /* @__PURE__ */ (0, T.jsx)(n, {
		"aria-label": t,
		autoFocus: !0,
		disabled: r,
		value: o,
		onFocus: (e) => e.currentTarget.select(),
		onChange: (e) => s(e.target.value),
		onBlur: () => void u(),
		onKeyDown: (e) => {
			e.nativeEvent.isComposing || (e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), u()), e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), c.current || (l.current = !0, a())));
		}
	});
}
function A({ session: e, disabled: t, onReplace: n, onCheckout: i, onPull: s, open: l, onOpenChange: he, overflowAnchor: S }) {
	let [Ae, Me] = (0, C.useState)(!1), E = l ?? Ae, A = he ?? Me, j = (0, C.useRef)(!1), M = (0, C.useRef)(!1), [N, P] = (0, C.useState)(!1), [F, I] = (0, C.useState)(null), [L, R] = (0, C.useState)(null), [z, B] = (0, C.useState)(null), [V, ze] = (0, C.useState)(null), H = e.active, U = H?.draft.migration ? H.draft.id : null, W = (0, C.useRef)(null), [Be, G] = (0, C.useState)(null);
	(0, C.useEffect)(() => {
		if (!e.ready) return;
		let n = U === null ? null : `${e.mapId}:${U}`;
		if (n === null) {
			W.current = null, G(null);
			return;
		}
		t || n === W.current || (W.current = n, A(!1), G(U));
	}, [
		e,
		e.ready,
		U,
		t,
		A
	]);
	let K = "The server has a newer version of this draft. Your local copy is retained.", q = H?.conflicted ? K : H?.dirty && !H.localSaved ? H.localError : void 0, Ve = H && (H.localSaved || !H.dirty), He = e.offline && H?.localSaved, J = e.busy ? "Saving draft…" : q ?? (Ve ? He ? O : "Draft saved" : "Saving draft…"), Ue = e.offline;
	(0, C.useEffect)(() => {
		Ue ? J === O && !D.has(e) && (D.add(e), p.info(O)) : D.delete(e) && p.success("Connection to the server restored.");
	}, [
		e,
		Ue,
		J
	]);
	let Y = N || t || e.busy || e.transitioning, X = Y || e.offline;
	async function Z(t, r = !1) {
		Ne(e), P(!0), I(null), r && e.setTransitioning(!0);
		try {
			return await t(), r && n(), !0;
		} catch (e) {
			return I(e instanceof Error ? e.message : String(e)), !1;
		} finally {
			P(!1), r && e.setTransitioning(!1);
		}
	}
	let We = (t) => t === e.publishedVersionId ? `[mapsvg id="${e.mapId}"]` : `[mapsvg id="${e.mapId}" version="${t}"]`;
	async function Ge(e) {
		I(null);
		try {
			await navigator.clipboard.writeText(We(e)), p.success("Shortcode copied");
		} catch {
			I("Could not copy shortcode. Check your browser clipboard permissions.");
		}
	}
	async function Ke(t) {
		await Z(async () => {
			let n = e.copies.get(t), r = structuredClone(n.snapshot), i = e.publishedVersionId, a = i === null ? {} : (await e.versionSnapshot(i)).options;
			ze({
				title: n.draft.title,
				changes: je(a, r.options)
			}), A(!1);
		});
	}
	function Q(t, n) {
		Z(() => e.create(void 0, t, n), !0);
	}
	(0, C.useEffect)(() => {
		E && e.ready && !e.offline && e.refreshHistory().catch((e) => I(String(e)));
	}, [E, e]), (0, C.useEffect)(() => {
		if (!E) return;
		let e = () => {
			M.current = !0, A(!1), R(null);
		};
		return window.addEventListener(w, e), () => window.removeEventListener(w, e);
	}, [E, A]);
	let qe = e.versions.filter((t) => t.published_at || t.kind === "publication" || t.id === e.publishedVersionId), $ = qe.find((t) => t.id === e.publishedVersionId), Je = qe.filter((t) => t.id !== e.publishedVersionId);
	function Ye(t, n) {
		let a = L?.kind === "version" && L.id === t.id;
		return /* @__PURE__ */ (0, T.jsxs)("div", {
			"data-version-id": t.id,
			"data-version-status": n ? "published" : "history",
			className: r("group relative flex min-h-8 min-w-0 items-center gap-2 rounded-md pl-2 text-xs hover:bg-muted/50", a ? "pr-2" : "pr-2 hover:pr-28 focus-within:pr-28 [@media(hover:none)]:pr-28"),
			children: [
				a ? /* @__PURE__ */ (0, T.jsx)(Re, {
					label: "Version name",
					title: L.title,
					disabled: N,
					onCancel: () => R(null),
					onSave: async (n) => {
						let r = await Z(() => e.renameVersion(t.id, n, L.title));
						return r && R(null), r;
					}
				}) : /* @__PURE__ */ (0, T.jsx)("span", {
					className: "min-w-0 flex-1 truncate font-normal",
					title: t.title,
					children: t.title
				}),
				/* @__PURE__ */ (0, T.jsxs)(Te, {
					variant: "secondary",
					className: r("shrink-0 text-[10px]", n && "border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300", !a && "group-hover:hidden group-focus-within:hidden [@media(hover:none)]:hidden"),
					children: [
						t.engine === 8 ? "v8 · " : "",
						"version ",
						t.id
					]
				}),
				a ? null : /* @__PURE__ */ (0, T.jsxs)("div", {
					className: Ie,
					children: [
						n ? /* @__PURE__ */ (0, T.jsx)(k, {
							label: "Unpublish",
							disabled: X,
							onClick: () => void Z(() => e.unpublish(t.id)),
							children: /* @__PURE__ */ (0, T.jsx)(De, {})
						}) : /* @__PURE__ */ (0, T.jsx)(k, {
							label: "Publish version",
							tooltip: "Publish",
							disabled: X,
							onClick: () => void Z(async () => {
								i(await e.checkout(t.id));
							}),
							children: /* @__PURE__ */ (0, T.jsx)(b, {})
						}),
						/* @__PURE__ */ (0, T.jsx)(k, {
							label: "Rename version",
							tooltip: "Rename",
							disabled: X,
							onClick: () => {
								R({
									kind: "version",
									id: t.id,
									title: t.title
								}), I(null);
							},
							children: /* @__PURE__ */ (0, T.jsx)(ee, {})
						}),
						/* @__PURE__ */ (0, T.jsx)(k, {
							label: "Branch in new draft",
							disabled: X,
							onClick: () => Q(t.id),
							children: /* @__PURE__ */ (0, T.jsx)(g, {})
						}),
						/* @__PURE__ */ (0, T.jsx)(k, {
							label: "Copy shortcode",
							tooltip: We(t.id),
							onClick: () => void Ge(t.id),
							children: /* @__PURE__ */ (0, T.jsx)(c, {})
						})
					]
				})
			]
		}, t.id);
	}
	return /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [
		/* @__PURE__ */ (0, T.jsxs)(xe, {
			open: E,
			onOpenChange: (e) => {
				A(e), e || R(null);
			},
			children: [
				S ? /* @__PURE__ */ (0, T.jsx)(ye, { virtualRef: S }) : null,
				/* @__PURE__ */ (0, T.jsx)(ve, {
					asChild: !0,
					children: /* @__PURE__ */ (0, T.jsxs)(u, {
						type: "button",
						size: "xs",
						variant: "outline",
						"aria-label": "Versions",
						className: "gap-2",
						disabled: t || !e.ready,
						children: [/* @__PURE__ */ (0, T.jsxs)(f, { children: [/* @__PURE__ */ (0, T.jsx)(m, {
							asChild: !0,
							children: /* @__PURE__ */ (0, T.jsx)("span", {
								className: "inline-flex",
								children: /* @__PURE__ */ (0, T.jsx)(x, {})
							})
						}), /* @__PURE__ */ (0, T.jsx)(d, {
							side: "bottom",
							children: "Drafts and version history"
						})] }), H ? /* @__PURE__ */ (0, T.jsxs)(f, { children: [/* @__PURE__ */ (0, T.jsx)(m, {
							asChild: !0,
							children: /* @__PURE__ */ (0, T.jsx)("span", {
								role: "status",
								"aria-label": J,
								"data-slot": "draft-save-status",
								className: r("inline-flex text-muted-foreground", !e.busy && q && "text-amber-600"),
								children: e.busy || !q && !Ve ? /* @__PURE__ */ (0, T.jsx)(a, {
									className: "animate-spin",
									"aria-hidden": "true"
								}) : q ? /* @__PURE__ */ (0, T.jsx)(Se, { "aria-hidden": "true" }) : He ? /* @__PURE__ */ (0, T.jsx)(Oe, { "aria-hidden": "true" }) : /* @__PURE__ */ (0, T.jsx)(o, { "aria-hidden": "true" })
							})
						}), /* @__PURE__ */ (0, T.jsx)(d, {
							side: "bottom",
							children: J
						})] }) : null]
					})
				}),
				/* @__PURE__ */ (0, T.jsxs)(be, {
					align: "end",
					onEscapeKeyDown: (e) => {
						L !== null && e.preventDefault();
					},
					onCloseAutoFocus: (e) => {
						V || z || j.current || M.current ? e.preventDefault() : S && (e.preventDefault(), S.current?.focus()), j.current = !1, M.current = !1;
					},
					className: "w-[500px] max-w-[calc(100vw-2rem)] p-0",
					children: [
						e.offline ? /* @__PURE__ */ (0, T.jsx)("p", {
							role: "status",
							className: "px-3 pt-2 text-xs text-amber-700",
							children: "Server unavailable. Editing local drafts; synchronization will retry automatically."
						}) : null,
						F ? /* @__PURE__ */ (0, T.jsx)("p", {
							role: "alert",
							className: "px-3 pt-2 text-xs text-destructive",
							children: F
						}) : null,
						/* @__PURE__ */ (0, T.jsxs)("div", {
							className: "grid grid-cols-2 divide-x",
							children: [/* @__PURE__ */ (0, T.jsxs)("section", {
								className: "min-w-0 p-2",
								"aria-label": "Drafts",
								children: [
									/* @__PURE__ */ (0, T.jsxs)("div", {
										className: "mb-1 flex h-6 items-center justify-between px-1",
										children: [/* @__PURE__ */ (0, T.jsx)("strong", {
											className: "text-xs leading-4 font-semibold",
											children: "Drafts"
										}), /* @__PURE__ */ (0, T.jsxs)(f, { children: [/* @__PURE__ */ (0, T.jsx)(m, {
											asChild: !0,
											children: /* @__PURE__ */ (0, T.jsx)("span", {
												className: "inline-flex",
												children: /* @__PURE__ */ (0, T.jsxs)(u, {
													variant: "secondary",
													size: "xs",
													disabled: X,
													onClick: () => Q(),
													children: [/* @__PURE__ */ (0, T.jsx)(_e, { "aria-hidden": "true" }), "New"]
												})
											})
										}), /* @__PURE__ */ (0, T.jsx)(d, { children: "Create new draft" })] })]
									}),
									/* @__PURE__ */ (0, T.jsxs)("div", {
										className: "max-h-[360px] space-y-0.5 overflow-y-auto",
										children: [[...e.copies.values()].sort((e, t) => t.draft.id - e.draft.id).map((t) => /* @__PURE__ */ (0, T.jsx)("div", {
											"data-draft-id": t.draft.id,
											"data-active": t.draft.id === e.activeId,
											className: `group relative rounded-md text-xs ${t.draft.id === e.activeId ? "bg-muted" : "hover:bg-muted/50"}`,
											children: L?.kind === "draft" && L.id === t.draft.id ? /* @__PURE__ */ (0, T.jsxs)("div", {
												className: "flex min-h-8 items-center gap-2 px-2",
												children: [/* @__PURE__ */ (0, T.jsx)(Re, {
													label: "Draft name",
													title: L.title,
													disabled: N,
													onCancel: () => R(null),
													onSave: async (n) => {
														let r = await Z(() => e.rename(t.draft.id, n));
														return r && R(null), r;
													}
												}), t.draft.id === e.activeId ? /* @__PURE__ */ (0, T.jsx)(o, {
													className: "size-3.5 shrink-0",
													"aria-label": "Editing"
												}) : null]
											}) : /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [/* @__PURE__ */ (0, T.jsxs)("button", {
												type: "button",
												"aria-label": `Edit draft ${t.draft.title}`,
												"aria-pressed": t.draft.id === e.activeId,
												disabled: Y,
												className: r("flex min-h-8 w-full min-w-0 cursor-pointer items-center gap-2 rounded-md pl-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default", Le),
												onClick: () => {
													t.draft.id === e.activeId ? t.draft.migration && (A(!1), G(t.draft.id)) : Z(() => e.select(t.draft.id), !0);
												},
												children: [
													/* @__PURE__ */ (0, T.jsx)("span", {
														className: "min-w-0 truncate font-normal",
														title: t.draft.title,
														children: t.draft.title
													}),
													t.draft.migration ? /* @__PURE__ */ (0, T.jsx)(Te, {
														variant: "secondary",
														className: "shrink-0 text-[10px] group-hover:hidden group-focus-within:hidden",
														children: "Migration"
													}) : null,
													t.draft.id === e.activeId ? /* @__PURE__ */ (0, T.jsx)(o, {
														className: "size-3.5 shrink-0",
														"aria-label": "Editing"
													}) : null,
													t.conflicted ? /* @__PURE__ */ (0, T.jsx)(Se, {
														className: "size-3.5 shrink-0 text-destructive",
														role: "img",
														"aria-label": K,
														children: /* @__PURE__ */ (0, T.jsx)("title", { children: K })
													}) : null
												]
											}), /* @__PURE__ */ (0, T.jsxs)("div", {
												className: Ie,
												children: [
													/* @__PURE__ */ (0, T.jsx)(k, {
														label: "Publish draft",
														disabled: X || t.conflicted,
														onClick: () => void Z(async () => {
															let n = structuredClone(t.snapshot);
															await e.publish(n, t.draft.id), i(n);
														}),
														children: /* @__PURE__ */ (0, T.jsx)(b, {})
													}),
													/* @__PURE__ */ (0, T.jsx)(k, {
														label: "Rename draft",
														disabled: X || t.conflicted,
														onClick: () => {
															R({
																kind: "draft",
																id: t.draft.id,
																title: t.draft.title
															}), I(null);
														},
														children: /* @__PURE__ */ (0, T.jsx)(ee, {})
													}),
													/* @__PURE__ */ (0, T.jsx)(k, {
														label: "Compare with Published",
														disabled: X,
														onClick: () => void Ke(t.draft.id),
														children: /* @__PURE__ */ (0, T.jsx)(ke, {})
													}),
													/* @__PURE__ */ (0, T.jsx)(k, {
														label: "Delete draft",
														disabled: X,
														onClick: () => {
															Ne(e), I(null), B({
																id: t.draft.id,
																title: t.draft.title
															}), A(!1);
														},
														children: /* @__PURE__ */ (0, T.jsx)(ge, {})
													})
												]
											})] })
										}, t.draft.id)), e.copies.size === 0 ? /* @__PURE__ */ (0, T.jsx)("p", {
											className: "px-1 py-2 text-xs text-muted-foreground",
											children: "No drafts"
										}) : null]
									}),
									H?.conflicted ? /* @__PURE__ */ (0, T.jsxs)("div", {
										className: "mt-2 space-y-2",
										children: [/* @__PURE__ */ (0, T.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Pull changes replaces local edits with the server copy."
										}), /* @__PURE__ */ (0, T.jsx)(Pe, {
											disabled: X,
											onPull: () => {
												j.current = !0, A(!1), s();
											},
											onBranch: () => Q()
										})]
									}) : null,
									e.recoveries.map((e) => /* @__PURE__ */ (0, T.jsxs)(u, {
										className: "mt-2 max-w-full",
										size: "xs",
										variant: "outline",
										disabled: X,
										onClick: () => Q(void 0, e.snapshot),
										children: ["Recover: ", e.title]
									}, e.key)),
									H?.serverError || H?.localError ? /* @__PURE__ */ (0, T.jsxs)("div", {
										className: "mt-2 text-xs text-destructive",
										role: "alert",
										children: [H.conflicted ? K : H.serverError ?? H.localError, H.dirty && !H.conflicted ? /* @__PURE__ */ (0, T.jsx)(u, {
											variant: "ghost",
											size: "xs",
											disabled: Y,
											onClick: () => void Z(() => e.flush()),
											children: "Retry save"
										}) : null]
									}) : null
								]
							}), /* @__PURE__ */ (0, T.jsxs)("div", {
								className: "min-w-0 p-2",
								children: [/* @__PURE__ */ (0, T.jsxs)("section", {
									"aria-label": "Published",
									children: [
										/* @__PURE__ */ (0, T.jsx)("div", {
											className: "mb-1 flex h-6 items-center px-1",
											children: /* @__PURE__ */ (0, T.jsx)("strong", {
												className: "text-xs leading-4 font-semibold",
												children: "Published"
											})
										}),
										$ ? Ye($, !0) : /* @__PURE__ */ (0, T.jsx)("p", {
											className: "px-1 py-2 text-xs text-muted-foreground",
											children: "No published version"
										}),
										$?.engine === 8 && $.old_editor_url ? /* @__PURE__ */ (0, T.jsx)(Fe, {
											href: $.old_editor_url,
											className: "mt-1 ml-2"
										}) : null
									]
								}), /* @__PURE__ */ (0, T.jsxs)("section", {
									"aria-label": "History",
									className: "mt-2 border-t pt-2",
									children: [/* @__PURE__ */ (0, T.jsx)("div", {
										className: "mb-1 flex h-6 items-center px-1",
										children: /* @__PURE__ */ (0, T.jsx)("strong", {
											className: "text-xs leading-4 font-semibold",
											children: "History"
										})
									}), /* @__PURE__ */ (0, T.jsxs)("div", {
										className: "max-h-[280px] space-y-0.5 overflow-y-auto",
										children: [Je.map((e) => Ye(e, !1)), Je.length === 0 ? /* @__PURE__ */ (0, T.jsx)("p", {
											className: "px-1 py-2 text-xs text-muted-foreground",
											children: "No previous publications"
										}) : null]
									})]
								})]
							})]
						})
					]
				})
			]
		}),
		/* @__PURE__ */ (0, T.jsx)(ne, {
			open: Be !== null && Be === U,
			onOpenChange: (e) => {
				e || G(null);
			},
			children: /* @__PURE__ */ (0, T.jsxs)(pe, {
				className: "sm:max-w-lg",
				children: [
					/* @__PURE__ */ (0, T.jsxs)(de, { children: [/* @__PURE__ */ (0, T.jsx)(le, { children: "Review your migrated draft before publishing" }), /* @__PURE__ */ (0, T.jsx)(re, { children: "This draft is a separate v9 copy of your v8 map." })] }),
					/* @__PURE__ */ (0, T.jsxs)("div", {
						className: "space-y-3 text-sm",
						children: [
							/* @__PURE__ */ (0, T.jsx)("p", { children: $?.engine === 8 ? /* @__PURE__ */ (0, T.jsxs)(T.Fragment, { children: [
								"Your website is still showing the published v8 map. Editing this draft does not change it. To edit v8, use ",
								/* @__PURE__ */ (0, T.jsxs)("span", {
									className: "inline-flex items-center gap-1 font-semibold",
									children: [/* @__PURE__ */ (0, T.jsx)(h, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), "Open in old editor"]
								}),
								" in Versions → Published."
							] }) : "Editing this draft does not change the published map." }),
							/* @__PURE__ */ (0, T.jsx)("p", { children: "Migration may change how your map works. Some issues may not be obvious in the editor, especially with custom code, templates, filters and interactions." }),
							/* @__PURE__ */ (0, T.jsx)("p", { children: "Ask the built-in AI assistant to help adapt your v8 JavaScript event handlers, templates and CSS to v9 while preserving your map's existing behavior. It has access to the MapSVG JavaScript API documentation. Test the result in Preview and describe any problems to the assistant so it can make further corrections. Repeat until everything works as expected before publishing." }),
							/* @__PURE__ */ (0, T.jsxs)("p", { children: [
								"Before you Publish, click ",
								/* @__PURE__ */ (0, T.jsxs)("span", {
									className: "inline-flex items-center gap-1 font-semibold",
									children: [/* @__PURE__ */ (0, T.jsx)(h, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), "Preview"]
								}),
								" and carefully test every feature on the front-end preview, including desktop and mobile layouts, links, filters and click actions."
							] }),
							/* @__PURE__ */ (0, T.jsxs)("p", { children: [
								"Changes saved in the old editor are ",
								/* @__PURE__ */ (0, T.jsx)("strong", { children: "not copied into this draft" }),
								". Publishing this draft replaces the current published settings, including any later changes made in the old editor."
							] }),
							/* @__PURE__ */ (0, T.jsxs)("p", { children: [
								"If you publish v9 by mistake, open ",
								/* @__PURE__ */ (0, T.jsxs)("span", {
									className: "inline-flex items-center gap-1 font-semibold",
									children: [/* @__PURE__ */ (0, T.jsx)(x, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), "Versions"]
								}),
								" → History and click ",
								/* @__PURE__ */ (0, T.jsxs)("span", {
									className: "inline-flex items-center gap-1 font-semibold",
									children: [/* @__PURE__ */ (0, T.jsx)(b, {
										className: "size-3.5",
										"aria-hidden": "true"
									}), "Publish"]
								}),
								" on the previous v8 version to restore it. Your v9 draft is kept; shared Database records keep their current data."
							] })
						]
					}),
					/* @__PURE__ */ (0, T.jsxs)(ae, {
						className: "gap-2",
						children: [$?.engine === 8 && $.old_editor_url ? /* @__PURE__ */ (0, T.jsx)(Fe, {
							href: $.old_editor_url,
							size: "sm"
						}) : null, /* @__PURE__ */ (0, T.jsx)(u, {
							size: "sm",
							onClick: () => G(null),
							children: "Continue editing draft"
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, T.jsx)(ne, {
			open: V !== null,
			onOpenChange: (e) => {
				e || (ze(null), A(!0));
			},
			children: /* @__PURE__ */ (0, T.jsxs)(pe, {
				"aria-describedby": void 0,
				className: "flex max-h-[calc(100dvh-2rem)] flex-col gap-3 overflow-hidden p-4 sm:max-w-3xl",
				children: [/* @__PURE__ */ (0, T.jsx)(de, {
					className: "shrink-0 pr-6",
					children: /* @__PURE__ */ (0, T.jsxs)(le, {
						className: "text-base",
						children: [V?.title, " — changes"]
					})
				}), /* @__PURE__ */ (0, T.jsx)("div", {
					role: "region",
					"aria-label": "Parameter comparison",
					tabIndex: 0,
					className: "max-h-[65dvh] min-h-0 overflow-auto overscroll-contain rounded-md border outline-none focus-visible:ring-2 focus-visible:ring-ring [&>[data-slot=table-container]]:overflow-visible",
					onWheel: (e) => e.stopPropagation(),
					onTouchMove: (e) => e.stopPropagation(),
					children: /* @__PURE__ */ (0, T.jsxs)(Ee, {
						className: "table-fixed text-xs",
						"aria-label": "Changes from Published",
						children: [/* @__PURE__ */ (0, T.jsx)(Ce, {
							className: "sticky top-0 z-10 bg-muted",
							children: /* @__PURE__ */ (0, T.jsxs)(v, { children: [
								/* @__PURE__ */ (0, T.jsx)(_, {
									scope: "col",
									className: "h-8 w-1/3",
									children: "Parameter"
								}),
								/* @__PURE__ */ (0, T.jsx)(_, {
									scope: "col",
									className: "h-8 w-1/3 border-l",
									children: "Published"
								}),
								/* @__PURE__ */ (0, T.jsx)(_, {
									scope: "col",
									className: "h-8 w-1/3 border-l",
									children: "Draft"
								})
							] })
						}), /* @__PURE__ */ (0, T.jsx)(we, { children: V?.changes.length === 0 ? /* @__PURE__ */ (0, T.jsx)(v, { children: /* @__PURE__ */ (0, T.jsx)(y, {
							colSpan: 3,
							className: "py-6 text-center text-muted-foreground",
							children: "No changes"
						}) }) : V?.changes.map((e) => /* @__PURE__ */ (0, T.jsxs)(v, { children: [
							/* @__PURE__ */ (0, T.jsx)(y, {
								className: "px-2 py-1.5 align-top font-mono whitespace-normal [overflow-wrap:anywhere]",
								children: e.path
							}),
							/* @__PURE__ */ (0, T.jsx)(y, {
								className: "border-l bg-red-500/5 px-2 py-1.5 align-top whitespace-normal",
								children: /* @__PURE__ */ (0, T.jsx)("pre", {
									className: "whitespace-pre-wrap [overflow-wrap:anywhere]",
									children: e.before === void 0 ? "(not set)" : JSON.stringify(e.before, null, 2)
								})
							}),
							/* @__PURE__ */ (0, T.jsx)(y, {
								className: "border-l bg-green-500/5 px-2 py-1.5 align-top whitespace-normal",
								children: /* @__PURE__ */ (0, T.jsx)("pre", {
									className: "whitespace-pre-wrap [overflow-wrap:anywhere]",
									children: e.after === void 0 ? "(not set)" : JSON.stringify(e.after, null, 2)
								})
							})
						] }, e.path)) })]
					})
				})]
			})
		}),
		/* @__PURE__ */ (0, T.jsx)(me, {
			open: z !== null,
			onOpenChange: (e) => {
				!e && !N && (B(null), A(!0));
			},
			children: /* @__PURE__ */ (0, T.jsxs)(fe, { children: [
				/* @__PURE__ */ (0, T.jsxs)(se, { children: [/* @__PURE__ */ (0, T.jsx)(te, { children: "Delete draft?" }), /* @__PURE__ */ (0, T.jsxs)(ue, { children: [
					"“",
					z?.title,
					"” will be deleted, including its unpublished changes. Published versions are kept."
				] })] }),
				F ? /* @__PURE__ */ (0, T.jsx)("p", {
					role: "alert",
					className: "text-xs text-destructive",
					children: F
				}) : null,
				/* @__PURE__ */ (0, T.jsxs)(ce, { children: [/* @__PURE__ */ (0, T.jsx)(oe, {
					size: "sm",
					disabled: N,
					children: "Cancel"
				}), /* @__PURE__ */ (0, T.jsx)(ie, {
					size: "sm",
					variant: "destructive",
					disabled: N,
					onClick: (t) => {
						t.preventDefault(), z && Z(async () => {
							await e.deleteDraft(z.id), B(null), A(!0);
						}, z.id === e.activeId);
					},
					children: "Delete"
				})] })
			] })
		})
	] });
}
//#endregion
export { b as a, x as i, Me as n, Ae as r, A as t };

//# sourceMappingURL=AppVersions-DOEjoh-B.js.map