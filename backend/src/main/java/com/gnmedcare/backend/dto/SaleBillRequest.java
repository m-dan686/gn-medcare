package com.gnmedcare.backend.dto;

import lombok.Data;
import java.util.List;

@Data
public class SaleBillRequest {
    private String billNumber;
    private String customerName;
    private String customerPhone;
    private String paymentMode;
    private List<SaleItemRequest> items;

    @Data
    public static class SaleItemRequest {
        private String productName;
        private String batch;
        private String expiry;
        private int quantity;
        private int freeQuantity;
        private double rate;
        private double discountPercent;
        private double taxPercent;
        private double total;
    }
}
