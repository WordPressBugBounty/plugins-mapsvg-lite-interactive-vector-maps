import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { At as t, Br as n, Ci as r, Ct as i, Lr as a, Rr as o, St as s, Tr as c, Tt as l, bt as ee, cr as te, fr as ne, mn as u, mr as re, pr as ie, ur as ae, vi as d, wt as oe, xr as f, xt as se } from "./admin-startup-DR7ZXM3e.js";
import { i as p, n as m, r as h, t as g } from "./tabs-BhBSnDfO.js";
import { i as ce, t as le } from "./use-admin-catalog-D5eX7G7h.js";
import { t as ue } from "./upload-B3ZaLHoh.js";
import { i as de, n as fe, t as pe } from "./input-group-DxRZzp3w.js";
import { t as me } from "./svg-assets-DcGT3GIc.js";
var he = a("map-pinned", [
	["path", {
		d: "M18 8c0 3.613-3.869 7.429-5.393 8.795a1 1 0 0 1-1.214 0C9.87 15.429 6 11.613 6 8a6 6 0 0 1 12 0",
		key: "11u0oz"
	}],
	["circle", {
		cx: "12",
		cy: "8",
		r: "2",
		key: "1822b1"
	}],
	["path", {
		d: "M8.714 14h-3.71a1 1 0 0 0-.948.683l-2.004 6A1 1 0 0 0 3 22h18a1 1 0 0 0 .948-1.316l-2-6a1 1 0 0 0-.949-.684h-3.712",
		key: "q8zwxj"
	}]
]), _ = /* @__PURE__ */ e(r(), 1), v = d();
function ge({ files: e, label: t, query: r, onQueryChange: i, onSelect: a, selectedUrl: o, disabled: s, actions: c }) {
	let l = (0, _.useMemo)(() => {
		let t = r.trim().toLowerCase();
		return e.filter((e) => !t || [
			e.name,
			e.pathShort,
			e.relativeUrl
		].join(" ").toLowerCase().includes(t));
	}, [e, r]), ee = u().homeUrl || window.location.origin;
	return /* @__PURE__ */ (0, v.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col gap-3",
		children: [/* @__PURE__ */ (0, v.jsxs)("div", {
			className: "flex shrink-0 flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, v.jsxs)(pe, {
				className: "min-w-0 flex-1",
				"data-disabled": s || void 0,
				children: [/* @__PURE__ */ (0, v.jsx)(fe, { children: /* @__PURE__ */ (0, v.jsx)(f, { "aria-hidden": "true" }) }), /* @__PURE__ */ (0, v.jsx)(de, {
					"aria-label": `Search ${t}`,
					placeholder: `Search ${t}...`,
					value: r,
					disabled: s,
					onChange: (e) => i(e.target.value)
				})]
			}), c]
		}), /* @__PURE__ */ (0, v.jsx)("div", {
			"data-slot": "map-file-gallery",
			className: "min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1",
			children: l.length === 0 ? /* @__PURE__ */ (0, v.jsxs)("p", {
				className: "py-12 text-center text-sm text-muted-foreground",
				children: [
					"No ",
					t,
					" found."
				]
			}) : /* @__PURE__ */ (0, v.jsx)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
				children: l.map((e) => /* @__PURE__ */ (0, v.jsxs)("button", {
					type: "button",
					"aria-label": `Select ${e.name}`,
					"aria-pressed": o == null ? void 0 : o === e.relativeUrl,
					"data-map-file": e.relativeUrl,
					disabled: s,
					className: n("flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-xl border bg-background text-left hover:bg-accent disabled:pointer-events-none disabled:opacity-50", o === e.relativeUrl && "border-primary ring-2 ring-primary/30"),
					onClick: () => a(e),
					children: [/* @__PURE__ */ (0, v.jsx)("div", {
						className: "flex h-32 w-full items-center justify-center bg-muted/20 p-3",
						children: /* @__PURE__ */ (0, v.jsx)("img", {
							src: new URL(e.relativeUrl, ee).href,
							alt: "",
							loading: "lazy",
							className: "max-h-full max-w-full object-contain"
						})
					}), /* @__PURE__ */ (0, v.jsxs)("div", {
						className: "min-w-0 border-t px-3 py-2",
						children: [/* @__PURE__ */ (0, v.jsx)("div", {
							className: "truncate text-sm font-medium",
							children: e.name
						}), /* @__PURE__ */ (0, v.jsx)("div", {
							className: "truncate text-xs text-muted-foreground",
							children: e.pathShort
						})]
					})]
				}, e.assetId ? `asset:${e.assetId}` : e.relativeUrl))
			})
		})]
	});
}
//#endregion
//#region src/components/CreateMapDialog.tsx
function y(e) {
	return e.replace(/\.[^.]+$/, "").trim() || "New map";
}
function b(e) {
	return e.origin ?? (e.pathShort.includes("uploads/") || e.relativeUrl.includes("/uploads/") ? "uploads" : "library");
}
var x = "Upload an SVG containing geoViewBox calibration and a Google map screenshot/template background.";
function S(e) {
	let t = e;
	return t?.geoCalibrated === !0 && t.googleOverlay === !0;
}
function C(e) {
	try {
		let t = new URL(e, u().homeUrl || window.location.origin);
		if (t.protocol === "http:" || t.protocol === "https:") return t.href;
	} catch {}
}
function w({ open: e, svgFiles: n, imageFiles: r, onOpenChange: a, onUploaded: d, onImageUploaded: f, onDownloadGoogleOverlay: de, onCreated: fe }) {
	let pe = (0, _.useId)(), w = (0, _.useRef)(null), T = (0, _.useRef)(null), [E, _e] = (0, _.useState)("svg"), [D, O] = (0, _.useState)("empty"), [ve, k] = (0, _.useState)(!1), [A, j] = (0, _.useState)("library"), [ye, M] = (0, _.useState)(""), [N, P] = (0, _.useState)(null), [F, I] = (0, _.useState)(null), [be, L] = (0, _.useState)(null), [R, z] = (0, _.useState)(!1), [B, V] = (0, _.useState)(null), [xe, H] = (0, _.useState)(n), [Se, U] = (0, _.useState)(!1), W = u().deferredCatalogs === !0, G = le("svg", W && e && E === "svg", n), Ce = le("image", W && e && E === "image", r), we = W ? G.files : xe, K = E === "image" ? Ce : G, Te = W ? K.loading : Se, q = (0, _.useRef)(0), J = (0, _.useRef)(!1), Y = (0, _.useRef)(!0), X = (0, _.useRef)(e);
	X.current = e, (0, _.useEffect)(() => {
		if (H(n), W || !e || !u().svgRegistryEnabled) return;
		let t = new AbortController();
		return U(!0), me(n, t.signal).then((e) => {
			t.signal.aborted || (H(e), P((t) => {
				let n = t;
				return n?.assetId ? e.find((e) => e.assetId === n.assetId) ?? t : t;
			}));
		}).catch((e) => {
			t.signal.aborted || V(e instanceof Error ? e.message : "The SVG library could not be loaded.");
		}).finally(() => {
			t.signal.aborted || U(!1);
		}), () => {
			t.abort(), U(!1);
		};
	}, [
		e,
		n,
		W
	]), (0, _.useEffect)(() => {
		!W || G.loading || G.error || P((e) => {
			let t = e;
			return t?.assetId ? G.files.find((e) => e.assetId === t.assetId) ?? e : e;
		});
	}, [
		W,
		G.loading,
		G.error,
		G.files
	]), (0, _.useEffect)(() => (Y.current = !0, () => {
		Y.current = !1, q.current += 1;
	}), []), (0, _.useEffect)(() => {
		q.current += 1, J.current = !1, z(!1), k(!1), V(null), e && (_e("svg"), O("empty"), j("library"), M(""), P(null), I(null), L(null));
	}, [e]);
	let Z = (e) => {
		e || (q.current += 1, X.current = !1), a(e);
	}, Q = () => {
		P(null), I(null), L(null), V(null), M(""), w.current && (w.current.value = "");
	}, Ee = (e) => {
		P(e), I(null), L(null), V(null);
	}, De = async (e) => {
		if (J.current) return;
		J.current = !0, z(!0), k(!0), P(null), I(null), V(null);
		let t = q.current, n = () => Y.current && X.current && q.current === t;
		try {
			let t = await l(e, !0);
			if (!n()) return;
			if (!S(t)) throw Error(x);
			if (!C(t.relativeUrl)) throw Error("The uploaded overlay does not have a valid preview URL.");
			d(t), P(t);
		} catch (e) {
			n() && V(e instanceof Error ? e.message : "Overlay upload failed.");
		} finally {
			n() && (J.current = !1, z(!1), k(!1));
		}
	}, Oe = async (e, t) => {
		if (J.current) return;
		if (E === "google" && D === "overlay" && (!S(t) || !C(t.relativeUrl))) {
			V(x);
			return;
		}
		if (E !== "google" && !t && !e) {
			V(`Choose ${E === "image" ? "an image" : "an SVG file"} from the gallery or upload one.`);
			return;
		}
		J.current = !0, z(!0), V(null);
		let n = q.current, r = () => Y.current && X.current && q.current === n;
		try {
			let n = E === "google" && D === "empty" || e ? null : t, a = e ? null : be;
			if (e && E !== "google") {
				if (n = E === "image" ? await oe(e) : await l(e), !r()) return;
				E === "image" ? f(n) : d(n), P(n), I(null), j("uploads"), w.current && (w.current.value = "");
			}
			if (!r()) return;
			if (E === "google" && n && !S(n)) throw Error(x);
			if (E === "image" && n && !a) {
				if (a = await s(n), !r()) return;
				L(a);
			}
			if (!r()) return;
			if (E === "google" || n?.googleOverlay) {
				let e = u().options;
				if (typeof e?.google_api_key != "string" || !e.google_api_key.trim()) throw Error("Configure your Google Maps API key in Settings before creating a Google map.");
			}
			let o = E === "google" && !n ? await ee("Google map") : E === "google" ? await se(y(n.name), n.relativeUrl) : await i(y(n.name), a?.relativeUrl ?? n.relativeUrl);
			if (!Y.current) return;
			fe(o, r()), r() && Z(!1);
		} catch (e) {
			r() && V(e instanceof Error ? e.message : "Map creation failed.");
		} finally {
			r() && (J.current = !1, z(!1));
		}
	}, ke = E === "image" ? "Upload image file" : E === "google" ? "Upload Google Maps overlay SVG" : "Upload SVG file", Ae = /* @__PURE__ */ (0, v.jsx)(t, {
		ref: w,
		id: `${pe}-file`,
		"aria-label": ke,
		type: "file",
		accept: E === "image" ? ".png,.jpg,.jpeg,.gif,.webp,image/png,image/jpeg,image/gif,image/webp" : ".svg,image/svg+xml",
		disabled: R,
		className: "hidden",
		onChange: (e) => {
			let t = e.target.files?.[0] ?? null;
			e.currentTarget.value = "", I(t), P(null), L(null), V(null), E === "google" && D === "overlay" && t && De(t);
		}
	}), je = E === "image" ? (W ? Ce.files : r).filter((e) => b(e) === "uploads" && /^uploads\/[^/]+$/.test(e.pathShort)) : we.filter((e) => b(e) === A), $ = E === "google" && D === "overlay" && S(N) ? C(N.relativeUrl) : void 0, Me = R || E === "google" && D === "overlay" && !$;
	return /* @__PURE__ */ (0, v.jsx)(te, {
		open: e,
		onOpenChange: Z,
		children: /* @__PURE__ */ (0, v.jsxs)(ae, {
			className: "flex h-[85vh] max-h-[900px] flex-col overflow-hidden sm:max-w-5xl",
			"aria-describedby": void 0,
			onOpenAutoFocus: (e) => {
				e.preventDefault(), T.current?.focus();
			},
			children: [/* @__PURE__ */ (0, v.jsx)(ie, {
				className: "shrink-0",
				children: /* @__PURE__ */ (0, v.jsx)(re, { children: "Create map" })
			}), /* @__PURE__ */ (0, v.jsxs)("form", {
				onSubmit: (e) => {
					e.preventDefault(), Oe(F, N);
				},
				className: "flex min-h-0 flex-1 flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, v.jsxs)(g, {
						value: E,
						onValueChange: (e) => {
							R || (_e(e), O("empty"), j(e === "image" ? "uploads" : "library"), Q());
						},
						className: "min-h-0 flex-1 gap-8",
						children: [/* @__PURE__ */ (0, v.jsxs)(h, {
							"aria-label": "Map type",
							className: "!h-11 w-full shrink-0",
							children: [
								/* @__PURE__ */ (0, v.jsxs)(p, {
									ref: T,
									value: "svg",
									disabled: R,
									className: "text-sm",
									children: [/* @__PURE__ */ (0, v.jsx)(c, {}), "SVG map"]
								}),
								/* @__PURE__ */ (0, v.jsxs)(p, {
									value: "image",
									disabled: R,
									className: "text-sm",
									children: [/* @__PURE__ */ (0, v.jsx)(ce, {}), "Image map"]
								}),
								/* @__PURE__ */ (0, v.jsxs)(p, {
									value: "google",
									disabled: R,
									className: "text-sm",
									children: [/* @__PURE__ */ (0, v.jsx)(he, {}), "Google map"]
								})
							]
						}), /* @__PURE__ */ (0, v.jsx)(m, {
							value: E,
							className: "flex min-h-0 flex-1 flex-col gap-4",
							onWheel: (e) => e.stopPropagation(),
							onTouchMove: (e) => e.stopPropagation(),
							children: E === "google" ? /* @__PURE__ */ (0, v.jsxs)(g, {
								value: D,
								onValueChange: (e) => {
									R || (O(e), Q());
								},
								className: "min-h-0 flex-1 gap-4",
								children: [/* @__PURE__ */ (0, v.jsx)("div", {
									"data-slot": "google-map-type-scroll",
									className: "min-w-0 max-w-full shrink-0 overflow-x-auto overscroll-x-contain",
									children: /* @__PURE__ */ (0, v.jsxs)(h, {
										"aria-label": "Google map type",
										className: "!h-9 w-max",
										children: [/* @__PURE__ */ (0, v.jsx)(p, {
											value: "empty",
											disabled: R,
											className: "flex-none whitespace-nowrap px-4 text-sm",
											children: "Google Map"
										}), /* @__PURE__ */ (0, v.jsx)(p, {
											value: "overlay",
											disabled: R,
											className: "flex-none whitespace-nowrap px-4 text-sm",
											children: "Google Map with custom overlay"
										})]
									})
								}), /* @__PURE__ */ (0, v.jsx)(m, {
									value: D,
									"data-slot": "google-map-creation",
									className: "min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain",
									children: D === "empty" ? /* @__PURE__ */ (0, v.jsx)(v.Fragment, { children: /* @__PURE__ */ (0, v.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Click “Create map” below to create an empty Google map, then add locations."
									}) }) : /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [
										/* @__PURE__ */ (0, v.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Download a geo-calibrated SVG template, draw your overlay in a vector editor, and upload the SVG here. MapSVG places it on Google Maps automatically. The template screenshot is removed from the live overlay; your original upload is kept."
										}),
										/* @__PURE__ */ (0, v.jsxs)("div", {
											"data-slot": "google-overlay-actions",
											className: "flex flex-wrap gap-3",
											children: [
												/* @__PURE__ */ (0, v.jsx)(o, {
													type: "button",
													variant: "outline",
													disabled: R,
													onClick: de,
													children: "Download template"
												}),
												Ae,
												/* @__PURE__ */ (0, v.jsxs)(o, {
													type: "button",
													variant: "outline",
													disabled: R,
													onClick: () => w.current?.click(),
													children: [/* @__PURE__ */ (0, v.jsx)(ue, {}), "Upload SVG overlay"]
												})
											]
										}),
										N && $ ? /* @__PURE__ */ (0, v.jsxs)("div", {
											"data-slot": "google-overlay-preview",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, v.jsx)("p", {
												className: "text-sm",
												children: N.name
											}), /* @__PURE__ */ (0, v.jsx)("img", {
												src: $,
												alt: `Google overlay preview: ${N.name}`,
												className: "max-h-96 max-w-full rounded-lg border object-contain"
											})]
										}) : null
									] })
								})]
							}) : /* @__PURE__ */ (0, v.jsxs)(v.Fragment, { children: [
								E === "svg" ? /* @__PURE__ */ (0, v.jsx)(g, {
									value: A,
									onValueChange: (e) => {
										R || (j(e), Q());
									},
									className: "shrink-0",
									children: /* @__PURE__ */ (0, v.jsxs)(h, {
										"aria-label": "File catalog",
										className: "!h-9",
										children: [/* @__PURE__ */ (0, v.jsx)(p, {
											value: "library",
											disabled: R,
											className: "px-4 text-sm",
											children: "Library"
										}), /* @__PURE__ */ (0, v.jsx)(p, {
											value: "uploads",
											disabled: R,
											className: "px-4 text-sm",
											children: "Uploads"
										})]
									})
								}) : null,
								Ae,
								F ? /* @__PURE__ */ (0, v.jsxs)("p", {
									"data-slot": "pending-map-file",
									className: "shrink-0 text-sm",
									children: ["Selected upload: ", F.name]
								}) : null,
								W && K.loading ? /* @__PURE__ */ (0, v.jsx)("p", {
									role: "status",
									className: "text-sm text-muted-foreground",
									children: "Loading files…"
								}) : null,
								W && K.error ? /* @__PURE__ */ (0, v.jsxs)("div", {
									role: "alert",
									className: "text-sm text-destructive",
									children: [
										K.error,
										" ",
										/* @__PURE__ */ (0, v.jsx)(o, {
											type: "button",
											variant: "link",
											onClick: K.retry,
											children: "Retry"
										})
									]
								}) : null,
								/* @__PURE__ */ (0, v.jsx)(ge, {
									files: je,
									label: E === "image" ? "image files" : "SVG files",
									query: ye,
									onQueryChange: M,
									selectedUrl: N?.relativeUrl ?? "",
									onSelect: Ee,
									disabled: R || Te || !!(W && K.error),
									actions: E === "image" || A === "uploads" ? /* @__PURE__ */ (0, v.jsxs)(o, {
										type: "button",
										variant: "outline",
										disabled: R,
										onClick: () => w.current?.click(),
										children: [/* @__PURE__ */ (0, v.jsx)(ue, {}), E === "image" ? "Upload image" : "Upload SVG"]
									}) : void 0
								})
							] })
						})]
					}),
					B ? /* @__PURE__ */ (0, v.jsx)("p", {
						role: "alert",
						className: "shrink-0 text-sm text-destructive",
						children: B
					}) : null,
					/* @__PURE__ */ (0, v.jsxs)(ne, {
						className: "shrink-0",
						children: [/* @__PURE__ */ (0, v.jsx)(o, {
							type: "button",
							variant: "outline",
							onClick: () => Z(!1),
							children: "Cancel"
						}), /* @__PURE__ */ (0, v.jsx)(o, {
							type: "submit",
							disabled: Me || Te,
							children: R ? ve ? "Uploading…" : "Creating…" : "Create map"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { w as CreateMapDialog };

//# sourceMappingURL=CreateMapDialog-B3AXUbBJ.js.map