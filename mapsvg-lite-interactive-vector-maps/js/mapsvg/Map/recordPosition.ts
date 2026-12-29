import type { MapSVGMap } from "./Map"
import { GeoPoint, Location, ScreenPoint, SVGPoint, type GeoPointLiteral, type SVGPointLiteral } from "../Location/Location"
import { Marker } from "../Marker/Marker"

export type RecordPoint = { svgPoint: SVGPointLiteral } | { geoPoint: GeoPointLiteral }
type Draft = { svgPoint?: SVGPointLiteral; geoPoint?: GeoPointLiteral; img?: string }

/** Creation and repositioning share the same gesture threshold and map projection.
 * Only a position editor can take over a marker drag. */
export function bindRecordPointer(map: MapSVGMap, onPick: (point: RecordPoint) => void,
  enabled: () => boolean, draft?: () => Marker | undefined) {
  const root = map.containers.map
  const lifetime = new AbortController()
  const capture = { capture: true, signal: lifetime.signal }
  let gesture: { id: number; start: ScreenPoint; offset?: ScreenPoint; moved: boolean } | undefined

  const pixel = (event: PointerEvent) => {
    const box = root.getBoundingClientRect()
    return new ScreenPoint(event.clientX - box.left, event.clientY - box.top)
  }

  function cancel() {
    if (!gesture) return
    if (root.hasPointerCapture(gesture.id)) root.releasePointerCapture(gesture.id)
    gesture = undefined
    const marker = draft?.()
    if (marker) marker.setSvgPoint(marker.location.svgPoint)
  }

  root.addEventListener("pointerdown", event => {
    if (!enabled()) return
    if (!event.isPrimary) return cancel()
    const target = event.target as Element
    if (event.button !== 0 || target.closest(".mapsvg-btn-map,.mapsvg-controller-view,.mapsvg-popover,.mapsvg-choropleth,button,input,select,textarea")) return
    if (!draft && target.closest(".mapsvg-marker,.mapsvg-marker-cluster,.mapsvg-controls,.gm-control-active,a")) return
    const marker = draft?.()
    const start = pixel(event)
    const drag = marker && target.closest(".mapsvg-position-marker")
    let offset: ScreenPoint | undefined
    if (drag) {
      const anchor = map.converter.convertSVGToPixel(marker.svgPoint, start.x)
      offset = new ScreenPoint(anchor.x - start.x, anchor.y - start.y)
      // Background gestures still use normal map pan and pinch. Only capture the pin.
      event.preventDefault()
      event.stopPropagation()
      root.setPointerCapture(event.pointerId)
    }
    gesture = { id: event.pointerId, start, offset, moved: false }
  }, capture)

  function move(event: PointerEvent) {
    if (!gesture || gesture.id !== event.pointerId) return
    if (!enabled()) return cancel()
    const { offset, start } = gesture
    const point = pixel(event)
    if (Math.hypot(point.x - start.x, point.y - start.y) >= (offset ? 1 : 5)) gesture.moved = true
    if (!offset && gesture.moved) return
    if (offset) {
      if (!gesture.moved) return
      point.x += offset.x
      point.y += offset.y
    }
    const svg = map.converter.convertPixelToSVG(point)
    if (!Number.isFinite(svg.x) || !Number.isFinite(svg.y)) return
    if (event.type === "pointermove") {
      if (offset) draft?.()?.setSvgPoint(svg)
      return
    }
    if (map.isGeo()) {
      const { lat, lng } = map.converter.convertSVGToGeo(svg)
      if (Number.isFinite(lat) && Number.isFinite(lng)) onPick({ geoPoint: { lat, lng } })
    } else {
      onPick({ svgPoint: { x: svg.x, y: svg.y } })
    }
  }
  root.addEventListener("pointermove", move, capture)
  root.addEventListener("pointerup", event => {
    if (gesture?.id !== event.pointerId) return
    move(event)
    gesture = undefined
  }, capture)
  root.addEventListener("pointercancel", cancel, capture)
  root.addEventListener("lostpointercapture", cancel, capture)
  root.addEventListener("touchstart", event => {
    if (draft && enabled() && (event.target as Element).closest(".mapsvg-position-marker")) event.stopPropagation()
  }, capture)

  return {
    get tracking() { return !!gesture },
    get destroyed() { return lifetime.signal.aborted },
    cancel,
    destroy() { lifetime.abort(); cancel() },
  }
}

/** A form owns this marker. Keep it out of the repository, clusters and marker ID allocation. */
export function createRecordPosition(map: MapSVGMap, onPick: (point: RecordPoint) => void) {
  const root = map.containers.map
  let marker: Marker | undefined
  // Location normalizes URLs to short names, so compare the original form values.
  let appliedImage: string | undefined
  let active = false
  const pointer = bindRecordPointer(map, onPick, () => active, () => marker)
  return {
    get marker() { return marker },
    get active() { return active },
    sync(value: Draft | null, editing: boolean) {
      if (pointer.destroyed) return
      active = editing
      root.toggleAttribute("data-position-editor", active)
      const point = map.isGeo()
        ? value?.geoPoint && map.converter.convertGeoToSVG(new GeoPoint(value.geoPoint))
        : value?.svgPoint && new SVGPoint(value.svgPoint.x, value.svgPoint.y)
      root.toggleAttribute("data-position-preview", !!point || !value)
      if (!point || !Number.isFinite(point.x) || !Number.isFinite(point.y)) {
        pointer.cancel()
        marker?.delete()
        marker = undefined
        return
      }
      if (!active) pointer.cancel()
      const img = value.img || map.options.defaultMarkerImage || "_pin_default.png"
      if (!marker) {
        const location = new Location({ svgPoint: point, img })
        marker = new Marker({ id: "mapsvg-position-draft", mapsvg: map, location })
        appliedImage = img
        marker.element.classList.add("mapsvg-position-marker")
        map.getLayer("markers").append(marker.element)
        marker.adjustScreenPosition()
      } else {
        if (appliedImage !== img) {
          marker.location.setImage(img)
          appliedImage = img
        }
        if (!pointer.tracking) marker.location.setSvgPoint(point)
      }
    },
    destroy() {
      if (pointer.destroyed) return
      pointer.destroy()
      active = false
      marker?.delete()
      marker = undefined
      root.removeAttribute("data-position-editor")
      root.removeAttribute("data-position-preview")
    },
  }
}
