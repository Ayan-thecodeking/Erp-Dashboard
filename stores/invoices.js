import { defineStore } from 'pinia'

export const useInvoicesStore = defineStore('invoices', {
  state: () => ({
    invoices: [],
    loading: false,
  }),

  getters: {
    totalInvoices: (state) => state.invoices.length,
    exportInvoices: (state) => state.invoices.filter(i => i.invoiceType === 'Export').length,
    domesticInvoices: (state) => state.invoices.filter(i => i.invoiceType === 'Domestic').length,
    totalAmount: (state) => state.invoices.reduce((sum, i) => sum + i.finalAmount, 0),
    xeroImportedCount: (state) => state.invoices.filter(i => i.xeroImported).length,
  },

  actions: {
    async loadInvoices() {
      if (this.invoices.length > 0) return
      this.loading = true
      try {
        // Simulate async fetch from JSON
        await new Promise(r => setTimeout(r, 600))
        const data = await import('~/data/invoices.json')
        this.invoices = data.default.map(inv => ({ ...inv }))
      } finally {
        this.loading = false
      }
    },

    addInvoice(invoice) {
      const newInvoice = {
        ...invoice,
        id: `INV-${String(Date.now()).slice(-6)}`,
      }
      this.invoices.unshift(newInvoice)
      return newInvoice
    },

    updateInvoice(updated) {
      const idx = this.invoices.findIndex(i => i.id === updated.id)
      if (idx !== -1) this.invoices[idx] = { ...this.invoices[idx], ...updated }
    },

    deleteInvoice(id) {
      this.invoices = this.invoices.filter(i => i.id !== id)
    },
  },
})
