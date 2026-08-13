package com.gnmedcare.backend.controller;

import com.gnmedcare.backend.entity.Medicine;
import com.gnmedcare.backend.repository.MedicineRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequestMapping("/api/v1/medicines")
@RequiredArgsConstructor
public class MedicineController {
    private final MedicineRepository medicineRepository;

    @GetMapping
    public List<Medicine> getAllMedicines(@RequestParam UUID pharmacyId) {
        return medicineRepository.findByPharmacyId(pharmacyId);
    }

    @PostMapping
    public Medicine createMedicine(@RequestBody Medicine medicine) {
        return medicineRepository.save(medicine);
    }
}
