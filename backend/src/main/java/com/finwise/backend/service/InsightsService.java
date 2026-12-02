package com.finwise.backend.service;

import com.finwise.backend.dto.InsightsSummaryResponse;
import com.finwise.backend.entity.Transaction;
import com.finwise.backend.repository.TransactionRepository;

import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
public class InsightsService {

    private final TransactionRepository transactionRepository;

    public InsightsService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    public InsightsSummaryResponse getSummary() {

        List<Transaction> transactions = transactionRepository.findAll();

        BigDecimal totalIncome = transactions.stream()
                .filter(t -> "INCOME".equalsIgnoreCase(t.getTransactionType()))
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal totalExpenses = transactions.stream()
                .filter(t -> "EXPENSE".equalsIgnoreCase(t.getTransactionType()))
                .map(Transaction::getAmount)
                .reduce(BigDecimal.ZERO, BigDecimal::add);

        BigDecimal netSavings = totalIncome.subtract(totalExpenses);

        BigDecimal savingsRate = BigDecimal.ZERO;

        if (totalIncome.compareTo(BigDecimal.ZERO) > 0) {
            savingsRate = netSavings
                    .multiply(BigDecimal.valueOf(100))
                    .divide(totalIncome, 2, RoundingMode.HALF_UP);
        }

        Map<String, BigDecimal> categoryExpenses = transactions.stream()
                .filter(t -> "EXPENSE".equalsIgnoreCase(t.getTransactionType()))
                .collect(Collectors.groupingBy(
                        Transaction::getCategory,
                        Collectors.reducing(
                                BigDecimal.ZERO,
                                Transaction::getAmount,
                                BigDecimal::add
                        )
                ));

        String topSpendingCategory = categoryExpenses.entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("N/A");

        String financialHealth;

        if (totalIncome.compareTo(BigDecimal.ZERO) == 0) {
            financialHealth = "NO_INCOME_DATA";
        } else if (savingsRate.compareTo(BigDecimal.valueOf(20)) >= 0) {
            financialHealth = "HEALTHY";
        } else if (savingsRate.compareTo(BigDecimal.ZERO) >= 0) {
            financialHealth = "MODERATE";
        } else {
            financialHealth = "NEEDS_ATTENTION";
        }

        return new InsightsSummaryResponse(
                totalIncome,
                totalExpenses,
                netSavings,
                savingsRate,
                topSpendingCategory,
                financialHealth
        );
    }
}