package com.gnmedcare.backend.repository;

import com.gnmedcare.backend.entity.Inventory;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface InventoryRepository extends JpaRepository<Inventory, UUID> {
    List<Inventory> findByBranchId(UUID branchId);
    Optional<Inventory> findByBranchIdAndMedicineIdAndBatchNumber(UUID branchId, UUID medicineId, String batchNumber);
}
