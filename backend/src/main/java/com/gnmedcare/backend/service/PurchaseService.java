package com.gnmedcare.backend.service;

import com.gnmedcare.backend.dto.PurchaseBillRequest;
import com.gnmedcare.backend.entity.*;
import com.gnmedcare.backend.repository.*;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.*;

@Service
@RequiredArgsConstructor
@Slf4j
public class PurchaseService {
    private final PurchaseBillRepository purchaseBillRepository;
    private final InventoryService inventoryService;
    private final PharmacyRepository pharmacyRepository;
    private final BranchRepository branchRepository;
    private final MedicineRepository medicineRepository;
    private final SupplierRepository supplierRepository;

    @Transactional
    public PurchaseBill processPurchase(PurchaseBill bill) {
        PurchaseBill savedBill = purchaseBillRepository.save(bill);
        for (PurchaseItem item : bill.getItems()) {
            inventoryService.addStock(
                bill.getBranch(),
                item.getMedicine(),
                item.getBatchNumber(),
                item.getExpiryDate(),
                item.getQuantity(),
                item.getUnitPrice(),
                item.getUnitPrice().multiply(new BigDecimal("1.2"))
            );
        }
        return savedBill;
    }

    @Transactional
    public Map<String, Object> processSimplePurchase(PurchaseBillRequest request) {
        // Get default pharmacy and branch
        Pharmacy pharmacy = pharmacyRepository.findAll().stream().findFirst()
                .orElseThrow(() -> new RuntimeException("No pharmacy found. Please run seeder first."));
        Branch branch = branchRepository.findAll().stream().findFirst()
                .orElseThrow(() -> new RuntimeException("No branch found. Please run seeder first."));

        // Find or create supplier
        Supplier supplier = supplierRepository.findByNameIgnoreCaseAndPharmacyId(request.getSupplierName(), pharmacy.getId())
                .orElseGet(() -> {
                    Supplier s = Supplier.builder()
                            .pharmacy(pharmacy)
                            .name(request.getSupplierName() != null ? request.getSupplierName() : "Unknown Supplier")
                            .build();
                    return supplierRepository.save(s);
                });

        // Build bill entity
        PurchaseBill bill = PurchaseBill.builder()
                .pharmacy(pharmacy)
                .branch(branch)
                .supplier(supplier)
                .billNumber(request.getBillNumber())
                .invoiceNumber(request.getInvoiceNumber())
                .parcelNumber(request.getParcelNumber())
                .billDate(parseDate(request.getInvoiceDate()))
                .paymentStatus(request.getPaymentStatus() != null ? request.getPaymentStatus() : "Credit")
                .totalAmount(BigDecimal.ZERO)
                .invoiceAmount(BigDecimal.valueOf(request.getInvoiceAmount()))
                .taxAmount(BigDecimal.ZERO)
                .items(new ArrayList<>())
                .build();

        bill = purchaseBillRepository.save(bill);

        BigDecimal grandTotal = BigDecimal.ZERO;
        BigDecimal totalTax = BigDecimal.ZERO;

        for (PurchaseBillRequest.PurchaseItemRequest itemReq : request.getItems()) {
            // Find or create medicine
            Medicine medicine = findOrCreateMedicine(itemReq.getMedicineName(),
                    itemReq.getManufacturer(), pharmacy);

            BigDecimal unitPrice = BigDecimal.valueOf(itemReq.getUnitPrice());
            BigDecimal mrpPrice = BigDecimal.valueOf(itemReq.getMrp() > 0 ? itemReq.getMrp() : itemReq.getUnitPrice() * 1.2);
            BigDecimal gstAmt = unitPrice.multiply(BigDecimal.valueOf(itemReq.getQuantity()))
                    .multiply(BigDecimal.valueOf(itemReq.getGstPercent() / 100));
            BigDecimal total = BigDecimal.valueOf(itemReq.getTotalAmount() > 0
                    ? itemReq.getTotalAmount()
                    : itemReq.getUnitPrice() * itemReq.getQuantity());

            LocalDate expiryDate = parseDate(itemReq.getExpiryDate());
            String batchNumber = itemReq.getBatchNumber() != null ? itemReq.getBatchNumber() : "BATCH-001";

            PurchaseItem purchaseItem = PurchaseItem.builder()
                    .purchaseBill(bill)
                    .medicine(medicine)
                    .batchNumber(batchNumber)
                    .expiryDate(expiryDate)
                    .quantity(itemReq.getQuantity())
                    .unitPrice(unitPrice)
                    .gstAmount(gstAmt)
                    .totalAmount(total)
                    .build();

            bill.getItems().add(purchaseItem);
            grandTotal = grandTotal.add(total);
            totalTax = totalTax.add(gstAmt);

            // Add stock to inventory
            inventoryService.addStock(branch, medicine, batchNumber, expiryDate,
                    itemReq.getQuantity(), unitPrice, mrpPrice);
        }

        bill.setTotalAmount(grandTotal);
        bill.setTaxAmount(totalTax);
        bill = purchaseBillRepository.save(bill);
        log.info("Purchase bill saved with ID: {}", bill.getId());

        Map<String, Object> response = new HashMap<>();
        response.put("id", bill.getId().toString());
        response.put("billNumber", bill.getBillNumber());
        response.put("invoiceNumber", bill.getInvoiceNumber());
        response.put("parcelNumber", bill.getParcelNumber());
        response.put("supplierName", supplier.getName());
        response.put("totalAmount", bill.getTotalAmount());
        response.put("invoiceAmount", bill.getInvoiceAmount());
        response.put("paymentStatus", bill.getPaymentStatus());
        response.put("status", "Saved");
        return response;
    }

    private Medicine findOrCreateMedicine(String name, String manufacturer, Pharmacy pharmacy) {
        return medicineRepository.findByNameIgnoreCaseAndPharmacyId(name, pharmacy.getId())
                .orElseGet(() -> {
                    Medicine m = Medicine.builder()
                            .pharmacy(pharmacy)
                            .name(name != null ? name : "Unknown Medicine")
                            .manufacturer(manufacturer != null ? manufacturer : "Unknown")
                            .gstPercentage(new BigDecimal("12.00"))
                            .build();
                    return medicineRepository.save(m);
                });
    }

    private LocalDate parseDate(String dateStr) {
        if (dateStr == null || dateStr.isBlank()) return LocalDate.now();
        try {
            return LocalDate.parse(dateStr);
        } catch (Exception e) {
            return LocalDate.now();
        }
    }

    public List<PurchaseBill> getAllPurchases() {
        return purchaseBillRepository.findAll();
    }

    public Optional<PurchaseBill> getPurchaseById(UUID id) {
        return purchaseBillRepository.findById(id);
    }
}
