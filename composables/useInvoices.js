// composables/useInvoices.js
import { computed, ref } from 'vue'

export const useInvoices = () => {
  const store = useInvoicesStore()

  // ── Pagination ──────────────────────────────────
  const currentPage = ref(1)
  const perPage = ref(10)

  // ── Column Filters ───────────────────────────────
  const filters = ref({
    customerName: '',
    invoiceNo: '',
    invoiceDate: '',
    invoiceType: '',
    currency: '',
    executedBy: '',
    preparedBy: '',
    xeroImported: '',
  })

  const clearFilters = () => {
    Object.keys(filters.value).forEach(k => (filters.value[k] = ''))
    currentPage.value = 1
  }

  // ── Computed: filtered list ─────────────────────
  const filteredInvoices = computed(() => {
    let list = store.invoices
    const f = filters.value

    if (f.customerName)
      list = list.filter(i => i.customerName.toLowerCase().includes(f.customerName.toLowerCase()))
    if (f.invoiceNo)
      list = list.filter(i => i.invoiceNo.toLowerCase().includes(f.invoiceNo.toLowerCase()))
    if (f.invoiceDate)
      list = list.filter(i => i.invoiceDate.includes(f.invoiceDate))
    if (f.invoiceType)
      list = list.filter(i => i.invoiceType.toLowerCase().includes(f.invoiceType.toLowerCase()))
    if (f.currency)
      list = list.filter(i => i.currency.toLowerCase().includes(f.currency.toLowerCase()))
    if (f.executedBy)
      list = list.filter(i => i.executedBy.toLowerCase().includes(f.executedBy.toLowerCase()))
    if (f.preparedBy)
      list = list.filter(i => i.preparedBy.toLowerCase().includes(f.preparedBy.toLowerCase()))
    if (f.xeroImported !== '')
      list = list.filter(i => String(i.xeroImported) === f.xeroImported)

    return list
  })

  // ── Computed: paginated list ────────────────────
  const totalPages = computed(() => Math.max(1, Math.ceil(filteredInvoices.value.length / perPage.value)))

  const paginatedInvoices = computed(() => {
    const start = (currentPage.value - 1) * perPage.value
    return filteredInvoices.value.slice(start, start + perPage.value)
  })

  const pageNumbers = computed(() => {
    const pages = []
    const total = totalPages.value
    const cur = currentPage.value
    if (total <= 7) {
      for (let i = 1; i <= total; i++) pages.push(i)
    } else {
      pages.push(1)
      if (cur > 3) pages.push('...')
      for (let i = Math.max(2, cur - 1); i <= Math.min(total - 1, cur + 1); i++) pages.push(i)
      if (cur < total - 2) pages.push('...')
      pages.push(total)
    }
    return pages
  })

  const goToPage = (page) => {
    if (page >= 1 && page <= totalPages.value) currentPage.value = page
  }

  // ── Formatting helpers ──────────────────────────
  const formatCurrency = (amount, currency = 'USD') => {
    try {
      return new Intl.NumberFormat('en-US', {
        style: 'currency', currency,
        minimumFractionDigits: 2, maximumFractionDigits: 2,
      }).format(amount)
    } catch {
      return `${currency} ${amount.toFixed(2)}`
    }
  }

  const formatDate = (dateStr) => {
    if (!dateStr) return '—'
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: '2-digit', month: 'short', year: 'numeric',
    })
  }

  const formatNumber = (n) => new Intl.NumberFormat('en-IN').format(n)

  return {
    store,
    filters,
    clearFilters,
    currentPage,
    perPage,
    filteredInvoices,
    paginatedInvoices,
    totalPages,
    pageNumbers,
    goToPage,
    formatCurrency,
    formatDate,
    formatNumber,
  }
}
