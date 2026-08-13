# GNPharmacies v2 — Spring Boot Backend Service

This directory contains the RESTful backend web service for **GNPharmacies v2 (`GN-Medcare`)**, implemented in **Java 17** using **Spring Boot 3.2.2**, **Spring Security**, **Spring Data JPA**, and **JJWT**.

---

## 🚀 Getting Started

### Prerequisites
- JDK 17 or higher
- Apache Maven (wrapper `mvnw.cmd` included)

### Running Locally with H2 Database
```bash
.\mvnw.cmd spring-boot:run
```
The server will start on port `8081`. Access the H2 web console at:
[http://localhost:8081/h2-console](http://localhost:8081/h2-console)
- **JDBC URL**: `jdbc:h2:mem:testdb`
- **Username**: `sa`
- **Password**: `password`

### Running with PostgreSQL Profile
Set environment variable `SPRING_PROFILES_ACTIVE=dev` and configure database connection details in `.env` or system environment variables:
```bash
$env:SPRING_PROFILES_ACTIVE="dev"
.\mvnw.cmd spring-boot:run
```

---

## 🧪 Build & Testing

### Run Tests
```bash
.\mvnw.cmd clean test
```

### Build Runnable JAR Artifact
```bash
.\mvnw.cmd clean package -DskipTests
```
The packaged Spring Boot executable JAR will be located in `target/backend-0.0.1-SNAPSHOT.jar`.

---

## 📁 Package Architecture

```text
src/main/java/com/gnmedcare/backend/
├── BackendApplication.java    # Spring Boot entry point
├── config/                    # SecurityConfig, WebConfig, CorsFilter
├── controller/                # REST endpoints
│   ├── AIController.java
│   ├── AuthController.java
│   ├── InventoryController.java
│   ├── MedicineController.java
│   ├── PurchaseController.java
│   ├── SalesController.java
│   └── SupplierController.java
├── dto/                       # Request & Response payload DTOs
├── entity/                    # JPA Entities
│   ├── Branch.java
│   ├── Inventory.java
│   ├── Medicine.java
│   ├── Pharmacy.java
│   ├── PurchaseBill.java
│   ├── PurchaseItem.java
│   ├── SalesBill.java
│   ├── SalesItem.java
│   ├── Supplier.java
│   └── User.java
├── repository/                # Spring Data Repositories
├── security/                  # JwtAuthFilter, JwtUtils, UserDetailsServiceImpl
└── service/                   # Business logic implementations
```

---

## 🔑 Security & Environment

Create a `.env` file or export environment variables as described in `.env.example`:

- `PORT`: Server HTTP port (default: 8081)
- `SPRING_PROFILES_ACTIVE`: `h2` or `dev`
- `DB_HOST`, `DB_PORT`, `DB_NAME`, `DB_USER`, `DB_PASSWORD`: PostgreSQL configuration
- `JWT_SECRET`: 256-bit secret key for signing JWT tokens
