<template>
  <aside class="w-40 min-h-screen bg-white border-r border-slate-200 flex flex-col fixed top-0 left-0 z-20">
    <div class="px-4 py-4 border-b border-slate-100 flex items-center gap-2">
      <div class="w-6 h-6 grid grid-cols-3 gap-0.5 opacity-40"><span v-for="i in 9" :key="i" class="bg-slate-500 rounded-sm" /></div>
      <span class="text-[10px] font-bold tracking-widest text-slate-400 uppercase">Secretaría</span>
    </div>
    <nav class="flex-1 py-4 flex flex-col gap-0.5 px-2">
      <RouterLink v-for="item in navItems" :key="item.routeName" :to="{ name: item.routeName }" custom v-slot="{ isActive, navigate }">
        <button @click="navigate" :class="['flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all w-full text-left', isActive ? 'bg-indigo-50 text-indigo-700 font-semibold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700']">
          <svg v-if="item.iconKey === 'dashboard'" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/></svg>
          <svg v-else-if="item.iconKey === 'solicitudes'" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <svg v-else-if="item.iconKey === 'config'" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 0 0 .33 1.82l.06.06a2 2 0 0 1-2.83 2.83l-.06-.06a1.65 1.65 0 0 0-1.82-.33 1.65 1.65 0 0 0-1 1.51V21a2 2 0 0 1-4 0v-.09A1.65 1.65 0 0 0 9 19.4a1.65 1.65 0 0 0-1.82.33l-.06.06a2 2 0 0 1-2.83-2.83l.06-.06A1.65 1.65 0 0 0 4.68 15a1.65 1.65 0 0 0-1.51-1H3a2 2 0 0 1 0-4h.09A1.65 1.65 0 0 0 4.6 9a1.65 1.65 0 0 0-.33-1.82l-.06-.06a2 2 0 0 1 2.83-2.83l.06.06A1.65 1.65 0 0 0 9 4.68a1.65 1.65 0 0 0 1-1.51V3a2 2 0 0 1 4 0v.09a1.65 1.65 0 0 0 1 1.51 1.65 1.65 0 0 0 1.82-.33l.06-.06a2 2 0 0 1 2.83 2.83l-.06.06A1.65 1.65 0 0 0 19.4 9a1.65 1.65 0 0 0 1.51 1H21a2 2 0 0 1 0 4h-.09a1.65 1.65 0 0 0-1.51 1z"/></svg>
          <span>{{ item.label }}</span>
          <svg v-if="isActive" class="ml-auto w-3.5 h-3.5 text-indigo-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9 18 15 12 9 6"/></svg>
        </button>
      </RouterLink>
    </nav>
    <div class="px-2 py-4 border-t border-slate-100">
      <button @click="$emit('logout')" class="flex items-center gap-2 px-3 py-2 text-[13px] text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all w-full font-medium">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        Cerrar Sesión
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { NavItemSecretaria } from '@/types'
defineEmits<{ logout: [] }>()
const navItems: NavItemSecretaria[] = [
  { label: 'Dashboard',             routeName: 'SecretariaDashboard',   iconKey: 'dashboard'   },
  { label: 'Gestionar Solicitudes', routeName: 'SecretariaSolicitudes', iconKey: 'solicitudes' },
  { label: 'Configuración',         routeName: 'SecretariaConfig',      iconKey: 'config'      },
]
</script>
