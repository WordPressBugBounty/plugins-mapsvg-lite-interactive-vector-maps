/**
 * Deep merges two or three objects.
 * @param target
 * @param middle
 * @param source
 * @returns {object}
 */
export function deepMerge<T, U>(target: T, source: U): T & U
export function deepMerge<T, U, V>(target: T, middle: U, source: V): T & U & V
export function deepMerge(target: any, middle: any, source?: any): any {
  // If source is undefined, it means we're using the two-argument version
  if (source === undefined) {
    return deepMergeTwo(target, middle)
  }

  // For three arguments, merge middle into target, then merge source
  deepMergeTwo(target, middle)
  return deepMergeTwo(target, source)
}

/** Merge saved Map options, where PHP can encode an empty object as an empty array. */
export function mergeMapOptions<T, U>(target: T, source: U): T & U {
  return deepMergeTwo(target, source, "root")
}

function deepMergeTwo(target: any, source: any, mapOptionsScope?: "root" | "nested"): any {
  if (source === undefined) {
    return target
  }

  if (typeof source !== "object" || source === null) {
    return source
  }

  if (Array.isArray(source)) {
    return source.map((item) => deepMergeTwo({}, item))
  }

  for (const key in source) {
    if (Object.prototype.hasOwnProperty.call(source, key)) {
      if (source[key] === undefined) {
        continue // Skip undefined values
      }
      if (typeof source[key] === "object" && source[key] !== null) {
        // regionStatuses also supports an explicit list, even though its defaults are keyed.
        if (
          mapOptionsScope &&
          !(mapOptionsScope === "root" && key === "regionStatuses") &&
          Array.isArray(source[key]) && source[key].length === 0 &&
          typeof target[key] === "object" && target[key] !== null && !Array.isArray(target[key])
        ) {
          continue
        }
        if (typeof target[key] !== "object" || target[key] === null) {
          target[key] = {}
        }
        target[key] = deepMergeTwo(target[key], source[key], mapOptionsScope ? "nested" : undefined)
      } else {
        target[key] = source[key]
      }
    }
  }

  return target
}
