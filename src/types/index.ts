// ─── Auth ─────────────────────────────────────────────────────────────────────

export interface LoginPayload {
  codigoEstudiantil: string
  password: string
}

export interface StudentInfo {
  id: string
  nombre: string
  codigo: string
  carrera: string
  semestre: number
  email?: string
  avatarUrl?: string
}

export interface LoginResponse {
  token: string
  requiresPasswordChange: boolean
  student: StudentInfo
}

export interface ChangePasswordPayload {
  newPassword: string
  confirmPassword: string
}

export interface ChangePasswordResponse {
  message: string
  success: boolean
}

// ─── Solicitudes (Estudiante) ─────────────────────────────────────────────────

export type TipoTramite =
  | 'Cambio de Curso'
  | 'Cambio de Jornada'
  | 'Curso Dirigido'
  | 'Adición de Curso'
  | 'Cancelación de Semestre'
  | 'Examen Supletorio'
  | 'Cambio de Programa'

export type EstadoSolicitud = 'En proceso' | 'Aprobada' | 'Rechazada' | 'Pendiente' | 'En Revisión'

export interface Solicitud {
  id: string
  tipo: TipoTramite | string
  fechaEnvio: string
  estado: EstadoSolicitud
  descripcion?: string
  facultad?: string
}

export interface CrearSolicitudPayload {
  tipo: TipoTramite
  descripcion: string
  cursoActual?: string
  cursoNuevo?: string
  archivos?: File[]
}

export interface QuickAction {
  type: TipoTramite
  emoji: string
  description: string
}

export interface NavItem {
  label: string
  routeName: string
  iconKey: 'home' | 'plus' | 'history'
}

export interface ApiError {
  message: string
  statusCode?: number
  field?: string
}

// ─── Secretaría ───────────────────────────────────────────────────────────────

export type EstadoSolicitudAdmin = 'Pendiente' | 'En Revisión' | 'Aprobada' | 'Rechazada' | 'En proceso'

export interface SolicitudAdmin {
  id: string
  estudiante: { nombre: string; codigo: string; avatarUrl?: string }
  tipo: string
  programa: string
  fecha: string
  estado: EstadoSolicitudAdmin
}

export interface DashboardStats {
  totalPendientes: number
  nuevasUltimaHora: number
  aprobadasHoy: number
  metaDiariaPercent: number
}

export interface NavItemSecretaria {
  label: string
  routeName: string
  iconKey: 'dashboard' | 'solicitudes' | 'config'
}

export interface EstudianteDetalle {
  nombre: string; codigo: string; programa: string
  semestre: string; promedio: string; correo: string; avatarUrl?: string
}

export interface DocumentoSoporte { nombre: string; url: string }

export interface EntradaHistorial {
  titulo: string; fecha: string; actor: string; activo?: boolean
}

export interface SolicitudDetalle {
  id: string; tipo: string; estado: EstadoSolicitudAdmin; radicadoFecha: string
  estudiante: EstudianteDetalle; estadoActual: string; estadoSolicitado: string
  justificacion: string; documentos: DocumentoSoporte[]
  notaReglamento?: string; historial: EntradaHistorial[]; guiaDecision?: string
}

// ─── Administrador ────────────────────────────────────────────────────────────

export type RolUsuario = 'Estudiante' | 'Secretaría' | 'Docente' | 'Administrador'
export type EstadoUsuario = 'Activo' | 'Inactivo' | 'Pendiente'

export interface UsuarioAdmin {
  id: string; nombre: string; email: string; avatarUrl?: string
  rol: RolUsuario; programa: string; estado: EstadoUsuario; idInstitucional?: string
}

export interface UsuariosStats {
  totalUsuarios: number; usuariosActivos: number
  crecimientoSemestre: number; porcentajeActivos: number
}

export interface CrearUsuarioPayload {
  nombre: string; email: string; rol: RolUsuario
  programa: string; idInstitucional: string
}

export interface NavItemAdmin {
  label: string; routeName: string; iconKey: 'usuarios' | 'auditoria'
}
