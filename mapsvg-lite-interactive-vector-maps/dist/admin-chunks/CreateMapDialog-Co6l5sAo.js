import { r as e } from "./rolldown-runtime-Dqa2HsxW.js";
import { Ct as t, Fr as n, Ir as r, Rr as i, St as a, br as o, bt as s, dr as c, fr as l, gi as u, kt as d, lr as ee, pn as f, pr as te, sr as ne, wr as re, wt as p, xi as m, xt as ie, yt as ae } from "./admin-startup-DQljtyXz.js";
import { i as h, n as g, r as _, t as v } from "./tabs-k95P0u8g.js";
import { r as oe, t as se } from "./use-admin-catalog-DNdmxlF1.js";
import { t as ce } from "./upload-SZBr-lti.js";
import { i as le, n as ue, t as de } from "./input-group-Vp_TblRh.js";
import { t as fe } from "./svg-assets-D1Y1DqXd.js";
var pe = n("map-pinned", [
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
]), y = /* @__PURE__ */ e(m(), 1), b = u();
function me({ files: e, label: t, query: n, onQueryChange: r, onSelect: a, selectedUrl: s, disabled: c, actions: l }) {
	let u = (0, y.useMemo)(() => {
		let t = n.trim().toLowerCase();
		return e.filter((e) => !t || [
			e.name,
			e.pathShort,
			e.relativeUrl
		].join(" ").toLowerCase().includes(t));
	}, [e, n]), d = f().homeUrl || window.location.origin;
	return /* @__PURE__ */ (0, b.jsxs)("div", {
		className: "flex min-h-0 flex-1 flex-col gap-3",
		children: [/* @__PURE__ */ (0, b.jsxs)("div", {
			className: "flex shrink-0 flex-wrap items-center gap-2",
			children: [/* @__PURE__ */ (0, b.jsxs)(de, {
				className: "min-w-0 flex-1",
				"data-disabled": c || void 0,
				children: [/* @__PURE__ */ (0, b.jsx)(ue, { children: /* @__PURE__ */ (0, b.jsx)(o, { "aria-hidden": "true" }) }), /* @__PURE__ */ (0, b.jsx)(le, {
					"aria-label": `Search ${t}`,
					placeholder: `Search ${t}...`,
					value: n,
					disabled: c,
					onChange: (e) => r(e.target.value)
				})]
			}), l]
		}), /* @__PURE__ */ (0, b.jsx)("div", {
			"data-slot": "map-file-gallery",
			className: "min-h-0 flex-1 overflow-y-auto overscroll-contain pr-1",
			children: u.length === 0 ? /* @__PURE__ */ (0, b.jsxs)("p", {
				className: "py-12 text-center text-sm text-muted-foreground",
				children: [
					"No ",
					t,
					" found."
				]
			}) : /* @__PURE__ */ (0, b.jsx)("div", {
				className: "grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-4",
				children: u.map((e) => /* @__PURE__ */ (0, b.jsxs)("button", {
					type: "button",
					"aria-label": `Select ${e.name}`,
					"aria-pressed": s == null ? void 0 : s === e.relativeUrl,
					"data-map-file": e.relativeUrl,
					disabled: c,
					className: i("flex min-w-0 cursor-pointer flex-col overflow-hidden rounded-xl border bg-background text-left hover:bg-accent disabled:pointer-events-none disabled:opacity-50", s === e.relativeUrl && "border-primary ring-2 ring-primary/30"),
					onClick: () => a(e),
					children: [/* @__PURE__ */ (0, b.jsx)("div", {
						className: "flex h-32 w-full items-center justify-center bg-muted/20 p-3",
						children: /* @__PURE__ */ (0, b.jsx)("img", {
							src: new URL(e.relativeUrl, d).href,
							alt: "",
							loading: "lazy",
							className: "max-h-full max-w-full object-contain"
						})
					}), /* @__PURE__ */ (0, b.jsxs)("div", {
						className: "min-w-0 border-t px-3 py-2",
						children: [/* @__PURE__ */ (0, b.jsx)("div", {
							className: "truncate text-sm font-medium",
							children: e.name
						}), /* @__PURE__ */ (0, b.jsx)("div", {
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
function x(e) {
	return e.replace(/\.[^.]+$/, "").trim() || "New map";
}
function S(e) {
	return e.origin ?? (e.pathShort.includes("uploads/") || e.relativeUrl.includes("/uploads/") ? "uploads" : "library");
}
var C = "Upload an SVG containing geoViewBox calibration and a Google map screenshot/template background.";
function w(e) {
	let t = e;
	return t?.geoCalibrated === !0 && t.googleOverlay === !0;
}
function T(e) {
	try {
		let t = new URL(e, f().homeUrl || window.location.origin);
		if (t.protocol === "http:" || t.protocol === "https:") return t.href;
	} catch {}
}
function E({ open: e, svgFiles: n, imageFiles: i, onOpenChange: o, onUploaded: u, onImageUploaded: m, onDownloadGoogleOverlay: le, onCreated: ue }) {
	let de = (0, y.useId)(), E = (0, y.useRef)(null), D = (0, y.useRef)(null), [O, he] = (0, y.useState)("svg"), [k, A] = (0, y.useState)("empty"), [ge, j] = (0, y.useState)(!1), [M, N] = (0, y.useState)("library"), [_e, P] = (0, y.useState)(""), [F, I] = (0, y.useState)(null), [L, R] = (0, y.useState)(null), [ve, z] = (0, y.useState)(null), [B, V] = (0, y.useState)(!1), [ye, H] = (0, y.useState)(null), [be, xe] = (0, y.useState)(n), [Se, U] = (0, y.useState)(!1), W = f().deferredCatalogs === !0, G = se("svg", W && e && O === "svg", n), Ce = se("image", W && e && O === "image", i), we = W ? G.files : be, K = O === "image" ? Ce : G, Te = W ? K.loading : Se, q = (0, y.useRef)(0), J = (0, y.useRef)(!1), Y = (0, y.useRef)(!0), X = (0, y.useRef)(e);
	X.current = e, (0, y.useEffect)(() => {
		if (xe(n), W || !e || !f().svgRegistryEnabled) return;
		let t = new AbortController();
		return U(!0), fe(n, t.signal).then((e) => {
			t.signal.aborted || (xe(e), I((t) => {
				let n = t;
				return n?.assetId ? e.find((e) => e.assetId === n.assetId) ?? t : t;
			}));
		}).catch((e) => {
			t.signal.aborted || H(e instanceof Error ? e.message : "The SVG library could not be loaded.");
		}).finally(() => {
			t.signal.aborted || U(!1);
		}), () => {
			t.abort(), U(!1);
		};
	}, [
		e,
		n,
		W
	]), (0, y.useEffect)(() => {
		!W || G.loading || G.error || I((e) => {
			let t = e;
			return t?.assetId ? G.files.find((e) => e.assetId === t.assetId) ?? e : e;
		});
	}, [
		W,
		G.loading,
		G.error,
		G.files
	]), (0, y.useEffect)(() => (Y.current = !0, () => {
		Y.current = !1, q.current += 1;
	}), []), (0, y.useEffect)(() => {
		q.current += 1, J.current = !1, V(!1), j(!1), H(null), e && (he("svg"), A("empty"), N("library"), P(""), I(null), R(null), z(null));
	}, [e]);
	let Z = (e) => {
		e || (q.current += 1, X.current = !1), o(e);
	}, Q = () => {
		I(null), R(null), z(null), H(null), P(""), E.current && (E.current.value = "");
	}, Ee = (e) => {
		I(e), R(null), z(null), H(null);
	}, De = async (e) => {
		if (J.current) return;
		J.current = !0, V(!0), j(!0), I(null), R(null), H(null);
		let t = q.current, n = () => Y.current && X.current && q.current === t;
		try {
			let t = await p(e, !0);
			if (!n()) return;
			if (!w(t)) throw Error(C);
			if (!T(t.relativeUrl)) throw Error("The uploaded overlay does not have a valid preview URL.");
			u(t), I(t);
		} catch (e) {
			n() && H(e instanceof Error ? e.message : "Overlay upload failed.");
		} finally {
			n() && (J.current = !1, V(!1), j(!1));
		}
	}, Oe = async (e, n) => {
		if (J.current) return;
		if (O === "google" && k === "overlay" && (!w(n) || !T(n.relativeUrl))) {
			H(C);
			return;
		}
		if (O !== "google" && !n && !e) {
			H(`Choose ${O === "image" ? "an image" : "an SVG file"} from the gallery or upload one.`);
			return;
		}
		J.current = !0, V(!0), H(null);
		let r = q.current, i = () => Y.current && X.current && q.current === r;
		try {
			let r = O === "google" && k === "empty" || e ? null : n, o = e ? null : ve;
			if (e && O !== "google") {
				if (r = O === "image" ? await t(e) : await p(e), !i()) return;
				O === "image" ? m(r) : u(r), I(r), R(null), N("uploads"), E.current && (E.current.value = "");
			}
			if (!i()) return;
			if (O === "google" && r && !w(r)) throw Error(C);
			if (O === "image" && r && !o) {
				if (o = await ie(r), !i()) return;
				z(o);
			}
			if (!i()) return;
			if (O === "google" || r?.googleOverlay) {
				let e = f().options;
				if (typeof e?.google_api_key != "string" || !e.google_api_key.trim()) throw Error("Configure your Google Maps API key in Settings before creating a Google map.");
			}
			let c = O === "google" && !r ? await ae("Google map") : O === "google" ? await s(x(r.name), r.relativeUrl) : await a(x(r.name), o?.relativeUrl ?? r.relativeUrl);
			if (!Y.current) return;
			ue(c, i()), i() && Z(!1);
		} catch (e) {
			i() && H(e instanceof Error ? e.message : "Map creation failed.");
		} finally {
			i() && (J.current = !1, V(!1));
		}
	}, ke = O === "image" ? "Upload image file" : O === "google" ? "Upload Google Maps overlay SVG" : "Upload SVG file", Ae = /* @__PURE__ */ (0, b.jsx)(d, {
		ref: E,
		id: `${de}-file`,
		"aria-label": ke,
		type: "file",
		accept: O === "image" ? ".png,.jpg,.jpeg,.gif,.webp,image/png,image/jpeg,image/gif,image/webp" : ".svg,image/svg+xml",
		disabled: B,
		className: "hidden",
		onChange: (e) => {
			let t = e.target.files?.[0] ?? null;
			e.currentTarget.value = "", R(t), I(null), z(null), H(null), O === "google" && k === "overlay" && t && De(t);
		}
	}), je = O === "image" ? (W ? Ce.files : i).filter((e) => S(e) === "uploads" && /^uploads\/[^/]+$/.test(e.pathShort)) : we.filter((e) => S(e) === M), $ = O === "google" && k === "overlay" && w(F) ? T(F.relativeUrl) : void 0, Me = B || O === "google" && k === "overlay" && !$;
	return /* @__PURE__ */ (0, b.jsx)(ne, {
		open: e,
		onOpenChange: Z,
		children: /* @__PURE__ */ (0, b.jsxs)(ee, {
			className: "flex h-[85vh] max-h-[900px] flex-col overflow-hidden sm:max-w-5xl",
			"aria-describedby": void 0,
			onOpenAutoFocus: (e) => {
				e.preventDefault(), D.current?.focus();
			},
			children: [/* @__PURE__ */ (0, b.jsx)(l, {
				className: "shrink-0",
				children: /* @__PURE__ */ (0, b.jsx)(te, { children: "Create map" })
			}), /* @__PURE__ */ (0, b.jsxs)("form", {
				onSubmit: (e) => {
					e.preventDefault(), Oe(L, F);
				},
				className: "flex min-h-0 flex-1 flex-col gap-4",
				children: [
					/* @__PURE__ */ (0, b.jsxs)(v, {
						value: O,
						onValueChange: (e) => {
							B || (he(e), A("empty"), N(e === "image" ? "uploads" : "library"), Q());
						},
						className: "min-h-0 flex-1 gap-8",
						children: [/* @__PURE__ */ (0, b.jsxs)(_, {
							"aria-label": "Map type",
							className: "!h-11 w-full shrink-0",
							children: [
								/* @__PURE__ */ (0, b.jsxs)(h, {
									ref: D,
									value: "svg",
									disabled: B,
									className: "text-sm",
									children: [/* @__PURE__ */ (0, b.jsx)(re, {}), "SVG map"]
								}),
								/* @__PURE__ */ (0, b.jsxs)(h, {
									value: "image",
									disabled: B,
									className: "text-sm",
									children: [/* @__PURE__ */ (0, b.jsx)(oe, {}), "Image map"]
								}),
								/* @__PURE__ */ (0, b.jsxs)(h, {
									value: "google",
									disabled: B,
									className: "text-sm",
									children: [/* @__PURE__ */ (0, b.jsx)(pe, {}), "Google map"]
								})
							]
						}), /* @__PURE__ */ (0, b.jsx)(g, {
							value: O,
							className: "flex min-h-0 flex-1 flex-col gap-4",
							onWheel: (e) => e.stopPropagation(),
							onTouchMove: (e) => e.stopPropagation(),
							children: O === "google" ? /* @__PURE__ */ (0, b.jsxs)(v, {
								value: k,
								onValueChange: (e) => {
									B || (A(e), Q());
								},
								className: "min-h-0 flex-1 gap-4",
								children: [/* @__PURE__ */ (0, b.jsx)("div", {
									"data-slot": "google-map-type-scroll",
									className: "min-w-0 max-w-full shrink-0 overflow-x-auto overscroll-x-contain",
									children: /* @__PURE__ */ (0, b.jsxs)(_, {
										"aria-label": "Google map type",
										className: "!h-9 w-max",
										children: [/* @__PURE__ */ (0, b.jsx)(h, {
											value: "empty",
											disabled: B,
											className: "flex-none whitespace-nowrap px-4 text-sm",
											children: "Google Map"
										}), /* @__PURE__ */ (0, b.jsx)(h, {
											value: "overlay",
											disabled: B,
											className: "flex-none whitespace-nowrap px-4 text-sm",
											children: "Google Map with custom overlay"
										})]
									})
								}), /* @__PURE__ */ (0, b.jsx)(g, {
									value: k,
									"data-slot": "google-map-creation",
									className: "min-h-0 flex-1 space-y-5 overflow-y-auto overscroll-contain",
									children: k === "empty" ? /* @__PURE__ */ (0, b.jsx)(b.Fragment, { children: /* @__PURE__ */ (0, b.jsx)("p", {
										className: "text-sm text-muted-foreground",
										children: "Click “Create map” below to create an empty Google map, then add locations."
									}) }) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
										/* @__PURE__ */ (0, b.jsx)("p", {
											className: "text-sm text-muted-foreground",
											children: "Download a geo-calibrated SVG template, draw your overlay in a vector editor, and upload the SVG here. MapSVG places it on Google Maps automatically. The template screenshot is removed from the live overlay; your original upload is kept."
										}),
										/* @__PURE__ */ (0, b.jsxs)("div", {
											"data-slot": "google-overlay-actions",
											className: "flex flex-wrap gap-3",
											children: [
												/* @__PURE__ */ (0, b.jsx)(r, {
													type: "button",
													variant: "outline",
													disabled: B,
													onClick: le,
													children: "Download template"
												}),
												Ae,
												/* @__PURE__ */ (0, b.jsxs)(r, {
													type: "button",
													variant: "outline",
													disabled: B,
													onClick: () => E.current?.click(),
													children: [/* @__PURE__ */ (0, b.jsx)(ce, {}), "Upload SVG overlay"]
												})
											]
										}),
										F && $ ? /* @__PURE__ */ (0, b.jsxs)("div", {
											"data-slot": "google-overlay-preview",
											className: "space-y-2",
											children: [/* @__PURE__ */ (0, b.jsx)("p", {
												className: "text-sm",
												children: F.name
											}), /* @__PURE__ */ (0, b.jsx)("img", {
												src: $,
												alt: `Google overlay preview: ${F.name}`,
												className: "max-h-96 max-w-full rounded-lg border object-contain"
											})]
										}) : null
									] })
								})]
							}) : /* @__PURE__ */ (0, b.jsxs)(b.Fragment, { children: [
								O === "svg" ? /* @__PURE__ */ (0, b.jsx)(v, {
									value: M,
									onValueChange: (e) => {
										B || (N(e), Q());
									},
									className: "shrink-0",
									children: /* @__PURE__ */ (0, b.jsxs)(_, {
										"aria-label": "File catalog",
										className: "!h-9",
										children: [/* @__PURE__ */ (0, b.jsx)(h, {
											value: "library",
											disabled: B,
											className: "px-4 text-sm",
											children: "Library"
										}), /* @__PURE__ */ (0, b.jsx)(h, {
											value: "uploads",
											disabled: B,
											className: "px-4 text-sm",
											children: "Uploads"
										})]
									})
								}) : null,
								Ae,
								L ? /* @__PURE__ */ (0, b.jsxs)("p", {
									"data-slot": "pending-map-file",
									className: "shrink-0 text-sm",
									children: ["Selected upload: ", L.name]
								}) : null,
								W && K.loading ? /* @__PURE__ */ (0, b.jsx)("p", {
									role: "status",
									className: "text-sm text-muted-foreground",
									children: "Loading files…"
								}) : null,
								W && K.error ? /* @__PURE__ */ (0, b.jsxs)("div", {
									role: "alert",
									className: "text-sm text-destructive",
									children: [
										K.error,
										" ",
										/* @__PURE__ */ (0, b.jsx)(r, {
											type: "button",
											variant: "link",
											onClick: K.retry,
											children: "Retry"
										})
									]
								}) : null,
								/* @__PURE__ */ (0, b.jsx)(me, {
									files: je,
									label: O === "image" ? "image files" : "SVG files",
									query: _e,
									onQueryChange: P,
									selectedUrl: F?.relativeUrl ?? "",
									onSelect: Ee,
									disabled: B || Te || !!(W && K.error),
									actions: O === "image" || M === "uploads" ? /* @__PURE__ */ (0, b.jsxs)(r, {
										type: "button",
										variant: "outline",
										disabled: B,
										onClick: () => E.current?.click(),
										children: [/* @__PURE__ */ (0, b.jsx)(ce, {}), O === "image" ? "Upload image" : "Upload SVG"]
									}) : void 0
								})
							] })
						})]
					}),
					ye ? /* @__PURE__ */ (0, b.jsx)("p", {
						role: "alert",
						className: "shrink-0 text-sm text-destructive",
						children: ye
					}) : null,
					/* @__PURE__ */ (0, b.jsxs)(c, {
						className: "shrink-0",
						children: [/* @__PURE__ */ (0, b.jsx)(r, {
							type: "button",
							variant: "outline",
							onClick: () => Z(!1),
							children: "Cancel"
						}), /* @__PURE__ */ (0, b.jsx)(r, {
							type: "submit",
							disabled: Me || Te,
							children: B ? ge ? "Uploading…" : "Creating…" : "Create map"
						})]
					})
				]
			})]
		})
	});
}
//#endregion
export { E as CreateMapDialog };

//# sourceMappingURL=CreateMapDialog-Co6l5sAo.js.map