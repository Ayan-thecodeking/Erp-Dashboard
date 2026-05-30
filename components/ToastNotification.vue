<template>
  <Teleport to="body">
    <div class="fixed bottom-6 right-6 z-[100] flex flex-col gap-2 pointer-events-none">
      <TransitionGroup name="toast">
        <div
          v-for="toast in toasts"
          :key="toast.id"
          class="pointer-events-auto flex items-center gap-3 px-4 py-3 rounded-2xl shadow-card-xl
                 border text-sm font-medium min-w-[260px] max-w-sm"
          :class="toastClass(toast.type)"
        >
          <div class="w-8 h-8 rounded-xl flex items-center justify-center shrink-0" :class="iconBgClass(toast.type)">
            <!-- Success -->
            <svg v-if="toast.type === 'success'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" /></svg>
            <!-- Error -->
            <svg v-else-if="toast.type === 'error'" class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            <!-- Info -->
            <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M11.25 11.25l.041-.02a.75.75 0 011.063.852l-.708 2.836a.75.75 0 001.063.853l.041-.021M21 12a9 9 0 11-18 0 9 9 0 0118 0zm-9-3.75h.008v.008H12V8.25z" /></svg>
          </div>
          <span class="flex-1">{{ toast.message }}</span>
          <button class="ml-1 opacity-60 hover:opacity-100 transition-opacity" @click="remove(toast.id)">
            <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<script setup>
const { toasts, remove } = useToast()

const toastClass = (type) => ({
  success: 'bg-white border-emerald-200 text-emerald-800',
  error:   'bg-white border-red-200   text-red-800',
  info:    'bg-white border-blue-200  text-blue-800',
}[type] || 'bg-white border-surface-200 text-surface-800')

const iconBgClass = (type) => ({
  success: 'bg-emerald-100 text-emerald-600',
  error:   'bg-red-100    text-red-600',
  info:    'bg-blue-100   text-blue-600',
}[type] || 'bg-surface-100 text-surface-600')
</script>

<style scoped>
.toast-enter-active { transition: all .3s cubic-bezier(.34,1.56,.64,1); }
.toast-leave-active { transition: all .2s ease; }
.toast-enter-from   { opacity: 0; transform: translateX(100%) scale(.8); }
.toast-leave-to     { opacity: 0; transform: translateX(60%) scale(.9); }
.toast-move         { transition: transform .3s ease; }
</style>
