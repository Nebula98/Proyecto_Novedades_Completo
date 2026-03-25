<template>
  <AuthLayout title="Cambio de Contraseña">
    <div class="w-full">
      <div class="flex flex-col items-center mb-7">
        <div class="relative w-14 h-14 mb-4">
          <div class="w-14 h-14 rounded-full bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-300/50">
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2"><rect x="3" y="11" width="18" height="11" rx="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
          </div>
          <span class="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-amber-400 border-2 border-white flex items-center justify-center">
            <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="3"><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
          </span>
        </div>
        <p class="text-sm text-slate-500 text-center leading-relaxed max-w-xs">Se te ha asignado una contraseña temporal. Debes crear una nueva para continuar.</p>
      </div>

      <div class="flex items-start gap-2 bg-amber-50 border border-amber-100 rounded-xl px-4 py-3 mb-5">
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="text-amber-500 shrink-0 mt-0.5"><path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"/><line x1="12" y1="9" x2="12" y2="13"/><line x1="12" y1="17" x2="12.01" y2="17"/></svg>
        <p class="text-[12px] text-amber-700">Por seguridad, <span class="font-semibold">no podrás acceder al portal</span> hasta completar este paso.</p>
      </div>

      <div v-if="student" class="flex items-center gap-3 bg-slate-50 border border-slate-100 rounded-xl px-4 py-3 mb-5">
        <div class="w-8 h-8 rounded-full bg-gradient-to-br from-indigo-400 to-indigo-600 flex items-center justify-center text-white text-xs font-bold shrink-0">{{ studentInitials }}</div>
        <div class="min-w-0">
          <p class="text-[13px] font-semibold text-slate-700 truncate">{{ student.nombre }}</p>
          <p class="text-[11px] text-slate-400">Código: {{ student.codigo }}</p>
        </div>
        <span class="ml-auto text-[10px] font-bold uppercase tracking-wider text-indigo-600 bg-indigo-50 px-2 py-1 rounded-lg whitespace-nowrap">Primer acceso</span>
      </div>

      <AlertMessage :message="authStore.error" class="mb-4" />
      <ChangePasswordForm :loading="authStore.isLoading" @submit="handleChangePassword" />
    </div>
  </AuthLayout>
</template>

<script setup lang="ts">
import { useRouter } from 'vue-router'
import { storeToRefs } from 'pinia'
import { useAuthStore } from '@/store/authStore'
import type { ChangePasswordPayload } from '@/types'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import ChangePasswordForm from '@/components/auth/ChangePasswordForm.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'

const router = useRouter()
const authStore = useAuthStore()
const { student, studentInitials } = storeToRefs(authStore)

async function handleChangePassword(payload: ChangePasswordPayload) {
  try {
    await authStore.changePassword(payload)
    await router.push({ name: 'Dashboard' })
  } catch { /* error en authStore.error */ }
}
</script>
