
package com.finwise.backend.controller;

import com.finwise.backend.entity.Budget;
import com.finwise.backend.service.BudgetService;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.finwise.backend.dto.BudgetStatusResponse;

import com.finwise.backend.dto.BudgetRequest;
import jakarta.validation.Valid;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    @PostMapping
    public ResponseEntity<Budget> createBudget(@Valid @RequestBody BudgetRequest request) {

    Budget budget = new Budget(
            request.getCategory(),
            request.getLimitAmount(),
            request.getSpentAmount(),
            request.getMonth()
    );

    Budget createdBudget = budgetService.createBudget(budget);

    return ResponseEntity.status(HttpStatus.CREATED).body(createdBudget);
}

    @GetMapping
    public ResponseEntity<List<Budget>> getAllBudgets() {
        return ResponseEntity.ok(budgetService.getAllBudgets());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Budget> getBudgetById(@PathVariable Long id) {
        return ResponseEntity.ok(budgetService.getBudgetById(id));
    }

    @PutMapping("/{id}")
 public ResponseEntity<Budget> updateBudget(
        @PathVariable Long id,
        @Valid @RequestBody BudgetRequest request) {

    Budget budget = new Budget(
            request.getCategory(),
            request.getLimitAmount(),
            request.getSpentAmount(),
            request.getMonth()
    );

    Budget updatedBudget = budgetService.updateBudget(id, budget);

    return ResponseEntity.ok(updatedBudget);
}

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBudget(@PathVariable Long id) {
        budgetService.deleteBudget(id);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/{id}/status")
public ResponseEntity<BudgetStatusResponse> getBudgetStatus(@PathVariable Long id) {
    return ResponseEntity.ok(budgetService.getBudgetStatus(id));
}
}
