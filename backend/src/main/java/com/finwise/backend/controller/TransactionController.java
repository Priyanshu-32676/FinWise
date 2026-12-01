package com.finwise.backend.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.finwise.backend.dto.TransactionRequest;
import com.finwise.backend.dto.TransactionResponse;
import com.finwise.backend.entity.Transaction;
import com.finwise.backend.service.TransactionService;

@RestController
@RequestMapping("/api/transactions")
public class TransactionController {

    private final TransactionService transactionService;

    public TransactionController(TransactionService transactionService) {
        this.transactionService = transactionService;
    }

    // Convert Request DTO into Entity
    private Transaction toEntity(TransactionRequest request) {
        Transaction transaction = new Transaction();

        transaction.setMerchant(request.getMerchant());
        transaction.setAmount(request.getAmount());
        transaction.setCategory(request.getCategory());
        transaction.setTransactionType(request.getTransactionType());
        transaction.setTransactionDate(request.getTransactionDate());
        transaction.setDescription(request.getDescription());

        return transaction;
    }

    // Convert Entity into Response DTO
    private TransactionResponse toResponse(Transaction transaction) {
        return new TransactionResponse(
                transaction.getId(),
                transaction.getMerchant(),
                transaction.getAmount(),
                transaction.getCategory(),
                transaction.getTransactionType(),
                transaction.getTransactionDate(),
                transaction.getDescription()
        );
    }

    // CREATE
    @PostMapping
    public ResponseEntity<TransactionResponse> createTransaction(
            @Valid @RequestBody TransactionRequest request) {

        Transaction transaction = toEntity(request);
        Transaction created = transactionService.createTransaction(transaction);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(toResponse(created));
    }

    // GET ALL
    @GetMapping
    public ResponseEntity<List<TransactionResponse>> getAllTransactions() {

        List<TransactionResponse> transactions =
                transactionService.getAllTransactions()
                        .stream()
                        .map(this::toResponse)
                        .toList();

        return ResponseEntity.ok(transactions);
    }

    // GET BY ID
    @GetMapping("/{id}")
    public ResponseEntity<TransactionResponse> getTransactionById(
            @PathVariable Long id) {

        Transaction transaction = transactionService.getTransactionById(id);

        return ResponseEntity.ok(toResponse(transaction));
    }

    // UPDATE
    @PutMapping("/{id}")
    public ResponseEntity<TransactionResponse> updateTransaction(
            @PathVariable Long id,
            @Valid @RequestBody TransactionRequest request) {

        Transaction updated = transactionService.updateTransaction(
                id, toEntity(request));

        return ResponseEntity.ok(toResponse(updated));
    }

    // DELETE
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteTransaction(@PathVariable Long id) {

        transactionService.deleteTransaction(id);

        return ResponseEntity.noContent().build();
    }
}