// A change is [[section, key, key...], newValue]. These helpers apply and find them.
const FORBIDDEN = ['__proto__', 'constructor', 'prototype']
const kind = (value) => (Array.isArray(value) ? 'array' : typeof value)
export const copy = (value) => JSON.parse(JSON.stringify(value))

export function applyEdits(sections, edits) {
  for (const [path, value] of Array.isArray(edits) ? edits : []) {
    if (path.some((key) => FORBIDDEN.includes(key))) continue
    let target = sections
    for (const key of path.slice(0, -1)) target = target?.[key]
    const last = path[path.length - 1]
    // A change for text that no longer exists, or of another type, is ignored
    if (!target || !Object.hasOwn(target, last) || kind(target[last]) !== kind(value)) continue
    if (Array.isArray(value)) target[last].splice(0, target[last].length, ...copy(value))
    else target[last] = value
  }
}

export function findEdits(original, current, path = [], out = []) {
  if (kind(original) === 'array' && original.length !== current.length) out.push([path, current])
  else if (original && typeof original === 'object') {
    for (const key of Object.keys(original)) findEdits(original[key], current[key], [...path, Array.isArray(original) ? Number(key) : key], out)
  } else if (original !== current) out.push([path, current])
  return out
}
