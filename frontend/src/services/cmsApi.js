import { API_URL, ADMIN_TOKEN_KEY } from '../config/apiConfig'

function getToken() {
  try {
    return sessionStorage.getItem(ADMIN_TOKEN_KEY)
  } catch {
    return null
  }
}

export function setAdminToken(token) {
  if (token) sessionStorage.setItem(ADMIN_TOKEN_KEY, token)
  else sessionStorage.removeItem(ADMIN_TOKEN_KEY)
}

async function request(path, options = {}) {
  const headers = { 'Content-Type': 'application/json', ...options.headers }
  const token = getToken()
  if (token) headers.Authorization = `Bearer ${token}`
  const res = await fetch(`${API_URL}${path}`, { ...options, headers })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || err.message || `HTTP ${res.status}`)
  }
  if (res.status === 204) return null
  return res.json()
}

export async function fetchPublicContent() {
  return request('/api/content')
}

export async function loginAdmin(username, password) {
  const data = await request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ username, password }),
  })
  setAdminToken(data.access_token)
  return data
}

export async function updateContactApi(contact) {
  return request('/api/admin/contact', { method: 'PUT', body: JSON.stringify(contact) })
}

export async function uploadAdminImage(file, folder = 'media') {
  const token = sessionStorage.getItem('dosh_admin_token')
  const form = new FormData()
  form.append('file', file)
  const folderParam = encodeURIComponent(folder)
  const res = await fetch(`${API_URL}/api/admin/upload-image?folder=${folderParam}`, {
    method: 'POST',
    headers: token ? { Authorization: `Bearer ${token}` } : {},
    body: form,
  })
  if (!res.ok) {
    const err = await res.json().catch(() => ({}))
    throw new Error(err.detail || `HTTP ${res.status}`)
  }
  return res.json()
}

export async function updateNavigationApi(modules, menuTypography) {
  const data = await request('/api/admin/navigation', {
    method: 'PUT',
    body: JSON.stringify({
      modules: modules.map(({ id, navLabel, visible }) => ({ id, navLabel, visible })),
      menuTypography,
    }),
  })
  return data
}

export async function updateSectionApi(sectionKey, data) {
  return request(`/api/admin/sections/${sectionKey}`, {
    method: 'PUT',
    body: JSON.stringify({ data }),
  })
}

export async function createServiceApi(service) {
  return request('/api/admin/services', {
    method: 'POST',
    body: JSON.stringify({
      slug: service.slug,
      title: service.title,
      excerpt: service.excerpt,
      body: service.body,
      image: service.image,
      sortOrder: service.sortOrder ?? 0,
      isActive: service.isActive !== false,
      categorySlug: service.categorySlug || 'mecanica',
    }),
  })
}

export async function updateServiceApi(id, service) {
  return request(`/api/admin/services/${id}`, {
    method: 'PUT',
    body: JSON.stringify({
      slug: service.slug,
      title: service.title,
      excerpt: service.excerpt,
      body: service.body,
      image: service.image,
      sortOrder: service.sortOrder,
      isActive: service.isActive,
      categorySlug: service.categorySlug,
    }),
  })
}

export async function deleteServiceApi(id) {
  return request(`/api/admin/services/${id}`, { method: 'DELETE' })
}

/** Sincroniza lista completa de servicios con la API (altas, ediciones, bajas). */
export async function syncServicesApi(services) {
  const server = await request('/api/admin/content')
  const serverList = server.services || []
  const serverIds = new Set(serverList.map((s) => s.id))
  const nextIds = new Set()

  const result = []
  for (const s of services) {
    const isDbId =
      typeof s.id === 'number' &&
      Number.isInteger(s.id) &&
      s.id > 0 &&
      serverIds.has(s.id)
    if (isDbId) {
      const updated = await updateServiceApi(s.id, s)
      result.push(updated)
      nextIds.add(s.id)
    } else {
      const created = await createServiceApi(s)
      result.push(created)
      nextIds.add(created.id)
    }
  }
  for (const id of serverIds) {
    if (!services.some((s) => s.id === id)) {
      await deleteServiceApi(id)
    }
  }
  return result
}
