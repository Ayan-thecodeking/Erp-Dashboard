<template>
  <Teleport to="body">
    <Transition name="modal-backdrop">
      <div v-if="modelValue" class="fixed inset-0 z-50 flex items-center justify-center p-4"
        @mousedown.self="$emit('update:modelValue', false)">
        <!-- Backdrop -->
        <div class="absolute inset-0 bg-surface-900/50 backdrop-blur-sm" />

        <!-- Modal Panel -->
        <Transition name="modal-panel">
          <div v-if="modelValue"
            class="relative w-full max-w-2xl bg-white rounded-3xl shadow-card-xl overflow-hidden max-h-[90vh] flex flex-col">
            <!-- Header -->
            <div class="flex items-center justify-between px-6 py-5 border-b border-surface-100 shrink-0">
              <div class="flex items-center gap-3">
                <div class="w-9 h-9 rounded-xl bg-brand-50 flex items-center justify-center">
                  <svg class="w-5 h-5 text-brand-600" fill="none" viewBox="0 0 24 24" stroke="currentColor"
                    stroke-width="2">
                    <path stroke-linecap="round" stroke-linejoin="round"
                      d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <div>
                  <h2 class="text-base font-bold text-surface-900">{{ isEdit ? 'Edit Invoice' : 'New Invoice' }}</h2>
                  <p class="text-xs text-surface-400">{{ isEdit ? `Editing ${form.invoiceNo}` : 'Fill in the details
                    below' }}</p>
                </div>
              </div>
              <button
                class="p-2 rounded-xl text-surface-400 hover:text-surface-600 hover:bg-surface-100 transition-colors"
                @click="$emit('update:modelValue', false)">
                <svg class="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2">
                  <path stroke-linecap="round" stroke-linejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <!-- Body -->
            <div class="overflow-y-auto flex-1 px-6 py-5">
              <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <!-- Customer Name -->
                <div class="sm:col-span-2">
                  <label class="form-label">Customer Name <span class="text-red-500">*</span></label>
                  <input v-model="form.customerName" type="text" class="form-input"
                    :class="{ 'ring-2 ring-red-400 border-transparent': errors.customerName }"
                    placeholder="e.g. Apex Global Trading Ltd" />
                  <p v-if="errors.customerName" class="form-error"><svg class="w-3.5 h-3.5" fill="currentColor"
                      viewBox="0 0 20 20">
                      <path fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd" />
                    </svg>{{ errors.customerName }}</p>
                </div>

                <!-- Invoice No -->
                <div>
                  <label class="form-label">Invoice No <span class="text-red-500">*</span></label>
                  <input v-model="form.invoiceNo" type="text" class="form-input font-mono"
                    :class="{ 'ring-2 ring-red-400 border-transparent': errors.invoiceNo }"
                    placeholder="INV-2024-0001" />
                  <p v-if="errors.invoiceNo" class="form-error"><svg class="w-3.5 h-3.5" fill="currentColor"
                      viewBox="0 0 20 20">
                      <path fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd" />
                    </svg>{{ errors.invoiceNo }}</p>
                </div>

                <!-- Invoice Date -->
                <div>
                  <label class="form-label">Invoice Date <span class="text-red-500">*</span></label>
                  <input v-model="form.invoiceDate" type="date" class="form-input"
                    :class="{ 'ring-2 ring-red-400 border-transparent': errors.invoiceDate }" />
                  <p v-if="errors.invoiceDate" class="form-error"><svg class="w-3.5 h-3.5" fill="currentColor"
                      viewBox="0 0 20 20">
                      <path fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd" />
                    </svg>{{ errors.invoiceDate }}</p>
                </div>

                <!-- Invoice Type -->
                <div>
                  <label class="form-label">Invoice Type</label>
                  <select v-model="form.invoiceType" class="form-input">
                    <option value="Export">Export</option>
                    <option value="Domestic">Domestic</option>
                  </select>
                </div>

                <!-- Currency -->
                <div>
                  <label class="form-label">Currency <span class="text-red-500">*</span></label>
                  <select v-model="form.currency" class="form-input"
                    :class="{ 'ring-2 ring-red-400 border-transparent': errors.currency }">
                    <option value="">Select currency</option>
                    <option v-for="c in currencies" :key="c" :value="c">{{ c }}</option>
                  </select>
                  <p v-if="errors.currency" class="form-error"><svg class="w-3.5 h-3.5" fill="currentColor"
                      viewBox="0 0 20 20">
                      <path fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd" />
                    </svg>{{ errors.currency }}</p>
                </div>

                <!-- Total Pcs -->
                <div>
                  <label class="form-label">Total Pcs</label>
                  <input v-model.number="form.totalPcs" type="number" min="0" class="form-input" placeholder="0" />
                </div>

                <!-- Total Amount -->
                <div>
                  <label class="form-label">Total Amount</label>
                  <input v-model.number="form.totalAmount" type="number" step="0.01" min="0" class="form-input"
                    placeholder="0.00" @input="recalcFinal" />
                </div>

                <!-- Round Off -->
                <div>
                  <label class="form-label">Round Off</label>
                  <input v-model.number="form.roundOff" type="number" step="0.01" class="form-input" placeholder="0.00"
                    @input="recalcFinal" />
                </div>

                <!-- Final Amount -->
                <div>
                  <label class="form-label">Final Amount <span class="text-red-500">*</span></label>
                  <input v-model.number="form.finalAmount" type="number" step="0.01" min="0"
                    class="form-input font-semibold"
                    :class="{ 'ring-2 ring-red-400 border-transparent': errors.finalAmount }" placeholder="0.00" />
                  <p v-if="errors.finalAmount" class="form-error"><svg class="w-3.5 h-3.5" fill="currentColor"
                      viewBox="0 0 20 20">
                      <path fill-rule="evenodd"
                        d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z"
                        clip-rule="evenodd" />
                    </svg>{{ errors.finalAmount }}</p>
                </div>

                <!-- Ex Rate -->
                <div>
                  <label class="form-label">Ex Rate</label>
                  <input v-model.number="form.exRate" type="number" step="0.01" min="0" class="form-input"
                    placeholder="1.00" />
                </div>

                <!-- Carriage -->
                <div>
                  <label class="form-label">Carriage</label>
                  <input v-model.number="form.carriage" type="number" step="0.01" min="0" class="form-input"
                    placeholder="0.00" />
                </div>

                <!-- Executed By -->
                <div>
                  <label class="form-label">Executed By</label>
                  <input v-model="form.executedBy" type="text" class="form-input" placeholder="Name" />
                </div>

                <!-- Prepared By -->
                <div>
                  <label class="form-label">Prepared By</label>
                  <input v-model="form.preparedBy" type="text" class="form-input" placeholder="Name" />
                </div>

                <!-- Xero Imported -->
                <div
                  class="sm:col-span-2 flex items-center gap-3 bg-surface-50 rounded-xl px-4 py-3 border border-surface-200">
                  <input id="xero" v-model="form.xeroImported" type="checkbox"
                    class="w-4 h-4 rounded text-brand-600 border-surface-300 focus:ring-brand-500 cursor-pointer" />
                  <label for="xero" class="text-sm font-medium text-surface-700 cursor-pointer select-none">
                    Xero Imported
                    <span class="text-xs text-surface-400 font-normal ml-1">— Mark if this invoice has been synced to
                      Xero</span>
                  </label>
                </div>
              </div>
            </div>

            <!-- Footer -->
            <div
              class="px-6 py-4 border-t border-surface-100 shrink-0 flex items-center justify-between gap-3 bg-surface-50">
              <button class="btn-secondary" @click="$emit('update:modelValue', false)">Cancel</button>
              <div class="flex items-center gap-2">
                <Transition name="fade">
                  <span v-if="successMsg" class="flex items-center gap-1.5 text-xs font-medium text-emerald-600">
                    <svg class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                      <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                    {{ successMsg }}
                  </span>
                </Transition>
                <button class="btn-primary min-w-[120px]" :disabled="saving" @click="handleSubmit">
                  <svg v-if="saving" class="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                    <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                    <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                  </svg>
                  <svg v-else class="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2.5">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                  </svg>
                  {{ saving ? 'Saving...' : isEdit ? 'Update Invoice' : 'Save Invoice' }}
                </button>
              </div>
            </div>
          </div>
        </Transition>
      </div>
    </Transition>
  </Teleport>
</template>

<script setup>
const props = defineProps({
  modelValue: { type: Boolean, default: false },
  invoice: { type: Object, default: null },
})
const emit = defineEmits(['update:modelValue', 'saved'])

const store = useInvoicesStore()

const currencies = ['USD', 'EUR', 'GBP', 'INR', 'AED', 'SGD', 'AUD', 'CAD', 'JPY']

const blankForm = () => ({
  customerName: '', invoiceNo: '', invoiceDate: '', invoiceType: 'Export',
  totalPcs: 0, currency: '', totalAmount: 0, roundOff: 0, finalAmount: 0,
  exRate: 1, carriage: 0, executedBy: '', preparedBy: '', xeroImported: false,
})

const form = reactive(blankForm())
const errors = reactive({})
const saving = ref(false)
const successMsg = ref('')

const isEdit = computed(() => !!props.invoice?.id)

// Sync form when modal opens / invoice changes
watch(() => props.modelValue, (val) => {
  if (val) {
    Object.assign(form, props.invoice ? { ...props.invoice } : blankForm())
    Object.keys(errors).forEach(k => delete errors[k])
    successMsg.value = ''
  }
})

const recalcFinal = () => {
  form.finalAmount = +(form.totalAmount + form.roundOff).toFixed(2)
}

const validate = () => {
  Object.keys(errors).forEach(k => delete errors[k])
  if (!form.customerName.trim()) errors.customerName = 'Customer name is required'
  if (!form.invoiceNo.trim()) errors.invoiceNo = 'Invoice number is required'
  if (!form.invoiceDate) errors.invoiceDate = 'Invoice date is required'
  if (!form.currency) errors.currency = 'Currency is required'
  if (!form.finalAmount || form.finalAmount <= 0) errors.finalAmount = 'Final amount must be greater than 0'
  return Object.keys(errors).length === 0
}

const handleSubmit = async () => {
  if (!validate()) return
  saving.value = true
  await new Promise(r => setTimeout(r, 700))
  if (isEdit.value) {
    store.updateInvoice({ ...form })
  } else {
    store.addInvoice({ ...form })
  }
  saving.value = false
  successMsg.value = isEdit.value ? 'Invoice updated!' : 'Invoice saved!'
  emit('saved')
  setTimeout(() => {
    emit('update:modelValue', false)
    successMsg.value = ''
  }, 1200)
}
</script>

<style scoped>
.modal-backdrop-enter-active,
.modal-backdrop-leave-active {
  transition: opacity .25s ease;
}

.modal-backdrop-enter-from,
.modal-backdrop-leave-to {
  opacity: 0;
}

.modal-panel-enter-active {
  transition: all .3s cubic-bezier(.34, 1.56, .64, 1);
}

.modal-panel-leave-active {
  transition: all .2s ease;
}

.modal-panel-enter-from {
  opacity: 0;
  transform: scale(.93) translateY(16px);
}

.modal-panel-leave-to {
  opacity: 0;
  transform: scale(.96) translateY(8px);
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity .2s;
}

.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>
