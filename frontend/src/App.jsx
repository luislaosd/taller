import { Routes, Route } from 'react-router-dom'
import PublicLayout from './components/layout/PublicLayout'
import HomePage from './pages/HomePage'
import DescripcionPage from './pages/DescripcionPage'
import QuienesSomosPage from './pages/QuienesSomosPage'
import ServiciosPage from './pages/ServiciosPage'
import ServiciosSlugPage from './pages/ServiciosSlugPage'
import ContactoPage from './pages/ContactoPage'
import NotFoundPage from './pages/NotFoundPage'
import AdminLoginPage from './pages/admin/AdminLoginPage'
import AdminRoute from './components/admin/AdminRoute'
import AdminLayout from './components/admin/AdminLayout'
import AdminDashboardPage from './pages/admin/AdminDashboardPage'
import AdminSectionPage from './pages/admin/AdminSectionPage'
import AdminServicesPage from './pages/admin/AdminServicesPage'
import AdminServiceEditPage from './pages/admin/AdminServiceEditPage'
import SiteBrandingHead from './components/layout/SiteBrandingHead'
import MenuTypographyHead from './components/layout/MenuTypographyHead'
import ModuleGate from './components/layout/ModuleGate'
import AdminModulesPage from './pages/admin/AdminModulesPage'
import AdminServiceCategoriesPage from './pages/admin/AdminServiceCategoriesPage'

function App() {
  return (
    <>
      <SiteBrandingHead />
      <MenuTypographyHead />
      <Routes>
      <Route element={<PublicLayout />}>
        <Route index element={<HomePage />} />
        <Route
          path="descripcion"
          element={
            <ModuleGate moduleId="descripcion">
              <DescripcionPage />
            </ModuleGate>
          }
        />
        <Route
          path="quienes-somos"
          element={
            <ModuleGate moduleId="quienes-somos">
              <QuienesSomosPage />
            </ModuleGate>
          }
        />
        <Route
          path="servicios"
          element={
            <ModuleGate moduleId="servicios">
              <ServiciosPage />
            </ModuleGate>
          }
        />
        <Route
          path="servicios/:slug"
          element={
            <ModuleGate moduleId="servicios">
              <ServiciosSlugPage />
            </ModuleGate>
          }
        />
        <Route
          path="contacto"
          element={
            <ModuleGate moduleId="contacto">
              <ContactoPage />
            </ModuleGate>
          }
        />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
      <Route path="admin/login" element={<AdminLoginPage />} />
      <Route element={<AdminRoute />}>
        <Route path="admin" element={<AdminLayout />}>
          <Route index element={<AdminDashboardPage />} />
          <Route path="secciones/:key" element={<AdminSectionPage />} />
          <Route path="servicios/subsecciones" element={<AdminServiceCategoriesPage />} />
          <Route path="servicios" element={<AdminServicesPage />} />
          <Route path="servicios/:id" element={<AdminServiceEditPage />} />
          <Route path="modulos" element={<AdminModulesPage />} />
        </Route>
      </Route>
    </Routes>
    </>
  )
}

export default App
