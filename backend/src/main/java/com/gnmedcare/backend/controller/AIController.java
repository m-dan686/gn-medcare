package com.gnmedcare.backend.controller;

import com.gnmedcare.backend.service.InvoiceExtractionService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;

@RestController
@RequestMapping("/api/v1/ai")
@RequiredArgsConstructor
public class AIController {

    private final InvoiceExtractionService extractionService;

    @PostMapping("/extract")
    public ResponseEntity<Map<String, Object>> extractInvoice(@RequestParam("file") MultipartFile file) {
        try {
            Map<String, Object> extractedData = extractionService.extractFromInvoice(file);
            return ResponseEntity.ok(extractedData);
        } catch (Exception e) {
            return ResponseEntity.internalServerError().build();
        }
    }
}
