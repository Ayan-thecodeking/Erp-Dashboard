<template>
  <div class="bg-white rounded-2xl border border-surface-200 shadow-card overflow-hidden">
    <!-- Loading Skeleton -->
    <div v-if="loading" class="p-6">
      <div v-for="n in 8" :key="n" class="flex gap-4 mb-4">
        <div class="skeleton h-4 rounded flex-1" />
        <div class="skeleton h-4 rounded w-24" />
        <div class="skeleton h-4 rounded w-20" />
        <div class="skeleton h-4 rounded w-28" />
        <div class="skeleton h-4 rounded w-16" />
      </div>
    </div>

    <!-- Empty State -->
    <div v-else-if="!loading && rows.length === 0"
      class="flex flex-col items-center justify-center py-20 px-6 text-center">
      <div class="w-16 h-16 rounded-2xl bg-surface-100 flex items-center justify-center mb-4">
        <svg class="w-8 h-8 text-surface-300" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="1.5">
          <path stroke-linecap="round" stroke-linejoin="round"
            d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
        </svg>
      </div>
      <h3 class="text-base font-semibold text-surface-600 mb-1">No invoices found</h3>
      <p class="text-sm text-surface-400 max-w-xs">
        {{ hasFilters ? 'Try adjusting your filters.' : 'Add your first invoice to get started.' }}
      </p>
      <button v-if="hasFilters" class="btn-secondary mt-4 text-xs" @click="$emit('clear-filters')">
        Clear filters
      </button>
    </div>

    <!-- Table -->
    <div v-else class="overflow-x-auto scrollbar-thin">
      <table class="data-table w-full">
        <thead>
          <tr>
            <th class="w-10 sticky left-0 bg-surface-50 z-10">#</th>
            <!-- Column headers with filters -->
            <th v-for="col in columns" :key="col.key" :class="col.thClass">
              <div class="flex flex-col gap-1.5">
                <span>{{ col.label }}</span>
                <input v-if="col.filterable" :value="filters[col.key]" type="text" :placeholder="`Filter…`" class="w-full text-xs px-2 py-1 rounded-lg border border-surface-200 bg-white
                         focus:outline-none focus:ring-1 focus:ring-brand-400 focus:border-transparent
                         font-normal normal-case tracking-normal placeholder-surface-300"
                  @input="$emit('filter', col.key, $event.target.value)" />
                <select v-else-if="col.filterType === 'select'" :value="filters[col.key]" class="w-full text-xs px-2 py-1 rounded-lg border border-surface-200 bg-white
                         focus:outline-none focus:ring-1 focus:ring-brand-400
                         font-normal normal-case tracking-normal text-surface-600"
                  @change="$emit('filter', col.key, $event.target.value)">
                  <option value="">All</option>
                  <option v-for="opt in col.filterOptions" :key="opt.value" :value="opt.value">{{ opt.label }}</option>
                </select>
              </div>
            </th>
            <th class="sticky right-0 bg-surface-50 z-10 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="(row, idx) in rows" :key="row.id" class="group">
            <!-- Row number -->
            <td class="sticky left-0 bg-white group-hover:bg-surface-50 z-10 text-surface-400 text-xs font-mono w-10">
              {{ startIndex + idx + 1 }}
            </td>

            <td class="font-medium text-surface-800 max-w-[180px]">
              <span class="truncate block" :title="row.customerName">{{ row.customerName }}</span>
            </td>
            <td class="font-mono text-xs text-brand-700">{{ row.invoiceNo }}</td>
            <td>{{ formatDate(row.invoiceDate) }}</td>
            <td>
              <span class="badge" :class="row.invoiceType === 'Export' ? 'badge-blue' : 'badge-green'">
                {{ row.invoiceType }}
              </span>
            </td>
            <td class="text-right tabular-nums">{{ formatNum(row.totalPcs) }}</td>
            <td><span class="badge badge-gray font-mono">{{ row.currency }}</span></td>
            <td class="text-right tabular-nums">{{ formatNum(row.totalAmount) }}</td>
            <td class="text-right tabular-nums"
              :class="row.roundOff < 0 ? 'text-red-500' : row.roundOff > 0 ? 'text-emerald-600' : 'text-surface-400'">
              {{ row.roundOff > 0 ? '+' : '' }}{{ row.roundOff.toFixed(2) }}
            </td>
            <td class="text-right tabular-nums font-semibold text-surface-900">{{ formatNum(row.finalAmount) }}</td>
            <td class="text-right tabular-nums text-surface-500">{{ row.exRate }}</td>
            <td class="text-right tabular-nums text-surface-500">{{ formatNum(row.carriage) }}</td>
            <td class="text-surface-600">{{ row.executedBy }}</td>
            <td class="text-surface-600">{{ row.preparedBy }}</td>
            <td class="text-center">
              <span v-if="row.xeroImported" class="badge badge-green">
                <svg class="w-3 h-3 mr-1" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                </svg>
                Yes
              </span>
              <span v-else class="badge badge-gray">No</span>
            </td>

            <!-- Actions — sticky right -->
            <td class="sticky right-0 bg-white group-hover:bg-surface-50 z-10">
              <div class="flex items-center justify-center gap-1">
                <button
                  class="p-1.5 rounded-lg text-surface-400 hover:text-brand-600 hover:bg-brand-50 transition-colors"
                  title="Edit" @click="$emit('edit', row)">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M16.862 4.487l1.687-1.688a1.875 1.875 0 112.652 2.652L10.582 16.07a4.5 4.5 0 01-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 011.13-1.897l8.932-8.931zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0115.75 21H5.25A2.25 2.25 0 013 18.75V8.25A2.25 2.25 0 015.25 6H10" />
                  </svg>
                </button>
                <button class="p-1.5 rounded-lg text-surface-400 hover:text-red-600 hover:bg-red-50 transition-colors"
                  title="Delete" @click="$emit('delete', row)">
                  <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M14.74 9l-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 01-2.244 2.077H8.084a2.25 2.25 0 01-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 00-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 013.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 00-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 00-7.5 0" />
                  </svg>
                </button>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<script setup>
