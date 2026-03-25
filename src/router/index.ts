import { createRouter, createWebHistory } from 'vue-router'
import type { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  { path: '/', redirect: '/login' },

  // ── Auth ─────────────────────────────────────────────────────────────────────
  { path: '/login',             name: 'Login',          component: () => import('@/pages/LoginPage.vue'),           meta: { requiresAuth: false, requiresGuest: true } },
  { path: '/cambiar-contrasena',name: 'ChangePassword', component: () => import('@/pages/ChangePasswordPage.vue'),  meta: { requiresAuth: true } },

  // ── Estudiante ───────────────────────────────────────────────────────────────
  { path: '/dashboard',              name: 'Dashboard',      component: () => import('@/pages/DashboardPage.vue'),        meta: { requiresAuth: true } },
  { path: '/dashboard/solicitud',    name: 'NuevaSolicitud', component: () => import('@/pages/NuevasolicitudPage.vue'),   meta: { requiresAuth: true } },
  { path: '/dashboard/historial',    name: 'MiHistorial',    component: () => import('@/pages/MiHistorialPage.vue'),      meta: { requiresAuth: true } },

  // ── Secretaría ───────────────────────────────────────────────────────────────
  { path: '/secretaria',                      name: 'SecretariaDashboard',   component: () => import('@/pages/SecretariaDashboardPage.vue'),   meta: { requiresAuth: true } },
  { path: '/secretaria/solicitudes',          name: 'SecretariaSolicitudes', component: () => import('@/pages/SecretariaDashboardPage.vue'),   meta: { requiresAuth: true } },
  { path: '/secretaria/solicitudes/:id',      name: 'SecretariaDetalle',     component: () => import('@/pages/AdminDetalleSolicitudPage.vue'), meta: { requiresAuth: true } },
  { path: '/secretaria/config',               name: 'SecretariaConfig',      component: () => import('@/pages/SecretariaDashboardPage.vue'),   meta: { requiresAuth: true } },

  // ── Administrador ─────────────────────────────────────────────────────────────
  { path: '/admin/usuarios',  name: 'AdminUsuarios',  component: () => import('@/pages/AdminUsuariosPage.vue'), meta: { requiresAuth: true } },
  { path: '/admin/auditoria', name: 'AdminAuditoria', component: () => import('@/pages/AdminUsuariosPage.vue'), meta: { requiresAuth: true } },

  { path: '/:pathMatch(.*)*', redirect: '/login' },
]

export const router = createRouter({ history: createWebHistory(), routes })

router.beforeEach((to) => {
  const isAuthenticated = !!localStorage.getItem('auth_token')
  const mustChange      = localStorage.getItem('must_change_password') === 'true'
  if (to.meta.requiresAuth && !isAuthenticated)                      return { name: 'Login' }
  if (isAuthenticated && mustChange && to.name !== 'ChangePassword') return { name: 'ChangePassword' }
  if (to.meta.requiresGuest && isAuthenticated)                      return { name: 'Dashboard' }
  return true
})

export default router
