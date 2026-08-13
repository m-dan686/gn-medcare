package com.gnmedcare.backend.service;

import com.gnmedcare.backend.entity.*;
import com.gnmedcare.backend.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class InventoryService {
    private final InventoryRepository inventoryRepository;

    @Transactional
    public void addStock(Branch branch, Medicine medicine, String batchNumber, java.time.LocalDate expiryDate, int quantity, BigDecimal purchasePrice, BigDecimal mrp) {
        Inventory inventory = inventoryRepository.findByBranchIdAndMedicineIdAndBatchNumber(branch.getId(), medicine.getId(), batchNumber)
                .orElse(Inventory.builder()
                        .branch(branch)
                        .medicine(medicine)
                        .batchNumber(batchNumber)
                        .expiryDate(expiryDate)
                        .stockQuantity(0)
                        .purchasePrice(purchasePrice)
                        .mrp(mrp)
                        .build());
        
        inventory.setStockQuantity(inventory.getStockQuantity() + quantity);
        inventoryRepository.save(inventory);
    }

    @Transactional
    public void deductStock(UUID inventoryId, int quantity) {
        Inventory inventory = inventoryRepository.findById(inventoryId)
                .orElseThrow(() -> new RuntimeException("Inventory not found"));
        
        if (inventory.getStockQuantity() < quantity) {
            throw new RuntimeException("Insufficient stock for " + inventory.getMedicine().getName());
        }
        
        inventory.setStockQuantity(inventory.getStockQuantity() - quantity);
        inventoryRepository.save(inventory);
    }
}
