# Deployment Guide — GNPharmacies v2

## Local Development Deployment
1. Start backend service:
   ```bash
   cd backend
   .\mvnw.cmd spring-boot:run
   ```
2. Start frontend application:
   ```bash
   cd frontend
   npm run dev
   ```

## Production Deployment Workflow
1. Build frontend distribution:
   ```bash
   cd frontend
   npm run build
   ```
2. Package backend executable JAR:
   ```bash
   cd backend
   .\mvnw.cmd clean package -DskipTests
   ```
3. Run packaged Spring Boot JAR:
   ```bash
   java -jar backend/target/backend-0.0.1-SNAPSHOT.jar --spring.profiles.active=dev
   ```
