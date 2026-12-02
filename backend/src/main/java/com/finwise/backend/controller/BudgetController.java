
package com.finwise.backend.controller;

import com.finwise.backend.entity.Budget;
import com.finwise.backend.service.BudgetService;
import com.finwise.backend.dto.BudgetStatusResponse;
import com.finwise.backend.dto.BudgetRequest;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/budgets")
public class BudgetController {

    private final BudgetService budgetService;

    public BudgetController(BudgetService budgetService) {
        this.budgetService = budgetService;
    }

    // CREATE
    @PostMapping
    public ResponseEntity<Budget> createBudget(
            @Valid @RequestBody BudgetRequest request,
            Authentication authentication) {

        Budget budget = new Budget(
                request.getCategory(),
                request.getLimitAmount(),
                request.getSpentAmount(),
                request.getMonth()
        );

        Budget createdBudget = budgetService.createBudget(
                authentication.getName(), budget);

        return ResponseEntity.status(HttpStatus.CREATED).body(createdBudget);
    }

    // GET ALL
    @GetMapping
    public ResponseEntity<List<Budget>> getAllBudgets(
            Authentication authentication) {

        return ResponseEntity.ok(
                budgetService.getAllBudgets(authentication.getName()));
    }

    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<Budget> getBudgetById(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                budgetService.getBudgetById(authentication.getName(), id));
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<Budget> updateBudget(
            @PathVariable Long id,
            @Valid @RequestBody BudgetRequest request,
            Authentication authentication) {

        Budget budget = new Budget(
                request.getCategory(),
                request.getLimitAmount(),
                request.getSpentAmount(),
                request.getMonth()
        );

        Budget updatedBudget = budgetService.updateBudget(
                authentication.getName(), id, budget);

        return ResponseEntity.ok(updatedBudget);
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteBudget(
            @PathVariable Long id,
            Authentication authentication) {

        budgetService.deleteBudget(authentication.getName(), id);

        return ResponseEntity.noContent().build();
    }

    // BUDGET STATUS
    @GetMapping("/{id}/status")
    public ResponseEntity<BudgetStatusResponse> getBudgetStatus(
            @PathVariable Long id,
            Authentication authentication) {

        return ResponseEntity.ok(
                budgetService.getBudgetStatus(authentication.getName(), id));
    }
}
