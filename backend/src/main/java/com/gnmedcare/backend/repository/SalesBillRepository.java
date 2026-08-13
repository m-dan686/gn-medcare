package com.gnmedcare.backend.repository;

import com.gnmedcare.backend.entity.SalesBill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface SalesBillRepository extends JpaRepository<SalesBill, UUID> {
    List<SalesBill> findByPharmacyId(UUID pharmacyId);
}
