package com.gnmedcare.backend.repository;

import com.gnmedcare.backend.entity.PurchaseBill;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.UUID;

@Repository
public interface PurchaseBillRepository extends JpaRepository<PurchaseBill, UUID> {
    List<PurchaseBill> findByPharmacyId(UUID pharmacyId);
}
