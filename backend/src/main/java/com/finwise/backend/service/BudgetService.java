
package com.finwise.backend.service;

import com.finwise.backend.dto.BudgetStatusResponse;
import com.finwise.backend.entity.Budget;
import com.finwise.backend.entity.User;
import com.finwise.backend.repository.BudgetRepository;
import com.finwise.backend.repository.UserRepository;
import com.finwise.backend.exception.BudgetNotFoundException;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.util.List;

@Service
public class BudgetService {

    private final BudgetRepository budgetRepository;
    private final UserRepository userRepository;

    public BudgetService(
            BudgetRepository budgetRepository,
            UserRepository userRepository) {
        this.budgetRepository = budgetRepository;
        this.userRepository = userRepository;
    }

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // CREATE
    public Budget createBudget(String email, Budget budget) {
        User user = getUserByEmail(email);
        budget.setUser(user);
        return budgetRepository.save(budget);
    }

    // GET ALL
    public List<Budget> getAllBudgets(String email) {
        User user = getUserByEmail(email);
        return budgetRepository.findAllByUser(user);
    }

    // GET BY ID
    public Budget getBudgetById(String email, Long id) {
        User user = getUserByEmail(email);

        return budgetRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new BudgetNotFoundException(id));
    }

    // UPDATE
    public Budget updateBudget(
            String email, Long id, Budget updatedBudget) {

        Budget existingBudget = getBudgetById(email, id);

        existingBudget.setCategory(updatedBudget.getCategory());
        existingBudget.setLimitAmount(updatedBudget.getLimitAmount());
        existingBudget.setSpentAmount(updatedBudget.getSpentAmount());
        existingBudget.setMonth(updatedBudget.getMonth());

        return budgetRepository.save(existingBudget);
    }

    // DELETE
    @Transactional
    public void deleteBudget(String email, Long id) {
        Budget existingBudget = getBudgetById(email, id);
        budgetRepository.delete(existingBudget);
    }

    // BUDGET STATUS
    public BudgetStatusResponse getBudgetStatus(String email, Long id) {

        Budget budget = getBudgetById(email, id);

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
