package com.gnmedcare.backend.config;

import com.gnmedcare.backend.entity.*;
import com.gnmedcare.backend.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Component
@RequiredArgsConstructor
@Slf4j
public class DatabaseSeeder implements CommandLineRunner {

    private final PharmacyRepository pharmacyRepository;
    private final BranchRepository branchRepository;
    private final UserRepository userRepository;
    private final MedicineRepository medicineRepository;
    private final InventoryRepository inventoryRepository;
    private final SalesBillRepository salesBillRepository;

    @Override
    public void run(String... args) throws Exception {
        if (pharmacyRepository.count() > 0) {
            log.info("Database already seeded.");
            return;
        }

        log.info("Seeding database with initial data...");

        // 1. Create Pharmacy
        Pharmacy pharmacy = Pharmacy.builder()
                .name("GN Medcare Main")
                .registrationNumber("REG-12345")
                .contactEmail("contact@gnmedcare.com")
                .contactPhone("1234567890")
                .build();
        pharmacy = pharmacyRepository.save(pharmacy);

        // 2. Create Branch
        Branch branch = Branch.builder()
                .pharmacy(pharmacy)
                .name("Downtown Branch")
                .address("123 Main St")
                .city("Metropolis")
                .pincode("10001")
                .contactPhone("9876543210")
                .build();
        branch = branchRepository.save(branch);

        // 3. Create User
        User user = User.builder()
                .pharmacy(pharmacy)
                .username("admin")
                .passwordHash("hashedpassword_mock") 
                .fullName("System Admin")
                .email("admin@gnmedcare.com")
                .role(User.Role.ADMIN)
                .isActive(true)
                .build();
        user = userRepository.save(user);

        // 4. Create Medicines
        Medicine paracetamol = Medicine.builder()
                .pharmacy(pharmacy)
                .name("Paracetamol 500mg")
                .manufacturer("PharmaCorp")
                .hsnCode("3004")
                .gstPercentage(new BigDecimal("12.00"))
                .build();
        
        Medicine amoxicillin = Medicine.builder()
                .pharmacy(pharmacy)
                .name("Amoxicillin 250mg")
                .manufacturer("HealthMakers")
                .hsnCode("3004")
                .gstPercentage(new BigDecimal("12.00"))
                .build();

        paracetamol = medicineRepository.save(paracetamol);
        amoxicillin = medicineRepository.save(amoxicillin);

        // 5. Create Inventory
        Inventory inv1 = Inventory.builder()
                .branch(branch)
                .medicine(paracetamol)
                .batchNumber("B-PARA-001")
                .expiryDate(LocalDate.now().plusYears(1))
                .stockQuantity(500)
                .mrp(new BigDecimal("50.00"))
                .purchasePrice(new BigDecimal("30.00"))
                .lowStockThreshold(50)
                .build();

        Inventory inv2 = Inventory.builder()
                .branch(branch)
                .medicine(amoxicillin)
                .batchNumber("B-AMOX-001")
                .expiryDate(LocalDate.now().plusYears(2))
                .stockQuantity(200)
                .mrp(new BigDecimal("120.00"))
                .purchasePrice(new BigDecimal("80.00"))
                .lowStockThreshold(20)
                .build();

        inventoryRepository.saveAll(List.of(inv1, inv2));

        // 6. Create Mock Sales
        SalesItem item1 = SalesItem.builder()
                .medicine(paracetamol)
                .inventory(inv1)
                .quantity(2)
                .unitPrice(inv1.getMrp())
                .gstAmount(inv1.getMrp().multiply(new BigDecimal("2")).multiply(new BigDecimal("0.12")))
                .totalAmount(inv1.getMrp().multiply(new BigDecimal("2")).multiply(new BigDecimal("1.12")))
                .build();

        SalesBill bill = SalesBill.builder()
                .pharmacy(pharmacy)
                .branch(branch)
                .billedBy(user)
                .customerName("John Doe")
                .customerPhone("9988776655")
                .totalAmount(item1.getTotalAmount())
                .taxAmount(item1.getGstAmount())
                .discountAmount(BigDecimal.ZERO)
                .netAmount(item1.getTotalAmount())
                .items(new ArrayList<>(List.of(item1)))
                .build();
        item1.setSalesBill(bill);
        
        salesBillRepository.save(bill);

        log.info("=========================================");
        log.info("       DATABASE SEEDING COMPLETED        ");
        log.info("=========================================");
        log.info("Pharmacy ID: {}", pharmacy.getId());
        log.info("Branch ID:   {}", branch.getId());
        log.info("User ID:     {}", user.getId());
        log.info("Mock Sale:   John Doe - {}", bill.getId());
        log.info("=========================================");
    }
}
