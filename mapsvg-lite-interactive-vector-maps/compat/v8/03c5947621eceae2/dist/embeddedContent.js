const htmlNamespace = "http://www.w3.org/1999/xhtml"
const svgNamespace = "http://www.w3.org/2000/svg"
const loadingTags = new Set(["b", "br", "code", "em", "i", "s", "small", "span", "strong", "sub", "sup", "u"])
const blockedSvgTags = new Set(["script", "foreignobject", "animate", "animatecolor", "animatemotion", "animatetransform", "set", "discard"])
const rasterData = /^data:image\/(?:png|jpeg|gif|webp);base64,[a-z0-9+/=\s]+$/i

export function shortcodeEmbed(container, engine) {
  const embeds = container.ownerDocument.defaultView?.mapsvgShortcodeEmbeds
  const key = container.getAttribute("data-mapsvg-mount")
  if (!key || !Array.isArray(embeds)) return undefined
  return embeds.find(embed => embed.engine === engine && embed.mountKey === key && embed.containerId === container.id)
}

export function renderLoadingText(element, message) {
  const text = typeof message === "string" ? message : ""
  if (!/<[a-z]/i.test(text)) {
    element.textContent = text
    return
  }
  const template = element.ownerDocument.createElement("template")
  template.innerHTML = text
  for (const node of template.content.querySelectorAll("*")) {
    if (node.namespaceURI !== htmlNamespace || !loadingTags.has(node.localName)) {
      node.remove()
      continue
    }
    for (const attribute of Array.from(node.attributes)) node.removeAttributeNode(attribute)
  }
  element.replaceChildren(template.content)
}

export function svgRequestUrl(source, home, revision) {
  // Use the configured site's URL, independent of document.baseURI.
  const site = new URL(home, window.location.href)
  if (!site.pathname.endsWith("/")) site.pathname += "/"
  const url = new URL(source, site)
  if ((url.protocol !== "https:" && url.protocol !== "http:") || url.origin !== site.origin) {
    throw new Error("MapSVG: SVG requests must use the configured site origin.")
  }
  url.searchParams.set("version", String(revision || ""))
  return url.href
}

export function passiveMapSvg(document) {
  const root = document.documentElement
  if (root?.namespaceURI !== svgNamespace || root.localName !== "svg") return null
  for (const element of [root, ...root.querySelectorAll("*")]) {
    const tag = element.localName.toLowerCase()
    if (element.namespaceURI !== svgNamespace || blockedSvgTags.has(tag)) {
      element.remove()
      continue
    }
    for (const attribute of Array.from(element.attributes)) {
      const name = attribute.localName.toLowerCase()
      const value = attribute.value.trim()
      if (name.startsWith("on") || name === "base" || (name === "href" && !value.startsWith("#")
        && !((tag === "image" || tag === "feimage") && rasterData.test(value)))) {
        element.removeAttributeNode(attribute)
      }
    }
  }
  return root
}
