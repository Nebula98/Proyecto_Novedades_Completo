<template>
  <AuthLayout title="Portal Estudiantil" subtitle="Ingrese sus credenciales universitarias para gestionar sus solicitudes académicas.">
    <AlertMessage :message="authStore.error" class="mb-5" />
    <LoginForm :loading="authStore.isLoading" @submit="handleLogin" />
    <template #footer-extra>
      <p class="text-xs text-slate-500 mt-1">¿Problemas para ingresar? <a href="#" class="text-indigo-600 hover:underline font-medium">Contactar Soporte</a></p>
    </template>
  </AuthLayout>
</template>

<script setup lang="ts">
import { onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/store/authStore'
import type { LoginPayload } from '@/types'
import AuthLayout from '@/components/layout/AuthLayout.vue'
import LoginForm from '@/components/auth/LoginForm.vue'
import AlertMessage from '@/components/ui/AlertMessage.vue'

const router = useRouter()
const authStore = useAuthStore()
onMounted(() => authStore.clearError())

async function handleLogin(payload: LoginPayload) {
  try {
    const { requiresPasswordChange } = await authStore.login(payload)
    if (requiresPasswordChange) {
      localStorage.setItem('must_change_password', 'true')
      await router.push({ name: 'ChangePassword' })
    } else {
      await router.push({ name: 'Dashboard' })
    }
  } catch { /* error ya en authStore.error */ }
}
</script>
