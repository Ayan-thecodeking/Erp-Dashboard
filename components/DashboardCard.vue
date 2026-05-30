<template>
  <div class="group relative bg-white rounded-2xl border border-surface-200 shadow-card hover:shadow-card-lg hover:-translate-y-1 transition-all duration-200 overflow-hidden">
    <!-- Accent top bar -->
    <div class="h-1 w-full" :class="accentClass" />

    <div class="p-5">
      <!-- Header row -->
      <div class="flex items-start justify-between mb-4">
        <div class="w-11 h-11 rounded-xl flex items-center justify-center shadow-sm" :class="iconBgClass">
          <span class="text-xl" role="img" :aria-label="title">{{ icon }}</span>
        </div>
        <span class="badge" :class="badgeClass">{{ badgeLabel }}</span>
      </div>

      <!-- Count + Title -->
      <div class="mb-4">
        <p class="text-2xl font-bold text-surface-900 tabular-nums tracking-tight">
          {{ formatCount(count) }}
        </p>
        <p class="text-sm font-medium text-surface-500 mt-0.5">Records</p>
        <h3 class="text-base font-semibold text-surface-800 mt-2 leading-tight">{{ title }}</h3>
        <p class="text-xs text-surface-400 mt-0.5">{{ subtitle }}</p>
      </div>

      <!-- Actions -->
      <div class="flex items-center gap-2 pt-3 border-t border-surface-100">
        <NuxtLink
          :to="viewLink"
          class="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold
                 bg-surface-50 text-surface-700 border border-surface-200
                 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200
                 transition-all duration-150"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
            <path stroke-linecap="round" stroke-linejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.641 0-8.573-3.007-9.963-7.178z" />
            <path stroke-linecap="round" stroke-linejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
          </svg>
          View
        </NuxtLink>
        <button
          class="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold
                 bg-brand-600 text-white hover:bg-brand-700 active:bg-brand-800
                 shadow-brand hover:shadow-brand-lg transition-all duration-150"
          @click="$emit('add-new')"
        >
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
            <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
          </svg>
          Add New
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
const props = defineProps({
  title:       { type: String, required: true },
  subtitle:    { type: String, default: 'Module overview' },
  icon:        { type: String, default: '📄' },
  count:       { type: Number, default: 0 },
  viewLink:    { type: String, default: '/' },
  color:       { type: String, default: 'indigo' }, // indigo | blue | emerald | amber | rose | violet | cyan | orange
  badgeLabel:  { type: String, default: 'Active' },
})

defineEmits(['add-new'])

const colorMap = {
  indigo:  { accent: 'bg-brand-500',   iconBg: 'bg-brand-50',   badge: 'badge-purple' },
  blue:    { accent: 'bg-blue-500',    iconBg: 'bg-blue-50',    badge: 'badge-blue'   },
  emerald: { accent: 'bg-emerald-500', iconBg: 'bg-emerald-50', badge: 'badge-green'  },
  amber:   { accent: 'bg-amber-500',   iconBg: 'bg-amber-50',   badge: 'badge-yellow' },
  rose:    { accent: 'bg-rose-500',    iconBg: 'bg-rose-50',    badge: 'badge-red'    },
  violet:  { accent: 'bg-violet-500',  iconBg: 'bg-violet-50',  badge: 'badge-purple' },
  cyan:    { accent: 'bg-cyan-500',    iconBg: 'bg-cyan-50',    badge: 'badge-blue'   },
  orange:  { accent: 'bg-orange-500',  iconBg: 'bg-orange-50',  badge: 'badge-yellow' },
}

const c = computed(() => colorMap[props.color] || colorMap.indigo)
const accentClass  = computed(() => c.value.accent)
const iconBgClass  = computed(() => c.value.iconBg)
const badgeClass   = computed(() => c.value.badge)

const formatCount = (n) => new Intl.NumberFormat('en-IN').format(n)
</script>
