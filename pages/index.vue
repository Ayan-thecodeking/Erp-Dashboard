<template>
  <div class="animate-fade-in">
    <!-- Page Header -->
    <div class="mb-8 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <div class="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
          <span class="text-xs font-semibold text-emerald-600 uppercase tracking-widest">Live</span>
        </div>
        <h1 class="text-2xl sm:text-3xl font-bold text-surface-900">Dashboard</h1>
        <p class="text-surface-500 text-sm mt-1">Welcome back, Admin. Here's your business at a glance.</p>
      </div>
      <div class="flex items-center gap-2 text-xs text-surface-400 bg-white border border-surface-200 rounded-xl px-3 py-2 shadow-card">
        <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.8">
          <path stroke-linecap="round" stroke-linejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 11.25v7.5" />
        </svg>
        {{ today }}
      </div>
    </div>

    <!-- KPI Summary Strip -->
    <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      <div v-for="kpi in kpis" :key="kpi.label"
           class="bg-white rounded-2xl border border-surface-200 shadow-card px-5 py-4 flex items-center gap-3">
        <div class="w-10 h-10 rounded-xl flex items-center justify-center shrink-0" :class="kpi.iconBg">
          <span class="text-lg">{{ kpi.icon }}</span>
        </div>
        <div>
          <p class="text-xl font-bold text-surface-900 tabular-nums leading-tight">{{ kpi.value }}</p>
          <p class="text-xs text-surface-500 mt-0.5">{{ kpi.label }}</p>
        </div>
      </div>
    </div>

    <!-- Module Cards Grid -->
    <div class="mb-4 flex items-center justify-between">
      <h2 class="text-base font-semibold text-surface-700">Modules</h2>
      <span class="text-xs text-surface-400">{{ modules.length }} modules</span>
    </div>

    <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
      <DashboardCard
        v-for="mod in modules"
        :key="mod.title"
        v-bind="mod"
        @add-new="handleAddNew(mod)"
      />
    </div>
  </div>
</template>

<script setup>
useHead({ title: 'Dashboard — ERP Pro' })

const store = useInvoicesStore()
onMounted(() => store.loadInvoices())

const today = computed(() =>
  new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })
)

const kpis = computed(() => [
  { label: 'Total Invoices',    value: store.totalInvoices,                           icon: '🧾', iconBg: 'bg-brand-50'   },
  { label: 'Total Revenue',     value: `₹${(store.totalAmount/100000).toFixed(1)}L`,  icon: '💰', iconBg: 'bg-emerald-50' },
  { label: 'Xero Imported',     value: store.xeroImportedCount,                       icon: '✅', iconBg: 'bg-blue-50'    },
  { label: 'Export Invoices',   value: store.exportInvoices,                          icon: '🌐', iconBg: 'bg-amber-50'   },
])

const modules = [
  { title: 'Invoices',                subtitle: 'Billing & invoice records',       icon: '🧾', count: 15234,  viewLink: '/invoices', color: 'indigo',  badgeLabel: 'Active'   },
  { title: 'Sales Orders',            subtitle: 'Outbound order management',       icon: '📦', count: 8741,   viewLink: '/',         color: 'blue',    badgeLabel: 'Active'   },
  { title: 'Purchase Orders',         subtitle: 'Inbound procurement orders',      icon: '🛒', count: 6320,   viewLink: '/',         color: 'emerald', badgeLabel: 'Active'   },
  { title: 'Order Sheet',             subtitle: 'Order processing & tracking',     icon: '📋', count: 4198,   viewLink: '/',         color: 'amber',   badgeLabel: 'Active'   },
  { title: 'Item Stock',              subtitle: 'Inventory & stock levels',        icon: '🏭', count: 12570,  viewLink: '/',         color: 'violet',  badgeLabel: 'In Stock' },
  { title: 'Pending Purchase Orders', subtitle: 'Awaiting supplier confirmation',  icon: '⏳', count: 342,    viewLink: '/',         color: 'orange',  badgeLabel: 'Pending'  },
  { title: 'Pending Sales Orders',    subtitle: 'Awaiting fulfillment',            icon: '🔄', count: 215,    viewLink: '/',         color: 'cyan',    badgeLabel: 'Pending'  },
  { title: 'Approvals',               subtitle: 'Pending approval workflows',      icon: '✍️', count: 89,     viewLink: '/',         color: 'rose',    badgeLabel: 'Review'   },
  { title: 'Approve Returns',         subtitle: 'Return & refund management',      icon: '↩️', count: 47,     viewLink: '/',         color: 'amber',   badgeLabel: 'Review'   },
]

const router = useRouter()
const handleAddNew = (mod) => {
  if (mod.title === 'Invoices') router.push('/invoices')
}
</script>
