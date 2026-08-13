# Backend Guide — GNPharmacies v2

## Architecture
The backend is a Spring Boot 3 Java service providing RESTful web APIs for pharmacy management.

## Key Services & Controllers
- **`AuthController`**: Handlers for login and registration (`/api/auth/login`, `/api/auth/register`).
- **`SalesController`**: Bill creation and retrieval (`/api/sales`).
- **`PurchaseController`**: Purchase order processing (`/api/purchase`).
- **`InventoryController`**: Stock querying and inventory updates (`/api/inventory`).
- **`AIController`**: Document parsing endpoint for AI invoice extraction (`/api/ai/parse`).
