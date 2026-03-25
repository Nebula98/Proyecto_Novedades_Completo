<template>
  <form class="flex flex-col gap-5" @submit.prevent="handleSubmit" novalidate>
    <BaseInput v-model="form.codigoEstudiantil" label="Código Estudiantil" type="text"
      placeholder="Ej: 202310001" :error-message="errors.codigoEstudiantil" inputmode="numeric"
      autocomplete="username" @blur="validateField('codigoEstudiantil')">
      <template #icon>
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/></svg>
      </template>
    </BaseInput>
    <BaseInput v-model="form.password" label="Contraseña" type="password"
      placeholder="••••••••" :error-message="errors.password" autocomplete="current-password"
      @blur="validateField('password')">
      <template #label-right>
        <a href="#" class="text-xs text-indigo-600 hover:underline">¿Olvidó su contraseña?</a>
      </template>
    </BaseInput>
    <BaseButton type="submit" variant="primary" size="lg" :loading="loading" class="w-full mt-1">
      Ingresar al Portal
      <svg v-if="!loading" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14 5l7 7m0 0l-7 7m7-7H3"/></svg>
    </BaseButton>
  </form>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { validateStudentCode, validatePassword } from '@/utils/validators'
import type { LoginPayload } from '@/types'

defineProps<{ loading: boolean }>()
const emit = defineEmits<{ (e: 'submit', payload: LoginPayload): void }>()

const form = reactive<LoginPayload>({ codigoEstudiantil: '', password: '' })
const errors = reactive({ codigoEstudiantil: '', password: '' })

function validateField(field: 'codigoEstudiantil' | 'password') {
  if (field === 'codigoEstudiantil') errors.codigoEstudiantil = validateStudentCode(form.codigoEstudiantil) ?? ''
  if (field === 'password') errors.password = validatePassword(form.password) ?? ''
}

function handleSubmit() {
  validateField('codigoEstudiantil'); validateField('password')
  if (errors.codigoEstudiantil || errors.password) return
  emit('submit', { ...form })
}
</script>
