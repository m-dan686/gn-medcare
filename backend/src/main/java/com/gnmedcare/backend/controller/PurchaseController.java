package com.gnmedcare.backend.controller;

import com.gnmedcare.backend.dto.PurchaseBillRequest;
import com.gnmedcare.backend.entity.PurchaseBill;
import com.gnmedcare.backend.service.PurchaseService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/purchases")
@RequiredArgsConstructor
public class PurchaseController {
    private final PurchaseService purchaseService;

    // Legacy endpoint (complex entity-based)
    @PostMapping
    public PurchaseBill createPurchase(@RequestBody PurchaseBill bill) {
        return purchaseService.processPurchase(bill);
    }

    // New simple endpoint for React frontend
    @PostMapping("/simple")
    public ResponseEntity<Map<String, Object>> createSimplePurchase(@RequestBody PurchaseBillRequest request) {
        Map<String, Object> savedBill = purchaseService.processSimplePurchase(request);
        return ResponseEntity.ok(savedBill);
    }

    @GetMapping
    public List<PurchaseBill> getAllPurchases() {
        return purchaseService.getAllPurchases();
    }

    @GetMapping("/{id}")
    public ResponseEntity<PurchaseBill> getPurchaseById(@PathVariable UUID id) {
        return purchaseService.getPurchaseById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
