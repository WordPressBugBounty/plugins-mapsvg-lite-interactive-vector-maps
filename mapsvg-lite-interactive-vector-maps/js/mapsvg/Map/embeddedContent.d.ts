interface ShortcodeEmbed {
  containerId: string
  mountKey: string
  engine: 8 | 9
  id: number
  versionId: number | null
  loadDb: boolean
  lazy: boolean
  loadingText: string
}

export function shortcodeEmbed(container: Element, engine: 8 | 9): ShortcodeEmbed | undefined
export function renderLoadingText(element: HTMLElement, message: string): void
export function svgRequestUrl(source: string, home: string, revision: number | string): string
export interface SvgImageBase {
  source: string
  directory: string
}
export function passiveMapSvg(document: Document, source?: string, home?: string, imageBase?: SvgImageBase): SVGSVGElement | null
