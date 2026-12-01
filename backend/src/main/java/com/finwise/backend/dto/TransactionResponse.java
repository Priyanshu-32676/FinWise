package com.finwise.backend.dto;

import java.math.BigDecimal;
import java.time.LocalDate;

public record TransactionResponse(
        Long id,
        String merchant,
        BigDecimal amount,
        String category,
        String transactionType,
        LocalDate transactionDate,
        String description) {
}
