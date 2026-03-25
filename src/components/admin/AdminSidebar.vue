<template>
  <aside class="w-[200px] min-h-screen bg-white border-r border-slate-200 flex flex-col fixed top-0 left-0 z-20">
    <div class="px-5 py-4 border-b border-slate-100 flex items-center gap-2.5">
      <div class="w-7 h-7 rounded-lg bg-blue-600 flex items-center justify-center shadow-sm">
        <svg viewBox="0 0 24 24" fill="white" width="14" height="14"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>
      </div>
      <span class="font-bold text-[15px] text-slate-800 tracking-tight">AcademiaFlow</span>
    </div>
    <nav class="flex-1 py-3 flex flex-col gap-0.5 px-2">
      <RouterLink v-for="item in navItems" :key="item.routeName" :to="{ name: item.routeName }" custom v-slot="{ isActive, navigate }">
        <button @click="navigate" :class="['flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-[13px] font-medium transition-all w-full text-left', isActive ? 'bg-blue-50 text-blue-700 font-semibold' : 'text-slate-500 hover:bg-slate-50 hover:text-slate-700']">
          <svg v-if="item.iconKey === 'usuarios'" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          <svg v-else-if="item.iconKey === 'auditoria'" class="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          <span>{{ item.label }}</span>
        </button>
      </RouterLink>
    </nav>
    <div class="px-2 py-4 border-t border-slate-100">
      <button @click="$emit('logout')" class="flex items-center gap-2 px-3 py-2 text-[13px] text-red-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all w-full font-medium">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="w-4 h-4"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>
        Cerrar sesión
      </button>
    </div>
  </aside>
</template>

<script setup lang="ts">
import { RouterLink } from 'vue-router'
import type { NavItemAdmin } from '@/types'
defineEmits<{ logout: [] }>()
const navItems: NavItemAdmin[] = [
  { label: 'Gestión de usuarios', routeName: 'AdminUsuarios',  iconKey: 'usuarios'  },
  { label: 'Auditoría',           routeName: 'AdminAuditoria', iconKey: 'auditoria' },
]
</script>
