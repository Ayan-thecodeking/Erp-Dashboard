# ERP Pro — Dashboard & Invoice Management

A production-quality ERP-style frontend dashboard built with Nuxt 3, Vue 3 Composition API, Pinia, and Tailwind CSS.

## Tech Stack

- **Nuxt 3** — latest
- **Vue 3** — Composition API + `<script setup>` only
- **Pinia** — state management
- **Tailwind CSS** — utility-first styling
- **No backend** — JSON-based frontend data

## Quick Start

```bash
# 1. Install dependencies
npm install

# 2. Start dev server
npm run dev

# 3. Open browser
# http://localhost:3000
```

## Build for Production

```bash
npm run build
npm run preview
```

## Project Structure

```
erp-dashboard/
├── app.vue                         # Root entry
├── nuxt.config.ts                  # Nuxt config
├── tailwind.config.js              # Design tokens
├── assets/css/main.css             # Global design system
├── layouts/
│   └── default.vue                 # App shell (navbar + footer)
├── pages/
│   ├── index.vue                   # Dashboard with 9 module cards
│   └── invoices/
│       └── index.vue               # Invoice listing + CRUD
├── components/
│   ├── AppNavbar.vue               # Sticky top navbar
│   ├── DashboardCard.vue           # Reusable module card
│   ├── InvoiceTable.vue            # Table with column filters
│   ├── InvoiceModal.vue            # Add/Edit modal with validation
│   ├── ConfirmDialog.vue           # Delete confirmation
│   └── ToastNotification.vue       # Toast stack
├── composables/
│   ├── useInvoices.js              # Filtering, pagination, formatters
│   └── useToast.js                 # Global toast notifications
├── stores/
│   └── invoices.js                 # Pinia store (CRUD + getters)
└── data/
    └── invoices.json               # 15 realistic invoice records
```

## Features

### Dashboard
- KPI summary strip (total invoices, revenue, xero, export)
- 9 ERP module cards with icons, record counts, view + add buttons
- Responsive grid (1/2/3/4 columns)
- Live date display

### Invoice Management
- Full data table with 14 columns
- Per-column text/select filters (reactive)
- Pagination (10 per page) with smart page numbers
- Add new invoice with modal form
- Edit existing invoice
- Delete with confirmation dialog
- Loading skeleton state
- Empty state with filter clear
- Toast notifications for all actions

### Design System
- DM Sans + DM Mono fonts
- Brand (indigo) + Surface (slate) color palette
- Reusable `.btn-*`, `.card`, `.badge-*`, `.form-input`, `.data-table`, `.skeleton` classes
- Smooth page transitions
- Mobile-first responsive layout
