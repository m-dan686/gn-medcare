package com.gnmedcare.backend.controller;

import com.gnmedcare.backend.entity.Inventory;
import com.gnmedcare.backend.repository.InventoryRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/inventory")
@RequiredArgsConstructor
public class InventoryController {
    private final InventoryRepository inventoryRepository;

    @GetMapping
    public List<Inventory> getInventory(@RequestParam UUID branchId) {
        return inventoryRepository.findByBranchId(branchId);
    }
}
