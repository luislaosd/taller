/** Vista previa en admin: rutas públicas o URLs absolutas. */
export function resolveMediaUrl(path) {
  if (!path) return null
  if (path.startsWith('http') || path.startsWith('/')) return path
  return null
}