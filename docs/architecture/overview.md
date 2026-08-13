# System Architecture Overview — GNPharmacies v2

## System Overview
GNPharmacies v2 (`GN-Medcare`) is structured as a decoupled multi-branch Pharmacy ERP system comprising a React SPA frontend and a Java Spring Boot backend service.

```text
Browser Client (React SPA) 
       │ 
       ▼ HTTP / REST + JWT
Spring Boot Backend (Port 8081)
       │
       ├── H2 In-Memory DB (Local Dev Profile)
       └── PostgreSQL DB (Dev/Prod Profile)
```

## Layers & Components

### 1. Identity & Security Layer
- **Authentication**: JWT token based authentication (`JJWT 0.11.5`).
- **Authorization**: Spring Security filter chain (`JwtAuthenticationFilter`) intercepting REST endpoints.
- **Passwords**: Encrypted using BCrypt password encoder.

### 2. Frontend Application Layer
- State management via Zustand stores (`authStore`, `salesStore`, `productStore`, `branchStore`).
- Responsive UI built with TailwindCSS, Lucide icons, and Recharts.
- Client-side routing using React Router 7.

### 3. Backend Service Layer
- REST Controllers exposing JSON APIs for Sales, Purchase, Inventory, Suppliers, Medicines, and AI document parsing.
- Spring Data JPA repositories interacting with relational database models (`Pharmacy`, `Branch`, `User`, `Medicine`, `Inventory`, `PurchaseBill`, `SalesBill`).

### 4. Multi-Tenant Roadmap
- **Current State**: Frontend includes UI selectors and state management for multi-branch and multi-tenant demonstration.
- **Planned Backend Evolution**: Implementing tenant ID metadata filtering across all database repositories and schema-level data isolation.
