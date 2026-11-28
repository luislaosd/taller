import { useSiteContent } from '../../context/SiteContentContext'
import { isModuleVisible } from '../../data/navigationModules'
import NotFoundPage from '../../pages/NotFoundPage'

export default function ModuleGate({ moduleId, children }) {
  const { navigationModules } = useSiteContent()
  if (!isModuleVisible(navigationModules, moduleId)) {
    return <NotFoundPage message="Esta sección no está disponible en este momento." />
  }
  return children
}