defineProps({
  rows: { type: Array, default: () => [] },
  filters: { type: Object, default: () => ({}) },
  loading: { type: Boolean, default: false },
  hasFilters: { type: Boolean, default: false },
  startIndex: { type: Number, default: 0 },
})
defineEmits(['edit', 'delete', 'filter', 'clear-filters'])

const columns = [
  { key: 'customerName', label: 'Customer Name', filterable: true, thClass: 'min-w-[150px]' },
  { key: 'invoiceNo', label: 'Invoice No', filterable: true, thClass: 'min-w-[110px]' },
  { key: 'invoiceDate', label: 'Invoice Date', filterable: true, thClass: 'min-w-[110px]' },
  { key: 'invoiceType', label: 'Type', filterType: 'select', filterOptions: [{ value: 'Export', label: 'Export' }, { value: 'Domestic', label: 'Domestic' }], filterable: false, thClass: 'min-w-[100px]' },
  { key: 'totalPcs', label: 'Total Pcs', filterable: false, thClass: 'min-w-[80px] text-right' },
  { key: 'currency', label: 'Currency', filterable: true, thClass: 'min-w-[80px]' },
  { key: 'totalAmount', label: 'Total Amt', filterable: false, thClass: 'min-w-[100px] text-right' },
  { key: 'roundOff', label: 'Round Off', filterable: false, thClass: 'min-w-[85px] text-right' },
  { key: 'finalAmount', label: 'Final Amt', filterable: false, thClass: 'min-w-[105px] text-right' },
  { key: 'exRate', label: 'Ex Rate', filterable: false, thClass: 'min-w-[70px] text-right' },
  { key: 'carriage', label: 'Carriage', filterable: false, thClass: 'min-w-[80px] text-right' },
  { key: 'executedBy', label: 'Executed By', filterable: true, thClass: 'min-w-[110px]' },
  { key: 'preparedBy', label: 'Prepared By', filterable: true, thClass: 'min-w-[110px]' },
  { key: 'xeroImported', label: 'Xero', filterType: 'select', filterOptions: [{ value: 'true', label: 'Yes' }, { value: 'false', label: 'No' }], filterable: false, thClass: 'min-w-[70px] text-center' },
]

const formatDate = (d) => {
  if (!d) return '—'
  return new Date(d).toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
}
const formatNum = (n) => new Intl.NumberFormat('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(n)
</script>
