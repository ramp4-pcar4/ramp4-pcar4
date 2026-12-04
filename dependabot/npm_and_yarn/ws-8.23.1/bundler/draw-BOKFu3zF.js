import { t as e } from "./rolldown-runtime-CGnMp29N.js";
import { B as t, V as n, W as r, Z as i, nt as a, s as o, st as s } from "./main-pnTn5iYP.js";
import { t as c } from "./store-CWzovePx.js";
import { A as l, E as u, M as d, O as f, P as p, T as m, _ as h, b as ee, d as g, f as _, g as v, h as y, i as b, j as x, k as te, l as S, m as ne, n as re, p as C, r as w, s as T, u as E, v as ie, w as ae, x as D, y as O } from "./esri-2n-dWuus.js";
import { _ as oe, a as se, c as ce, d as le, f as ue, g as k, h as de, l as fe, n as pe, o as me, p as A, r as he, s as j, t as ge, u as M, v as _e, y as N } from "./store-C2phcvMU.js";
import { Fragment as ve, createCommentVNode as ye, createElementBlock as be, createElementVNode as xe, defineComponent as Se, inject as Ce, markRaw as P, nextTick as we, onMounted as Te, onUnmounted as Ee, openBlock as De, reactive as Oe, ref as ke, toDisplayString as Ae, toRaw as F, unref as je, useTemplateRef as Me, watch as I } from "vue";
import { useI18n as Ne } from "vue-i18n";
import Pe from "file-saver";
// src/fixtures/draw/shape-io.ts
var Fe = "ramp4-draw-shapes", Ie = "json", L = (e) => typeof e == "object" && !!e && !Array.isArray(e), Le = (e) => JSON.parse(JSON.stringify(e)), Re = (e, t) => L(e) ? e : L(t) ? t : {}, R = (e) => {
	let t = e.geometry;
	return t ? Le(typeof t.toJSON == "function" ? t.toJSON() : t) : void 0;
}, ze = (e) => typeof e.attributes?.type == "string" ? e.attributes.type : e.geometry?.type, Be = (e) => typeof e.attributes?.id == "string" ? e.attributes.id : typeof e.id == "string" ? e.id : void 0, z = (e) => {
	let t = R(e), n = ze(e);
	if (!t || !n) return;
	let r = Be(e);
	return {
		...r ? { id: r } : {},
		type: n,
		geometry: t,
		settings: {
			drawStyle: _e(e.attributes),
			drawBuffer: de(e.attributes),
			drawIdentifyBufferMode: k(e.attributes),
			drawMapLabels: oe(e.attributes)
		}
	};
}, Ve = (e) => ({
	fileType: Fe,
	version: 1,
	exportedAt: (/* @__PURE__ */ new Date()).toISOString(),
	shapes: e.flatMap((e) => {
		let t = z(e);
		return t ? [t] : [];
	})
}), He = (e = "ramp-draw-shapes") => `${e}-${(/* @__PURE__ */ new Date()).toISOString().replace(/[:.]/g, "-")}.${Ie}`, Ue = (e, t) => {
	let n = Ve(e);
	if (!n.shapes.length) return !1;
	let r = new Blob([JSON.stringify(n, null, 2)], { type: "application/json;charset=utf-8" });
	return Pe.saveAs(r, t ?? He()), !0;
}, We = (e) => {
	if (Array.isArray(e)) return e;
	if (L(e)) return Array.isArray(e.shapes) ? (e.fileType ?? e.format) === "ramp4-draw-shapes" ? e.shapes : void 0 : L(e.geometry) ? [e] : void 0;
}, Ge = (e) => {
	if (!L(e) || !L(e.geometry)) return;
	let t = L(e.attributes) ? e.attributes : {}, n = L(e.settings) ? e.settings : e, r = Le(e.geometry), i = ie(r);
	if (!i) return;
	let a = typeof e.type == "string" ? e.type : typeof t.type == "string" ? t.type : i.type;
	return {
		id: typeof e.id == "string" ? e.id : void 0,
		type: a,
		geometry: typeof i.toJSON == "function" ? i.toJSON() : r,
		settings: {
			drawStyle: le(Re(n.drawStyle, t.drawStyle)),
			drawBuffer: fe(Re(n.drawBuffer, t.drawBuffer)),
			drawIdentifyBufferMode: A(n.drawIdentifyBufferMode ?? t.drawIdentifyBufferMode),
			drawMapLabels: M(Re(n.drawMapLabels, t.drawMapLabels))
		}
	};
}, B = (e) => {
	let t = We(e);
	if (Array.isArray(t)) {
		if (t.length) {
			let e = t.map(Ge);
			return e.every(Boolean) ? e : void 0;
		}
		return [];
	}
}, Ke = async (e) => {
	let t = "Invalid draw shape file.";
	if (!e.length) throw Error(t);
	let n = [];
	for (let r of e) {
		let e;
		try {
			e = JSON.parse(await r.text());
		} catch {
			throw Error(t);
		}
		let i = B(e);
		if (Array.isArray(i)) {
			if (i.length) n.push(...i);
			else return [];
		} else throw Error(t);
	}
	return n;
}, qe = (e, t) => {
	let n = z(e);
	if (!n.geometry) return;
	let r;
	switch (n.type) {
		case "point":
		case "polyline":
		case "multipoint":
		case "polygon":
			r = n.type;
			break;
		case "rectangle":
		case "circle":
			r = "polygon";
			break;
		default:
			console.error(`Encountered unhandled drawing type ${n.type}`);
			return;
	}
	let i = n.geometry;
	return i.type = r, i.spatialReference = new d(i.spatialReference), {
		ramp: t.geo.geom.geomEsriToRamp(i, e.id),
		draw: n
	};
}, Je = (e, t, n) => {
	let r = t.lastIndexOf("?"), i = e[r === -1 || r < t.lastIndexOf("/") ? t : t.slice(0, r)];
	return i ? typeof i == "function" ? i() : Promise.resolve(i) : new Promise((e, r) => {
		(typeof queueMicrotask == "function" ? queueMicrotask : setTimeout)(r.bind(null, /* @__PURE__ */ Error("Unknown variable dynamic import: " + t + (t.split("/").length === n ? "" : ". Note that variables only represent file names one level deep."))));
	});
}, Ye = "RampDrawGraphicsLayer", Xe = "RampDrawEditGraphicsLayer", Ze = "RampDrawHighlightGraphicsLayer", Qe = ge(), $e = (e, t) => {
	let n = t.opacity / 100, r = ce(n + .35, 0, 1);
	switch (e) {
		case "point":
		case "multipoint": return new l({
			color: N(t.fillColor, n),
			size: 12,
			outline: {
				color: N(t.borderColor, r),
				width: 1.5
			}
		});
		case "polyline": return new te({
			color: N(t.borderColor, r),
			width: 2
		});
		default: return new f({
			color: N(t.fillColor, n),
			outline: {
				color: N(t.borderColor, r),
				width: 1.5
			}
		});
	}
}, et = (e) => new f({
	color: N(e.bufferColor, e.opacity / 100 * .65),
	outline: {
		color: N(e.bufferColor, 0),
		width: 0
	}
}), tt = async () => {
	E() || await g();
}, nt = (e, t) => {
	let n = V(e, t);
	if (e && n) {
		if (e.type !== "polygon") return n;
		try {
			return T(n, e) ?? void 0;
		} catch {
			return n;
		}
	}
}, rt = () => Qe.bufferMath === "geodesic", V = (e, t) => {
	if (e && t.distance) {
		if (rt() && E()) try {
			return S(e, t.distance, { unit: t.unit }) ?? void 0;
		} catch {}
		try {
			return w(e, t.distance, { unit: t.unit }) ?? void 0;
		} catch {
			return;
		}
	}
}, it = (e, t, n) => {
	let r = e.attributes?.id, i = V(e.geometry, n);
	if (r && i) return new O({
		geometry: i,
		symbol: et(t),
		attributes: { drawBufferFor: r }
	});
}, at = [
	{ type: "point" },
	{ type: "polyline" },
	{ type: "polygon" },
	{ type: "circle" },
	{ type: "rectangle" }
], ot = 5, st = 15;
function ct(e, t, n) {
	return e.type === "polygon" ? ee.execute(e, t) : ee.execute(e, n);
}
function H(e, t, n) {
	switch (n) {
		case "shape": return e;
		case "buffer-only": return nt(e, t);
		default: return V(e, t) ?? e;
	}
}
function lt(e, t, n) {
	return n === "shape" ? e : V(e, t) ?? e;
}
var ut = class extends o {
	store;
	constructor(e, t) {
		super(e, t), this.store = ge(this.$vApp.$pinia), tt();
	}
	_parseConfig(e) {
		if (!e) this.store.setSupportedTypes(at);
		else {
			if (e.types !== void 0) {
				let t = (e.types === null ? [] : e.types).filter((e) => e.enabled !== !1);
				this.store.setSupportedTypes(t);
			} else this.store.setSupportedTypes(at);
			e.defaultTool && this.store.setActiveTool(e.defaultTool), e.bufferMath && this.store.setBufferMath(e.bufferMath);
		}
	}
	get graphicsLayerId() {
		return Ye;
	}
	getShapeIds() {
		return this.store.graphics.map((e) => e.id);
	}
	async importShapes(e) {
		let t = B(typeof e == "string" || e instanceof URL ? await dt(e) : e);
		if (Array.isArray(t)) return t.length && this.store.requestImportShapes(t), t.length;
		throw Error("Invalid draw shape payload.");
	}
	exportShapes(e) {
		return Ve(this.resolveExportGraphics(e));
	}
	downloadShapes(e, t) {
		let n = e && typeof e == "object" && !Array.isArray(e) ? e.fileName : void 0;
		return Ue(this.resolveExportGraphics(e), t ?? n);
	}
	suppressIdentify(e) {
		if (this.store.identifyGeometryGraphicId) return !1;
		let t = this.store.activeTool, n = t === null || t === "", r = t === "edit", i = t !== null && t !== "" && !r, a = this.$iApi.panel.opened.some((e) => e.id === j), o = this.store.shapeDetailsPickEnabled && n, s = o || a || r ? this.getHitDrawGraphic(e, !1) : void 0, c = s?.id ?? s?.attributes?.id;
		return (o || a) && c ? (this.store.selectGraphic(c), he(this.$iApi, "details"), this.store.requestShapePanelFocus(), !0) : !c && a ? (this.$iApi.panel.close(j), this.store.setShapeDetailsPickEnabled(!1), !0) : !c && o ? !0 : !c && r ? (this.store.requestStopEditMode(), !0) : i || r;
	}
	getExportSelectionIds(e) {
		if (e !== void 0) {
			if (typeof e == "string") return [e];
			if (Array.isArray(e)) return e;
			if (e && e.ids !== void 0) return Array.isArray(e.ids) ? e.ids : [e.ids];
		}
	}
	resolveExportGraphics(e) {
		let t = this.getExportSelectionIds(e), n = this.store.graphics;
		if (t === void 0) return [...n];
		let r = new Set(t);
		return n.filter((e) => {
			let t = Be(e);
			return t ? r.has(t) : !1;
		});
	}
	getHitDrawGraphic(e, t = !0) {
		if (this.store.identifyGeometryGraphicId) return this.store.graphics.find((e) => e.id === this.store.identifyGeometryGraphicId);
		let n = e.mapPoint.toESRI(), r = e.input === "touch" ? st : ot, i = this.$iApi.geo.query.makeClickBuffer(e.mapPoint, r).toESRI();
		return this.store.graphics.slice().reverse().find((e) => {
			let r = F(e.geometry);
			if (!r) return !1;
			let a = de(e.attributes), o = k(e.attributes);
			return ct(t ? lt(r, a, o) : r, n, i);
		});
	}
	getIdentifyGeometry(e) {
		let t = this.getHitDrawGraphic(e);
		if (!t?.geometry) return;
		let n = H(F(t.geometry), de(t.attributes), k(t.attributes));
		if (n) return this.$iApi.geo.geom.geomEsriToRamp(n, t.id ?? t.attributes?.id);
	}
	removeAll() {
		this.store.removeAll(), [
			Ye,
			Xe,
			Ze
		].forEach((e) => {
			let t = this.$iApi.geo.layer.getLayer(e);
			t && t.removeGraphic();
		});
	}
	setBufferDistance(e) {
		this.store.setBufferDistance(e);
	}
	setBufferUnit(e) {
		this.store.setBufferUnit(e);
	}
	async importRampGeometry(e) {
		let t = (Array.isArray(e) ? e : [e]).map((e) => {
			let t = e.type === a.EXTENT ? e.toPolygon() : e, n = this.$iApi.geo.geom.geomRampToEsri(t), r = {
				spatialReference: n.spatialReference,
				rings: n.rings,
				paths: n.paths,
				x: n.x,
				y: n.y
			};
			return {
				id: e.id,
				type: n.type,
				geometry: r,
				settings: {
					drawStyle: le(this.store.styleSettings),
					drawBuffer: fe(this.store.bufferSettings),
					drawIdentifyBufferMode: this.store.identifyBufferMode,
					drawMapLabels: ue()
				}
			};
		});
		await this.importShapes(t);
	}
	exportRampGeometry() {
		return this.store.graphics.map((e) => qe(e, this.$iApi)).filter((e) => !!e).map((e) => e.ramp);
	}
};
async function dt(e) {
	let t = await fetch(e);
	if (!t.ok) throw Error(`Unable to import draw shapes from ${e.toString()}.`);
	return t.json();
}
// src/fixtures/draw/measurement-utils.ts
var ft = null, pt = (e, t, n) => `${e}:${t}:${n}`, mt = (e, t) => pt(e, "segment", t), ht = (e, t) => pt(e, "vertex", t), gt = (e) => {
	if (!e) return;
	let t = e.split(":");
	if (t.length < 3) return;
	let n = t.pop(), r = t.pop(), i = t.join(":"), a = Number(n);
	if (!(r !== "segment" && r !== "vertex" || !i || !Number.isInteger(a) || a < 0)) return {
		graphicId: i,
		kind: r,
		index: a
	};
}, _t = (e) => {
	let t = e + 1, n = "";
	for (; t > 0;) t--, n = String.fromCharCode(65 + t % 26) + n, t = Math.floor(t / 26);
	return n;
}, vt = (e, t, n) => e.toLocaleString(n, {
	maximumFractionDigits: t,
	minimumFractionDigits: 0
}), yt = (e, t, n, r) => e ? e(t, { value: n }) : `${n} ${r}`, bt = (e, t, n) => {
	let r = Math.abs(e);
	if (r >= 1e3) {
		let e = r / 1e3, i = vt(e, e >= 10 ? 1 : 2, t);
		return {
			display: `${i} km`,
			spoken: yt(n, "draw.measurements.unit.kilometers", i, "kilometers")
		};
	}
	if (r >= 1) {
		let e = vt(r, r >= 10 ? 0 : 1, t);
		return {
			display: `${e} m`,
			spoken: yt(n, "draw.measurements.unit.meters", e, "meters")
		};
	}
	let i = r * 100, a = vt(i, i >= 10 ? 0 : 1, t);
	return {
		display: `${a} cm`,
		spoken: yt(n, "draw.measurements.unit.centimeters", a, "centimeters")
	};
}, xt = (e, t, n) => {
	let r = Math.abs(e);
	if (r >= 1e6) {
		let e = r / 1e6, i = vt(e, e >= 10 ? 1 : 2, t);
		return {
			display: `${i} sq km`,
			spoken: yt(n, "draw.measurements.unit.squareKilometers", i, "square kilometers")
		};
	}
	let i = vt(r, r >= 100 ? 0 : r >= 10 ? 1 : 2, t);
	return {
		display: `${i} sq m`,
		spoken: yt(n, "draw.measurements.unit.squareMeters", i, "square meters")
	};
}, St = (e) => !!e.spatialReference?.isGeographic || !!e.spatialReference?.isWebMercator, Ct = async () => {
	ft ??= Promise.all([C() ? Promise.resolve() : ne(), v() ? Promise.resolve() : h()]).then(() => void 0), await ft;
}, wt = (e, t) => t ? y(e, { unit: "meters" }) : D(e, { unit: "meters" }), U = (e) => {
	let t = St(e);
	try {
		let n = Math.abs(wt(e, t));
		if (Number.isFinite(n)) return n;
	} catch {}
	try {
		let n = Math.abs(wt(e, !t));
		return Number.isFinite(n) ? n : void 0;
	} catch {
		return;
	}
}, Tt = (e, t) => t ? _(e, { unit: "square-meters" }) : re(e, { unit: "square-meters" }), Et = (e) => {
	let t = St(e);
	try {
		let n = Math.abs(Tt(e, t));
		if (Number.isFinite(n)) return n;
	} catch {}
	try {
		let n = Math.abs(Tt(e, !t));
		return Number.isFinite(n) ? n : void 0;
	} catch {
		return;
	}
}, W = (e) => U(new u({
	paths: e.rings,
	spatialReference: e.spatialReference
})), Dt = (e, t, n) => U(new u({
	paths: [[[e[0], e[1]], [t[0], t[1]]]],
	spatialReference: n
})), Ot = (e) => {
	if (!e) return;
	if (e.type === "point") return e;
	try {
		let t = b(e);
		if (t) return t;
	} catch {}
	let t = e.extent;
	if (t) return new ae({
		x: (t.xmin + t.xmax) / 2,
		y: (t.ymin + t.ymax) / 2,
		spatialReference: e.spatialReference
	});
}, kt = (e, t) => e[0] === t[0] && e[1] === t[1], At = (e) => e.length > 1 && kt(e[0], e[e.length - 1]) ? e.slice(0, -1) : e, jt = (e) => e ? e.type === "polyline" ? e.paths.flatMap((e) => e) : e.type === "polygon" ? e.rings.flatMap((e) => At(e)) : [] : [], Mt = (e, t) => jt(e).map((e, n) => ({
	index: n,
	key: ht(t, n),
	vertex: e
})), Nt = (e, t) => {
	if (!e || e.type !== "polyline" && e.type !== "polygon") return [];
	let n = e.spatialReference, r = [], i = 0, a = 0, o = (e, a, o, s) => {
		let c = Dt(e, a, n);
		if (!c || c < .01) return;
		let l = i++;
		r.push({
			index: l,
			key: mt(t, l),
			letter: _t(l),
			start: e,
			end: a,
			startVertexIndex: o,
			endVertexIndex: s,
			lengthMeters: c
		});
	};
	return e.type === "polyline" ? (e.paths.forEach((e) => {
		let t = e;
		for (let e = 0; e < t.length - 1; e++) o(t[e], t[e + 1], a + e + 1, a + e + 2);
		a += t.length;
	}), r) : (e.rings.forEach((e) => {
		let t = At(e);
		if (t.length < 2) a += t.length;
		else {
			for (let e = 0; e < t.length - 1; e++) o(t[e], t[e + 1], a + e + 1, a + e + 2);
			t.length > 2 && o(t[t.length - 1], t[0], a + t.length, a + 1), a += t.length;
		}
	}), r);
}, Pt = ({ iApi: e, drawStore: t, getDrawGraphicId: n, getGraphicDrawBufferSettings: r, getGraphicDrawIdentifyBufferMode: a, getSelectedFeatureCountGraphic: o }) => {
	let s = /* @__PURE__ */ new Map(), c = null, l, u = (e) => e.reduce((e, t) => e + (t.items?.length ?? 0), 0), d = async (t) => {
		if (!t) return null;
		try {
			let n = e.geo.geom.geomEsriToRamp(t, `draw-count-${Date.now()}`), r = Date.now(), i = e.geo.layer.allLayersOnMap(!1).filter((e) => e.supportsIdentify && e.canIdentify()).map((e) => e.runIdentify({
				geometry: n,
				tolerance: e.mouseTolerance
			})).flat();
			return i.forEach((e) => {
				e.requestTime = r;
			}), await Promise.allSettled(i.map((e) => e.loading)), u(i);
		} catch (e) {
			return console.warn("Unable to count draw identify results.", e), null;
		}
	}, f = async (e = o()) => {
		let i = n(e), c = F(e?.geometry);
		if (!e || !i || !c) return;
		let l = (s.get(i) ?? 0) + 1;
		s.set(i, l), t.setShapeFeatureCountsLoading(i);
		try {
			if (await tt(), s.get(i) !== l) return;
			let n = r(e), o = a(e), u = n.distance > 0 ? nt(c, n) : void 0, f = o === "shape" ? c : o === "buffer-only" ? u : n.distance > 0 ? V(c, n) : c, p = d(c), m = u ? d(u) : Promise.resolve(null), h = f === c ? p : f === u ? m : d(f), [ee, g, _] = await Promise.all([
				p,
				m,
				h
			]);
			if (s.get(i) !== l) return;
			t.setShapeFeatureCounts(i, {
				shape: ee,
				buffer: g,
				total: _,
				loading: !1,
				updatedAt: Date.now()
			});
		} catch (e) {
			if (s.get(i) !== l) return;
			console.warn("Unable to refresh draw feature counts.", e), t.setShapeFeatureCounts(i, {
				shape: null,
				buffer: null,
				total: null,
				loading: !1,
				updatedAt: Date.now()
			});
		}
	};
	return {
		refreshSelectedGraphicFeatureCounts: f,
		cancelPendingFeatureCountRefresh: () => {
			c !== null && (window.clearTimeout(c), c = null), l = void 0;
		},
		cancelFeatureCountRunsForGraphic: (e) => {
			e && s.delete(e);
		},
		scheduleFeatureCountRefresh: (e) => {
			l = e, c !== null && window.clearTimeout(c), c = window.setTimeout(() => {
				c = null;
				let e = l;
				l = void 0, e && f(e);
			}, 350);
		},
		runIdentifyForSelectedGraphic: async () => {
			let r = o(), a = n(r), s = Ot(F(r?.geometry));
			if (a && s) {
				await f(r), t.setIdentifyGeometryGraphicId(a);
				try {
					e.geo.map.runIdentify(i.fromESRI(s, a));
				} finally {
					t.setIdentifyGeometryGraphicId(null);
				}
			}
		}
	};
}, G = [
	"ArrowUp",
	"ArrowDown",
	"ArrowLeft",
	"ArrowRight"
], Ft = 10, It = 1.05, Lt = .95, Rt = .05, zt = ({ iApi: e, drawStore: t, t: n, translateTerm: r, getSketch: i, getGraphicsLayer: a, getSelectedGraphic: o, getKeyboardEditGraphic: s, setSelectedGraphic: c, prepareDrawGraphic: l, applyDrawSymbol: d, syncBufferGraphic: p, syncGraphicStoreRecord: h, syncActiveSketchEditToSource: ee, highlightSelectedGraphic: g, deleteSelectedGraphic: _, startSketchUpdate: v, cancelPendingSketchUpdate: y, clearActiveSketchEdit: b, refreshMeasurementGraphics: x, scheduleMeasurementRefresh: S, cancelPendingFeatureCountRefresh: ne, refreshSelectedGraphicFeatureCounts: re }) => {
	let C = !1, w = null, T = [], E = () => {
		C = !1, w = null, T = [];
	}, ie = () => {
		if (!w) return;
		let n = e.geo.map.esriView;
		t.activeTool === "polyline" ? w.geometry = new u({
			paths: [T],
			spatialReference: n.spatialReference
		}) : w.geometry = new m({
			rings: [T],
			spatialReference: n.spatialReference
		});
	}, D = () => {
		let n = i(), r = e.geo.map.esriView;
		return t.activeTool === "polyline" ? new O({
			geometry: new u({
				paths: [T],
				spatialReference: r.spatialReference
			}),
			symbol: n?.polylineSymbol || new te({
				color: [
					0,
					0,
					255,
					1
				],
				width: 2
			})
		}) : new O({
			geometry: new m({
				rings: [T],
				spatialReference: r.spatialReference
			}),
			symbol: n?.polygonSymbol || new f({
				color: [
					0,
					255,
					0,
					.3
				],
				outline: {
					color: [
						0,
						255,
						0,
						1
					],
					width: 1
				}
			})
		});
	}, oe = () => {
		let i = e.geo.map.esriView, o = t.activeTool ?? void 0, s = {
			x: Math.floor(i.width / 2),
			y: Math.floor(i.height / 2)
		}, c = i.toMap(s);
		if (!C) {
			C = !0, T = [[c.x, c.y]], w = D(), w.attributes = {
				id: `temp-graphic-${Date.now()}`,
				type: t.activeTool
			}, a()?.add(w), x(w, o), e.updateAlert(n("draw.multiPoint.started", {
				type: r(o),
				count: 1
			}));
			return;
		}
		let l = T.at(-1);
		if (l[0] === c.x && l[1] === c.y) {
			if (T.length === 1) return;
			le(w), E();
		} else T.push([c.x, c.y]), ie(), x(w, o), e.updateAlert(n("draw.multiPoint.pointAdded", {
			type: r(o),
			count: T.length
		}));
	}, se = async () => {
		let o = a(), s = i();
		if (!o || !s || t.activeTool !== "edit") return;
		await e.geo.map.viewPromise;
		let l = e.geo.map.esriView, u = {
			x: l.width / 2,
			y: l.height / 2
		}, d = {
			x: u.x,
			y: u.y,
			width: 20,
			height: 20
		}, f = (await l.hitTest(d, { include: o })).results.filter((e) => !("graphic" in e) || e.graphic.layer !== o ? !1 : !!e.graphic.attributes?.id);
		f.length > 0 ? (v(f[0].graphic), e.updateAlert(n("draw.graphic.selected", { type: r(f[0].graphic.attributes?.type) }))) : (y(), s.cancel(), b({ restoreSource: !0 }), c(null), t.clearSelection());
	}, ce = async () => {
		let n = i(), r = t.activeTool;
		if (!n || !r) return;
		await e.geo.map.viewPromise;
		let a = e.geo.map.esriView, o = {
			x: Math.floor(a.width / 2),
			y: Math.floor(a.height / 2)
		}, s = a.toMap(o), c = a.extent, l = Math.min(c.width, c.height) / 10, d;
		switch (r) {
			case "point":
				d = new O({
					geometry: new ae({
						x: s.x,
						y: s.y,
						spatialReference: a.spatialReference
					}),
					symbol: n.pointSymbol
				});
				break;
			case "polyline":
				d = new O({
					geometry: new u({
						paths: [[[s.x - l / 2, s.y], [s.x + l / 2, s.y]]],
						spatialReference: a.spatialReference
					}),
					symbol: n.polylineSymbol
				});
				break;
			case "polygon":
			case "rectangle":
				let e = l / 2;
				d = new O({
					geometry: new m({
						rings: [[
							[s.x - e, s.y - e],
							[s.x + e, s.y - e],
							[s.x + e, s.y + e],
							[s.x - e, s.y + e],
							[s.x - e, s.y - e]
						]],
						spatialReference: a.spatialReference
					}),
					symbol: n.polygonSymbol || new f({
						color: [
							0,
							255,
							0,
							.3
						],
						outline: {
							color: [
								0,
								255,
								0,
								1
							],
							width: 1
						}
					})
				});
				break;
			case "circle":
				let t = l / 2, i = [];
				for (let e = 0; e <= 36; e++) {
					let n = e / 36 * 2 * Math.PI, r = s.x + t * Math.cos(n), a = s.y + t * Math.sin(n);
					i.push([r, a]);
				}
				d = new O({
					geometry: new m({
						rings: [i],
						spatialReference: a.spatialReference
					}),
					symbol: n.polygonSymbol || new f({
						color: [
							255,
							0,
							255,
							.3
						],
						outline: {
							color: [
								255,
								0,
								255,
								1
							],
							width: 1
						}
					})
				});
				break;
			default:
				console.warn("Unknown tool type:", r);
				return;
		}
		d && le(d);
	}, le = (o) => {
		let s = i(), c = t.activeTool;
		if (!s || !c) return;
		let u = l(o, c);
		a()?.add(o), p(o), t.addGraphic({
			id: u,
			type: c,
			geometry: o.geometry,
			attributes: o.attributes
		}), x(), c !== "point" && (t.clearSelection(), t.setActiveTool(""), e.keyboardNav?.reset(), s.cancel()), e.updateAlert(n("draw.graphic.created", { type: r(c) }));
	}, ue = () => {
		let i = t.activeTool ?? void 0;
		T.pop(), ie(), w.set("geometry", w?.geometry), x(w, i), e.updateAlert(n("draw.multiPoint.pointRemoved", {
			type: r(i),
			count: T.length
		}));
	}, k = () => {
		w && a()?.remove(w), E(), x(), e.updateAlert(n("draw.multiPoint.canceled"));
	}, de = (r) => {
		let a = e.geo.map.esriView?.container;
		if (document.activeElement && a?.contains(document.activeElement)) switch (r.key) {
			case "Enter":
				r.preventDefault(), t.activeTool && t.activeTool !== "edit" ? (t.activeTool === "polyline" || t.activeTool === "polygon") && (C || T.length === 0) ? oe() : ce() : se();
				break;
			case "Delete":
			case "Backspace":
				C && T.length > 1 ? (r.preventDefault(), ue()) : C && T.length === 1 ? (r.preventDefault(), k()) : o() && (r.preventDefault(), _());
				break;
			case "Escape": t.setActiveTool(null), i()?.cancel(), c(null), g(void 0), t.clearSelection(), C && T.length && k(), x(), e.updateAlert(n("draw.tool.canceled"));
		}
	}, fe = (e) => {
		if (e.type === "point") {
			let t = e;
			return {
				x: t.x,
				y: t.y
			};
		}
		let t = e.extent;
		return {
			x: (t.xmin + t.xmax) / 2,
			y: (t.ymin + t.ymax) / 2
		};
	}, pe = (t, n, r) => {
		let i = e.geo.map.esriView, a = 0, o = 0;
		t === "ArrowLeft" && (a = -10), t === "ArrowRight" && (a = Ft), t === "ArrowUp" && (o = -10), t === "ArrowDown" && (o = Ft);
		let s = i.toScreen(new ae({
			x: n.x,
			y: n.y,
			spatialReference: r
		}));
		s.x += a, s.y += o;
		let c = i.toMap(s);
		return {
			x: c.x - n.x,
			y: c.y - n.y
		};
	}, me = (e) => e === "ArrowUp" || e === "ArrowRight" ? It : Lt, A = (e) => e === "ArrowLeft" ? -.05 : e === "ArrowRight" ? Rt : 0, he = (e, t, n) => e.map(([e, r]) => [e + t, r + n]), j = (e, t, n) => e.map(([e, r]) => [t.x + (e - t.x) * n, t.y + (r - t.y) * n]), ge = (e, t, n) => {
		let r = Math.cos(n), i = Math.sin(n);
		return e.map(([e, n]) => {
			let a = e - t.x, o = n - t.y, s = a * r - o * i, c = a * i + o * r;
			return [t.x + s, t.y + c];
		});
	}, M = (e, t) => e.map((e) => t(e)), _e = (t, r, i, a) => {
		let o = fe(t), s = pe(r, o, t.spatialReference);
		if (t.type === "point") {
			if (!i && !a) {
				let e = t;
				return new ae({
					x: e.x + s.x,
					y: e.y + s.y,
					spatialReference: t.spatialReference
				});
			}
			return e.updateAlert(n(i ? "draw.point.resize.unsupported" : "draw.point.rotate.unsupported")), t.clone();
		}
		if (t.type === "polyline") {
			let e = t.paths;
			if (!i && !a) return new u({
				paths: M(e, (e) => he(e, s.x, s.y)),
				spatialReference: t.spatialReference
			});
			if (i) return new u({
				paths: M(e, (e) => j(e, o, me(r))),
				spatialReference: t.spatialReference
			});
			let n = A(r);
			return n === 0 ? t.clone() : new u({
				paths: M(e, (e) => ge(e, o, n)),
				spatialReference: t.spatialReference
			});
		}
		if (t.type === "polygon") {
			let e = t.rings;
			if (!i && !a) return new m({
				rings: M(e, (e) => he(e, s.x, s.y)),
				spatialReference: t.spatialReference
			});
			if (i) return new m({
				rings: M(e, (e) => j(e, o, me(r))),
				spatialReference: t.spatialReference
			});
			let n = A(r);
			return n === 0 ? t.clone() : new m({
				rings: M(e, (e) => ge(e, o, n)),
				spatialReference: t.spatialReference
			});
		}
	};
	return {
		handleNavigationKeyDown: de,
		handleGraphicKeyboardEdit: (r) => {
			let i = e.geo.map.esriView.container;
			if (!document.activeElement || !i?.contains(document.activeElement) || !G.includes(r.key) || t.activeTool !== "edit" || t.shapeDetailsActiveTab !== "edit") return;
			let a = s() ?? o();
			if (!a) return;
			r.preventDefault(), r.stopPropagation();
			let c = r.shiftKey, l = r.altKey, u = _e(a.geometry, r.key, c, l);
			if (!u) return;
			a.geometry = u, a.set("geometry", u), d(a);
			let f = ee() ?? a;
			f === a && (p(a), h(a)), g(f), S(f, f.attributes?.type), ne(), re(f);
			let m = c ? "resized" : l ? "rotated" : "moved";
			e.updateAlert(n(`draw.graphic.${m}`));
		},
		resetMultiPointState: E
	};
}, Bt = 16, Vt = 2, Ht = 8, Ut = 8, Wt = 2, Gt = "#1d4ed8", Kt = 30, qt = ({ iApi: e, drawStore: t, locale: r, t: i, getGraphicsLayer: a, isShapeDetailsOpen: o, getShapeDetailsGraphic: s }) => {
	let c = null, u = 0, d = 0, f = [], m = null, h = null, ee = null, g = null, _ = null, v = null, y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map(), x = [], te = [], S = [], ne = ke(""), re = () => t.graphics.some((e) => {
		let n = String(e.id ?? e.attributes?.id ?? ""), r = oe(e.attributes), i = w(n) && t.shapeDetailsLabelsVisible;
		return r.areaLabel || r.segmentLength || r.segmentLetters || r.vertexNumbers || i;
	}), C = () => t.measurementsEnabled || o() || re(), w = (e) => o() && t.selectedGraphicId === e, T = () => o() && t.shapeDetailsActiveTab === "details" && !!t.selectedGraphicId, E = (e) => {
		let n = gt(e);
		return !!n && n.graphicId === t.selectedGraphicId;
	}, ie = (e) => T() && E(e) && e === t.activeSegmentKey, D = (e) => T() && E(e) && e === t.activeVertexKey, se = (e) => new l({
		style: "circle",
		color: e ? [
			37,
			99,
			235,
			1
		] : [
			255,
			255,
			255,
			.96
		],
		size: e ? 24 : 20,
		outline: {
			color: e ? [
				255,
				255,
				255,
				1
			] : [
				17,
				24,
				39,
				.9
			],
			width: e ? 2 : 1.5
		}
	}), ce = (e, t) => new p({
		text: e,
		color: t ? [
			255,
			255,
			255,
			1
		] : [
			17,
			24,
			39,
			1
		],
		haloColor: t ? [
			37,
			99,
			235,
			1
		] : [
			255,
			255,
			255,
			1
		],
		haloSize: .8,
		horizontalAlignment: "center",
		verticalAlignment: "middle",
		font: {
			family: "Arial",
			size: 10,
			weight: "bold"
		}
	}), le = (e, t, n, r) => [new O({
		geometry: e,
		symbol: se(r),
		attributes: {
			...n,
			drawMeasurementKind: "vertex-marker"
		}
	}), new O({
		geometry: e,
		symbol: ce(t, r),
		attributes: {
			...n,
			drawMeasurementKind: "vertex-label",
			drawMeasurementText: t
		}
	})], ue = (e, t) => new ae({
		x: e[0],
		y: e[1],
		spatialReference: t
	}), k = (e) => !!e && Number.isFinite(e.x) && Number.isFinite(e.y), de = (e, t) => Math.hypot(t.x - e.x, t.y - e.y), fe = (e) => {
		let t = Math.hypot(e.x, e.y);
		if (!(!Number.isFinite(t) || t <= 0)) return {
			x: e.x / t,
			y: e.y / t
		};
	}, pe = (e) => {
		let t = e;
		for (; t > 180;) t -= 360;
		for (; t < -180;) t += 360;
		return t > 90 && (t -= 180), t < -90 && (t += 180), t;
	}, me = (e) => {
		if (e.length < 2) return;
		let t = [], n = 0;
		for (let r = 0; r < e.length - 1; r++) {
			let i = de(e[r], e[r + 1]);
			t.push(i), n += i;
		}
		if (!Number.isFinite(n) || n <= 0) return;
		let r = n / 2, i = 0;
		for (let a = 0; a < e.length - 1; a++) {
			let o = t[a];
			if (!(o <= 0)) {
				if (i + o >= r) {
					let t = e[a], s = e[a + 1], c = (r - i) / o, l = fe({
						x: s.x - t.x,
						y: s.y - t.y
					});
					return l ? {
						midpoint: {
							x: t.x + (s.x - t.x) * c,
							y: t.y + (s.y - t.y) * c
						},
						tangent: l,
						length: n
					} : void 0;
				}
				i += o;
			}
		}
	}, A = (e, t, n) => {
		let r = n.toScreen(new ae({
			x: e[0],
			y: e[1],
			spatialReference: t
		}));
		return k(r) ? {
			x: r.x,
			y: r.y
		} : void 0;
	}, he = (e) => e.length > 1 && e[0][0] === e[e.length - 1][0] && e[0][1] === e[e.length - 1][1] ? e.slice(0, -1) : e, j = (e, t) => {
		let n = e.rings, r = 0, i = 0, a = 0, o = [];
		if (n.forEach((n) => {
			let s = he(n).map((n) => A(n, e.spatialReference, t)).filter((e) => !!e);
			if (o.push(...s), !(s.length < 3)) for (let e = 0; e < s.length; e++) {
				let t = s[e], n = s[(e + 1) % s.length], o = t.x * n.y - n.x * t.y;
				r += o, i += (t.x + n.x) * o, a += (t.y + n.y) * o;
			}
		}), Math.abs(r) > 1e-4) return {
			x: i / (3 * r),
			y: a / (3 * r)
		};
		if (o.length) return {
			x: o.reduce((e, t) => e + t.x, 0) / o.length,
			y: o.reduce((e, t) => e + t.y, 0) / o.length
		};
	}, ge = (e, t) => {
		let n = e.paths.flatMap((e) => e).map((n) => A(n, e.spatialReference, t)).filter((e) => !!e);
		if (n.length) return {
			x: n.reduce((e, t) => e + t.x, 0) / n.length,
			y: n.reduce((e, t) => e + t.y, 0) / n.length
		};
	}, M = (e, t) => {
		if (e.type === "polygon") return j(e, t);
		if (e.type === "polyline") return ge(e, t);
	}, _e = (e, t) => {
		let n = e.spatialReference, r = [], i = (e, i) => {
			let a = i ? he(e) : e;
			a.forEach((e) => {
				let i = A(e, n, t);
				i && r.push(i);
			});
			let o = i ? a.length : a.length - 1;
			for (let e = 0; e < o; e++) {
				let i = a[e], o = a[(e + 1) % a.length], s = A([(i[0] + o[0]) / 2, (i[1] + o[1]) / 2], n, t);
				s && r.push(s);
			}
		};
		return e.type === "polyline" && e.paths.forEach((e) => i(e, !1)), e.type === "polygon" && e.rings.forEach((e) => i(e, !0)), r;
	}, N = (e, t) => {
		let n = [e.start, e.end].map((n) => A(n, e.geometry.spatialReference, t)).filter((e) => !!e), r = me(n);
		if (!r) return;
		let i = {
			x: -r.tangent.y,
			y: r.tangent.x
		};
		if (e.geometry.type === "polygon" || e.geometry.type === "polyline") {
			let n = M(e.geometry, t);
			if (n) {
				let e = {
					x: r.midpoint.x - n.x,
					y: r.midpoint.y - n.y
				};
				i.x * e.x + i.y * e.y < 0 && (i = {
					x: -i.x,
					y: -i.y
				});
			}
		}
		let a = Math.atan2(r.tangent.y, r.tangent.x);
		return {
			...r,
			normal: i,
			angle: pe(a * 180 / Math.PI)
		};
	}, ve = (e, t, n, r) => {
		let i = Bt / 2;
		return _e(e.geometry, r).reduce((e, r) => {
			let a = {
				x: r.x - t.midpoint.x,
				y: r.y - t.midpoint.y
			};
			if (a.x * n.x + a.y * n.y <= i) return e;
			let o = Math.hypot(a.x, a.y);
			return !Number.isFinite(o) || o <= i ? e : e + 100 / Math.max(o, Ut);
		}, 0);
	}, ye = (e, t, n) => {
		let r = {
			x: -t.normal.x,
			y: -t.normal.y
		}, i = (r) => ({
			anchor: {
				x: t.midpoint.x + r.x * Bt,
				y: t.midpoint.y + r.y * Bt
			},
			angle: t.angle,
			sideCrowdingScore: ve(e, t, r, n)
		});
		return [i(t.normal), i(r)];
	}, be = (e, t) => {
		let n = Math.max(e.left, t.left) - t.left, r = Math.max(e.top, t.top) - t.top, i = Math.min(e.right, t.right) - t.left, a = Math.min(e.bottom, t.bottom) - t.top;
		if (!(i <= n || a <= r)) return {
			left: n,
			top: r,
			right: i,
			bottom: a,
			width: i - n,
			height: a - r
		};
	}, xe = (e, t, n, r = 0) => {
		let i = r * Math.PI / 180, a = {
			x: Math.cos(i),
			y: Math.sin(i)
		}, o = {
			x: -Math.sin(i),
			y: Math.cos(i)
		}, s = t / 2, c = n / 2;
		return {
			corners: [
				{
					x: e.x - a.x * s - o.x * c,
					y: e.y - a.y * s - o.y * c
				},
				{
					x: e.x + a.x * s - o.x * c,
					y: e.y + a.y * s - o.y * c
				},
				{
					x: e.x + a.x * s + o.x * c,
					y: e.y + a.y * s + o.y * c
				},
				{
					x: e.x - a.x * s + o.x * c,
					y: e.y - a.y * s + o.y * c
				}
			],
			axes: [a, o]
		};
	}, Se = (e) => xe({
		x: e.left + e.width / 2,
		y: e.top + e.height / 2
	}, e.width, e.height), Ce = (e, t) => xe(t.anchor, e.offsetWidth || e.getBoundingClientRect().width, e.offsetHeight || e.getBoundingClientRect().height, t.angle), P = (e, t) => e.corners.reduce((e, n) => {
		let r = n.x * t.x + n.y * t.y;
		return {
			min: Math.min(e.min, r),
			max: Math.max(e.max, r)
		};
	}, {
		min: Infinity,
		max: -Infinity
	}), we = (e, t, n = 0) => [...e.axes, ...t.axes].every((r) => {
		let i = P(e, r), a = P(t, r);
		return !(i.max + n <= a.min || a.max + n <= i.min);
	}), Te = (e, t) => e.corners.every((e) => e.x >= 0 && e.y >= 0 && e.x <= t.width && e.y <= t.height), Ee = (e) => {
		let t = window.getComputedStyle(e), n = e.getBoundingClientRect();
		return t.display !== "none" && t.visibility !== "hidden" && t.opacity !== "0" && n.width > 0 && n.height > 0;
	}, De = (e, t) => {
		let n = e.container;
		return n ? Array.from(n.querySelectorAll(".esri-ui .esri-component,.esri-popup,.esri-attribution,arcgis-sketch,[class*=\"esri-sketch\"]")).filter((e) => !!_ && !_.contains(e)).filter(Ee).map((e) => be(e.getBoundingClientRect(), t)).filter((e) => !!e).filter((e) => e.width < t.width * .85 || e.height < t.height * .85).map(Se) : [];
	}, Oe = (e) => e.graphics.find((e) => {
		let t = e.attributes, n = e.geometry;
		return !!t && !!n && n.type === "point" && (t.drawMeasurementKind === "vertex-marker" || t.drawMeasurementKind === "vertex-label");
	})?.geometry, Ae = (e, t) => {
		let n = Oe(e);
		if (!n) return;
		let r = t.toScreen(n);
		if (k(r)) return xe(r, Kt, Kt);
	}, je = (e, t) => {
		let n = [];
		return e.filter((e) => {
			let r = Ae(e, t);
			return !r || !n.some((e) => we(r, e, Vt)) && (n.push(r), !0);
		});
	}, Me = (e) => {
		let t = /* @__PURE__ */ new Set(), n = [];
		return f.forEach((r) => {
			let i = r.attributes, a = r.geometry;
			if (!i || !a || a.type !== "point") return;
			let o = e.toScreen(a);
			if (k(o) && (i.drawMeasurementKind === "vertex-marker" || i.drawMeasurementKind === "vertex-label")) {
				let e = i.drawVertexKey ?? `${o.x}:${o.y}`;
				if (t.has(e)) return;
				t.add(e), n.push(xe(o, Kt, Kt));
			}
		}), n;
	}, Ne = (e, t) => [...Me(e), ...De(e, t)], Pe = (e) => {
		let t = e.container;
		if (t) return _?.parentElement === t || (_?.remove(), _ = document.createElement("div"), _.className = "rv-draw-segment-label-overlay", _.setAttribute("aria-hidden", "true"), t.appendChild(_), y = /* @__PURE__ */ new Map(), b = /* @__PURE__ */ new Map()), _;
	}, Fe = (e, t) => {
		let n = e.querySelector(".rv-draw-segment-label-badge"), r = e.querySelector(".rv-draw-segment-label-distance");
		n && (n.textContent = t.letter, n.style.backgroundColor = t.badgeColor, n.hidden = !t.showBadge), r && (r.textContent = t.distanceText ?? ""), e.dataset.segmentKey = t.key, e.classList.toggle("rv-no-badge", !t.showBadge);
	}, Ie = (e) => {
		let t = document.createElement("div");
		t.className = "rv-draw-segment-label", t.style.visibility = "hidden", t.style.left = "0px", t.style.top = "0px";
		let n = document.createElement("span");
		n.className = "rv-draw-segment-label-badge", t.appendChild(n);
		let r = document.createElement("span");
		return r.className = "rv-draw-segment-label-distance", t.appendChild(r), Fe(t, e), t;
	}, L = (e, t) => {
		let n = e.querySelector(".rv-draw-segment-label-distance");
		n && (n.textContent = t.text), e.dataset.areaLabelKey = t.key;
	}, Le = (e) => {
		let t = document.createElement("div");
		t.className = "rv-draw-segment-label rv-draw-area-label rv-no-badge", t.style.visibility = "hidden", t.style.left = "0px", t.style.top = "0px";
		let n = document.createElement("span");
		return n.className = "rv-draw-segment-label-distance", t.appendChild(n), L(t, e), t;
	}, Re = (e, t) => {
		let n = e.querySelector(".rv-draw-segment-label-distance");
		e.classList.toggle("rv-distance-hidden", t), n && (n.hidden = t);
	}, R = (e, t) => {
		e.style.left = `${t.anchor.x}px`, e.style.top = `${t.anchor.y}px`, e.style.transform = `translate(-50%, -50%) rotate(${t.angle}deg)`, e.style.transformOrigin = "center center";
	}, ze = (e, t, n) => Te(e, t) ? !n.some((t) => we(e, t, Vt)) : !1, Be = (e, t, n, r) => ze(e, t, r) && !n.some((t) => we(e, t, Vt)), z = (e, t, n, r, i, a) => {
		if (Be(e, t, i, a)) return n.sideCrowdingScore + r * .01;
	}, Ve = (e, t, n, r, i, a) => {
		let o, s = [...r, ...i];
		return t.forEach((t, r) => {
			R(e, t);
			let i = Ce(e, t), c = z(i, n, t, r, s, a);
			c !== void 0 && (!o || c < o.score) && (o = {
				candidate: t,
				box: i,
				score: c
			});
		}), o;
	}, He = () => {
		y.forEach((e, t) => {
			e.classList.toggle("rv-active", ie(t));
		});
	}, Ue = () => {
		v !== null && (window.cancelAnimationFrame(v), v = null), x = [], te = [], _?.remove(), _ = null, y.clear(), b.clear();
	}, We = (t, n = te) => {
		let r = e.geo.map.esriView;
		if (x = t, te = n, !r || !t.length && !n.length) {
			Ue();
			return;
		}
		let i = Pe(r), a = r.container;
		if (!i || !a) {
			Ue();
			return;
		}
		let o = new Set(t.map((e) => e.key));
		y.forEach((e, t) => {
			o.has(t) || (e.remove(), y.delete(t));
		}), t.forEach((e) => {
			let t = y.get(e.key);
			t ? Fe(t, e) : (t = Ie(e), y.set(e.key, t), i.appendChild(t)), t.style.display = "inline-flex", t.style.visibility = "hidden", t.style.transform = "translate(-50%, -50%) rotate(0deg)", Re(t, !e.distanceText);
		});
		let s = new Set(n.map((e) => e.key));
		b.forEach((e, t) => {
			s.has(t) || (e.remove(), b.delete(t));
		}), n.forEach((e) => {
			let t = b.get(e.key);
			t ? L(t, e) : (t = Le(e), b.set(e.key, t), i.appendChild(t)), t.style.display = "inline-flex", t.style.visibility = "hidden", t.style.transform = "translate(-50%, -50%) rotate(0deg)";
		});
		let c = a.getBoundingClientRect(), l = Ne(r, c), u = [], d = [];
		n.forEach((e) => {
			let t = b.get(e.key);
			if (!t) return;
			let n = r.toScreen(e.point);
			if (!k(n)) {
				t.style.display = "none";
				return;
			}
			R(t, {
				anchor: {
					x: n.x,
					y: n.y
				},
				angle: 0
			});
			let i = Ce(t, {
				anchor: {
					x: n.x,
					y: n.y
				},
				angle: 0
			});
			Be(i, c, u, l) ? (u.push(i), t.style.visibility = "visible") : t.style.display = "none";
		});
		let f = [], p = [];
		t.forEach((e) => {
			let t = y.get(e.key);
			if (!t) return;
			let n = N(e, r);
			if (!n || n.length < Ut) {
				t.style.display = "none";
				return;
			}
			let i = t.offsetWidth, a = !!e.distanceText && n.length >= i + Wt;
			if (Re(t, !a), !a && !e.showBadge) {
				t.style.display = "none";
				return;
			}
			let o = {
				label: e,
				element: t,
				placement: n
			};
			(a ? f : p).push(o);
		});
		let m = (e) => {
			let t = ye(e.label, e.placement, r), n = Ve(e.element, t, c, u, d, l);
			return n ? (R(e.element, n.candidate), d.push(n.box), e.element.style.visibility = "visible", !0) : !1;
		};
		f.forEach((e) => {
			m(e) || (e.label.showBadge ? (Re(e.element, !0), p.push(e)) : e.element.style.display = "none");
		}), p.forEach((e) => {
			m(e) || (e.element.style.display = "none");
		}), He();
	}, Ge = () => {
		v === null && (v = window.requestAnimationFrame(() => {
			v = null, We(x, te);
		}));
	}, B = () => {
		if (S.length) return;
		let t = () => Ge();
		S = [e.event.on(n.MAP_EXTENTCHANGE, t), e.event.on(n.RAMP_MOBILEVIEW_CHANGE, t)];
	}, Ke = () => {
		S.forEach((t) => e.event.off(t)), S = [];
	}, qe = (t) => {
		let n = t.native;
		if (n && Number.isFinite(n.clientX) && Number.isFinite(n.clientY)) return {
			x: n.clientX,
			y: n.clientY
		};
		let r = e.geo.map.esriView?.container;
		if (!r || !Number.isFinite(t.x) || !Number.isFinite(t.y)) return;
		let i = r.getBoundingClientRect();
		return {
			x: i.left + t.x,
			y: i.top + t.y
		};
	}, Je = (t) => {
		if (Number.isFinite(t.x) && Number.isFinite(t.y)) return {
			x: t.x,
			y: t.y
		};
		let n = qe(t), r = e.geo.map.esriView?.container;
		if (!n || !r) return;
		let i = r.getBoundingClientRect();
		return {
			x: n.x - i.left,
			y: n.y - i.top
		};
	}, Ye = (e) => {
		let t = qe(e);
		if (t) for (let [e, n] of y) {
			if (!Ee(n)) continue;
			let r = n.getBoundingClientRect();
			if (t.x >= r.left && t.x <= r.right && t.y >= r.top && t.y <= r.bottom) return e;
		}
	}, Xe = (e, t, n) => {
		let r = {
			x: n.x - t.x,
			y: n.y - t.y
		}, i = r.x * r.x + r.y * r.y;
		if (i <= 0) return de(e, t);
		let a = Math.max(0, Math.min(1, ((e.x - t.x) * r.x + (e.y - t.y) * r.y) / i));
		return de(e, {
			x: t.x + r.x * a,
			y: t.y + r.y * a
		});
	}, Ze = (t) => {
		let n = e.geo.map.esriView, r = Je(t);
		if (!n || !r) return;
		let i;
		return x.forEach((e) => {
			let t = A(e.start, e.geometry.spatialReference, n), a = A(e.end, e.geometry.spatialReference, n);
			if (!t || !a) return;
			let o = Xe(r, t, a);
			o <= Ht && (!i || o < i.distance) && (i = {
				key: e.key,
				distance: o
			});
		}), i?.key;
	}, Qe = (e) => {
		if (e.type === "circle" || !e.includeDistance && !e.includeSegmentBadges) return [];
		let t = e.geometry;
		return Nt(t, e.id).map((n) => {
			let a = bt(n.lengthMeters, r.value, i), o = e.includeDistance ? a.display : void 0;
			return {
				graphics: [],
				segmentLabels: [{
					key: n.key,
					letter: n.letter,
					showBadge: e.includeSegmentBadges,
					distanceText: o,
					badgeColor: e.badgeColor,
					start: n.start,
					end: n.end,
					geometry: t
				}],
				accessibleText: e.includeDistance ? i("draw.measurements.segment", {
					index: n.letter,
					distance: a.spoken
				}) : void 0
			};
		});
	}, $e = (e) => e.type === "circle" || e.geometry.type !== "polyline" && e.geometry.type !== "polygon" ? [] : Mt(e.geometry, e.id).map((t) => {
		let n = D(t.key), r = ue(t.vertex, e.geometry.spatialReference);
		return { graphics: le(r, String(t.index + 1), {
			drawMeasurement: !0,
			drawMeasurementKind: "vertex-label",
			drawGraphicId: e.id,
			drawVertexKey: t.key
		}, n) };
	}), et = (e) => {
		let t = e.geometry;
		if (t.type !== "polygon") return;
		let n = t, a = Et(n), o = Ot(n);
		if (!a || a < .01 || !o) return;
		let s = xt(a, r.value, i);
		return {
			graphics: [],
			areaLabels: [{
				key: `${e.id}:area`,
				text: s.display,
				point: o
			}],
			accessibleText: i("draw.measurements.area", { area: s.spoken })
		};
	}, tt = (e) => {
		let t = e.geometry;
		if (!t || t.type === "point" || t.type === "multipoint") return [];
		let n = [...Qe(e), ...e.includeVertices ? $e(e) : []], r = e.includeArea ? et(e) : void 0;
		return r && n.push(r), n;
	}, nt = (e) => e?.attributes?.id, rt = (e, t, n, r) => {
		if (n) return {
			id: e,
			type: t ?? n.type,
			geometry: n,
			...r
		};
	}, V = (e, t) => {
		if (!t) return;
		let n = e.get(t.id);
		n ? (n.geometry = t.geometry, n.type = t.type, n.includeDistance ||= t.includeDistance, n.includeSegmentBadges ||= t.includeSegmentBadges, n.includeVertices ||= t.includeVertices, n.includeArea ||= t.includeArea, n.badgeColor = t.badgeColor || n.badgeColor) : e.set(t.id, t);
	}, it = () => t.graphics.map((e) => {
		let n = String(e.id ?? e.attributes?.id ?? ""), r = oe(e.attributes), i = w(n) && t.shapeDetailsLabelsVisible, a = i || r.segmentLength, o = i || r.segmentLetters, s = i || r.vertexNumbers;
		return rt(n, e.type ?? e.attributes?.type, F(e.geometry), {
			includeDistance: t.measurementsEnabled || a,
			includeSegmentBadges: o,
			includeVertices: s,
			includeArea: t.measurementsEnabled || r.areaLabel,
			badgeColor: Gt
		});
	}).filter((e) => !!e?.id), at = () => (a()?.graphics.toArray() ?? []).filter((e) => !!nt(e)).map((e) => {
		let n = nt(e), r = oe(e.attributes), i = w(n) && t.shapeDetailsLabelsVisible, a = i || r.segmentLength, o = i || r.segmentLetters, s = i || r.vertexNumbers;
		return rt(n, e.attributes?.type, e.geometry, {
			includeDistance: t.measurementsEnabled || a,
			includeSegmentBadges: o,
			includeVertices: s,
			includeArea: t.measurementsEnabled || r.areaLabel,
			badgeColor: Gt
		});
	}).filter((e) => !!e), ot = (e, n) => {
		if (!e) return;
		let r = oe(e.attributes), i = nt(e), a = !!i && w(i) && t.shapeDetailsLabelsVisible, o = a || r.segmentLength, s = a || r.segmentLetters, c = a || r.vertexNumbers;
		return rt(i ?? "active-draw-measurement", n ?? e.attributes?.type, e.geometry, {
			includeDistance: t.measurementsEnabled || o,
			includeSegmentBadges: s,
			includeVertices: c,
			includeArea: t.measurementsEnabled || r.areaLabel,
			badgeColor: Gt
		});
	}, st = () => {
		if (!o() || !t.shapeDetailsLabelsVisible && !t.shapeDetailsLabelsUseSettings) return;
		let e = s() ?? t.getSelectedGraphic(), n = nt(e) ?? String(e?.id ?? "");
		if (!n) return;
		let r = oe(e?.attributes), i = t.shapeDetailsLabelsVisible || r.segmentLength, a = t.shapeDetailsLabelsVisible || r.segmentLetters, c = t.shapeDetailsLabelsVisible || r.vertexNumbers;
		return rt(n, e?.attributes?.type ?? e?.type, F(e?.geometry), {
			includeDistance: t.measurementsEnabled || i,
			includeSegmentBadges: a,
			includeVertices: c,
			includeArea: t.measurementsEnabled || r.areaLabel,
			badgeColor: Gt
		});
	}, ct = (e, n) => {
		let r = /* @__PURE__ */ new Map();
		return (t.measurementsEnabled || re()) && (it().forEach((e) => V(r, e)), at().forEach((e) => V(r, e)), V(r, ot(e, n))), V(r, st()), Array.from(r.values()).flatMap((e) => tt(e));
	}, H = () => {
		t.setHoveredSegmentKey(null), t.setHoveredVertexKey(null);
	}, lt = () => {
		h?.remove(), h = null, ee?.remove(), ee = null, g && e.geo.map.esriView?.container && e.geo.map.esriView.container.removeEventListener("mouseleave", g), g = null, H();
	}, ut = async (t) => {
		let n = e.geo.map.esriView;
		return !n || !f.length ? null : (await n.hitTest(t, { include: f })).results.find((e) => "graphic" in e && !!e.graphic.attributes?.drawMeasurement)?.graphic ?? null;
	}, dt = async (e) => {
		if (!T()) {
			H();
			return;
		}
		let n = ++d, r = Ye(e) ?? Ze(e);
		if (r) {
			t.setHoveredSegmentKey(E(r) ? r : null), t.setHoveredVertexKey(null);
			return;
		}
		let i = await ut(e);
		if (n !== d) return;
		let a = i?.attributes;
		t.setHoveredSegmentKey(E(a?.drawSegmentKey) ? a.drawSegmentKey : null), t.setHoveredVertexKey(E(a?.drawVertexKey) ? a.drawVertexKey : null);
	}, ft = async (e) => {
		if (!T()) return;
		let n = Ye(e) ?? Ze(e);
		if (n) {
			if (!E(n)) return;
			t.setSelectedSegmentKey(n), t.setSelectedVertexKey(null), e.stopPropagation?.();
			return;
		}
		let r = (await ut(e))?.attributes, i = r?.drawSegmentKey, a = r?.drawVertexKey;
		if (E(i)) t.setSelectedSegmentKey(i), t.setSelectedVertexKey(null);
		else if (E(a)) t.setSelectedVertexKey(a), t.setSelectedSegmentKey(null);
		else return;
		e.stopPropagation?.();
	}, pt = () => {
		let t = e.geo.map.esriView;
		!t || h || ee || (h = t.on("pointer-move", (e) => {
			dt(e);
		}), ee = t.on("click", (e) => {
			ft(e);
		}), g = H, t.container?.addEventListener("mouseleave", g));
	}, mt = () => {
		He(), f.forEach((e) => {
			let t = e.attributes;
			t && (t.drawMeasurementKind === "vertex-marker" ? e.symbol = se(D(t.drawVertexKey)) : t.drawMeasurementKind === "vertex-label" && (e.symbol = ce(t.drawMeasurementText ?? "", D(t.drawVertexKey))));
		});
	}, ht = () => {
		u++, c !== null && (window.cancelAnimationFrame(c), c = null), m = null, ne.value = "", lt(), Ke(), Ue();
		try {
			e.geo.map.esriView?.graphics.removeMany(f);
		} catch (e) {
			console.warn("Unable to clear draw measurement graphics.", e);
		}
		f = [];
	}, _t = (e) => {
		let t = e.map((e) => e.accessibleText).filter((e) => !!e), n = t.length ? i("draw.measurements.summary", { measurements: t.join(". ") }) : i("draw.measurements.none");
		ne.value !== n && (ne.value = n);
	}, vt = async (t, n) => {
		let r = ++u;
		if (c !== null && (window.cancelAnimationFrame(c), c = null, m = null), !C()) {
			ht();
			return;
		}
		try {
			await Ct();
		} catch (e) {
			console.warn("Unable to load draw measurement operators.", e);
			return;
		}
		if (r !== u || !C()) return;
		let i = e.geo.map.esriView, a = i?.graphics;
		if (!i || !a) return;
		let o = je(ct(t, n), i);
		try {
			f.length && a.removeMany(f);
		} catch (e) {
			console.warn("Unable to remove stale draw measurement graphics.", e);
		}
		f = o.flatMap((e) => e.graphics);
		let s = o.flatMap((e) => e.segmentLabels ?? []), l = o.flatMap((e) => e.areaLabels ?? []);
		We(s, l), s.length || l.length ? B() : Ke();
		try {
			f.length && a.addMany(f), f.length || s.length ? pt() : lt();
		} catch (e) {
			console.warn("Unable to add draw measurement graphics.", e), f = [], lt();
		}
		_t(o);
	};
	return I(() => [
		t.activeSegmentKey,
		t.activeVertexKey,
		t.shapeDetailsActiveTab,
		t.selectedGraphicId
	], () => {
		mt();
	}), {
		measurementSummary: ne,
		clearMeasurementGraphics: ht,
		refreshMeasurementGraphics: vt,
		scheduleMeasurementRefresh: (e, t) => {
			C() ? (m = {
				activeGraphic: e,
				activeTool: t
			}, c === null && (c = window.requestAnimationFrame(() => {
				c = null;
				let e = m;
				m = null, vt(e?.activeGraphic, e?.activeTool);
			}))) : ht();
		}
	};
}, Jt = {
	key: 0,
	class: "sr-only",
	"aria-live": "polite",
	"aria-atomic": "true"
}, Yt = 24, Xt = 160, Zt = 48, K = /* @__PURE__ */ Se({
	__name: "draw",
	setup(e) {
		let { t: r, availableLocales: a, locale: o } = Ne(), c = (e) => r(e ? `draw.${e}` : "draw.unknown"), d = Ce("iApi"), p = ge(), m = t(), h = (e) => {
			let t = a.length ? a : [o.value], n = {};
			for (let i of t) n[i] = r(e, {}, { locale: i });
			return n;
		}, g = null, _ = Me("sketchEl"), v = null, y = null, b = null, S = null, ne = null, re = null, C = !1, w = 0, T = null, E = /* @__PURE__ */ new Map(), D = 0, se = {}, ce = 0, ue = 0, A = null, N = null, Se = null, P = null, ke = null, F = null, Pe = null, Fe = [
			{
				type: "point",
				key: "P",
				descriptionKey: "draw.keyboard.key.point"
			},
			{
				type: "polyline",
				key: "L",
				descriptionKey: "draw.keyboard.key.polyline"
			},
			{
				type: "polygon",
				key: "G",
				descriptionKey: "draw.keyboard.key.polygon"
			},
			{
				type: "circle",
				key: "C",
				descriptionKey: "draw.keyboard.key.circle"
			},
			{
				type: "rectangle",
				key: "R",
				descriptionKey: "draw.keyboard.key.rectangle"
			}
		], Ie = Oe([]), L, { measurementSummary: Le, clearMeasurementGraphics: Re, refreshMeasurementGraphics: R, scheduleMeasurementRefresh: ze } = qt({
			iApi: d,
			drawStore: p,
			locale: o,
			t: r,
			getGraphicsLayer: () => v,
			isShapeDetailsOpen: () => Z(),
			getShapeDetailsGraphic: () => K()
		}), z = null, Ve = (e = p.activeTool) => e !== null && e !== "" || p.shapeDetailsPickEnabled || Z(), He = (e = p.activeTool) => {
			let t = d.fixture.get("panguard");
			Ve(e) ? t && z === null && (z = t.enabled, t.setEnabled(!1)) : z !== null && (t?.setEnabled(z), z = null);
		}, Ue = (e) => {
			Yn(e.detail);
		}, We = (e) => {
			Xn(e.detail);
		}, Ge = () => {
			try {
				g?.cancel();
			} catch (e) {
				console.warn("Unable to cancel draw sketch.", e);
			}
		}, B = () => {
			T !== null && (window.clearTimeout(T), T = null);
		}, Ke = () => g?.widget, Je = (e = g) => e?.widget?.viewModel ?? e?.viewModel, Qe = (e, t = g) => {
			let n = Je(t);
			n && (n.updateOnGraphicClick = e);
		}, et = () => S?.state === "active" || Je()?.state === "active" || g?.state === "active", nt = (e, t) => {
			let n = t?.updateGraphics ?? Je()?.updateGraphics ?? Ke()?.updateGraphics ?? g?.updateGraphics;
			return n ? n.includes(e) || n.toArray().some((t) => t === e || t.attributes?.id === e.attributes?.id) : !1;
		}, rt = (e) => {
			let t = Je()?.defaultUpdateOptions ?? Ke()?.defaultUpdateOptions ?? g?.defaultUpdateOptions ?? {};
			return {
				...t,
				tool: e.geometry?.type === "point" ? "move" : "transform",
				toggleToolOnClick: !0,
				highlightOptions: {
					...t.highlightOptions,
					enabled: !1
				},
				reshapeOptions: { ...t.reshapeOptions }
			};
		}, V = (e) => {
			if (!g || !e) return;
			let t = Ke(), n = Je();
			g.layer = e, t && (t.layer = e), n && (n.layer = e, Qe(!1));
		}, at = () => {
			if (ne?.remove(), ne = null, S) {
				try {
					S.cancel();
				} catch (e) {
					console.warn("Unable to cancel draw edit sketch view model.", e);
				}
				S.destroy(), S = null;
			}
		}, ot = () => le(p.styleSettings), st = () => fe(p.bufferSettings), ct = () => p.identifyBufferMode, H = (e) => e ? Be(e) : void 0, lt = (e) => !!e.attributes?.id && !e.attributes?.drawMeasurement && !e.attributes?.drawBufferFor, ut = async (e) => {
			let t = d.geo.layer.getLayer(e);
			if (t?.esriLayer) {
				let n = !!t.esriLayer.destroyed, r = (d.geo.map.esriMap?.layers.indexOf(t.esriLayer) ?? -1) > -1;
				(n || !r) && (mt(e), t = void 0);
			}
			if (!t) t = d.geo.layer.createLayer({
				id: e,
				layerType: s.GRAPHIC,
				cosmetic: !0,
				system: !0,
				url: ""
			}), await d.geo.map.addLayer(t);
			else if (!t.esriLayer) try {
				await t.loadPromise();
			} catch (t) {
				console.warn(`Unable to initialize draw graphics layer ${e}.`, t);
				return;
			}
			if (!t.esriLayer) console.warn(`Draw graphics layer ${e} does not have an Esri layer.`);
			else return t;
		}, dt = async (e, t) => {
			let n = d.geo.geom.geomEsriToRamp(e, t), r = await d.geo.map.geomToMapSR(n), i = d.geo.map.getSR();
			return n.sr.isEqual(i) ? e.clone() : d.geo.geom.geomRampToEsri(r);
		}, ft = (e, t) => {
			e.geometry = t, e.set("geometry", t);
		}, pt = async (e) => {
			let t = v;
			if (t) for (let n of t.graphics.toArray().filter(lt)) {
				let t = H(n), r = n.geometry;
				if (r) try {
					let i = await dt(r, t);
					if (e !== void 0 && e !== w) return;
					ft(n, i), U(n);
				} catch (e) {
					console.warn("Unable to project draw graphic to the current map projection.", e);
				}
			}
		}, mt = (e) => {
			let t = d.geo.layer.getLayer(e);
			if (t) try {
				d.geo.map.removeLayer(t);
			} catch (t) {
				console.warn(`Unable to remove draw graphics layer ${e}.`, t);
			}
		}, ht = (e) => {
			let t = v?.graphics.toArray().some((t) => H(t) === e) ?? !1, n = p.graphics.some((t) => H(t) === e);
			return !t && !n;
		}, _t = (e) => {
			switch (e) {
				case "point":
				case "multipoint": return "T";
				case "polyline": return "P";
				case "polygon": return "G";
				case "circle": return "C";
				case "rectangle": return "R";
				default: return "S";
			}
		}, vt = (e) => {
			let t = _t(e), n = se[t] ?? 999, r;
			do
				r = `${t}${++n}`;
			while (!ht(r));
			return se[t] = n, r;
		}, yt = (e, t) => {
			let n = t?.trim();
			return n && ht(n) ? n : vt(e);
		}, bt = (e) => _e(e.attributes), xt = (e) => de(e.attributes), St = (e) => k(e.attributes), Ct = (e) => oe(e.attributes), wt = () => {
			if (!g) return;
			let e = ot();
			g.pointSymbol = $e("point", e), g.polylineSymbol = $e("polyline", e), g.polygonSymbol = $e("polygon", e);
		}, U = (e) => {
			let t = e.attributes?.id;
			if (t) return p.updateGraphic(t, {
				type: e.attributes?.type,
				geometry: e.geometry,
				attributes: e.attributes
			});
		}, Tt = (e) => v?.graphics.toArray().find((t) => t.attributes?.id === e), Et = (e) => {
			if (!e || e.attributes?.drawMeasurement) return;
			let t = e.attributes?.drawBufferFor;
			return t ? Tt(t) : e.attributes?.id ? e : void 0;
		}, W = (e) => {
			e.symbol = $e(e.geometry?.type ?? e.attributes?.type, bt(e));
		}, Dt = (e, t = ot(), n = st(), r = ct()) => {
			e.attributes = {
				...e.attributes ?? {},
				drawStyle: le(t),
				drawBuffer: fe(n),
				drawIdentifyBufferMode: r,
				drawMapLabels: M(e.attributes?.drawMapLabels)
			}, W(e);
		}, Ot = (e, t, n) => {
			let r = t ?? e.attributes?.type ?? e.geometry?.type, i = yt(r, n);
			return e.attributes = {
				...e.attributes ?? {},
				id: i,
				type: r,
				drawStyle: le(e.attributes?.drawStyle ?? ot()),
				drawBuffer: fe(e.attributes?.drawBuffer ?? st()),
				drawIdentifyBufferMode: k(e.attributes, ct()),
				drawMapLabels: M(e.attributes?.drawMapLabels)
			}, W(e), i;
		}, kt = (e) => {
			if (!e) return;
			let t = E.get(e);
			if (t) {
				try {
					v?.remove(t);
				} catch (e) {
					console.warn("Unable to remove draw buffer graphic.", e);
				}
				E.delete(e);
			}
		}, At = () => {
			let e = Array.from(E.values());
			if (e.length) try {
				v?.removeMany(e);
			} catch (e) {
				console.warn("Unable to clear draw buffer graphics.", e);
			}
			E = /* @__PURE__ */ new Map();
		}, jt = () => {
			if (!v) return;
			let e = v.graphics.toArray().filter(lt);
			if (e.length) try {
				v.removeMany(e);
			} catch (e) {
				console.warn("Unable to clear draw graphics for map refresh.", e);
			}
		}, G = (e) => {
			let t = e.attributes?.id;
			if (!t || !v) return;
			let n = it(e, bt(e), xt(e)), r = E.get(t);
			if (!n) {
				kt(t);
				return;
			}
			if (r) {
				r.geometry = n.geometry, r.symbol = n.symbol, r.attributes = n.attributes;
				return;
			}
			let i = v.graphics.indexOf(e);
			i >= 0 ? v.graphics.add(n, i) : v.add(n), E.set(t, n);
		}, Ft = () => {
			let e = p.selectedGraphicSettingsUpdatedGraphicId ?? p.selectedGraphicId, t = e ? p.graphics.find((t) => t.id === e) : void 0, n = A?.attributes?.id === e ? A : e ? v?.graphics.toArray().find((t) => t.attributes?.id === e) : void 0;
			if (!t || !n) return;
			let r = xt(n), i = St(n), a = _e(t.attributes), o = de(t.attributes), s = k(t.attributes), c = r.distance !== o.distance || r.unit !== o.unit || i !== s;
			Dt(n, a, o, s), F?.sourceGraphic === n && Dt(F.editGraphic, a, o, s), G(n), U(n), Q(Z() ? n : void 0), c && Qt(n);
		}, It = (e, t = !0) => {
			let n = Et(e);
			n && (A = n, U(n), n.attributes?.id && p.selectGraphic(n.attributes.id), Q(t ? n : void 0));
		}, Lt = (e) => {
			It(e), tn("details"), p.requestShapePanelFocus(), Qt(e);
		}, Rt = (e) => {
			It(e, !1), Kt(e);
		}, Bt = (e) => {
			if (e) return e;
			let t = p.selectedGraphicId;
			return A && (!t || A.attributes?.id === t) ? A : t ? v?.graphics.toArray().find((e) => e.attributes?.id === t) : void 0;
		}, Vt = () => {
			let e = A ?? v?.graphics.toArray().find((e) => e.attributes?.id === p.selectedGraphicId), t = e?.attributes?.id;
			if (!e || !t) return !1;
			try {
				g?.delete();
			} catch (e) {
				console.warn("Unable to delete draw sketch graphic.", e);
			}
			return F?.sourceGraphic === e && $({ restoreSource: !1 }), kt(t), J(t), q(), v?.remove(e), p.removeGraphic(t), A = null, p.clearSelection(), Q(void 0), R(), d.updateAlert(r("draw.graphic.deleted")), !0;
		}, Ht = (e, t) => {
			let r = qe(e, d);
			if (r) {
				let i = {
					id: e.id,
					drawing: r.draw,
					rampGeom: r.ramp,
					user: t
				};
				d.event.emit(n.DRAW_NEW_DRAWING, i);
			}
		}, Ut = async (e) => {
			if (!e.length || !v) return 0;
			let t = v, n = [];
			for (let t of e) try {
				let e = ie(t.geometry);
				if (!e) continue;
				let r = await dt(e, t.id), i = t.type || r.type, a = new O({
					geometry: r,
					attributes: {
						type: i,
						drawStyle: le(t.settings.drawStyle),
						drawBuffer: fe(t.settings.drawBuffer),
						drawIdentifyBufferMode: t.settings.drawIdentifyBufferMode,
						drawMapLabels: M(t.settings.drawMapLabels)
					}
				}), o = Ot(a, i, t.id);
				n.push(a);
				let s = {
					id: o,
					type: i,
					geometry: a.geometry,
					attributes: a.attributes
				};
				p.addGraphic(s), Ht(s, !1);
			} catch {}
			return n.length ? t === v ? (t.addMany(n), n.forEach(G), R(), d.updateAlert(r("draw.import.success", { count: n.length })), n.length) : 0 : (d.updateAlert(r("draw.import.error.invalid")), 0);
		}, Wt = async () => {
			let e = p.importShapesRequestId;
			e && e !== ue && v && (await Ut([...p.importShapeRecords]), ue = e, p.clearImportShapes(e));
		}, Gt = async (e) => {
			let t = v;
			if (!t || !p.graphics.length) return;
			let n = new Set(t.graphics.toArray().map((e) => H(e)).filter((e) => !!e)), r = [];
			for (let e of p.graphics) {
				let t = H(e), i = e.geometry?.clone?.() ?? e.geometry;
				if (t && i && !n.has(t)) try {
					let a = await dt(i, t), o = e.type ?? e.attributes?.type ?? a.type, s = new O({
						geometry: a,
						attributes: {
							...e.attributes ?? {},
							id: t,
							type: o
						}
					});
					W(s), p.updateGraphic(t, {
						type: o,
						geometry: s.geometry,
						attributes: s.attributes
					}), n.add(t), r.push(s);
				} catch (e) {
					console.warn("Unable to restore draw graphic in the current map projection.", e);
				}
			}
			r.length && (e !== void 0 && e !== w || t !== v || (t.addMany(r), r.forEach(G)));
		}, Kt = (e) => {
			let t = ++D;
			p.setActiveTool("edit"), tn("edit"), window.setTimeout(() => {
				if (t !== D || p.activeTool !== "edit") return;
				let n = Bt(e);
				n && zn(n);
			}, 0);
		}, K = () => {
			let e = p.selectedGraphicId;
			if (e) return A?.attributes?.id === e ? A : v?.graphics.toArray().find((t) => t.attributes?.id === e);
		}, { refreshSelectedGraphicFeatureCounts: Qt, cancelPendingFeatureCountRefresh: q, cancelFeatureCountRunsForGraphic: J, scheduleFeatureCountRefresh: Y, runIdentifyForSelectedGraphic: X } = Pt({
			iApi: d,
			drawStore: p,
			getDrawGraphicId: H,
			getGraphicDrawBufferSettings: xt,
			getGraphicDrawIdentifyBufferMode: St,
			getSelectedFeatureCountGraphic: () => K() ?? p.getSelectedGraphic() ?? void 0
		}), $t = (e) => pe(m, e), Z = () => $t(j), en = () => Z() && p.shapeDetailsActiveTab === "details" && !!p.selectedGraphicId, tn = (e = "details") => {
			he(d, e, { focusExisting: !0 });
		}, nn = () => {
			$t("draw-settings") ? d.panel.focus(me) : d.panel.open(me);
		}, rn = (e) => {
			$t(e) && d.panel.close(e);
		}, an = /* @__PURE__ */ new Set([j]), on = () => {
			let e = d.geo.map.esriView?.padding;
			return {
				top: Number(e?.top ?? 0),
				right: Number(e?.right ?? 0),
				bottom: Number(e?.bottom ?? 0),
				left: Number(e?.left ?? 0)
			};
		}, sn = () => {
			let e = d.geo.map.esriView;
			return e?.viewpoint?.clone?.() ?? {
				center: e?.center?.clone?.(),
				scale: e?.scale,
				rotation: e?.rotation
			};
		}, cn = (e) => {
			let t = d.geo.map.esriView;
			t && (t.padding = { ...e });
		}, ln = () => {
			if (Z()) return j;
		}, un = (e, t) => {
			let n = d.geo.map.esriView, r = n?.container?.getBoundingClientRect(), i = (d.$rootEl?.querySelector(`[data-cy="${e}"]`))?.getBoundingClientRect(), a = d.$vApp.$el.querySelector(".appbar")?.getBoundingClientRect(), o = d.panel.get(e)?.width ?? 350, s = a && r ? Math.max(0, a.right - r.left) : 0, c = i?.width ?? o, l = i && r ? i.right - r.left : s + o, u = s ? s + c : l, f = Math.max(t.left, Math.ceil(u + Yt)), p = n?.width ?? r?.width ?? 0, h = m.mobileView ? Zt : Xt;
			return p > h && (f = Math.min(f, p - h)), Math.max(0, f);
		}, dn = (e, t) => ({
			top: t.top + Yt,
			right: t.right + Yt,
			bottom: t.bottom + Yt,
			left: un(e, t)
		}), fn = () => {
			let e = d.panel.opened.slice().filter((e) => !an.has(e.id)).map((e) => ({
				panel: e,
				wasPinned: e.isPinned
			}));
			return e.forEach(({ panel: e }) => e.minimize()), e;
		}, pn = (e) => {
			e.forEach(({ panel: e }) => {
				d.panel.get(e.id) && !e.isOpen && e.open();
			}), e.filter(({ panel: e, wasPinned: t }) => t && !!d.panel.get(e.id)).forEach(({ panel: e }) => e.pin(!0));
		}, mn = (e) => !!e && typeof e == "object" && e.name === "AbortError", hn = async (e, t, n) => {
			if (await we(), Pe !== e || t !== ce || !n.geometry) return;
			let r = ln();
			if (r) {
				e.previousViewpoint ||= sn(), cn(dn(r, e.previousPadding)), e.paddingAdjusted = !0;
				try {
					let e = d.geo.geom.geomEsriToRamp(n.geometry, n.attributes?.id);
					await d.geo.map.zoomMapTo(e, void 0, !0, 250, "ease");
				} catch (e) {
					mn(e) || console.warn("Unable to focus the map on the selected draw shape.", e);
				}
			}
		}, gn = () => {
			if (m.mobileView || Pe) return;
			let e = d.geo.map.esriView, t = K();
			if (!e) return;
			let n = {
				previousPadding: on(),
				paddingAdjusted: !1,
				minimizedPanels: []
			};
			Pe = n;
			let r = ++ce;
			n.minimizedPanels = fn(), t?.geometry && hn(n, r, t);
		}, _n = () => {
			if (m.mobileView) return;
			let e = K();
			if (!d.geo.map.esriView || !e?.geometry) return;
			if (!Pe) {
				gn();
				return;
			}
			let t = Pe, n = new Set(t.minimizedPanels.map(({ panel: e }) => e.id)), r = fn().filter(({ panel: e }) => !n.has(e.id));
			t.minimizedPanels.push(...r);
			let i = ++ce;
			hn(t, i, e);
		}, vn = () => {
			let e = Pe;
			if (!e) return;
			Pe = null, ce++, e.paddingAdjusted && cn(e.previousPadding), pn(e.minimizedPanels);
			let t = d.geo.map.esriView;
			t && e.previousViewpoint && t.goTo(e.previousViewpoint, {
				animate: !0,
				duration: 250,
				easing: "ease"
			}).catch((e) => {
				mn(e) || console.warn("Unable to restore the map after closing the draw shape panel.", e);
			});
		}, yn = () => {
			let e = p.activeTool, t = e !== null && e !== "" && e !== "edit", n = e === "edit";
			return p.shapeDetailsPickEnabled && !t && !n;
		}, bn = () => !1, xn = (e, t, n) => {
			let r = e.geometry;
			if (!r) return !1;
			try {
				return ee.execute(r, r.type === "polygon" ? t : n);
			} catch {
				return !1;
			}
		}, Sn = (e) => {
			if (!v) return;
			let t = e.mapPoint ?? d.geo.map.esriView?.toMap({
				x: e.x,
				y: e.y
			});
			if (!t) return;
			let n = e.pointerType, r = e.native?.pointerType, a = n === "touch" || r === "touch" ? 15 : 5, o = t, s = d.geo.query.makeClickBuffer(i.fromESRI(t), a).toESRI();
			for (let e of v.graphics.toArray().slice().reverse()) {
				let t = Et(e);
				if (t && xn(e, o, s)) return t;
			}
		}, Cn = (e) => {
			if (!v) return;
			let t = e.mapPoint.toESRI(), n = e.input === "touch" ? 15 : 5, r = d.geo.query.makeClickBuffer(e.mapPoint, n).toESRI();
			return v.graphics.toArray().slice().reverse().find((e) => !!e.attributes?.id && !e.attributes?.drawMeasurement && !e.attributes?.drawBufferFor && xn(e, t, r));
		}, wn = (e) => {
			let t = Z();
			if (!yn() && !t) return;
			let n = Cn(e);
			n && yn() ? Lt(n) : !n && t && rn(j);
		};
		async function Tn() {
			let e = d.keyboardNav;
			if (!e) {
				console.warn("Keyboard navigation fixture is not available; draw shortcuts are disabled.");
				return;
			}
			L &&= (e.unregister(L), void 0);
			let t = new Set(p.supportedTypes.map((e) => e.type)), n = Fe.filter((e) => t.has(e.type)).map((e) => ({
				key: e.key,
				description: h(e.descriptionKey),
				handler: () => {
					p.setActiveTool(e.type);
				}
			}));
			L = e.register("D", {
				name: h("draw.keyboard.namespace"),
				activeHandler: () => {
					p.setActiveTool("");
				},
				deactiveHandler: () => {
					p.setActiveTool(null);
				},
				keys: [
					...n,
					{
						key: "I",
						description: h("draw.keyboard.key.inspector"),
						handler: () => (p.setActiveTool(null), tn("details"), "reset")
					},
					{
						key: "D",
						description: h("draw.keyboard.key.defaults"),
						handler: () => (p.setActiveTool(null), nn(), "reset")
					}
				]
			});
		}
		let Q = (e) => {
			let t = b ?? v;
			if (N && t && Se === t && e?.geometry && N.geometry?.type === e.geometry.type) {
				N.geometry = e.geometry, N.set("geometry", e.geometry);
				return;
			}
			if (N && (Se?.remove(N), v?.remove(N), b?.remove(N), N = null, Se = null), !e?.geometry || !t) return;
			let n;
			switch (e.geometry?.type) {
				case "point":
				case "multipoint":
					n = new l({
						color: [
							255,
							255,
							0,
							.8
						],
						size: 16,
						outline: {
							color: [
								255,
								165,
								0,
								1
							],
							width: 3
						}
					});
					break;
				case "polyline":
					n = new te({
						color: [
							255,
							255,
							0,
							.8
						],
						width: 6
					});
					break;
				default: n = new f({
					color: [
						255,
						255,
						0,
						.3
					],
					outline: {
						color: [
							255,
							165,
							0,
							1
						],
						width: 3
					}
				});
			}
			N = new O({
				geometry: e.geometry,
				symbol: n
			}), t.add(N), Se = t;
		}, En = () => {
			P &&= (v?.remove(P), null);
		}, Dn = () => {
			ke &&= (v?.remove(ke), null);
		}, On = () => {
			let e = p.mapLabelSettingsUpdatedGraphicId;
			if (!e) return;
			let t = p.graphics.find((t) => t.id === e), n = Tt(e);
			t && n && (n.attributes = {
				...n.attributes ?? {},
				drawMapLabels: M(Ct(t))
			});
		}, kn = () => {
			if (En(), !en()) return;
			let e = gt(p.activeSegmentKey);
			if (!e || e.kind !== "segment" || e.graphicId !== p.selectedGraphicId) return;
			let t = Tt(e.graphicId), n = Nt(t?.geometry, e.graphicId)[e.index];
			n && t?.geometry && (P = new O({
				geometry: new u({
					paths: [[n.start, n.end]],
					spatialReference: t.geometry.spatialReference
				}),
				symbol: new te({
					color: [
						37,
						99,
						235,
						.9
					],
					width: 4
				}),
				attributes: { drawInteractionHighlight: !0 }
			}), v?.add(P));
		}, An = () => {
			if (Dn(), !en()) return;
			let e = gt(p.activeVertexKey);
			if (!e || e.kind !== "vertex" || e.graphicId !== p.selectedGraphicId) return;
			let t = Tt(e.graphicId), n = Mt(t?.geometry, e.graphicId)[e.index];
			n && t?.geometry && (ke = new O({
				geometry: new ae({
					x: n.vertex[0],
					y: n.vertex[1],
					spatialReference: t.geometry.spatialReference
				}),
				symbol: new l({
					color: [
						37,
						99,
						235,
						.22
					],
					size: 28,
					outline: {
						color: [
							37,
							99,
							235,
							1
						],
						width: 3
					}
				}),
				attributes: { drawInteractionHighlight: !0 }
			}), v?.add(ke));
		}, jn = () => {
			kn(), An();
		}, Mn = (e) => {
			if (!v) return;
			let t = Et(e);
			if (!t) return;
			let n = t.attributes?.id;
			return v.graphics.toArray().find((e) => e === t || !!n && e.attributes?.id === n);
		}, Nn = (e) => F?.editGraphic === e ? F.sourceGraphic : e, Pn = () => {
			if (!F) return;
			let { sourceGraphic: e, editGraphic: t } = F;
			return e.geometry = t.geometry, e.set("geometry", t.geometry), W(e), G(e), U(e), e;
		}, $ = ({ restoreSource: e = !0 } = {}) => {
			F?.sourceGraphic && e && (F.sourceGraphic.visible = !0), at(), F = null, y?.removeAll(), V(v);
		}, Fn = (e) => {
			if (y && d.geo.map.esriView) return at(), S = new x({
				view: d.geo.map.esriView,
				layer: y,
				updateOnGraphicClick: !1,
				defaultUpdateOptions: rt(e),
				pointSymbol: g?.pointSymbol,
				polygonSymbol: g?.polygonSymbol,
				polylineSymbol: g?.polylineSymbol
			}), ne = S.on("update", (e) => Xn(e)), S;
		}, In = async () => {
			if (!y || !d.geo.map.esriView) return !1;
			try {
				return await d.geo.map.esriView.whenLayerView(y), !0;
			} catch (e) {
				return console.warn("Unable to initialize draw edit sketch layer view.", e), !1;
			}
		}, Ln = (e) => {
			if (!y) return;
			$();
			let t = e.clone();
			t.attributes = { ...e.attributes };
			let n = e.geometry?.clone?.() ?? e.geometry;
			if (W(t), y.graphics = [t], e.visible = !1, F = {
				sourceGraphic: e,
				editGraphic: t,
				originalGeometry: n
			}, !Fn(t)) e.visible = !0, F = null, y.removeAll();
			else return t;
		}, Rn = async (e) => {
			let t = Nn(e);
			if (!g || !v || p.activeTool !== "edit" || A !== t) return !1;
			let n = F?.editGraphic === e, r = n ? S : Je();
			if (!r || n && !await In()) return !1;
			if (r.state === "active") return nt(e, r) ? !0 : (r.cancel(), !1);
			if (r.state !== "ready" || !r.hasGraphic(e)) return !1;
			try {
				r !== S && Qe(!1), await r.update([e], rt(e));
			} catch (e) {
				return console.warn("Unable to start draw sketch update.", e), !1;
			}
			return nt(e, r);
		}, zn = (e, t = 5) => {
			if (!g || p.activeTool !== "edit") return;
			let n = Mn(e);
			if (!n) return;
			It(n, !1), B(), Ge();
			let r = Ln(n);
			if (!r) return;
			Q(Z() ? n : void 0);
			let i = (e) => {
				T = window.setTimeout(() => {
					T = null, g && p.activeTool === "edit" && A === n && Rn(r).then((t) => {
						t || (e <= 0 ? $({ restoreSource: !0 }) : i(e - 1));
					});
				}, 400);
			};
			i(t);
		}, Bn = ({ clearSelection: e = !1 } = {}) => {
			D++, B(), Pn(), Ge(), $({ restoreSource: !0 }), e && (A = null, p.clearSelection()), p.activeTool === "edit" ? p.setActiveTool(null) : Q(Z() ? K() : void 0);
		}, Vn = ({ clearSelection: e = !1 } = {}) => {
			D++, B();
			let t = F;
			t?.sourceGraphic && t.originalGeometry && (t.sourceGraphic.geometry = t.originalGeometry, t.sourceGraphic.set("geometry", t.originalGeometry), W(t.sourceGraphic), G(t.sourceGraphic), U(t.sourceGraphic), q(), Qt(t.sourceGraphic)), Ge(), $({ restoreSource: !0 }), e && (A = null, p.clearSelection()), p.activeTool === "edit" && p.setActiveTool(null), Q(Z() ? K() : void 0), R();
		};
		I(() => p.selectedGraphicId, (e, t) => {
			if (g && v) {
				if (!e) B(), Ge(), $({ restoreSource: !0 }), Q();
				else if (e !== t) {
					let t = v.graphics.toArray().find((t) => t.attributes && t.attributes.id === e);
					t && (It(t, p.activeTool !== "edit"), p.shapeDetailsPickEnabled && Qt(t));
				}
				R();
			}
		}), I(() => p.deleteSelectedGraphicRequestId, () => {
			Vt();
		}), I(() => p.editSelectedGraphicRequestId, () => {
			Kt();
		}), I(() => p.identifySelectedGraphicRequestId, () => {
			X();
		}), I(() => p.stopEditModeRequestId, () => {
			Bn({ clearSelection: p.stopEditModeClearSelection });
		}), I(() => p.cancelEditModeRequestId, () => {
			Vn({ clearSelection: p.cancelEditModeClearSelection });
		}), I(() => p.refreshSelectedGraphicFeatureCountsRequestId, () => {
			Qt();
		}), I(() => p.mapLabelSettingsUpdateRequestId, () => {
			On(), R();
		}), I(() => [p.shapeDetailsLabelsVisible, p.shapeDetailsLabelsUseSettings], () => {
			R();
		}), I(() => p.shapePanelFocusRequestId, () => {
			_n();
		}), I(() => p.selectedGraphicSettingsUpdateRequestId, () => {
			Ft(), R();
		}), I(() => p.importShapesRequestId, () => {
			Wt();
		}), I(() => Z(), (e, t) => {
			He(), e && !t ? (p.activeTool !== "edit" && Q(K()), R(), gn()) : !e && t && (p.activeTool === "edit" && Bn(), p.setShapeDetailsPickEnabled(!1), p.setShapeDetailsLabelsVisible(!1), p.setShapeDetailsLabelsUseSettings(!1), p.setShapeDetailsActiveTab("details"), p.clearMeasurementInteraction(), Q(void 0), R(), vn());
		}), I(() => p.measurementsEnabled, (e) => {
			R(), d.updateAlert(r(e ? "draw.measurements.enabled" : "draw.measurements.disabled"));
		}), I(() => [
			p.activeSegmentKey,
			p.activeVertexKey,
			p.shapeDetailsActiveTab,
			p.selectedGraphicId,
			p.graphics.map((e) => e.geometry)
		], () => {
			jn();
		}, { deep: !0 }), I(() => ({
			fillColor: p.styleSettings.fillColor,
			borderColor: p.styleSettings.borderColor,
			bufferColor: p.styleSettings.bufferColor,
			opacity: p.styleSettings.opacity,
			bufferDistance: p.bufferSettings.distance,
			bufferUnit: p.bufferSettings.unit,
			identifyBufferMode: p.identifyBufferMode
		}), () => {
			wt(), R();
		});
		let { handleNavigationKeyDown: Hn, handleGraphicKeyboardEdit: Un, resetMultiPointState: Wn } = zt({
			iApi: d,
			drawStore: p,
			t: r,
			translateTerm: c,
			getSketch: () => g,
			getGraphicsLayer: () => v,
			getSelectedGraphic: () => A,
			getKeyboardEditGraphic: () => F?.editGraphic ?? A,
			setSelectedGraphic: (e) => {
				A = e;
			},
			prepareDrawGraphic: Ot,
			applyDrawSymbol: W,
			syncBufferGraphic: G,
			syncGraphicStoreRecord: U,
			syncActiveSketchEditToSource: Pn,
			highlightSelectedGraphic: Q,
			deleteSelectedGraphic: Vt,
			startSketchUpdate: zn,
			cancelPendingSketchUpdate: B,
			clearActiveSketchEdit: $,
			refreshMeasurementGraphics: R,
			scheduleMeasurementRefresh: ze,
			cancelPendingFeatureCountRefresh: q,
			refreshSelectedGraphicFeatureCounts: Qt
		}), Gn = async (e) => {
			let t = p.activeTool === "edit", n = bn();
			if (!t && !n) return;
			let r = (await d.geo.map.esriView.hitTest(e, { include: v })).results.find((e) => "graphic" in e && e.graphic.layer === v && !!Et(e.graphic)), i = Et(r?.graphic) ?? Sn(e);
			if (i) {
				if (n) {
					Rt(i);
					return;
				}
				et() ? It(i, !1) : zn(i);
			} else t && Bn({ clearSelection: !0 });
		}, Kn = async () => {
			let e = ++w;
			if (await d.geo.map.viewPromise, e !== w || !_.value || !d.geo.map.esriView) return;
			let t = await ut(Ye);
			if (e !== w || !d.geo.map.esriView || (v = t?.esriLayer, !v) || (await pt(e), e !== w || !d.geo.map.esriView)) return;
			let n = await ut(Xe);
			if (e !== w || !d.geo.map.esriView) {
				mt(Xe), y = null;
				return;
			}
			if (y = n?.esriLayer, !y) return;
			let r = await ut(Ze);
			if (e !== w || !d.geo.map.esriView) {
				mt(Xe), mt(Ze), y = null, b = null;
				return;
			}
			if (b = r?.esriLayer, !b) return;
			let i = _.value;
			Object.assign(i, {
				view: d.geo.map.esriView,
				layer: v,
				availableCreateTools: [
					"point",
					"multipoint",
					"polyline",
					"polygon",
					"rectangle",
					"circle"
				],
				visibleElements: {
					createTools: {
						point: !0,
						polyline: !0,
						polygon: !0,
						rectangle: !0,
						circle: !0
					},
					selectionTools: { enable: !0 },
					settingsMenu: !1
				},
				defaultUpdateOptions: {
					enableRotation: !0,
					enableScaling: !0,
					highlightOptions: { enabled: !1 },
					toggleToolOnClick: !0
				}
			}), Qe(!1, i), d.geo.map.esriView.ui.add(i, "bottom-right"), C ||= (i.addEventListener("arcgisCreate", Ue), i.addEventListener("arcgisUpdate", We), !0), g = i, Qe(!1), wt(), re = d.geo.map.esriView.on("click", Gn), document.addEventListener("keydown", Hn), document.addEventListener("keydown", Un, { capture: !0 }), p.activeTool && p.activeTool !== "edit" && g.create(p.activeTool), await Gt(e), e === w && d.geo.map.esriView && (R(), Wt());
		}, qn = () => {
			if (!L) return;
			let e = d.keyboardNav;
			e && e.unregister(L), L = void 0;
		}, Jn = ({ cleanupKeyboard: e = !0, clearActiveTool: t = !1, clearSourceGraphics: n = !1, destroyHelperLayers: r = !0, destroySketch: i = !0 } = {}) => {
			w++, e && qn(), re &&= (re.remove(), null), $({ restoreSource: !0 }), y &&= (r ? (d.geo.map.esriView?.map?.remove(y), y.destroy()) : y.removeAll(), null), g && (d.geo.map.esriView && d.geo.map.esriView.ui.remove(g), B(), Ge(), i && g.destroy()), C && _.value && (_.value.removeEventListener("arcgisCreate", Ue), _.value.removeEventListener("arcgisUpdate", We), C = !1), document.removeEventListener("keydown", Hn), document.removeEventListener("keydown", Un, { capture: !0 }), A = null, Q(void 0), b && (r ? (d.geo.map.esriView?.map?.remove(b), b.destroy()) : b.removeAll(), b = null, Se = null), En(), Dn(), B(), q(), D++, Re(), At(), n && jt(), p.clearSelection(), t && p.activeTool && p.setActiveTool(null), Wn(), g = null, v = null;
		}, Yn = (e) => {
			if (e.state === "active" && e.graphic) ze(e.graphic, e.tool);
			else if (e.state === "cancel") R();
			else if (e.state === "complete") {
				let t = e.graphic;
				if (!t) return;
				let n = Ot(t, e.tool);
				G(t);
				let r = {
					id: n,
					type: e.tool,
					geometry: t.geometry,
					attributes: t.attributes
				};
				p.addGraphic(r), R(t, e.tool), Ht(r, !0), e.tool !== "point" && (p.setActiveTool(""), d.keyboardNav?.reset());
			}
		}, Xn = (e) => {
			let t = e.graphics[0];
			if (!t) return;
			let i = Nn(t);
			if (e.state === "start") {
				if (p.activeTool !== "edit") {
					Ge();
					return;
				}
				B(), It(i, Z()), i.attributes?.id && d.updateAlert(r("draw.graphic.selected", { type: c(i.attributes?.type) }));
			} else if (e.state === "active") {
				W(t);
				let e = Pn() ?? i;
				G(e), U(e), Q(Z() ? e : void 0), ze(e, e.attributes?.type), Y(e);
			} else if (e.state === "complete") {
				let e = Pn() ?? i;
				$({ restoreSource: !0 });
				let t;
				if (e.attributes?.id && (W(e), G(e), t = U(e), q(), Qt(e), d.updateAlert(r("draw.graphic.updated"))), Q(Z() ? e : void 0), R(e, e.attributes?.type), t) {
					let e = qe(t, d);
					if (e) {
						let r = {
							id: t.id,
							drawing: e.draw,
							rampGeom: e.ramp
						};
						d.event.emit(n.DRAW_EDIT_DRAWING, r);
					}
				}
			}
		};
		return Te(() => {
			Tn(), tt(), Kn(), Ie.push(d.event.on(n.MAP_DESTROYED, () => {
				Jn();
			})), Ie.push(d.event.on(n.MAP_CLICK, wn)), Ie.push(d.event.on(n.MAP_REFRESH_START, () => {
				Jn({
					cleanupKeyboard: !1,
					clearActiveTool: !0,
					clearSourceGraphics: !0,
					destroyHelperLayers: !1,
					destroySketch: !1
				});
			})), Ie.push(d.event.on(n.MAP_REFRESH_END, () => {
				Kn();
			})), Ie.push(d.event.on(n.FIXTURE_ADDED, (e) => {
				e.id === "panguard" && He();
			}));
		}), I(() => p.activeTool, (e) => {
			if (He(e), g && (e !== "edit" && D++, B(), Ge(), e !== "edit" && $({ restoreSource: !0 }), Q(Z() ? K() : void 0), Wn(), R(), e !== "edit" && e)) try {
				g.create(e);
			} catch (e) {
				console.warn("Unable to start draw sketch.", e);
			}
		}, { immediate: !0 }), I(() => p.shapeDetailsPickEnabled, () => {
			He();
		}), Ee(() => {
			vn(), z !== null && (d.fixture.get("panguard")?.setEnabled(z), z = null), Jn(), Ie.forEach((e) => d.event.off(e));
		}), (e, t) => (De(), be(ve, null, [xe("arcgis-sketch", {
			ref_key: "sketchEl",
			ref: _,
			style: { display: "none" }
		}, null, 512), je(p).measurementsEnabled ? (De(), be("div", Jt, Ae(je(Le)), 1)) : ye("", !0)], 64));
	}
}), Qt = "draw", q = (e) => `<svg class="rv-draw-help-icon" aria-hidden="true" focusable="false" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">${e}</svg>`, J = (e) => `<span class="rv-draw-help-mapnav-button">${e}</span>`, Y = (e, t) => `<span class="rv-draw-help-action-button">${t}<span class="rv-draw-help-action-label">${e}</span></span>`, X = {
	point: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z\" />"),
	polyline: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M5 17l3-3 4 4 8-8\" stroke-width=\"2\" fill=\"none\" stroke=\"currentColor\" />"),
	polygon: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M3 6l6-3 6 3 6-3v12l-6 3-6-3-6 3z\" />"),
	rectangle: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><rect x=\"4\" y=\"6\" width=\"16\" height=\"12\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" />"),
	circle: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><circle cx=\"12\" cy=\"12\" r=\"8\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"2\" />"),
	info: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M11 10h2v7h-2v-7zm0-3h2v2h-2V7zm1-5a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z\" fill=\"currentColor\" />"),
	settings: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M19.43 12.98c.04-.32.07-.65.07-.98s-.02-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.37-.31-.6-.22l-2.49 1a7.28 7.28 0 0 0-1.69-.98L14.5 2.42A.49.49 0 0 0 14 2h-4c-.25 0-.46.18-.5.42L9.12 5.07c-.61.24-1.18.56-1.69.98l-2.49-1a.5.5 0 0 0-.6.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.05.32-.08.65-.08.98s.03.66.08.98l-2.11 1.65a.5.5 0 0 0-.12.64l2 3.46c.12.22.37.31.6.22l2.49-1c.51.4 1.08.73 1.69.98l.38 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.38-2.65c.61-.25 1.18-.58 1.69-.98l2.49 1c.23.08.48 0 .6-.22l2-3.46a.5.5 0 0 0-.12-.64l-2.11-1.65zM12 15.5A3.5 3.5 0 1 1 12 8a3.5 3.5 0 0 1 0 7.5z\" />"),
	upload: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M5 20h14v-2H5v2zm14-7h-4v5H9v-5H5l7-7 7 7z\" fill=\"currentColor\" />"),
	download: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M5 20h14v-2H5v2zm14-9h-4V3H9v8H5l7 7 7-7z\" fill=\"currentColor\" />"),
	identify: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M10.5 4a6.5 6.5 0 0 1 5.18 10.43l4.45 4.44-1.42 1.42-4.44-4.45A6.5 6.5 0 1 1 10.5 4zm0 2a4.5 4.5 0 1 0 0 9 4.5 4.5 0 0 0 0-9z\" fill=\"currentColor\" />"),
	copy: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M8 7h10a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm0 2v10h10V9H8z\" fill=\"currentColor\" /><path d=\"M4 15H2V5a3 3 0 0 1 3-3h10v2H5a1 1 0 0 0-1 1v10z\" fill=\"currentColor\" />"),
	delete: q("<path d=\"M0 0h24v24H0z\" fill=\"none\" /><path d=\"M6 19c0 1.1.9 2 2 2h8c1.1 0 2-.9 2-2V7H6v12zM8 9h8v10H8V9zm7.5-5-1-1h-5l-1 1H5v2h14V4h-3.5z\" fill=\"currentColor\" />")
}, $t = {
	en: `# Draw Tools

Draw tools add temporary shapes to the map. The available shape buttons depend on the viewer configuration.

### Drawing Shapes

Open the Draw tool group in the map navigation controls and choose one of the available shape buttons.

| Icon | Shape | How to draw |
|--|--|--|
| ${J(X.point)} | Point | Select the point tool, then select the map once. |
| ${J(X.polyline)} | Polyline | Select each vertex on the map, then double-click the final vertex to finish. |
| ${J(X.polygon)} | Polygon | Select each boundary vertex on the map, then double-click the final vertex to close and finish the polygon. |
| ${J(X.rectangle)} | Rectangle | Select-hold on the map, drag to size the rectangle, then release. |
| ${J(X.circle)} | Circle | Select-hold on the map, drag to size the circle, then release. |

Press <kbd>Escape</kbd> to cancel the active drawing tool. <kbd>Enter</kbd> can be used in place of a mouse click, using the center of the map. Pressing <kbd>Enter</kbd> twice will finalize a polygon or polyline.

### Shape Inspector

After at least one shape exists, select the Shape Inspector information button ${J(X.info)} in the Draw tool group. Select a shape on the map to open or update the Shape Inspector.

The Shape Inspector has three tabs:

- Details: view the shape type, measurements, feature counts, centroid, extent, segments, and vertices. Use ${Y("Run Identify", X.identify)} to refresh feature counts, ${Y("Copy", X.copy)} coordinate or segment values, or ${Y("Export", X.download)} the selected shape.
- Style: apply a preset or set the selected shape's fill colour, border colour, buffer colour, and opacity.
- Edit: move, resize, rotate, or reshape the selected shape using the map handles. Turn on editing aids for area labels, segment lengths, segment letters, or vertex numbers. This tab also contains the selected shape's buffer and identify options.

### Deleting Shapes

Open the Shape Inspector, select the Edit tab, then choose ${Y("Delete", X.delete)} and confirm the deletion. When a shape is selected and the map has focus, <kbd>Delete</kbd> or <kbd>Backspace</kbd> also removes the selected shape.

### Import and Export

Open Draw Defaults with the settings button ${J(X.settings)} in the Draw tool group.

- ${Y("Import", X.upload)} opens a file picker for one or more draw shape JSON files.
- ${Y("Export", X.download)} in Draw Defaults downloads all current draw shapes.
- ${Y("Export", X.download)} in the Shape Inspector Details tab downloads only the selected shape.

Exported files include geometry and draw settings so they can be imported later into the Draw fixture.

### Draw Defaults

The Draw Defaults panel controls settings for new shapes. It does not change shapes that already exist on the map.

- Appearance: default fill colour, border colour, buffer colour, and shape opacity.
- Buffer: default buffer distance and unit.
- Identify buffer uses: whether identify and feature counts use the original shape plus its buffer, the original shape only, or the buffer only.

### Shape Options

Each selected shape can have options that differ from the defaults. Use the Shape Inspector Style tab for colours and opacity. Use the Shape Inspector Edit tab for buffer distance, buffer unit, identify buffer use, editing aids, and deletion.`,
	fr: `# Outils de dessin

Les outils de dessin ajoutent des formes temporaires à la carte. Les boutons de forme disponibles dépendent de la configuration du visualiseur.

### Dessiner des formes

Ouvrez le groupe d'outils de dessin dans les contrôles de navigation de la carte et choisissez l'un des boutons de forme disponibles.

| Icône | Forme | Comment dessiner |
|--|--|--|
| ${J(X.point)} | Point | Sélectionnez l'outil de point, puis sélectionnez la carte une fois. |
| ${J(X.polyline)} | Polyligne | Sélectionnez chaque sommet sur la carte, puis double-cliquez le dernier sommet pour terminer. |
| ${J(X.polygon)} | Polygone | Sélectionnez chaque sommet de la limite sur la carte, puis double-cliquez le dernier sommet pour fermer et terminer le polygone. |
| ${J(X.rectangle)} | Rectangle | Sélectionnez et maintenez sur la carte, faites glisser pour dimensionner le rectangle, puis relâchez. |
| ${J(X.circle)} | Cercle | Sélectionnez et maintenez sur la carte, faites glisser pour dimensionner le cercle, puis relâchez. |

Appuyez sur <kbd>Échap</kbd> pour annuler l'outil de dessin actif. La touche <kbd>Entrée</kbd> peut être utilisée en remplacement d'un clic de souris, en prenant comme référence le centre de la carte. Appuyer deux fois sur <kbd>Entrée</kbd> permet de finaliser un polygone ou une polyligne.

### Inspecteur de forme

Lorsqu'au moins une forme existe, sélectionnez le bouton d'information de l'inspecteur de forme ${J(X.info)} dans le groupe d'outils de dessin. Sélectionnez une forme sur la carte pour ouvrir ou mettre à jour l'inspecteur de forme.

L'inspecteur de forme contient trois onglets :

- Détails : affichez le type de forme, les mesures, les dénombrements d'entités, le centroïde, l'étendue, les segments et les sommets. Utilisez ${Y("Exécuter l'identification", X.identify)} pour actualiser les dénombrements d'entités, ${Y("Copier", X.copy)} des coordonnées ou des valeurs de segment, ou ${Y("Exporter", X.download)} la forme sélectionnée.
- Style : appliquez un préréglage ou définissez la couleur de remplissage, la couleur de bordure, la couleur du tampon et l'opacité de la forme sélectionnée.
- Modifier : déplacez, redimensionnez, faites pivoter ou remodelez la forme sélectionnée à l'aide des poignées sur la carte. Activez les aides de modification pour les étiquettes de superficie, les longueurs de segment, les lettres de segment ou les numéros de sommet. Cet onglet contient aussi les options de tampon et d'identification de la forme sélectionnée.

### Supprimer des formes

Ouvrez l'inspecteur de forme, sélectionnez l'onglet Modifier, puis choisissez ${Y("Supprimer", X.delete)} et confirmez la suppression. Lorsqu'une forme est sélectionnée et que la carte a le focus, <kbd>Supprimer</kbd> ou <kbd>Retour arrière</kbd> supprime aussi la forme sélectionnée.

### Importer et exporter

Ouvrez Valeurs par défaut du dessin avec le bouton des paramètres ${J(X.settings)} dans le groupe d'outils de dessin.

- ${Y("Importer", X.upload)} ouvre un sélecteur de fichiers pour un ou plusieurs fichiers JSON de formes dessinées.
- ${Y("Exporter", X.download)} dans Valeurs par défaut du dessin télécharge toutes les formes dessinées actuelles.
- ${Y("Exporter", X.download)} dans l'onglet Détails de l'inspecteur de forme télécharge seulement la forme sélectionnée.

Les fichiers exportés comprennent la géométrie et les paramètres de dessin afin de pouvoir être importés plus tard dans le module de dessin.

### Valeurs par défaut du dessin

Le panneau Valeurs par défaut du dessin contrôle les paramètres des nouvelles formes. Il ne modifie pas les formes qui existent déjà sur la carte.

- Apparence : couleur de remplissage, couleur de bordure, couleur du tampon et opacité par défaut de la forme.
- Tampon : distance et unité du tampon par défaut.
- Utilisation du tampon d'identification : détermine si l'identification et les dénombrements d'entités utilisent la forme originale avec son tampon, la forme originale seulement ou le tampon seulement.

### Options de forme

Chaque forme sélectionnée peut avoir des options différentes des valeurs par défaut. Utilisez l'onglet Style de l'inspecteur de forme pour les couleurs et l'opacité. Utilisez l'onglet Modifier de l'inspecteur de forme pour la distance du tampon, l'unité du tampon, l'utilisation du tampon d'identification, les aides de modification et la suppression.`
}, Z = {
	en: {
		"draw.multiPoint.started": "{type} drawing started with 1 point",
		"draw.multiPoint.pointAdded": "Point added {count} points total",
		"draw.multiPoint.pointRemoved": "Point removed {count} points remaining",
		"draw.multiPoint.canceled": "Drawing canceled",
		"draw.multiPoint.completed": "{type} completed with {count} points",
		"draw.multiPoint.notEnoughPoints": "Not enough points for {type} minimum {min} required",
		"draw.graphic.created": "{type} created",
		"draw.graphic.selected": "{type} selected",
		"draw.graphic.deselected": "Graphic deselected",
		"draw.graphic.deleted": "Graphic deleted",
		"draw.graphic.updated": "Graphic updated",
		"draw.graphic.none": "No graphic found",
		"draw.tool.canceled": "Drawing tool canceled",
		"draw.point.resize.unsupported": "Resizing not supported for point graphics",
		"draw.point.rotate.unsupported": "Rotation not supported for point graphics",
		"draw.move.up": "Moved up",
		"draw.move.down": "Moved down",
		"draw.move.left": "Moved left",
		"draw.move.right": "Moved right",
		"draw.resize.increase": "Increased size",
		"draw.resize.decrease": "Decreased size",
		"draw.rotate.clockwise": "Rotated clockwise",
		"draw.rotate.counterclockwise": "Rotated counter-clockwise",
		"draw.button.point": "Draw point",
		"draw.button.polyline": "Draw line",
		"draw.button.polygon": "Draw polygon",
		"draw.button.rectangle": "Draw rectangle",
		"draw.button.circle": "Draw circle",
		"draw.button.measurements": "Toggle measurements",
		"draw.point.tooltip": "Draw point",
		"draw.polyline.tooltip": "Draw polyline",
		"draw.polygon.tooltip": "Draw polygon",
		"draw.circle.tooltip": "Draw circle",
		"draw.rectangle.tooltip": "Draw rectangle",
		"draw.edit.tooltip": "Edit Mode",
		"draw.measurements.tooltip": "Toggle measurements",
		"draw.measurements.enabled": "Measurements displayed",
		"draw.measurements.disabled": "Measurements hidden",
		"draw.measurements.summary": "Draw measurements. {measurements}",
		"draw.measurements.none": "No draw measurements available",
		"draw.measurements.segment": "Segment {index} distance {distance}",
		"draw.measurements.area": "Area {area}",
		"draw.measurements.unit.kilometers": "{value} kilometers",
		"draw.measurements.unit.meters": "{value} meters",
		"draw.measurements.unit.centimeters": "{value} centimeters",
		"draw.measurements.unit.squareKilometers": "{value} square kilometers",
		"draw.measurements.unit.squareMeters": "{value} square meters",
		"draw.keyboard.namespace": "Draw Tools",
		"draw.keyboard.key.point": "Draw a point",
		"draw.keyboard.key.polyline": "Draw a line",
		"draw.keyboard.key.polygon": "Draw a polygon",
		"draw.keyboard.key.circle": "Draw a circle",
		"draw.keyboard.key.rectangle": "Draw a rectangle",
		"draw.keyboard.key.inspector": "Shape inspector",
		"draw.keyboard.key.defaults": "Default settings",
		"draw.graphic.moved": "Graphic moved",
		"draw.settings.tooltip": "Default draw settings",
		"draw.settings.appearance": "Appearance",
		"draw.settings.color.hue": "Hue",
		"draw.settings.color.copy": "Copy colour",
		"draw.settings.color.edit": "Edit",
		"draw.settings.color.done": "Done",
		"draw.settings.opacity": "Opacity",
		"draw.settings.buffer": "Buffer",
		"draw.settings.buffer.distance": "Distance",
		"draw.settings.buffer.unit": "Unit",
		"draw.settings.identifyBufferUses": "Identify buffer uses",
		"draw.settings.identify.shapeAndBuffer": "Original Shape + Buffer",
		"draw.settings.identify.shapeAndBuffer.description": "Identify within the original shape and the buffer. This is the default.",
		"draw.settings.identify.originalShapeOnly": "Original Shape Only",
		"draw.settings.identify.originalShapeOnly.description": "Identify only within the original shape and not the buffer.",
		"draw.settings.identify.bufferOnly": "Buffer Only",
		"draw.settings.identify.bufferOnly.description": "Identify only the buffer and omit the shape itself.",
		"draw.settings.unit.meters": "Meters",
		"draw.settings.unit.kilometers": "Kilometers",
		"draw.settings.unit.feet": "Feet",
		"draw.settings.unit.usFeet": "US feet",
		"draw.settings.unit.yards": "Yards",
		"draw.settings.unit.miles": "Miles",
		"draw.settings.unit.nauticalMiles": "Nautical miles",
		"draw.settings.unit.centimeters": "Centimeters",
		"draw.settings.unit.millimeters": "Millimeters",
		"draw.settings.unit.decimeters": "Decimeters",
		"draw.settings.unit.inches": "Inches",
		"draw.defaults.title": "Draw Defaults",
		"draw.defaults.helper": "These settings apply to new shapes you draw. They do not change the currently selected shape.",
		"draw.defaults.color.shape": "Default fill colour",
		"draw.defaults.color.border": "Default border colour",
		"draw.defaults.color.buffer": "Default buffer colour",
		"draw.defaults.opacity": "Default shape opacity",
		"draw.defaults.buffer.distance": "Default buffer distance",
		"draw.defaults.identifyBufferUses": "Identify buffer options for new shapes",
		"draw.export.shape.tooltip": "Export selected shape",
		"draw.export.all.tooltip": "Export all shapes",
		"draw.export.action.exportShort": "Export",
		"draw.export.shape.success": "Shape exported",
		"draw.export.all.success": "Shapes exported",
		"draw.export.none": "No shapes to export",
		"draw.import.title": "Import shape",
		"draw.import.tooltip": "Import shape",
		"draw.import.action.importShort": "Import",
		"draw.import.file.label": "Upload a file",
		"draw.import.file.help": "Select one or more draw shape JSON files.",
		"draw.import.error.invalid": "The selected file is not a valid draw shape export.",
		"draw.import.success": "Imported {count} shapes",
		"draw.details.tooltip": "Inspect shape details",
		"draw.details.shapeType": "Shape Type",
		"draw.details.shapeType.point": "Point",
		"draw.details.shapeType.polyline": "Line",
		"draw.details.shapeType.polygon": "Polygon",
		"draw.details.shapeType.rectangle": "Rectangle",
		"draw.details.shapeType.circle": "Circle",
		"draw.details.shapeType.unknown": "Unknown",
		"draw.details.measurements": "Measurements",
		"draw.details.measurements.length": "Length",
		"draw.details.measurements.perimeter": "Perimeter",
		"draw.details.measurements.area": "Area",
		"draw.details.measurements.bufferArea": "Buffer Area",
		"draw.details.measurements.bufferPerimeter": "Buffer Perimeter",
		"draw.details.segments": "Segments",
		"draw.details.location": "Location",
		"draw.details.location.centroid": "Centroid",
		"draw.details.vertices": "Vertices",
		"draw.details.vertexCount": "Vertex Count",
		"draw.details.showOnMap.areaLabel": "Area Label",
		"draw.details.showOnMap.segmentLength": "Segment Length",
		"draw.details.showOnMap.segmentLetters": "Segment letters",
		"draw.details.showOnMap.vertexNumbers": "Vertex numbers",
		"draw.details.extent": "Bounding Extent",
		"draw.details.extent.north": "North",
		"draw.details.extent.south": "South",
		"draw.details.extent.east": "East",
		"draw.details.extent.west": "West",
		"draw.details.featureCounts": "Features",
		"draw.details.featureCounts.shape": "Shape",
		"draw.details.featureCounts.buffer": "Buffer",
		"draw.details.featureCounts.total": "Total",
		"draw.details.featureCounts.totalHint.shapeBuffer": "The total includes features identified inside the shape and its buffer.",
		"draw.details.featureCounts.totalHint.shape": "The total includes only features identified inside the shape.",
		"draw.details.featureCounts.totalHint.bufferOnly": "The total includes only features identified inside the buffer.",
		"draw.details.featureCounts.totalHint.noBuffer": "The total includes features identified inside the shape because no buffer is applied.",
		"draw.details.identify.loading": "Counting features",
		"draw.details.action.copyCoordinates": "Copy Coordinates",
		"draw.details.action.copySegment": "Copy Segment",
		"draw.details.action.copyAllSegments": "Copy All Segments",
		"draw.details.action.copyAllCoordinates": "Copy All Vertex Coordinates",
		"draw.details.action.copyAllCoordinatesShort": "Copy All",
		"draw.details.action.runIdentify": "Run Identify",
		"draw.details.action.deleteShape": "Delete Shape",
		"draw.details.action.deleteShapeShort": "Delete",
		"draw.details.loading": "Loading shape details",
		"draw.details.notAvailable": "Not available",
		"draw.details.coordinatesCopied": "Coordinates copied",
		"draw.details.coordinatesCopyFailed": "Unable to copy coordinates",
		"draw.details.segmentCopied": "Segment copied",
		"draw.details.segmentCopyFailed": "Unable to copy segment",
		"draw.inspector.title": "Shape Inspector",
		"draw.inspector.empty": "Select a shape to inspect.",
		"draw.inspector.tab.details": "Details",
		"draw.inspector.tab.style": "Style",
		"draw.inspector.tab.edit": "Edit",
		"draw.inspector.subtitle.selected": "selected",
		"draw.inspector.subtitle.vertices": "{count} vertices",
		"draw.inspector.subtitle.segments": "{count} segments",
		"draw.inspector.state": "State",
		"draw.inspector.state.selected": "Selected",
		"draw.inspector.state.editing": "Editing",
		"draw.inspector.labels": "Labels",
		"draw.inspector.geometry": "Geometry",
		"draw.inspector.style.notice": "Applies only to the selected shape. Global defaults stay under Draw Defaults.",
		"draw.inspector.style.presets": "Presets",
		"draw.inspector.style.preset.default": "Default",
		"draw.inspector.style.preset.highlight": "Highlight",
		"draw.inspector.style.preset.muted": "Muted",
		"draw.inspector.style.preset.alert": "Alert",
		"draw.inspector.style.fillColor": "Fill colour",
		"draw.inspector.style.borderColor": "Border colour",
		"draw.inspector.style.bufferColor": "Buffer colour",
		"draw.inspector.edit.active": "Edit mode active",
		"draw.inspector.edit.shapeId": "Shape ID",
		"draw.inspector.edit.guidance": "Use map handles to resize or move the shape. Finish or cancel from this panel.",
		"draw.inspector.edit.vertexToggleHint": "Click the selected shape again to toggle vertex editing.",
		"draw.inspector.edit.aids": "Editing aids",
		"draw.inspector.edit.viewVertices": "View vertices in Details",
		"draw.inspector.action.reset": "Reset",
		"draw.inspector.action.cancel": "Cancel",
		"draw.inspector.action.done": "Done",
		"draw.inspector.action.yesDelete": "Yes, Delete",
		"draw.inspector.delete.confirm": "Are you sure you want to delete this shape?",
		"draw.shape": "shape",
		"draw.point": "point",
		"draw.multipoint": "multipoint",
		"draw.polyline": "polyline",
		"draw.polygon": "polygon",
		"draw.rectangle": "rectangle",
		"draw.circle": "circle",
		"draw.unknown": "unknown"
	},
	fr: {
		"draw.multiPoint.started": "Dessin de {type} commencé avec 1 point",
		"draw.multiPoint.pointAdded": "Point ajouté",
		"draw.multiPoint.pointRemoved": "Point supprimé",
		"draw.multiPoint.canceled": "Dessin annulé",
		"draw.multiPoint.completed": "{type} terminé avec {count} points",
		"draw.multiPoint.notEnoughPoints": "Pas assez de points pour {type}",
		"draw.graphic.created": "{type} créé",
		"draw.graphic.selected": "{type} sélectionné",
		"draw.graphic.deselected": "Graphique désélectionné",
		"draw.graphic.deleted": "Graphique supprimé",
		"draw.graphic.updated": "Graphique mis à jour",
		"draw.graphic.none": "Aucun graphique trouvé",
		"draw.tool.canceled": "Outil de dessin annulé",
		"draw.point.resize.unsupported": "Le redimensionnement n'est pas pris en charge pour les points",
		"draw.point.rotate.unsupported": "La rotation n'est pas prise en charge pour les points",
		"draw.move.up": "Déplacé vers le haut",
		"draw.move.down": "Déplacé vers le bas",
		"draw.move.left": "Déplacé vers la gauche",
		"draw.move.right": "Déplacé vers la droite",
		"draw.resize.increase": "Taille augmentée",
		"draw.resize.decrease": "Taille réduite",
		"draw.rotate.clockwise": "Rotation dans le sens horaire",
		"draw.rotate.counterclockwise": "Rotation dans le sens antihoraire",
		"draw.button.point": "Dessiner un point",
		"draw.button.polyline": "Dessiner une ligne",
		"draw.button.polygon": "Dessiner un polygone",
		"draw.button.rectangle": "Dessiner un rectangle",
		"draw.button.circle": "Dessiner un cercle",
		"draw.button.measurements": "Afficher ou masquer les mesures",
		"draw.point.tooltip": "Dessiner un point",
		"draw.polyline.tooltip": "Dessiner une polyligne",
		"draw.polygon.tooltip": "Dessiner un polygone",
		"draw.circle.tooltip": "Dessiner un cercle",
		"draw.rectangle.tooltip": "Dessiner un rectangle",
		"draw.edit.tooltip": "Mode édition",
		"draw.measurements.tooltip": "Afficher ou masquer les mesures",
		"draw.measurements.enabled": "Mesures affichees",
		"draw.measurements.disabled": "Mesures masquees",
		"draw.measurements.summary": "Mesures de dessin. {measurements}",
		"draw.measurements.none": "Aucune mesure disponible",
		"draw.measurements.segment": "Segment {index} distance {distance}",
		"draw.measurements.area": "Superficie {area}",
		"draw.measurements.unit.kilometers": "{value} kilometres",
		"draw.measurements.unit.meters": "{value} metres",
		"draw.measurements.unit.centimeters": "{value} centimetres",
		"draw.measurements.unit.squareKilometers": "{value} kilometres carres",
		"draw.measurements.unit.squareMeters": "{value} metres carres",
		"draw.keyboard.namespace": "Outils de dessin",
		"draw.keyboard.key.point": "Dessine un point",
		"draw.keyboard.key.polyline": "Dessine une ligne",
		"draw.keyboard.key.polygon": "Dessine un polygone",
		"draw.keyboard.key.circle": "Dessine un cercle",
		"draw.keyboard.key.rectangle": "Dessine un rectangle",
		"draw.keyboard.key.inspector": "Inspecteur de forme",
		"draw.keyboard.key.defaults": "Parametres par defaut",
		"draw.graphic.moved": "Graphique déplacé",
		"draw.settings.tooltip": "Parametres de dessin par defaut",
		"draw.settings.appearance": "Apparence",
		"draw.settings.color.hue": "Teinte",
		"draw.settings.color.copy": "Copier la couleur",
		"draw.settings.color.edit": "Modifier",
		"draw.settings.color.done": "Termine",
		"draw.settings.opacity": "Opacite",
		"draw.settings.buffer": "Tampon",
		"draw.settings.buffer.distance": "Distance",
		"draw.settings.buffer.unit": "Unite",
		"draw.settings.identifyBufferUses": "Le tampon d'identification utilise",
		"draw.settings.identify.shapeAndBuffer": "Forme originale + tampon",
		"draw.settings.identify.shapeAndBuffer.description": "Identifier dans la forme originale et le tampon. C'est la valeur par defaut.",
		"draw.settings.identify.originalShapeOnly": "Forme originale seulement",
		"draw.settings.identify.originalShapeOnly.description": "Identifier seulement dans la forme originale et non dans le tampon.",
		"draw.settings.identify.bufferOnly": "Tampon seulement",
		"draw.settings.identify.bufferOnly.description": "Identifier seulement le tampon et exclure la forme elle-meme.",
		"draw.settings.unit.meters": "Metres",
		"draw.settings.unit.kilometers": "Kilometres",
		"draw.settings.unit.feet": "Pieds",
		"draw.settings.unit.usFeet": "Pieds US",
		"draw.settings.unit.yards": "Verges",
		"draw.settings.unit.miles": "Milles",
		"draw.settings.unit.nauticalMiles": "Milles nautiques",
		"draw.settings.unit.centimeters": "Centimetres",
		"draw.settings.unit.millimeters": "Millimetres",
		"draw.settings.unit.decimeters": "Decimetres",
		"draw.settings.unit.inches": "Pouces",
		"draw.defaults.title": "Valeurs par defaut du dessin",
		"draw.defaults.helper": "Ces parametres s'appliquent aux nouvelles formes dessinees. Ils ne changent pas la forme selectionnee.",
		"draw.defaults.color.shape": "Couleur de remplissage par defaut",
		"draw.defaults.color.border": "Couleur de bordure par defaut",
		"draw.defaults.color.buffer": "Couleur du tampon par defaut",
		"draw.defaults.opacity": "Opacite de la forme par defaut",
		"draw.defaults.buffer.distance": "Distance du tampon par defaut",
		"draw.defaults.identifyBufferUses": "Options du tampon d'identification pour les nouvelles formes",
		"draw.export.shape.tooltip": "Exporter la forme selectionnee",
		"draw.export.all.tooltip": "Exporter toutes les formes",
		"draw.export.action.exportShort": "Exporter",
		"draw.export.shape.success": "Forme exportee",
		"draw.export.all.success": "Formes exportees",
		"draw.export.none": "Aucune forme a exporter",
		"draw.import.title": "Importer une forme",
		"draw.import.tooltip": "Importer une forme",
		"draw.import.action.importShort": "Importer",
		"draw.import.file.label": "Televerser un fichier",
		"draw.import.file.help": "Selectionnez un ou plusieurs fichiers JSON de formes dessinees.",
		"draw.import.error.invalid": "Le fichier selectionne n'est pas une exportation de forme valide.",
		"draw.import.success": "{count} formes importees",
		"draw.details.tooltip": "Inspecter les details de la forme",
		"draw.details.shapeType": "Type de forme",
		"draw.details.shapeType.point": "Point",
		"draw.details.shapeType.polyline": "Ligne",
		"draw.details.shapeType.polygon": "Polygone",
		"draw.details.shapeType.rectangle": "Rectangle",
		"draw.details.shapeType.circle": "Cercle",
		"draw.details.shapeType.unknown": "Inconnu",
		"draw.details.measurements": "Mesures",
		"draw.details.measurements.length": "Longueur",
		"draw.details.measurements.perimeter": "Perimetre",
		"draw.details.measurements.area": "Superficie",
		"draw.details.measurements.bufferArea": "Superficie du tampon",
		"draw.details.measurements.bufferPerimeter": "Perimetre du tampon",
		"draw.details.segments": "Segments",
		"draw.details.location": "Emplacement",
		"draw.details.location.centroid": "Centroide",
		"draw.details.vertices": "Sommets",
		"draw.details.vertexCount": "Nombre de sommets",
		"draw.details.showOnMap.areaLabel": "Etiquette de superficie",
		"draw.details.showOnMap.segmentLength": "Longueur du segment",
		"draw.details.showOnMap.segmentLetters": "Lettres des segments",
		"draw.details.showOnMap.vertexNumbers": "Numeros des sommets",
		"draw.details.extent": "Etendue englobante",
		"draw.details.extent.north": "Nord",
		"draw.details.extent.south": "Sud",
		"draw.details.extent.east": "Est",
		"draw.details.extent.west": "Ouest",
		"draw.details.featureCounts": "Entites",
		"draw.details.featureCounts.shape": "Forme",
		"draw.details.featureCounts.buffer": "Tampon",
		"draw.details.featureCounts.total": "Total",
		"draw.details.featureCounts.totalHint.shapeBuffer": "Le total comprend les entites identifiees dans la forme et son tampon.",
		"draw.details.featureCounts.totalHint.shape": "Le total comprend seulement les entites identifiees dans la forme.",
		"draw.details.featureCounts.totalHint.bufferOnly": "Le total comprend seulement les entites identifiees dans le tampon.",
		"draw.details.featureCounts.totalHint.noBuffer": "Le total comprend les entites identifiees dans la forme parce qu'aucun tampon n'est applique.",
		"draw.details.identify.loading": "Denombrement des entites",
		"draw.details.action.copyCoordinates": "Copier les coordonnees",
		"draw.details.action.copySegment": "Copier le segment",
		"draw.details.action.copyAllSegments": "Copier tous les segments",
		"draw.details.action.copyAllCoordinates": "Copier toutes les coordonnees des sommets",
		"draw.details.action.copyAllCoordinatesShort": "Tout copier",
		"draw.details.action.runIdentify": "Executer l'identification",
		"draw.details.action.deleteShape": "Supprimer la forme",
		"draw.details.action.deleteShapeShort": "Supprimer",
		"draw.details.loading": "Chargement des details de la forme",
		"draw.details.notAvailable": "Non disponible",
		"draw.details.coordinatesCopied": "Coordonnees copiees",
		"draw.details.coordinatesCopyFailed": "Impossible de copier les coordonnees",
		"draw.details.segmentCopied": "Segment copie",
		"draw.details.segmentCopyFailed": "Impossible de copier le segment",
		"draw.inspector.title": "Inspecteur de forme",
		"draw.inspector.empty": "Selectionnez une forme a inspecter.",
		"draw.inspector.tab.details": "Details",
		"draw.inspector.tab.style": "Style",
		"draw.inspector.tab.edit": "Modifier",
		"draw.inspector.subtitle.selected": "selectionnee",
		"draw.inspector.subtitle.vertices": "{count} sommets",
		"draw.inspector.subtitle.segments": "{count} segments",
		"draw.inspector.state": "Etat",
		"draw.inspector.state.selected": "Selectionnee",
		"draw.inspector.state.editing": "Modification",
		"draw.inspector.labels": "Etiquettes",
		"draw.inspector.geometry": "Geometrie",
		"draw.inspector.style.notice": "S'applique seulement a la forme selectionnee. Les valeurs globales restent dans Valeurs par defaut du dessin.",
		"draw.inspector.style.presets": "Prereglages",
		"draw.inspector.style.preset.default": "Defaut",
		"draw.inspector.style.preset.highlight": "Surligner",
		"draw.inspector.style.preset.muted": "Attenue",
		"draw.inspector.style.preset.alert": "Alerte",
		"draw.inspector.style.fillColor": "Couleur de remplissage",
		"draw.inspector.style.borderColor": "Couleur de bordure",
		"draw.inspector.style.bufferColor": "Couleur du tampon",
		"draw.inspector.edit.active": "Mode modification actif",
		"draw.inspector.edit.shapeId": "ID de forme",
		"draw.inspector.edit.guidance": "Utilisez les poignees de la carte pour redimensionner ou deplacer la forme. Terminez ou annulez depuis ce panneau.",
		"draw.inspector.edit.vertexToggleHint": "Cliquez a nouveau sur la forme selectionnee pour activer ou desactiver la modification des sommets.",
		"draw.inspector.edit.aids": "Aides de modification",
		"draw.inspector.edit.viewVertices": "Afficher les sommets dans Details",
		"draw.inspector.action.reset": "Reinitialiser",
		"draw.inspector.action.cancel": "Annuler",
		"draw.inspector.action.done": "Termine",
		"draw.inspector.action.yesDelete": "Oui, supprimer",
		"draw.inspector.delete.confirm": "Etes-vous sur de vouloir supprimer cette forme?",
		"draw.shape": "forme",
		"draw.point": "indiquer",
		"draw.multipoint": "multipoint",
		"draw.polyline": "polyligne",
		"draw.polygon": "polygone",
		"draw.rectangle": "rectangle",
		"draw.circle": "cercle",
		"draw.unknown": "inconnue"
	}
}, en = /* @__PURE__ */ e({ default: () => tn }), tn = class extends ut {
	unregisterIdentifyGeometryProvider;
	eventHandlers = [];
	destroyDrawComponent;
	registerHelpSection() {
		c(this.$vApp.$pinia).addDynamicSection({
			id: Qt,
			markdown: $t
		});
	}
	unregisterHelpSection() {
		c(this.$vApp.$pinia).removeDynamicSection(Qt);
	}
	resetShapeInspectionState() {
		let e = ge(this.$vApp.$pinia);
		e.setShapeDetailsPickEnabled(!1), e.setShapeDetailsLabelsVisible(!1), e.setShapeDetailsLabelsUseSettings(!1), e.setShapeDetailsActiveTab("details"), e.clearMeasurementInteraction();
	}
	async init() {
		Object.entries(Z).forEach((e) => this.$iApi.$i18n.mergeLocaleMessage(...e)), this._parseConfig(this.config);
		let e = {};
		this.$iApi.panel.get("draw-settings") || (e[me] = {
			screens: { "draw-settings-screen": () => P(import("./draw-defaults-screen-CY0UimNr.js")) },
			style: { width: "350px" },
			button: {
				tooltip: "draw.defaults.title",
				icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M19.43 12.98c.04-.32.07-.65.07-.98s-.02-.66-.07-.98l2.11-1.65c.19-.15.24-.42.12-.64l-2-3.46c-.12-.22-.37-.31-.6-.22l-2.49 1a7.28 7.28 0 0 0-1.69-.98L14.5 2.42A.49.49 0 0 0 14 2h-4c-.25 0-.46.18-.5.42L9.12 5.07c-.61.24-1.18.56-1.69.98l-2.49-1a.5.5 0 0 0-.6.22l-2 3.46c-.13.22-.07.49.12.64l2.11 1.65c-.05.32-.08.65-.08.98s.03.66.08.98l-2.11 1.65a.5.5 0 0 0-.12.64l2 3.46c.12.22.37.31.6.22l2.49-1c.51.4 1.08.73 1.69.98l.38 2.65c.04.24.25.42.5.42h4c.25 0 .46-.18.5-.42l.38-2.65c.61-.25 1.18-.58 1.69-.98l2.49 1c.23.08.48 0 .6-.22l2-3.46a.5.5 0 0 0-.12-.64l-2.11-1.65zM12 15.5A3.5 3.5 0 1 1 12 8a3.5 3.5 0 0 1 0 7.5z\"/></svg>"
			},
			alertName: "draw.defaults.title"
		}), this.$iApi.panel.get("draw-shape-details") || (e[j] = {
			screens: { "draw-shape-details-screen": () => P(import("./shape-inspector-screen-Bkot0iyE.js")) },
			style: { width: "350px" },
			button: {
				tooltip: "draw.inspector.title",
				icon: "<svg xmlns=\"http://www.w3.org/2000/svg\" viewBox=\"0 0 24 24\"><path d=\"M0 0h24v24H0z\" fill=\"none\"/><path d=\"M11 10h2v7h-2v-7zm0-3h2v2h-2V7zm1-5a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 18a8 8 0 1 1 0-16 8 8 0 0 1 0 16z\"/></svg>"
			},
			alertName: "draw.inspector.title"
		}), this.$iApi.panel.get("draw-import") || (e[se] = {
			screens: { "draw-import-shape-screen": () => P(import("./import-shape-screen-7euFPyRq.js")) },
			style: { width: "350px" },
			alertName: "draw.import.title"
		}), Object.keys(e).length && (this.$iApi.panel.register(e, { i18n: { messages: Z } }), this.handlePanelTeleports([
			me,
			j,
			se
		])), ge(this.$vApp.$pinia).supportedTypes.forEach((e) => {
			let t = `${e.type}-icon`;
			this.$iApi.component(t, P(Je(/* #__PURE__ */ Object.assign({
				"./icons/circle-icon.vue": () => import("./circle-icon-CyjOvMJY.js"),
				"./icons/copy-icon.vue": () => import("./copy-icon-BTHXI107.js").then((e) => e.n),
				"./icons/delete-icon.vue": () => import("./delete-icon-B-Mk6xpM.js").then((e) => e.n),
				"./icons/download-icon.vue": () => import("./download-icon-BPJDrGJ4.js").then((e) => e.n),
				"./icons/edit-icon.vue": () => import("./edit-icon-CleUSIPS.js"),
				"./icons/identify-icon.vue": () => import("./identify-icon-gS_UZgbM.js").then((e) => e.n),
				"./icons/info-icon.vue": () => import("./info-icon-BjQKxPhf.js").then((e) => e.n),
				"./icons/measure-icon.vue": () => import("./measure-icon-CDc0XlEv.js"),
				"./icons/point-icon.vue": () => import("./point-icon-BVwrnTj7.js"),
				"./icons/polygon-icon.vue": () => import("./polygon-icon-fwGhHucn.js"),
				"./icons/polyline-icon.vue": () => import("./polyline-icon-D_dUmdUl.js"),
				"./icons/rectangle-icon.vue": () => import("./rectangle-icon-CY336g-L.js"),
				"./icons/settings-icon.vue": () => import("./settings-icon-D-164Elp.js").then((e) => e.n),
				"./icons/upload-icon.vue": () => import("./upload-icon-C2P7RR0k.js").then((e) => e.n)
			}), `./icons/${e.type}-icon.vue`, 3)));
		}), this.destroyDrawComponent?.();
		let t = this.$vApp.$el.getElementsByClassName("inner-shell")[0], n = document.createElement("div");
		t.appendChild(n);
		let { destroy: r } = this.mount(K, {
			element: n,
			app: this.$element
		});
		this.destroyDrawComponent = () => {
			r(), n.remove();
		};
	}
	async added() {
		this.unregisterIdentifyGeometryProvider ||= this.$iApi.geo.map.registerIdentifyGeometryProvider(this), this.registerHelpSection(), this.eventHandlers.length || (this.eventHandlers.push(this.$iApi.event.on(n.FIXTURE_ADDED, (e) => {
			e.id === "help" && this.registerHelpSection();
		})), await this.$iApi.geo.map.loadPromise(), this.init());
	}
	removed() {
		if (this.unregisterIdentifyGeometryProvider?.(), this.unregisterIdentifyGeometryProvider = void 0, this.eventHandlers.forEach((e) => this.$iApi.event.off(e)), this.eventHandlers = [], this.unregisterHelpSection(), this.resetShapeInspectionState(), this.destroyDrawComponent?.(), this.destroyDrawComponent = void 0, this.$iApi.fixture.exists("appbar")) {
			let e = r(this.$vApp.$pinia);
			e.removeButton(me), e.removeButton(j), e.removeButton(se);
		}
		this.$iApi.panel.remove(me), this.$iApi.panel.remove(j), this.$iApi.panel.remove(se);
	}
};
export { bt as a, Et as c, tt as d, tn as default, He as f, Ot as i, U as l, Ke as m, Nt as n, Ct as o, Ue as p, Mt as r, W as s, en as t, V as u };
