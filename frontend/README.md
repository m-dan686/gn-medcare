# GNPharmacies v2 — Web Frontend

This directory contains the user interface for **GNPharmacies v2 (`GN-Medcare`)**, built with **React 19**, **Vite 7**, **TailwindCSS**, and **Zustand**.

---

## 🚀 Getting Started

### Installation
```bash
npm install
```

### Development Server
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

### Production Build
```bash
npm run build
```
Generates production-optimized bundle files inside the `dist/` directory.

### Preview Production Build
```bash
npm run preview
```

---

## 📁 Feature & Code Structure

```text
src/
├── assets/          # Logos, branch images, static resources
├── components/      # Reusable UI elements
│   ├── billing/     # Product search, barcode scanner, hold bill, invoice preview
│   ├── customer/    # Delivery badges & customer dialogs
│   ├── dashboard/   # Revenue charts, metrics cards, smart features
│   ├── layout/      # Navbar, sidebar, branch selector, layout shells
│   ├── purchase/    # Manual purchase entry, AI purchase upload & preview
│   ├── tables/      # Dynamic data tables
│   └── ui/          # Buttons, inputs, modals
├── data/            # Demo data fixtures
├── pages/           # Application views
│   ├── accounts/    # Financial accounts & ledgers
│   ├── admin/       # Admin console & system monitoring
│   ├── ai/          # AI receipt processing & analysis
│   ├── auth/        # Login page
│   ├── customers/   # Customer registry
│   ├── dashboard/   # Main dashboard overview
│   ├── delivery/    # Order delivery tracking
│   ├── inventory/   # Stock list & batch management
│   ├── master/      # Master data management
│   ├── products/    # Product catalog
│   ├── purchase/    # Purchase bill entry & history
│   ├── reports/     # Sales & inventory reports
│   └── sales/       # POS sales terminal & bill view
├── routes/          # AppRoutes navigation definition
├── services/        # Axios API instance (`api.js`) & mock service data
├── store/           # Zustand state managers (auth, branch, sales, products)
└── utils/           # Math calculations, invoice formatting, payment helpers
```

---

## ⚙️ Configuration & Environment

Create a `.env` file in the `frontend/` directory based on `.env.example`:

```env
VITE_API_BASE_URL=http://localhost:8081/api
VITE_APP_NAME=GNPharmacies v2
VITE_ENVIRONMENT=development
```
