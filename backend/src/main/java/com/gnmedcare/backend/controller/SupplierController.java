package com.gnmedcare.backend.controller;

import com.gnmedcare.backend.entity.Supplier;
import com.gnmedcare.backend.repository.SupplierRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/suppliers")
@RequiredArgsConstructor
public class SupplierController {
    private final SupplierRepository supplierRepository;

    @GetMapping
    public List<Supplier> getSuppliers(@RequestParam UUID pharmacyId) {
        return supplierRepository.findByPharmacyId(pharmacyId);
    }

    @PostMapping
    public Supplier createSupplier(@RequestBody Supplier supplier) {
        return supplierRepository.save(supplier);
    }
}
