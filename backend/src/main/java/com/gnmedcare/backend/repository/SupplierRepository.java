package com.gnmedcare.backend.repository;

import com.gnmedcare.backend.entity.Supplier;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SupplierRepository extends JpaRepository<Supplier, UUID> {
    List<Supplier> findByPharmacyId(UUID pharmacyId);
    java.util.Optional<Supplier> findByNameIgnoreCaseAndPharmacyId(String name, UUID pharmacyId);
}
