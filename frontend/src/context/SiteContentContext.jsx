import { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react'
import {
  createApiBootstrapContent,
  loadPersistedContent,
  mergeSectionsWithDefaults,
  persistContent,
  resetContentToDefaults,
} from '../data/contentStore'
import { useCmsApi } from '../config/apiConfig'
import {
  fetchPublicContent,
  syncServicesApi,
  updateContactApi,
  updateSectionApi,
  updateNavigationApi,
} from '../services/cmsApi'
import { normalizeNavigationModules } from '../data/navigationModules'
import { normalizeMenuTypography } from '../data/menuTypography'
import { contact as defaultContact } from '../data/mockContent'
import { mergeSlugRedirectsOnChange } from '../utils/serviceSlugRedirects'
import { writeSiteLogoCache } from '../utils/siteLogoCache'

const SiteContentContext = createContext(null)

function contentFromPublicApi(prev, data) {
  const sections = mergeSectionsWithDefaults(data.sections)
  writeSiteLogoCache(sections.home)
  return {
    ...prev,
    sections,
    contact: { ...defaultContact, ...data.contact },
    services: data.services,
    serviceSlugRedirects: data.serviceSlugRedirects || {},
    navigationModules: normalizeNavigationModules(data.navigationModules),
    menuTypography: normalizeMenuTypography(data.menuTypography),
  }
}

export function SiteContentProvider({ children }) {
  const [content, setContent] = useState(() =>
    useCmsApi ? createApiBootstrapContent() : loadPersistedContent(),
  )
  const [loading, setLoading] = useState(useCmsApi)
  const [loadError, setLoadError] = useState(null)

  useEffect(() => {
    if (!useCmsApi) return
    let cancelled = false
    ;(async () => {
      try {
        setLoading(true)
        const data = await fetchPublicContent()
        if (!cancelled) {
          setContent((prev) => contentFromPublicApi(prev, data))
          setLoadError(null)
        }
      } catch (e) {
        if (!cancelled) {
          setLoadError(e.message)
          console.error('CMS API:', e)
        }
      } finally {
        if (!cancelled) setLoading(false)
      }
    })()
    return () => {
      cancelled = true
    }
  }, [])

  const saveAll = useCallback((next) => {
    setContent(next)
    if (!useCmsApi) persistContent(next)
  }, [])

  const updateSections = useCallback(async (patch) => {
    if (useCmsApi) {
      await Promise.all(
        Object.entries(patch).map(([key, data]) => updateSectionApi(key, data)),
      )
      const refreshed = await fetchPublicContent()
      setContent((prev) => contentFromPublicApi(prev, refreshed))
      return
    }
    setContent((prev) => {
      const next = { ...prev, sections: { ...prev.sections, ...patch } }
      if (patch.home) writeSiteLogoCache(next.sections.home)
      persistContent(next)
      return next
    })
  }, [])

  const updateContact = useCallback(async (patch) => {
    if (useCmsApi) {
      await updateContactApi(patch)
    }
    setContent((prev) => {
      const next = { ...prev, contact: { ...prev.contact, ...patch } }
      if (!useCmsApi) persistContent(next)
      return next
    })
  }, [])

  const updateServices = useCallback(async (services) => {
    let list = services
    let redirectsFromApi
    if (useCmsApi) {
      if (!Array.isArray(services) || services.length === 0) {
        throw new Error(
          'No se pudo guardar: los servicios no están cargados desde el servidor. Recargá el panel.',
        )
      }
      list = await syncServicesApi(services)
      const refreshed = await fetchPublicContent()
      redirectsFromApi = refreshed.serviceSlugRedirects || {}
    }
    setContent((prev) => {
      const serviceSlugRedirects = useCmsApi
        ? redirectsFromApi
        : mergeSlugRedirectsOnChange(prev.serviceSlugRedirects, prev.services, list)
      const next = { ...prev, services: list, serviceSlugRedirects }
      if (!useCmsApi) persistContent(next)
      return next
    })
  }, [])

  const updateNavigationModules = useCallback(async (modules, menuTypography) => {
    const normalizedModules = normalizeNavigationModules(modules)
    const normalizedTypography = normalizeMenuTypography(menuTypography)
    let savedModules = normalizedModules
    let savedTypography = normalizedTypography
    if (useCmsApi) {
      const data = await updateNavigationApi(normalizedModules, normalizedTypography)
      savedModules = normalizeNavigationModules(data.modules)
      savedTypography = normalizeMenuTypography(data.menuTypography)
    }
    setContent((prev) => {
      const next = {
        ...prev,
        navigationModules: savedModules,
        menuTypography: savedTypography,
      }
      if (!useCmsApi) persistContent(next)
      return next
    })
  }, [])

  const resetToDefaults = useCallback(() => {
    const fresh = resetContentToDefaults()
    setContent(fresh)
    return fresh
  }, [])

  const activeServices = useMemo(
    () =>
      [...content.services]
        .filter((s) => s.isActive)
        .sort((a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)),
    [content.services],
  )

  const value = useMemo(
    () => ({
      content,
      sections: content.sections,
      contact: content.contact,
      services: content.services,
      serviceSlugRedirects: content.serviceSlugRedirects || {},
      navigationModules: normalizeNavigationModules(content.navigationModules),
      menuTypography: normalizeMenuTypography(content.menuTypography),
      activeServices,
      loading,
      loadError,
      cmsOnline: useCmsApi && !loadError,
      updateSections,
      updateContact,
      updateServices,
      updateNavigationModules,
      saveAll,
      resetToDefaults,
    }),
    [
      content,
      activeServices,
      loading,
      loadError,
      updateSections,
      updateContact,
      updateServices,
      updateNavigationModules,
      saveAll,
      resetToDefaults,
    ],
  )

  return <SiteContentContext.Provider value={value}>{children}</SiteContentContext.Provider>
}

export function useSiteContent() {
  const ctx = useContext(SiteContentContext)
  if (!ctx) throw new Error('useSiteContent debe usarse dentro de SiteContentProvider')
  return ctx
}
