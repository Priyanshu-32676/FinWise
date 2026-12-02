package com.finwise.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Positive;

import java.math.BigDecimal;
import java.time.LocalDate;

public class BudgetRequest {

    @NotBlank(message = "Category cannot be empty")
    private String category;

    @NotNull(message = "Budget limit is required")
    @Positive(message = "Budget limit must be greater than zero")
    private BigDecimal limitAmount;

    @NotNull(message = "Spent amount is required")
    @PositiveOrZero(message = "Spent amount cannot be negative")
    private BigDecimal spentAmount;

    @NotNull(message = "Month is required")
    private LocalDate month;

    public String getCategory() {
        return category;
    }

    public BigDecimal getLimitAmount() {
        return limitAmount;
    }

    public BigDecimal getSpentAmount() {
        return spentAmount;
    }

    public LocalDate getMonth() {
        return month;
    }
}