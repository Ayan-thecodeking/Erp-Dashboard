<template>
  <Teleport to="body">
    <Transition name="modal-backdrop">
      <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center p-4">
        <div class="absolute inset-0 bg-surface-900/50 backdrop-blur-sm" @click="$emit('update:modelValue', false)" />
        <Transition name="modal-panel">
          <div v-if="modelValue" class="relative w-full max-w-sm bg-white rounded-2xl shadow-card-xl overflow-hidden">
            <div class="p-6">
              <!-- Icon -->
              <div class="w-12 h-12 rounded-2xl bg-red-50 flex items-center justify-center mx-auto mb-4">
                <svg class="w-6 h-6 text-red-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z" />
                </svg>
              </div>
              <h3 class="text-base font-bold text-surface-900 text-center mb-1">{{ title }}</h3>
              <p class="text-sm text-surface-500 text-center">{{ message }}</p>
            </div>
            <div class="px-6 pb-6 flex gap-3">
              <button class="btn-secondary flex-1" @click="$emit('update:modelValue', false)">Cancel</button>
              <button class="btn-danger flex-1" :disabled="loading" @click="$emit('confirm')">
                <svg v-if="loading" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"/>
                  <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/>
                </svg>
                {{ loading ? 'Deleting...' : 'Delete' }}
              </button>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
defineProps({
  modelValue: { type: Boolean, default: false },
  title:      { type: String, default: 'Confirm Delete' },
  message:    { type: String, default: 'This action cannot be undone.' },
  loading:    { type: Boolean, default: false },
})
defineEmits(['update:modelValue', 'confirm'])
</script>

<style scoped>
.modal-backdrop-enter-active, .modal-backdrop-leave-active { transition: opacity .2s ease; }
.modal-backdrop-enter-from,   .modal-backdrop-leave-to    { opacity: 0; }
.modal-panel-enter-active { transition: all .25s cubic-bezier(.34,1.56,.64,1); }
.modal-panel-leave-active { transition: all .15s ease; }
.modal-panel-enter-from   { opacity: 0; transform: scale(.9); }
.modal-panel-leave-to     { opacity: 0; transform: scale(.95); }
</style>
