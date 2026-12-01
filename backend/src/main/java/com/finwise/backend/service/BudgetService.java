
package com.finwise.backend.service;

import com.finwise.backend.dto.BudgetStatusResponse;
import com.finwise.backend.entity.Budget;
import com.finwise.backend.repository.BudgetRepository;

import org.springframework.stereotype.Service;

import com.finwise.backend.exception.BudgetNotFoundException;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;

    public BudgetService(BudgetRepository budgetRepository) {
        this.budgetRepository = budgetRepository;
    }

    public Budget createBudget(Budget budget) {
        return budgetRepository.save(budget);
    }

    public List<Budget> getAllBudgets() {
        return budgetRepository.findAll();
    }

    public Budget getBudgetById(Long id) {
    return budgetRepository.findById(id)
            .orElseThrow(() -> new BudgetNotFoundException(id));
}

    public Budget updateBudget(Long id, Budget updatedBudget) {
        Budget existingBudget = getBudgetById(id);

        existingBudget.setCategory(updatedBudget.getCategory());
        existingBudget.setLimitAmount(updatedBudget.getLimitAmount());
        existingBudget.setSpentAmount(updatedBudget.getSpentAmount());
        existingBudget.setMonth(updatedBudget.getMonth());

        return budgetRepository.save(existingBudget);
    }

    public void deleteBudget(Long id) {
        Budget existingBudget = getBudgetById(id);
        budgetRepository.delete(existingBudget);
    }

    public BudgetStatusResponse getBudgetStatus(Long id) {

    Budget budget = getBudgetById(id);

    BigDecimal limit = budget.getLimitAmount();
    BigDecimal spent = budget.getSpentAmount();

    BigDecimal remaining = limit.subtract(spent);

    BigDecimal percentage = spent
            .multiply(BigDecimal.valueOf(100))
            .divide(limit, 2, RoundingMode.HALF_UP);

    String alertStatus;

    if (percentage.compareTo(BigDecimal.valueOf(100)) >= 0) {
        alertStatus = "EXCEEDED";
    } else if (percentage.compareTo(BigDecimal.valueOf(80)) >= 0) {
        alertStatus = "WARNING";
    } else {
        alertStatus = "NORMAL";
    }

    return new BudgetStatusResponse(
            budget.getId(),
            budget.getCategory(),
            limit,
            spent,
            remaining,
            percentage,
            alertStatus
    );
}
}
