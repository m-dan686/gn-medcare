package com.gnmedcare.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class PurchaseBillRequest {
    private String billNumber;
    private String invoiceNumber;
    private String parcelNumber;
    private String supplierName;
    private String invoiceDate;
    private String paymentStatus;
    private double invoiceAmount;
    private List<PurchaseItemRequest> items;

    @Data
    public static class PurchaseItemRequest {
        private String medicineName;
        private String manufacturer;
        private String batchNumber;
        private String expiryDate;
        private int quantity;
        private double unitPrice;
        private double saleRate;
        private double mrp;
        private double gstPercent;
        private double discountPercent;
        private double totalAmount;
    }
}
