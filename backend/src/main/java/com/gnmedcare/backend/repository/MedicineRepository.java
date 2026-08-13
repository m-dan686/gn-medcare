package com.gnmedcare.backend.repository;

import com.gnmedcare.backend.entity.Medicine;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface MedicineRepository extends JpaRepository<Medicine, UUID> {
    List<Medicine> findByPharmacyId(UUID pharmacyId);
    java.util.Optional<Medicine> findByNameIgnoreCaseAndPharmacyId(String name, UUID pharmacyId);
}
