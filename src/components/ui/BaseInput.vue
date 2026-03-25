<template>
  <div class="flex flex-col gap-1.5">
    <div class="flex items-center justify-between">
      <label v-if="label" :for="inputId" class="text-sm font-medium text-slate-700">{{ label }}</label>
      <slot name="label-right" />
    </div>
    <div class="relative">
      <span v-if="$slots.icon" class="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none">
        <slot name="icon" />
      </span>
      <input
        :id="inputId"
        v-bind="$attrs"
        :type="inputType"
        :value="modelValue"
        :placeholder="placeholder"
        :disabled="disabled"
        :class="[
          'w-full rounded-lg border bg-white px-3 py-2.5 text-sm text-slate-800 transition-all duration-150 outline-none placeholder:text-slate-400',
          $slots.icon ? 'pl-9' : '',
          showPasswordToggle ? 'pr-10' : '',
          hasError
            ? 'border-red-400 focus:border-red-500 focus:ring-2 focus:ring-red-100'
            : 'border-slate-300 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100',
          disabled ? 'bg-slate-50 cursor-not-allowed opacity-60' : '',
        ]"
        @input="$emit('update:modelValue', ($event.target as HTMLInputElement).value)"
        @blur="$emit('blur')"
      />
      <button
        v-if="showPasswordToggle"
        type="button"
        class="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 transition-colors"
        @click="togglePasswordVisibility"
      >
        <svg v-if="!isPasswordVisible" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"/><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"/></svg>
        <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 4.411m0 0L21 21"/></svg>
      </button>
    </div>
    <p v-if="hasError" class="text-xs text-red-500 flex items-center gap-1">{{ errorMessage }}</p>
    <p v-else-if="hint" class="text-xs text-slate-500">{{ hint }}</p>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
defineOptions({ inheritAttrs: false })
const props = withDefaults(defineProps<{
  modelValue?: string; label?: string; placeholder?: string
  type?: string; errorMessage?: string; hint?: string; disabled?: boolean
}>(), { type: 'text', disabled: false })
defineEmits<{ (e: 'update:modelValue', value: string): void; (e: 'blur'): void }>()
const inputId = `input-${Math.random().toString(36).slice(2, 7)}`
const isPasswordVisible = ref(false)
const showPasswordToggle = computed(() => props.type === 'password')
const inputType = computed(() => props.type === 'password' && isPasswordVisible.value ? 'text' : props.type)
const hasError = computed(() => !!props.errorMessage)
function togglePasswordVisibility() { isPasswordVisible.value = !isPasswordVisible.value }
</script>
