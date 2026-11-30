import { n as e, r as t } from "./rolldown-runtime-Dqa2HsxW.js";
import { Ar as n, Fr as r, Ir as i, Ln as a, Nr as o, Rr as s, Tr as c, dr as l, dt as ee, fr as te, ft as ne, gi as re, gn as u, gt as ie, hn as d, ht as ae, i as f, kt as oe, lr as se, lt as ce, mt as le, pr as ue, pt as de, sr as fe, ur as pe, ut as me, vn as p, vr as he, xi as m, xr as ge } from "./admin-startup-DQljtyXz.js";
import { a as _e, i as ve, n as ye, r as be, t as xe } from "./popover-D31GMkqh.js";
import { t as Se } from "./circle-alert-DT-JdL_g.js";
import { t as h } from "./external-link-iZNtXTxa.js";
import { t as g } from "./git-branch-D24t4yBU.js";
import { t as Ce } from "./badge-B37T_ozm.js";
import { a as we, i as _, n as Te, o as v, r as y, t as Ee } from "./table-BEtUGTCJ.js";
var De = r("arrow-down-to-line", [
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
]), b = r("arrow-up-from-line", [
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
]), x = r("clock", [["circle", {
	cx: "12",
	cy: "12",
	r: "10",
	key: "1mglay"
}], ["path", {
	d: "M12 6v6l4 2",
	key: "mmk7yg"
}]]), Oe = r("cloud-off", [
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
]), ke = r("diff", [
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
]), S = r("git-pull-request-arrow", [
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
]), C = /* @__PURE__ */ t(m(), 1), w = "mapsvg:preview-pointerdown";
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
}), T = re();
function Ne(e) {
	let t = a();
	t?.id === e.mapId && e.capture(t.getData());
}
var E = "bg-transparent text-muted-foreground shadow-none transition-colors hover:bg-transparent hover:text-foreground focus-visible:bg-transparent focus-visible:text-foreground data-[state=open]:text-foreground dark:hover:bg-transparent", D = /* @__PURE__ */ new WeakSet(), O = "Saved on this device. Waiting to sync with the server.";
function k({ label: e, tooltip: t = e, children: n, className: r, ...a }) {
	return /* @__PURE__ */ (0, T.jsxs)(d, { children: [/* @__PURE__ */ (0, T.jsx)(p, {
		asChild: !0,
		children: /* @__PURE__ */ (0, T.jsx)(i, {
			type: "button",
			size: "icon-xs",
			variant: "ghost",
			"aria-label": e,
			className: s(E, r),
			...a,
			children: n
		})
	}), /* @__PURE__ */ (0, T.jsx)(u, { children: t })] });
}
function Pe({ disabled: e, onPull: t, onBranch: n }) {
	return /* @__PURE__ */ (0, T.jsxs)("div", {
		className: "flex shrink-0 flex-wrap gap-2",
		children: [/* @__PURE__ */ (0, T.jsxs)(i, {
			type: "button",
			size: "xs",
			variant: "outline",
			disabled: e,
			onClick: t,
			children: [/* @__PURE__ */ (0, T.jsx)(S, { "aria-hidden": "true" }), "Pull changes"]
		}), /* @__PURE__ */ (0, T.jsxs)(i, {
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
	return /* @__PURE__ */ (0, T.jsx)(i, {
		asChild: !0,
		size: t,
		variant: "secondary",
		className: s("bg-blue-50 font-semibold text-blue-700 hover:bg-blue-100 dark:bg-blue-950 dark:text-blue-200 dark:hover:bg-blue-900", n),
		children: /* @__PURE__ */ (0, T.jsxs)("a", {
			href: e,
			children: [/* @__PURE__ */ (0, T.jsx)(h, { "aria-hidden": "true" }), "Open in old editor"]
		})
	});
}
var Ie = "pointer-events-none absolute right-1 top-1/2 -translate-y-1/2 flex items-center gap-0.5 opacity-0 transition-opacity group-hover:pointer-events-auto group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:opacity-100 [@media(hover:none)]:pointer-events-auto [@media(hover:none)]:opacity-100", Le = "pr-2 group-hover:pr-28 group-focus-within:pr-28 [@media(hover:none)]:pr-28";
function Re({ title: e, label: t, disabled: n, onSave: r, onCancel: i }) {
	let [a, o] = (0, C.useState)(e), s = (0, C.useRef)(!1), c = (0, C.useRef)(!1);
	async function l() {
		if (s.current || c.current) return;
		let t = a.trim();
		if (!t || t === e) {
			c.current = !0, i();
			return;
		}
		s.current = !0;
		try {
			await r(t) && (c.current = !0);
		} finally {
			s.current = !1;
		}
	}
	return /* @__PURE__ */ (0, T.jsx)(oe, {
		"aria-label": t,
		autoFocus: !0,
		disabled: n,
		value: a,
		onFocus: (e) => e.currentTarget.select(),
		onChange: (e) => o(e.target.value),
		onBlur: () => void l(),
		onKeyDown: (e) => {
			e.nativeEvent.isComposing || (e.key === "Enter" && (e.preventDefault(), e.stopPropagation(), l()), e.key === "Escape" && (e.preventDefault(), e.stopPropagation(), s.current || (c.current = !0, i())));
		}
	});
}
function A({ session: e, disabled: t, onReplace: r, onCheckout: a, onPull: re, open: oe, onOpenChange: m, overflowAnchor: S }) {
	let [Ae, Me] = (0, C.useState)(!1), E = oe ?? Ae, A = m ?? Me, j = (0, C.useRef)(!1), M = (0, C.useRef)(!1), [N, ze] = (0, C.useState)(!1), [P, F] = (0, C.useState)(null), [I, L] = (0, C.useState)(null), [R, z] = (0, C.useState)(null), [B, Be] = (0, C.useState)(null), V = e.active, H = V?.draft.migration ? V.draft.id : null, U = (0, C.useRef)(null), [Ve, W] = (0, C.useState)(null);
	(0, C.useEffect)(() => {
		if (!e.ready) return;
		let n = H === null ? null : `${e.mapId}:${H}`;
		if (n === null) {
			U.current = null, W(null);
			return;
		}
		t || n === U.current || (U.current = n, A(!1), W(H));
	}, [
		e,
		e.ready,
		H,
		t,
		A
	]);
	let G = "The server has a newer version of this draft. Your local copy is retained.", K = V?.conflicted ? G : V?.dirty && !V.localSaved ? V.localError : void 0, He = V && (V.localSaved || !V.dirty), q = e.offline && V?.localSaved, J = e.busy ? "Saving draft…" : K ?? (He ? q ? O : "Draft saved" : "Saving draft…"), Ue = e.offline;
	(0, C.useEffect)(() => {
		Ue ? J === O && !D.has(e) && (D.add(e), f.info(O)) : D.delete(e) && f.success("Connection to the server restored.");
	}, [
		e,
		Ue,
		J
	]);
	let Y = N || t || e.busy || e.transitioning, X = Y || e.offline;
	async function Z(t, n = !1) {
		Ne(e), ze(!0), F(null), n && e.setTransitioning(!0);
		try {
			return await t(), n && r(), !0;
		} catch (e) {
			return F(e instanceof Error ? e.message : String(e)), !1;
		} finally {
			ze(!1), n && e.setTransitioning(!1);
		}
	}
	let We = (t) => t === e.publishedVersionId ? `[mapsvg id="${e.mapId}"]` : `[mapsvg id="${e.mapId}" version="${t}"]`;
	async function Ge(e) {
		F(null);
		try {
			await navigator.clipboard.writeText(We(e)), f.success("Shortcode copied");
		} catch {
			F("Could not copy shortcode. Check your browser clipboard permissions.");
		}
	}
	async function Ke(t) {
		await Z(async () => {
			let n = e.copies.get(t), r = structuredClone(n.snapshot), i = e.publishedVersionId, a = i === null ? {} : (await e.versionSnapshot(i)).options;
			Be({
				title: n.draft.title,
				changes: je(a, r.options)
			}), A(!1);
		});
	}
	function Q(t, n) {
		Z(() => e.create(void 0, t, n), !0);
	}
	(0, C.useEffect)(() => {
		E && e.ready && !e.offline && e.refreshHistory().catch((e) => F(String(e)));
	}, [E, e]), (0, C.useEffect)(() => {
		if (!E) return;
		let e = () => {
			M.current = !0, A(!1), L(null);
		};
		return window.addEventListener(w, e), () => window.removeEventListener(w, e);
	}, [E, A]);
	let qe = e.versions.filter((t) => t.published_at || t.kind === "publication" || t.id === e.publishedVersionId), $ = qe.find((t) => t.id === e.publishedVersionId), Je = qe.filter((t) => t.id !== e.publishedVersionId);
	function Ye(t, r) {
		let i = I?.kind === "version" && I.id === t.id;
		return /* @__PURE__ */ (0, T.jsxs)("div", {
			"data-version-id": t.id,
			"data-version-status": r ? "published" : "history",
			className: s("group relative flex min-h-8 min-w-0 items-center gap-2 rounded-md pl-2 text-xs hover:bg-muted/50", i ? "pr-2" : "pr-2 hover:pr-28 focus-within:pr-28 [@media(hover:none)]:pr-28"),
			children: [
				i ? /* @__PURE__ */ (0, T.jsx)(Re, {
					label: "Version name",
					title: I.title,
					disabled: N,
					onCancel: () => L(null),
					onSave: async (n) => {
						let r = await Z(() => e.renameVersion(t.id, n, I.title));
						return r && L(null), r;
					}
				}) : /* @__PURE__ */ (0, T.jsx)("span", {
					className: "min-w-0 flex-1 truncate font-normal",
					title: t.title,
					children: t.title
				}),
				/* @__PURE__ */ (0, T.jsxs)(Ce, {
					variant: "secondary",
					className: s("shrink-0 text-[10px]", r && "border-green-200 bg-green-50 text-green-700 dark:border-green-800 dark:bg-green-950 dark:text-green-300", !i && "group-hover:hidden group-focus-within:hidden [@media(hover:none)]:hidden"),
					children: [
						t.engine === 8 ? "v8 · " : "",
						"version ",
						t.id
					]
				}),
				i ? null : /* @__PURE__ */ (0, T.jsxs)("div", {
					className: Ie,
					children: [
						r ? /* @__PURE__ */ (0, T.jsx)(k, {
							label: "Unpublish",
							disabled: X,
							onClick: () => void Z(() => e.unpublish(t.id)),
							children: /* @__PURE__ */ (0, T.jsx)(De, {})
						}) : /* @__PURE__ */ (0, T.jsx)(k, {
							label: "Publish version",
							tooltip: "Publish",
							disabled: X,
							onClick: () => void Z(async () => {
								a(await e.checkout(t.id));
							}),
							children: /* @__PURE__ */ (0, T.jsx)(b, {})
						}),
						/* @__PURE__ */ (0, T.jsx)(k, {
							label: "Rename version",
							tooltip: "Rename",
							disabled: X,
							onClick: () => {
								L({
									kind: "version",
									id: t.id,
									title: t.title
								}), F(null);
							},
							children: /* @__PURE__ */ (0, T.jsx)(ge, {})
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
							children: /* @__PURE__ */ (0, T.jsx)(n, {})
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
				A(e), e || L(null);
			},
			children: [
				S ? /* @__PURE__ */ (0, T.jsx)(ye, { virtualRef: S }) : null,
				/* @__PURE__ */ (0, T.jsx)(ve, {
					asChild: !0,
					children: /* @__PURE__ */ (0, T.jsxs)(i, {
						type: "button",
						size: "xs",
						variant: "outline",
						"aria-label": "Versions",
						className: "gap-2",
						disabled: t || !e.ready,
						children: [/* @__PURE__ */ (0, T.jsxs)(d, { children: [/* @__PURE__ */ (0, T.jsx)(p, {
							asChild: !0,
							children: /* @__PURE__ */ (0, T.jsx)("span", {
								className: "inline-flex",
								children: /* @__PURE__ */ (0, T.jsx)(x, {})
							})
						}), /* @__PURE__ */ (0, T.jsx)(u, {
							side: "bottom",
							children: "Drafts and version history"
						})] }), V ? /* @__PURE__ */ (0, T.jsxs)(d, { children: [/* @__PURE__ */ (0, T.jsx)(p, {
							asChild: !0,
							children: /* @__PURE__ */ (0, T.jsx)("span", {
								role: "status",
								"aria-label": J,
								"data-slot": "draft-save-status",
								className: s("inline-flex text-muted-foreground", !e.busy && K && "text-amber-600"),
								children: e.busy || !K && !He ? /* @__PURE__ */ (0, T.jsx)(c, {
									className: "animate-spin",
									"aria-hidden": "true"
								}) : K ? /* @__PURE__ */ (0, T.jsx)(Se, { "aria-hidden": "true" }) : q ? /* @__PURE__ */ (0, T.jsx)(Oe, { "aria-hidden": "true" }) : /* @__PURE__ */ (0, T.jsx)(o, { "aria-hidden": "true" })
							})
						}), /* @__PURE__ */ (0, T.jsx)(u, {
							side: "bottom",
							children: J
						})] }) : null]
					})
				}),
				/* @__PURE__ */ (0, T.jsxs)(be, {
					align: "end",
					onEscapeKeyDown: (e) => {
						I !== null && e.preventDefault();
					},
					onCloseAutoFocus: (e) => {
						B || R || j.current || M.current ? e.preventDefault() : S && (e.preventDefault(), S.current?.focus()), j.current = !1, M.current = !1;
					},
					className: "w-[500px] max-w-[calc(100vw-2rem)] p-0",
					children: [
						e.offline ? /* @__PURE__ */ (0, T.jsx)("p", {
							role: "status",
							className: "px-3 pt-2 text-xs text-amber-700",
							children: "Server unavailable. Editing local drafts; synchronization will retry automatically."
						}) : null,
						P ? /* @__PURE__ */ (0, T.jsx)("p", {
							role: "alert",
							className: "px-3 pt-2 text-xs text-destructive",
							children: P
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
										}), /* @__PURE__ */ (0, T.jsxs)(d, { children: [/* @__PURE__ */ (0, T.jsx)(p, {
											asChild: !0,
											children: /* @__PURE__ */ (0, T.jsx)("span", {
												className: "inline-flex",
												children: /* @__PURE__ */ (0, T.jsxs)(i, {
													variant: "secondary",
													size: "xs",
													disabled: X,
													onClick: () => Q(),
													children: [/* @__PURE__ */ (0, T.jsx)(_e, { "aria-hidden": "true" }), "New"]
												})
											})
										}), /* @__PURE__ */ (0, T.jsx)(u, { children: "Create new draft" })] })]
									}),
									/* @__PURE__ */ (0, T.jsxs)("div", {
										className: "max-h-[360px] space-y-0.5 overflow-y-auto",
										children: [[...e.copies.values()].sort((e, t) => t.draft.id - e.draft.id).map((t) => /* @__PURE__ */ (0, T.jsx)("div", {
											"data-draft-id": t.draft.id,
											"data-active": t.draft.id === e.activeId,
											className: `group relative rounded-md text-xs ${t.draft.id === e.activeId ? "bg-muted" : "hover:bg-muted/50"}`,
											children: I?.kind === "draft" && I.id === t.draft.id ? /* @__PURE__ */ (0, T.jsxs)("div", {
												className: "flex min-h-8 items-center gap-2 px-2",
												children: [/* @__PURE__ */ (0, T.jsx)(Re, {
													label: "Draft name",
													title: I.title,
													disabled: N,
													onCancel: () => L(null),
													onSave: async (n) => {
														let r = await Z(() => e.rename(t.draft.id, n));
														return r && L(null), r;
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
												className: s("flex min-h-8 w-full min-w-0 cursor-pointer items-center gap-2 rounded-md pl-2 text-left outline-none focus-visible:ring-2 focus-visible:ring-ring disabled:cursor-default", Le),
												onClick: () => {
													t.draft.id === e.activeId ? t.draft.migration && (A(!1), W(t.draft.id)) : Z(() => e.select(t.draft.id), !0);
												},
												children: [
													/* @__PURE__ */ (0, T.jsx)("span", {
														className: "min-w-0 truncate font-normal",
														title: t.draft.title,
														children: t.draft.title
													}),
													t.draft.migration ? /* @__PURE__ */ (0, T.jsx)(Ce, {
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
														"aria-label": G,
														children: /* @__PURE__ */ (0, T.jsx)("title", { children: G })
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
															await e.publish(n, t.draft.id), a(n);
														}),
														children: /* @__PURE__ */ (0, T.jsx)(b, {})
													}),
													/* @__PURE__ */ (0, T.jsx)(k, {
														label: "Rename draft",
														disabled: X || t.conflicted,
														onClick: () => {
															L({
																kind: "draft",
																id: t.draft.id,
																title: t.draft.title
															}), F(null);
														},
														children: /* @__PURE__ */ (0, T.jsx)(ge, {})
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
															Ne(e), F(null), z({
																id: t.draft.id,
																title: t.draft.title
															}), A(!1);
														},
														children: /* @__PURE__ */ (0, T.jsx)(he, {})
													})
												]
											})] })
										}, t.draft.id)), e.copies.size === 0 ? /* @__PURE__ */ (0, T.jsx)("p", {
											className: "px-1 py-2 text-xs text-muted-foreground",
											children: "No drafts"
										}) : null]
									}),
									V?.conflicted ? /* @__PURE__ */ (0, T.jsxs)("div", {
										className: "mt-2 space-y-2",
										children: [/* @__PURE__ */ (0, T.jsx)("p", {
											className: "text-xs text-muted-foreground",
											children: "Pull changes replaces local edits with the server copy."
										}), /* @__PURE__ */ (0, T.jsx)(Pe, {
											disabled: X,
											onPull: () => {
												j.current = !0, A(!1), re();
											},
											onBranch: () => Q()
										})]
									}) : null,
									e.recoveries.map((e) => /* @__PURE__ */ (0, T.jsxs)(i, {
										className: "mt-2 max-w-full",
										size: "xs",
										variant: "outline",
										disabled: X,
										onClick: () => Q(void 0, e.snapshot),
										children: ["Recover: ", e.title]
									}, e.key)),
									V?.serverError || V?.localError ? /* @__PURE__ */ (0, T.jsxs)("div", {
										className: "mt-2 text-xs text-destructive",
										role: "alert",
										children: [V.conflicted ? G : V.serverError ?? V.localError, V.dirty && !V.conflicted ? /* @__PURE__ */ (0, T.jsx)(i, {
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
		/* @__PURE__ */ (0, T.jsx)(fe, {
			open: Ve !== null && Ve === H,
			onOpenChange: (e) => {
				e || W(null);
			},
			children: /* @__PURE__ */ (0, T.jsxs)(se, {
				className: "sm:max-w-lg",
				children: [
					/* @__PURE__ */ (0, T.jsxs)(te, { children: [/* @__PURE__ */ (0, T.jsx)(ue, { children: "Review your migrated draft before publishing" }), /* @__PURE__ */ (0, T.jsx)(pe, { children: "This draft is a separate v9 copy of your v8 map." })] }),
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
					/* @__PURE__ */ (0, T.jsxs)(l, {
						className: "gap-2",
						children: [$?.engine === 8 && $.old_editor_url ? /* @__PURE__ */ (0, T.jsx)(Fe, {
							href: $.old_editor_url,
							size: "sm"
						}) : null, /* @__PURE__ */ (0, T.jsx)(i, {
							size: "sm",
							onClick: () => W(null),
							children: "Continue editing draft"
						})]
					})
				]
			})
		}),
		/* @__PURE__ */ (0, T.jsx)(fe, {
			open: B !== null,
			onOpenChange: (e) => {
				e || (Be(null), A(!0));
			},
			children: /* @__PURE__ */ (0, T.jsxs)(se, {
				"aria-describedby": void 0,
				className: "flex max-h-[calc(100dvh-2rem)] flex-col gap-3 overflow-hidden p-4 sm:max-w-3xl",
				children: [/* @__PURE__ */ (0, T.jsx)(te, {
					className: "shrink-0 pr-6",
					children: /* @__PURE__ */ (0, T.jsxs)(ue, {
						className: "text-base",
						children: [B?.title, " — changes"]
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
						children: [/* @__PURE__ */ (0, T.jsx)(we, {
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
						}), /* @__PURE__ */ (0, T.jsx)(Te, { children: B?.changes.length === 0 ? /* @__PURE__ */ (0, T.jsx)(v, { children: /* @__PURE__ */ (0, T.jsx)(y, {
							colSpan: 3,
							className: "py-6 text-center text-muted-foreground",
							children: "No changes"
						}) }) : B?.changes.map((e) => /* @__PURE__ */ (0, T.jsxs)(v, { children: [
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
		/* @__PURE__ */ (0, T.jsx)(ce, {
			open: R !== null,
			onOpenChange: (e) => {
				!e && !N && (z(null), A(!0));
			},
			children: /* @__PURE__ */ (0, T.jsxs)(ne, { children: [
				/* @__PURE__ */ (0, T.jsxs)(ae, { children: [/* @__PURE__ */ (0, T.jsx)(ie, { children: "Delete draft?" }), /* @__PURE__ */ (0, T.jsxs)(de, { children: [
					"“",
					R?.title,
					"” will be deleted, including its unpublished changes. Published versions are kept."
				] })] }),
				P ? /* @__PURE__ */ (0, T.jsx)("p", {
					role: "alert",
					className: "text-xs text-destructive",
					children: P
				}) : null,
				/* @__PURE__ */ (0, T.jsxs)(le, { children: [/* @__PURE__ */ (0, T.jsx)(ee, {
					size: "sm",
					disabled: N,
					children: "Cancel"
				}), /* @__PURE__ */ (0, T.jsx)(me, {
					size: "sm",
					variant: "destructive",
					disabled: N,
					onClick: (t) => {
						t.preventDefault(), R && Z(async () => {
							await e.deleteDraft(R.id), z(null), A(!0);
						}, R.id === e.activeId);
					},
					children: "Delete"
				})] })
			] })
		})
	] });
}
//#endregion
export { b as a, x as i, Me as n, Ae as r, A as t };

//# sourceMappingURL=AppVersions-C04TQ_Ap.js.map