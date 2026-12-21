const htmlNamespace = "http://www.w3.org/1999/xhtml"
const svgNamespace = "http://www.w3.org/2000/svg"
const loadingTags = new Set(["b", "br", "code", "em", "i", "s", "small", "span", "strong", "sub", "sup", "u"])
const blockedSvgTags = new Set(["script", "foreignobject", "animate", "animatecolor", "animatemotion", "animatetransform", "set", "discard"])
const rasterData = /^data:image\/(?:png|jpeg|gif|webp);base64,[a-z0-9+/=\s]+$/i
const rasterFile = /\.(?:png|jpe?g|gif|webp|avif)$/i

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

function siteUrl(home) {
  // Use the configured site's URL, independent of document.baseURI.
  const site = new URL(home, window.location.href)
  if (!site.pathname.endsWith("/")) site.pathname += "/"
  return site
}

function isSiteUrl(url, site) {
  return (url.protocol === "https:" || url.protocol === "http:") && url.origin === site.origin
}

export function svgRequestUrl(source, home, revision) {
  const site = siteUrl(home)
  const url = new URL(source, site)
  if (!isSiteUrl(url, site)) {
    throw new Error("MapSVG: SVG requests must use the configured site origin.")
  }
  url.searchParams.set("version", String(revision || ""))
  return url.href
}

function linkedRasterUrl(value, base, site) {
  try {
    const url = new URL(value, new URL(base, site))
    if (isSiteUrl(url, site) && !url.username && !url.password && rasterFile.test(url.pathname)) {
      return url.href
    }
  } catch {
    // A malformed image reference must not prevent the rest of the map from rendering.
  }
  return null
}

export function passiveMapSvg(document, source = "", home = window.location.origin, imageBase) {
  const root = document.documentElement
  if (root?.namespaceURI !== svgNamespace || root.localName !== "svg") return null
  const site = siteUrl(home)
  // A draft can replace the published drawing. Only its exact revision owns this directory.
  const base = imageBase?.source === source ? imageBase.directory : source
  for (const element of [root, ...root.querySelectorAll("*")]) {
    const tag = element.localName.toLowerCase()
    if (element.namespaceURI !== svgNamespace || blockedSvgTags.has(tag)) {
      element.remove()
      continue
    }
    for (const attribute of Array.from(element.attributes)) {
      const name = attribute.localName.toLowerCase()
      if (name.startsWith("on") || name === "base") {
        element.removeAttributeNode(attribute)
      } else if (name === "href") {
        const value = attribute.value.trim()
        if (value.startsWith("#")) continue
        const image = tag === "image" || tag === "feimage"
        if (image && rasterData.test(value)) continue
        const url = image && linkedRasterUrl(value, base, site)
        // Pin the checked URL before adoption into a page with its own <base>.
        if (url) attribute.value = url
        else element.removeAttributeNode(attribute)
      }
    }
  }
  return root
}
