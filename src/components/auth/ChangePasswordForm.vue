<template>
  <form class="flex flex-col gap-4" @submit.prevent="handleSubmit" novalidate>
    <BaseInput v-model="form.newPassword" label="Nueva Contraseña" type="password"
      placeholder="Mín. 8 caracteres" :error-message="errors.newPassword" />
    <BaseInput v-model="form.confirmPassword" label="Confirmar Contraseña" type="password"
      placeholder="Repite la contraseña" :error-message="errors.confirmPassword" />
    <div class="space-y-1.5 mt-1">
      <div v-for="rule in passwordRules" :key="rule.label" class="flex items-center gap-2">
        <div :class="['w-3.5 h-3.5 rounded-full flex items-center justify-center shrink-0', rule.test(form.newPassword) ? 'bg-green-500' : 'bg-slate-200']">
          <svg v-if="rule.test(form.newPassword)" class="w-2 h-2 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="4"><polyline points="20 6 9 17 4 12"/></svg>
        </div>
        <span :class="['text-[11px]', rule.test(form.newPassword) ? 'text-green-600' : 'text-slate-400']">{{ rule.label }}</span>
      </div>
    </div>
    <BaseButton type="submit" variant="primary" size="lg" :loading="loading" class="w-full mt-2">
      Establecer Nueva Contraseña
    </BaseButton>
  </form>
</template>

<script setup lang="ts">
import { reactive } from 'vue'
import BaseInput from '@/components/ui/BaseInput.vue'
import BaseButton from '@/components/ui/BaseButton.vue'
import { validateNewPassword, validatePasswordMatch } from '@/utils/validators'
import type { ChangePasswordPayload } from '@/types'

defineProps<{ loading: boolean }>()
const emit = defineEmits<{ (e: 'submit', payload: ChangePasswordPayload): void }>()

const form = reactive<ChangePasswordPayload>({ newPassword: '', confirmPassword: '' })
const errors = reactive({ newPassword: '', confirmPassword: '' })

const passwordRules = [
  { label: 'Al menos 8 caracteres', test: (v: string) => v.length >= 8 },
  { label: 'Una letra mayúscula', test: (v: string) => /[A-Z]/.test(v) },
  { label: 'Un número', test: (v: string) => /[0-9]/.test(v) },
]

function handleSubmit() {
  errors.newPassword     = validateNewPassword(form.newPassword) ?? ''
  errors.confirmPassword = validatePasswordMatch(form.newPassword, form.confirmPassword) ?? ''
  if (errors.newPassword || errors.confirmPassword) return
  emit('submit', { ...form })
}
</script>
