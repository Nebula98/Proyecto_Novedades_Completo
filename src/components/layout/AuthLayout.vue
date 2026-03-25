<template>
  <div class="min-h-screen bg-gradient-to-br from-slate-50 via-indigo-50/30 to-slate-100 flex flex-col items-center justify-center px-4 py-10">
    <div class="flex items-center gap-2.5 mb-8">
      <div class="w-8 h-8 rounded-lg bg-indigo-600 flex items-center justify-center shadow-md">
        <svg viewBox="0 0 24 24" fill="white" width="16" height="16"><path d="M12 3L1 9l11 6 9-4.91V17h2V9L12 3zM5 13.18v4L12 21l7-3.82v-4L12 17l-7-3.82z"/></svg>
      </div>
      <span class="font-bold text-[17px] text-slate-800 tracking-tight">AcademiaFlow</span>
    </div>
    <div class="w-full max-w-md">
      <div class="bg-white/80 backdrop-blur-md rounded-2xl shadow-xl shadow-indigo-100/60 border border-white/70 px-10 py-10 mb-4">
        <h1 class="text-xl font-bold text-slate-800 tracking-tight mb-1">{{ title }}</h1>
        <p v-if="subtitle" class="text-sm text-slate-500 mb-6 leading-relaxed">{{ subtitle }}</p>
        <slot />
      </div>
      <div class="text-center">
        <slot name="footer-extra" />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
defineProps<{ title: string; subtitle?: string }>()
</script>
