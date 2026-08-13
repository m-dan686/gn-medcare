# Frontend Guide — GNPharmacies v2

## Architecture
The frontend is a single-page web application built with **React 19**, **Vite 7**, and **Zustand**.

## Key Modules
1. **Sales POS Terminal (`src/pages/sales/SalesBilling.jsx`)**:
   - Product barcode/text search with batch selection.
   - Hold bill panel for queue management.
   - Receipt printing & WhatsApp invoice sharing.
2. **Purchase Entry (`src/pages/purchase/PurchaseEntry.jsx`)**:
   - Manual bill creation and AI invoice image/PDF upload.
3. **Inventory Management (`src/pages/inventory/InventoryList.jsx`)**:
   - Stock level tracking, batch numbers, and expiry management.
4. **Reports & Analytics (`src/pages/reports/Reports.jsx`)**:
   - Sales summaries, product turnover, financial charts.
