<template>
  <div class="animate-fade-in">
    <!-- Page Header -->
    <div class="mb-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
      <div>
        <div class="flex items-center gap-2 mb-1">
          <NuxtLink to="/" class="text-xs text-surface-400 hover:text-surface-600 transition-colors">Dashboard</NuxtLink>
          <svg class="w-3 h-3 text-surface-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
          <span class="text-xs text-surface-600 font-medium">Invoices</span>
        </div>
        <h1 class="text-2xl sm:text-3xl font-bold text-surface-900">Invoices</h1>
        <p class="text-surface-500 text-sm mt-1">
          {{ filteredInvoices.length }} of {{ store.totalInvoices }} records
          <span v-if="hasActiveFilters" class="text-brand-600 font-medium">— filtered</span>
        </p>
      </div>
      <div class="flex items-center gap-2 shrink-0">
        <button v-if="hasActiveFilters" class="btn-secondary text-xs gap-1.5" @click="clearFilters">
          <svg class="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
          Clear Filters
        </button>
        <button class="btn-primary gap-2" @click="openAdd">
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5"><path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" /></svg>
          Add Invoice
        </button>
      </div>
    </div>

    <!-- Stats Strip -->
    <div class="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
      <div v-for="stat in stats" :key="stat.label" class="bg-white rounded-xl border border-surface-200 shadow-card px-4 py-3">
        <p class="text-lg font-bold text-surface-900 tabular-nums">{{ stat.value }}</p>
        <p class="text-xs text-surface-400 mt-0.5">{{ stat.label }}</p>
      </div>
    </div>

    <!-- Table -->
    <InvoiceTable
      :rows="paginatedInvoices"
      :filters="filters"
      :loading="store.loading"
      :has-filters="hasActiveFilters"
      :start-index="(currentPage - 1) * perPage"
      @edit="openEdit"
      @delete="openDelete"
      @filter="handleFilter"
      @clear-filters="clearFilters"
    />

    <!-- Pagination -->
    <div v-if="!store.loading && filteredInvoices.length > 0"
         class="mt-5 flex flex-col sm:flex-row items-center justify-between gap-4">
      <p class="text-xs text-surface-400">
        Showing <span class="font-semibold text-surface-600">{{ pageStart }}–{{ pageEnd }}</span>
        of <span class="font-semibold text-surface-600">{{ filteredInvoices.length }}</span> results
      </p>
      <div class="flex items-center gap-1">
        <button
          class="p-2 rounded-xl text-surface-500 hover:bg-surface-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          :disabled="currentPage === 1"
          @click="goToPage(currentPage - 1)"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" /></svg>
        </button>

        <template v-for="page in pageNumbers" :key="page">
          <button
            v-if="page !== '...'"
            class="w-8 h-8 rounded-xl text-xs font-medium transition-colors"
            :class="page === currentPage
              ? 'bg-brand-600 text-white shadow-brand'
              : 'text-surface-600 hover:bg-surface-100'"
            @click="goToPage(page)"
          >{{ page }}</button>
          <span v-else class="w-8 text-center text-surface-400 text-xs">…</span>
        </template>

        <button
          class="p-2 rounded-xl text-surface-500 hover:bg-surface-100 disabled:opacity-30 disabled:cursor-not-allowed transition-colors"
          :disabled="currentPage === totalPages"
          @click="goToPage(currentPage + 1)"
        >
          <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2"><path stroke-linecap="round" stroke-linejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" /></svg>
        </button>
      </div>
    </div>

    <!-- Invoice Modal -->
    <InvoiceModal
      v-model="showModal"
      :invoice="selectedInvoice"
      @saved="onSaved"
    />

    <!-- Delete Confirm -->
    <ConfirmDialog
      v-model="showDelete"
      title="Delete Invoice?"
      :message="`Are you sure you want to delete invoice ${invoiceToDelete?.invoiceNo}? This cannot be undone.`"
      :loading="deleting"
      @confirm="confirmDelete"
    />

    <!-- Toast -->
    <ToastNotification />
  </div>
</template>

<script setup>
useHead({ title: 'Invoices — ERP Pro' })

const store  = useInvoicesStore()
const toast  = useToast()

const {
  filters, clearFilters, currentPage, perPage,
  filteredInvoices, paginatedInvoices, totalPages, pageNumbers, goToPage,
} = useInvoices()

onMounted(() => store.loadInvoices())

// Computed stats
const stats = computed(() => [
  { label: 'Total Invoices',    value: store.totalInvoices },
  { label: 'Export',            value: store.exportInvoices },
  { label: 'Domestic',          value: store.domesticInvoices },
  { label: 'Xero Imported',     value: store.xeroImportedCount },
])

const pageStart = computed(() => Math.min((currentPage.value - 1) * perPage.value + 1, filteredInvoices.value.length))
const pageEnd   = computed(() => Math.min(currentPage.value * perPage.value, filteredInvoices.value.length))

const hasActiveFilters = computed(() => Object.values(filters.value).some(v => v !== ''))

// Handle column filter events
const handleFilter = (key, value) => {
  filters.value[key] = value
  currentPage.value = 1
}

// Add / Edit
const showModal      = ref(false)
const selectedInvoice = ref(null)

const openAdd  = () => { selectedInvoice.value = null; showModal.value = true }
const openEdit = (inv) => { selectedInvoice.value = { ...inv }; showModal.value = true }

const onSaved = () => {
  toast.success(selectedInvoice.value?.id ? 'Invoice updated successfully!' : 'Invoice added successfully!')
}

// Delete
const showDelete      = ref(false)
const invoiceToDelete = ref(null)
const deleting        = ref(false)

const openDelete = (inv) => {
  invoiceToDelete.value = inv
  showDelete.value = true
}

const confirmDelete = async () => {
  deleting.value = true
  await new Promise(r => setTimeout(r, 600))
  store.deleteInvoice(invoiceToDelete.value.id)
  deleting.value = false
  showDelete.value = false
  toast.success(`Invoice ${invoiceToDelete.value.invoiceNo} deleted.`)
  invoiceToDelete.value = null
}
</script>
