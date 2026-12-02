
package com.finwise.backend.dto;

import java.math.BigDecimal;

public class BudgetStatusResponse {

    private Long budgetId;
    private String category;
    private BigDecimal limitAmount;
    private BigDecimal spentAmount;
    private BigDecimal remainingAmount;
    private BigDecimal utilizationPercentage;
    private String alertStatus;

    public BudgetStatusResponse() {
    }

    public BudgetStatusResponse(Long budgetId, String category,
            BigDecimal limitAmount, BigDecimal spentAmount,
            BigDecimal remainingAmount, BigDecimal utilizationPercentage,
            String alertStatus) {
        this.budgetId = budgetId;
        this.category = category;
        this.limitAmount = limitAmount;
        this.spentAmount = spentAmount;
        this.remainingAmount = remainingAmount;
        this.utilizationPercentage = utilizationPercentage;
        this.alertStatus = alertStatus;
    }

    public Long getBudgetId() {
        return budgetId;
    }

    public String getCategory() {
        return category;
    }

    public BigDecimal getLimitAmount() {
        return limitAmount;
    }

    public BigDecimal getSpentAmount() {
        return spentAmount;
    }

    public BigDecimal getRemainingAmount() {
        return remainingAmount;
    }

    public BigDecimal getUtilizationPercentage() {
        return utilizationPercentage;
    }

    public String getAlertStatus() {
        return alertStatus;
    }
}
