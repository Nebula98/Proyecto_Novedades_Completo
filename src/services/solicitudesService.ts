import http from '@/utils/httpClient'
import type { Solicitud, CrearSolicitudPayload, QuickAction } from '@/types'

export const QUICK_ACTIONS: QuickAction[] = [
  { type: 'Cambio de Curso',   emoji: '🔄', description: 'Solicita moverte a una sección diferente del mismo curso.' },
  { type: 'Cambio de Jornada', emoji: '☀️', description: 'Modifica tu horario entre mañana, tarde o noche.' },
  { type: 'Curso Dirigido',    emoji: '📚', description: 'Solicitud especial con tutoría personalizada.' },
  { type: 'Adición de Curso',  emoji: '➕', description: 'Agrega una materia adicional a tu carga académica.' },
]

const solicitudesService = {
  async getMisSolicitudes(): Promise<Solicitud[]> {
    const { data } = await http.get<Solicitud[]>('/solicitudes/mis-solicitudes')
    return data
  },
  async getDetalle(id: string): Promise<Solicitud> {
    const { data } = await http.get<Solicitud>(`/solicitudes/${id}`)
    return data
  },
  async crear(payload: CrearSolicitudPayload): Promise<Solicitud> {
    if (payload.archivos?.length) {
      const form = new FormData()
      form.append('tipo', payload.tipo)
      form.append('descripcion', payload.descripcion)
      if (payload.cursoActual) form.append('cursoActual', payload.cursoActual)
      if (payload.cursoNuevo)  form.append('cursoNuevo',  payload.cursoNuevo)
      payload.archivos.forEach((f) => form.append('archivos', f))
      const { data } = await http.post<Solicitud>('/solicitudes', form, {
        headers: { 'Content-Type': 'multipart/form-data' },
      })
      return data
    }
    const { data } = await http.post<Solicitud>('/solicitudes', payload)
    return data
  },
}
export default solicitudesService
