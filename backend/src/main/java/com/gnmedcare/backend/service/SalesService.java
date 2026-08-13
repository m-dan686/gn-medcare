package com.gnmedcare.backend.service;

import com.gnmedcare.backend.dto.SaleBillRequest;
import com.gnmedcare.backend.entity.*;
import com.gnmedcare.backend.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Service
@RequiredArgsConstructor
@Slf4j
public class SalesService {
    private final SalesBillRepository salesBillRepository;
    private final InventoryService inventoryService;
    private final PharmacyRepository pharmacyRepository;
    private final BranchRepository branchRepository;
    private final MedicineRepository medicineRepository;
    private final InventoryRepository inventoryRepository;

    @Transactional
    public SalesBill processSales(SalesBill bill) {
        for (SalesItem item : bill.getItems()) {
            inventoryService.deductStock(item.getInventory().getId(), item.getQuantity());
        }
        BigDecimal total = bill.getItems().stream()
                .map(SalesItem::getTotalAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        bill.setTotalAmount(total);
        bill.setNetAmount(total.subtract(bill.getDiscountAmount() != null ? bill.getDiscountAmount() : BigDecimal.ZERO));
        return salesBillRepository.save(bill);
    }

    @Transactional
    public java.util.Map<String, Object> processSimpleSale(SaleBillRequest request) {
        // Get the default pharmacy and branch (seeded by DatabaseSeeder)
        Pharmacy pharmacy = pharmacyRepository.findAll().stream().findFirst()
                .orElseThrow(() -> new RuntimeException("No pharmacy found. Please run seeder first."));
        Branch branch = branchRepository.findAll().stream().findFirst()
                .orElseThrow(() -> new RuntimeException("No branch found. Please run seeder first."));

        // Build the SalesBill entity
        SalesBill bill = SalesBill.builder()
                .pharmacy(pharmacy)
                .branch(branch)
                .billNumber(request.getBillNumber())
                .customerName(request.getCustomerName())
                .customerPhone(request.getCustomerPhone())
                .totalAmount(BigDecimal.ZERO)
                .taxAmount(BigDecimal.ZERO)
                .discountAmount(BigDecimal.ZERO)
                .netAmount(BigDecimal.ZERO)
                .items(new ArrayList<>())
                .build();

        // Save to generate ID first
        bill = salesBillRepository.save(bill);

        BigDecimal grandTotal = BigDecimal.ZERO;
        BigDecimal totalTax = BigDecimal.ZERO;
        BigDecimal totalDiscount = BigDecimal.ZERO;

        // Process each item
        for (SaleBillRequest.SaleItemRequest itemReq : request.getItems()) {
            // Find or create medicine
            Medicine medicine = findOrCreateMedicine(itemReq.getProductName(), pharmacy);

            // Find inventory by medicine + batch
            Optional<Inventory> inventoryOpt = inventoryRepository
                    .findByBranchIdAndMedicineIdAndBatchNumber(branch.getId(), medicine.getId(), itemReq.getBatch());

            Inventory inventory;
            if (inventoryOpt.isPresent()) {
                inventory = inventoryOpt.get();
                // Deduct stock
                int currentStock = inventory.getStockQuantity();
                int toDeduct = itemReq.getQuantity();
                inventory.setStockQuantity(Math.max(0, currentStock - toDeduct));
                inventory = inventoryRepository.save(inventory);
            } else {
                // Create a new inventory entry if not found (first time selling this batch)
                inventory = Inventory.builder()
                        .branch(branch)
                        .medicine(medicine)
                        .batchNumber(itemReq.getBatch() != null ? itemReq.getBatch() : "UNKNOWN")
                        .expiryDate(parseDate(itemReq.getExpiry()))
                        .stockQuantity(0)
                        .mrp(BigDecimal.valueOf(itemReq.getRate()))
                        .purchasePrice(BigDecimal.valueOf(itemReq.getRate()))
                        .build();
                inventory = inventoryRepository.save(inventory);
            }

            BigDecimal itemTotal = BigDecimal.valueOf(itemReq.getTotal());
            BigDecimal itemTax = BigDecimal.valueOf(itemReq.getRate() * itemReq.getQuantity() * itemReq.getTaxPercent() / 100);
            BigDecimal itemDiscount = BigDecimal.valueOf(itemReq.getRate() * itemReq.getQuantity() * itemReq.getDiscountPercent() / 100);

            SalesItem salesItem = SalesItem.builder()
                    .salesBill(bill)
                    .inventory(inventory)
                    .medicine(medicine)
                    .quantity(itemReq.getQuantity())
                    .unitPrice(BigDecimal.valueOf(itemReq.getRate()))
                    .gstAmount(itemTax)
                    .totalAmount(itemTotal)
                    .build();

            bill.getItems().add(salesItem);
            grandTotal = grandTotal.add(itemTotal);
            totalTax = totalTax.add(itemTax);
            totalDiscount = totalDiscount.add(itemDiscount);
        }

        // Update totals
        bill.setTotalAmount(grandTotal.add(totalTax).subtract(totalDiscount));
        bill.setTaxAmount(totalTax);
        bill.setDiscountAmount(totalDiscount);
        bill.setNetAmount(grandTotal);

        bill = salesBillRepository.save(bill);
        log.info("Sales bill saved with ID: {}", bill.getId());

        // Return a simple map response for the frontend
        java.util.Map<String, Object> response = new java.util.HashMap<>();
        response.put("id", bill.getId().toString());
        response.put("billNumber", request.getBillNumber());
        response.put("customerName", bill.getCustomerName());
        response.put("customerPhone", bill.getCustomerPhone());
        response.put("totalAmount", bill.getTotalAmount());
        response.put("netAmount", bill.getNetAmount());
        response.put("billDate", bill.getBillDate() != null ? bill.getBillDate().toString() : LocalDate.now().toString());
        response.put("paymentMode", request.getPaymentMode());
        response.put("status", "Saved");
        return response;
    }

    private Medicine findOrCreateMedicine(String name, Pharmacy pharmacy) {
        return medicineRepository.findByNameIgnoreCaseAndPharmacyId(name, pharmacy.getId())
                .orElseGet(() -> {
                    Medicine m = Medicine.builder()
                            .pharmacy(pharmacy)
                            .name(name)
                            .manufacturer("Unknown")
                            .gstPercentage(new BigDecimal("12.00"))
                            .build();
                    return medicineRepository.save(m);
                });
    }

    private LocalDate parseDate(String dateStr) {
        if (dateStr == null || dateStr.isBlank()) return LocalDate.now().plusYears(1);
        try {
            return LocalDate.parse(dateStr);
        } catch (Exception e) {
            return LocalDate.now().plusYears(1);
        }
    }

    public List<SalesBill> getAllSales() {
        return salesBillRepository.findAll();
    }

    public Optional<SalesBill> getSaleById(UUID id) {
        return salesBillRepository.findById(id);
    }
}
