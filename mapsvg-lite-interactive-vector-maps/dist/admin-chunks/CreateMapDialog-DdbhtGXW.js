import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Bn as t, Br as n, Bt as r, Ca as i, Ft as a, Ir as o, It as s, Lt as ee, Pr as c, Qr as l, Rr as te, Rt as ne, di as u, dn as re, in as d, nn as ie, on as ae, pi as f, qr as oe, rn as p, ui as se, va as m, zr as ce, zt as le } from "./admin-startup-_-9Ux1Go.js";
import { i as h, n as ue, r as g, t as _ } from "./tabs-DjkA6-UH.js";
import { i as de, t as v } from "./use-admin-catalog-C9YZ3vHh.js";
import { t as fe } from "./sparkles-B3-QmbKi.js";
import { t as y } from "./upload-BVRvnkD1.js";
import { t as pe } from "./svg-assets-CzGOULcf.js";
var me = se("map-pinned", [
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
]), b = /* @__PURE__ */ e(i(), 1), x = m();
function he({ files: e, label: n, query: r, onQueryChange: i, onSelect: a, selectedUrl: o, disabled: s, actions: ee }) {
	let c = (0, b.useMemo)(() => {
		let t = r.trim().toLowerCase();
		return e.filter((e) => !t || [
			e.name,
			e.pathShort,
			e.relativeUrl
		].join(" ").toLowerCase().includes(t));
	}, [e, r]), l = t().homeUrl || window.location.origin;
	return /* @__PURE__ */ (0, x.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col gap-3",
		children: [/* @__PURE__ */ (0, x.jsxs)("div", {
			className: "flex shrink-0 flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, x.jsxs)(p, {
				className: "min-w-0 flex-1",
				"data-disabled": s || void 0,
				children: [/* @__PURE__ */ (0, x.jsx)(d, { children: /* @__PURE__ */ (0, x.jsx)(oe, { "aria-hidden": "true" }) }), /* @__PURE__ */ (0, x.jsx)(ae, {
					"aria-label": `Search ${n}`,
					placeholder: `Search ${n}...`,
					value: r,
					disabled: s,
					onChange: (e) => i(e.target.value)
				})]
			}), ee]
		}), /* @__PURE__ */ (0, x.jsx)("div", {
			"data-slot": "map-file-gallery",
			className: "min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1",
			children: c.length === 0 ? /* @__PURE__ */ (0, x.jsxs)("p", {
				className: "py-12 text-center text-sm text-muted-foreground",
				children: [
					"No ",
					n,
					" found."
				]
			}) : /* @__PURE__ */ (0, x.jsx)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
				children: c.map((e) => /* @__PURE__ */ (0, x.jsxs)("button", {
					type: "button",
					"aria-label": `Select ${e.name}`,
					"aria-pressed": o == null ? void 0 : o === e.relativeUrl,
					"data-map-file": e.relativeUrl,
					disabled: s,
					className: f("flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-xl border bg-background text-left hover:bg-accent disabled:pointer-events-none disabled:opacity-50", o === e.relativeUrl && "border-primary ring-2 ring-primary/30"),
					onClick: () => a(e),
					children: [/* @__PURE__ */ (0, x.jsx)("div", {
						className: "flex h-32 w-full items-center justify-center bg-muted/20 p-3",
						children: /* @__PURE__ */ (0, x.jsx)("img", {
							src: new URL(e.relativeUrl, l).href,
							alt: "",
							loading: "lazy",
							className: "max-h-full max-w-full object-contain"
						})
					}), /* @__PURE__ */ (0, x.jsxs)("div", {
						className: "min-w-0 border-t px-3 py-2",
						children: [/* @__PURE__ */ (0, x.jsx)("div", {
							className: "truncate text-sm font-medium",
							children: e.name
						}), /* @__PURE__ */ (0, x.jsx)("div", {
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
function S(e) {
	return e.replace(/\.[^.]+$/, "").trim() || "New map";
}
function ge(e) {
	return e.origin ?? (e.pathShort.includes("uploads/") || e.relativeUrl.includes("/uploads/") ? "uploads" : "library");
}
var C = "Upload an SVG containing geoViewBox calibration and a Google map screenshot/template background.";
function w(e) {
	let t = e;
	return t?.geoCalibrated === !0 && t.googleOverlay === !0;
}
function T(e) {
	try {
		let n = new URL(e, t().homeUrl || window.location.origin);
		if (n.protocol === "http:" || n.protocol === "https:") return n.href;
	} catch {}
}
function _e({ open: e, svgFiles: i, imageFiles: d, onOpenChange: ae, onUploaded: f, onImageUploaded: oe, onCreateWithAI: p, onDownloadGoogleOverlay: se, onCreated: m }) {
	let _e = (0, b.useId)(), E = (0, b.useRef)(null), ve = (0, b.useRef)(null), [D, ye] = (0, b.useState)("svg"), [O, k] = (0, b.useState)("empty"), [be, A] = (0, b.useState)(!1), [j, M] = (0, b.useState)("library"), [xe, N] = (0, b.useState)(""), [P, F] = (0, b.useState)(null), [I, L] = (0, b.useState)(null), [Se, R] = (0, b.useState)(null), [z, B] = (0, b.useState)(!1), [Ce, V] = (0, b.useState)(null), [we, Te] = (0, b.useState)(i), [Ee, H] = (0, b.useState)(!1), U = t().deferredCatalogs === !0, W = v("svg", U && e && D === "svg", i), De = v("image", U && e && D === "image", d), Oe = U ? W.files : we, G = D === "image" ? De : W, ke = U ? G.loading : Ee, K = (0, b.useRef)(0), q = (0, b.useRef)(!1), J = (0, b.useRef)(!0), Y = (0, b.useRef)(e);
	Y.current = e, (0, b.useEffect)(() => {
		if (Te(i), U || !e || !t().svgRegistryEnabled) return;
		let n = new AbortController();
		return H(!0), pe(i, n.signal).then((e) => {
			n.signal.aborted || (Te(e), F((t) => {
				let n = t;
				return n?.assetId ? e.find((e) => e.assetId === n.assetId) ?? t : t;
			}));
		}).catch((e) => {
			n.signal.aborted || V(e instanceof Error ? e.message : "The SVG library could not be loaded.");
		}).finally(() => {
			n.signal.aborted || H(!1);
		}), () => {
			n.abort(), H(!1);
		};
	}, [
		e,
		i,
		U
	]), (0, b.useEffect)(() => {
		!U || W.loading || W.error || F((e) => {
			let t = e;
			return t?.assetId ? W.files.find((e) => e.assetId === t.assetId) ?? e : e;
		});
	}, [
		U,
		W.loading,
		W.error,
		W.files
	]), (0, b.useEffect)(() => (J.current = !0, () => {
		J.current = !1, K.current += 1;
	}), []), (0, b.useEffect)(() => {
		K.current += 1, q.current = !1, B(!1), A(!1), V(null), e && (ye("svg"), k("empty"), M("library"), N(""), F(null), L(null), R(null));
	}, [e]);
	let X = (e) => {
		e || (K.current += 1, Y.current = !1), ae(e);
	}, Z = () => {
		F(null), L(null), R(null), V(null), N(""), E.current && (E.current.value = "");
	}, Ae = (e) => {
		F(e), L(null), R(null), V(null);
	}, je = async (e) => {
		if (q.current) return;
		q.current = !0, B(!0), A(!0), F(null), L(null), V(null);
		let t = K.current, n = () => J.current && Y.current && K.current === t;
		try {
			let t = await r(e, !0);
			if (!n()) return;
			if (!w(t)) throw Error(C);
			if (!T(t.relativeUrl)) throw Error("The uploaded overlay does not have a valid preview URL.");
			f(t), F(t);
		} catch (e) {
			n() && V(e instanceof Error ? e.message : "Overlay upload failed.");
		} finally {
			n() && (q.current = !1, B(!1), A(!1));
		}
	}, Me = async (e, n) => {
		if (q.current) return;
		if (D === "google" && O === "overlay" && (!w(n) || !T(n.relativeUrl))) {
			V(C);
			return;
		}
		if (D !== "google" && !n && !e) {
			V(`Choose ${D === "image" ? "an image" : "an SVG file"} from the gallery or upload one.`);
			return;
		}
		q.current = !0, B(!0), V(null);
		let i = K.current, o = () => J.current && Y.current && K.current === i;
		try {
			let i = D === "google" && O === "empty" || e ? null : n, c = e ? null : Se;
			if (e && D !== "google") {
				if (i = D === "image" ? await le(e) : await r(e), !o()) return;
				D === "image" ? oe(i) : f(i), F(i), L(null), M("uploads"), E.current && (E.current.value = "");
			}
			if (!o()) return;
			if (D === "google" && i && !w(i)) throw Error(C);
			if (D === "image" && i && !c) {
				if (c = await ee(i), !o()) return;
				R(c);
			}
			if (!o()) return;
			if (D === "google" || i?.googleOverlay) {
				let e = t().options;
				if (typeof e?.google_api_key != "string" || !e.google_api_key.trim()) throw Error("Configure your Google Maps API key in Settings before creating a Google map.");
			}
			let l = D === "google" && !i ? await a("Google map") : D === "google" ? await s(S(i.name), i.relativeUrl) : await ne(S(i.name), c?.relativeUrl ?? i.relativeUrl);
			if (!J.current) return;
			m(l, o()), o() && X(!1);
		} catch (e) {
			o() && V(e instanceof Error ? e.message : "Map creation failed.");
		} finally {
			o() && (q.current = !1, B(!1));
		}
	}, Ne = D === "image" ? "Upload image file" : D === "google" ? "Upload Google Maps overlay SVG" : "Upload SVG file", Q = /* @__PURE__ */ (0, x.jsx)(re, {
		ref: E,
		id: `${_e}-file`,
		"aria-label": Ne,
		type: "file",
		accept: D === "image" ? ".png,.jpg,.jpeg,.gif,.webp,image/png,image/jpeg,image/gif,image/webp" : ".svg,image/svg+xml",
		disabled: z,
		className: "hidden",
		onChange: (e) => {
			let t = e.target.files?.[0] ?? null;
			e.currentTarget.value = "", L(t), F(null), R(null), V(null), D === "google" && O === "overlay" && t && je(t);
		}
	}), Pe = D === "image" ? (U ? De.files : d).filter((e) => ge(e) === "uploads" && /^uploads\/[^/]+$/.test(e.pathShort)) : Oe.filter((e) => ge(e) === j), $ = D === "google" && O === "overlay" && w(P) ? T(P.relativeUrl) : void 0, Fe = z || D === "google" && O === "overlay" && !$;
	return /* @__PURE__ */ (0, x.jsx)(c, {
		open: e,
		onOpenChange: X,
		children: /* @__PURE__ */ (0, x.jsxs)(o, {
			className: "flex h-[85vh] max-h-[900px] flex-col overflow-hidden sm:max-w-5xl",
			"aria-describedby": void 0,
			onOpenAutoFocus: (e) => {
				e.preventDefault(), ve.current?.focus();
			},
			children: [/* @__PURE__ */ (0, x.jsx)(ce, {
				className: "shrink-0",
				children: /* @__PURE__ */ (0, x.jsx)(n, { children: "Create map" })
			}), /* @__PURE__ */ (0, x.jsxs)("form", {
				onSubmit: (e) => {
					e.preventDefault(), Me(I, P);
				},
				className: "flex min-h-0 flex-1 flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, x.jsxs)(_, {
						value: D,
						onValueChange: (e) => {
							z || (ye(e), k("empty"), M(e === "image" ? "uploads" : "library"), Z());
						},
						className: "min-h-0 flex-1 gap-8",
						children: [/* @__PURE__ */ (0, x.jsxs)("div", {
							className: "flex shrink-0 flex-wrap items-center gap-2",
							children: [/* @__PURE__ */ (0, x.jsxs)(g, {
								"aria-label": "Map type",
								className: "!h-11 min-w-0 flex-[3_1_24rem]",
								children: [
									/* @__PURE__ */ (0, x.jsxs)(h, {
										ref: ve,
										value: "svg",
										disabled: z,
										className: "text-sm",
										children: [/* @__PURE__ */ (0, x.jsx)(l, {}), "SVG map"]
									}),
									/* @__PURE__ */ (0, x.jsxs)(h, {
										value: "image",
										disabled: z,
										className: "text-sm",
										children: [/* @__PURE__ */ (0, x.jsx)(de, {}), "Image map"]
									}),
									/* @__PURE__ */ (0, x.jsxs)(h, {
										value: "google",
										disabled: z,
										className: "text-sm",
										children: [/* @__PURE__ */ (0, x.jsx)(me, {}), "Google map"]
									})
								]
							}), p && /* @__PURE__ */ (0, x.jsx)(ie, {
								label: "Start a new chat to create a map",
								children: /* @__PURE__ */ (0, x.jsxs)(u, {
									type: "button",
									size: "lg",
									className: "h-11 flex-1 text-sm",
									disabled: z,
									onClick: p,
									children: [/* @__PURE__ */ (0, x.jsx)(fe, {}), "Create with AI"]
								})
							})]
						}), /* @__PURE__ */ (0, x.jsx)(ue, {
							value: D,
							className: "flex min-h-0 flex-1 flex-col gap-4",
							onWheel: (e) => e.stopPropagation(),
							onTouchMove: (e) => e.stopPropagation(),
							children: D === "google" ? /* @__PURE__ */ (0, x.jsxs)(_, {
								value: O,
								onValueChange: (e) => {
									z || (k(e), Z());
								},
								className: "min-h-0 flex-1 gap-4",
								children: [/* @__PURE__ */ (0, x.jsx)("div", {
									"data-slot": "google-map-type-scroll",
									className: "min-w-0 max-w-full shrink-0 overflow-x-auto overscroll-x-contain",
									children: /* @__PURE__ */ (0, x.jsxs)(g, {
										"aria-label": "Google map type",
										className: "!h-9 w-max",
										children: [/* @__PURE__ */ (0, x.jsx)(h, {
											value: "empty",
											disabled: z,
											className: "flex-none whitespace-nowrap px-4 text-sm",
											children: "Google Map"
										}), /* @__PURE__ */ (0, x.jsx)(h, {
											value: "overlay",
											disabled: z,
											className: "flex-none whitespace-nowrap px-4 text-sm",
											children: "Google Map with custom overlay"
										})]
									})
								}), /* @__PURE__ */ (0, x.jsx)(ue, {
									value: O,
									"data-slot": "google-map-creation",
									className: "min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain",
									children: O === "empty" ? /* @__PURE__ */ (0, x.jsx)(x.Fragment, { children: /* @__PURE__ */ (0, x.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Click “Create map” below to create an empty Google map, then add locations."
									}) }) : /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
										/* @__PURE__ */ (0, x.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Download a geo-calibrated SVG template, draw your overlay in a vector editor, and upload the SVG here. MapSVG places it on Google Maps automatically. The template screenshot is removed from the live overlay; your original upload is kept."
										}),
										/* @__PURE__ */ (0, x.jsxs)("div", {
											"data-slot": "google-overlay-actions",
											className: "flex flex-wrap gap-3",
											children: [
												/* @__PURE__ */ (0, x.jsx)(u, {
													type: "button",
													variant: "outline",
													disabled: z,
													onClick: se,
													children: "Download template"
												}),
												Q,
												/* @__PURE__ */ (0, x.jsxs)(u, {
													type: "button",
													variant: "outline",
													disabled: z,
													onClick: () => E.current?.click(),
													children: [/* @__PURE__ */ (0, x.jsx)(y, {}), "Upload SVG overlay"]
												})
											]
										}),
										P && $ ? /* @__PURE__ */ (0, x.jsxs)("div", {
											"data-slot": "google-overlay-preview",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, x.jsx)("p", {
												className: "text-sm",
												children: P.name
											}), /* @__PURE__ */ (0, x.jsx)("img", {
												src: $,
												alt: `Google overlay preview: ${P.name}`,
												className: "max-h-96 max-w-full rounded-lg border object-contain"
											})]
										}) : null
									] })
								})]
							}) : /* @__PURE__ */ (0, x.jsxs)(x.Fragment, { children: [
								D === "svg" ? /* @__PURE__ */ (0, x.jsx)(_, {
									value: j,
									onValueChange: (e) => {
										z || (M(e), Z());
									},
									className: "shrink-0",
									children: /* @__PURE__ */ (0, x.jsxs)(g, {
										"aria-label": "File catalog",
										className: "!h-9",
										children: [/* @__PURE__ */ (0, x.jsx)(h, {
											value: "library",
											disabled: z,
											className: "px-4 text-sm",
											children: "Library"
										}), /* @__PURE__ */ (0, x.jsx)(h, {
											value: "uploads",
											disabled: z,
											className: "px-4 text-sm",
											children: "Uploads"
										})]
									})
								}) : null,
								Q,
								I ? /* @__PURE__ */ (0, x.jsxs)("p", {
									"data-slot": "pending-map-file",
									className: "shrink-0 text-sm",
									children: ["Selected upload: ", I.name]
								}) : null,
								U && G.loading ? /* @__PURE__ */ (0, x.jsx)("p", {
									role: "status",
									className: "text-sm text-muted-foreground",
									children: "Loading files…"
								}) : null,
								U && G.error ? /* @__PURE__ */ (0, x.jsxs)("div", {
									role: "alert",
									className: "text-sm text-destructive",
									children: [
										G.error,
										" ",
										/* @__PURE__ */ (0, x.jsx)(u, {
											type: "button",
											variant: "link",
											onClick: G.retry,
											children: "Retry"
										})
									]
								}) : null,
								/* @__PURE__ */ (0, x.jsx)(he, {
									files: Pe,
									label: D === "image" ? "image files" : "SVG files",
									query: xe,
									onQueryChange: N,
									selectedUrl: P?.relativeUrl ?? "",
									onSelect: Ae,
									disabled: z || ke || !!(U && G.error),
									actions: D === "image" || j === "uploads" ? /* @__PURE__ */ (0, x.jsxs)(u, {
										type: "button",
										variant: "outline",
										disabled: z,
										onClick: () => E.current?.click(),
										children: [/* @__PURE__ */ (0, x.jsx)(y, {}), D === "image" ? "Upload image" : "Upload SVG"]
									}) : void 0
								})
							] })
						})]
					}),
					Ce ? /* @__PURE__ */ (0, x.jsx)("p", {
						role: "alert",
						className: "shrink-0 text-sm text-destructive",
						children: Ce
					}) : null,
					/* @__PURE__ */ (0, x.jsxs)(te, {
						className: "shrink-0",
						children: [/* @__PURE__ */ (0, x.jsx)(u, {
							type: "button",
							variant: "outline",
							onClick: () => X(!1),
							children: "Cancel"
						}), /* @__PURE__ */ (0, x.jsx)(u, {
							type: "submit",
							disabled: Fe || ke,
							children: z ? be ? "Uploading…" : "Creating…" : "Create map"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { _e as CreateMapDialog };

//# sourceMappingURL=CreateMapDialog-DdbhtGXW.js.map