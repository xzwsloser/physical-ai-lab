export function withBase(path, base = '/') {
  const prefix = base.replace(/\/+$/, '')
  if (!path.startsWith('/') || path.startsWith('//') || !prefix) return path
  const clean = path.split(/[?#]/)[0]
  return clean === prefix || clean.startsWith(prefix + '/') ? path : prefix + path
}

export function section(key) {
  return key === 'daily' ? '/notes/daily/' : '/' + key + '/'
}

export function route(key, slug) {
  return section(key) + (key === 'projects' ? '#' + slug : slug + '/')
}
