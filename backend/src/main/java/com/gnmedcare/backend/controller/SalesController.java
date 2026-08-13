package com.gnmedcare.backend.controller;

import com.gnmedcare.backend.dto.SaleBillRequest;
import com.gnmedcare.backend.entity.SalesBill;
import com.gnmedcare.backend.service.SalesService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/sales")
@RequiredArgsConstructor
public class SalesController {
    private final SalesService salesService;

    // Legacy endpoint (complex entity-based)
    @PostMapping
    public SalesBill createSale(@RequestBody SalesBill bill) {
        return salesService.processSales(bill);
    }

    // New simple endpoint for React frontend
    @PostMapping("/simple")
    public ResponseEntity<Map<String, Object>> createSimpleSale(@RequestBody SaleBillRequest request) {
        Map<String, Object> savedBill = salesService.processSimpleSale(request);
        return ResponseEntity.ok(savedBill);
    }

    @GetMapping
    public List<SalesBill> getAllSales() {
        return salesService.getAllSales();
    }

    @GetMapping("/{id}")
    public ResponseEntity<SalesBill> getSaleById(@PathVariable UUID id) {
        return salesService.getSaleById(id)
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}
