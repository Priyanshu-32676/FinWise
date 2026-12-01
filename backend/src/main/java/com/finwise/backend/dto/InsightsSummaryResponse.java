package com.finwise.backend.dto;

import java.math.BigDecimal;

public class InsightsSummaryResponse {

    private BigDecimal totalIncome;
    private BigDecimal totalExpenses;
    private BigDecimal netSavings;
    private BigDecimal savingsRate;
    private String topSpendingCategory;
    private String financialHealth;

    public InsightsSummaryResponse(
            BigDecimal totalIncome,
            BigDecimal totalExpenses,
            BigDecimal netSavings,
            BigDecimal savingsRate,
            String topSpendingCategory,
            String financialHealth) {

        this.totalIncome = totalIncome;
        this.totalExpenses = totalExpenses;
        this.netSavings = netSavings;
        this.savingsRate = savingsRate;
        this.topSpendingCategory = topSpendingCategory;
        this.financialHealth = financialHealth;
    }

    public BigDecimal getTotalIncome() {
        return totalIncome;
    }

    public BigDecimal getTotalExpenses() {
        return totalExpenses;
    }

    public BigDecimal getNetSavings() {
        return netSavings;
    }

    public BigDecimal getSavingsRate() {
        return savingsRate;
    }

    public String getTopSpendingCategory() {
        return topSpendingCategory;
    }

    public String getFinancialHealth() {
        return financialHealth;
    }
}