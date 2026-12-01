
package com.finwise.backend.service;

import com.finwise.backend.entity.Transaction;
import com.finwise.backend.repository.TransactionRepository;
import com.finwise.backend.exception.TransactionNotFoundException;

import java.util.List;

import org.springframework.stereotype.Service;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;

    public TransactionService(TransactionRepository transactionRepository) {
        this.transactionRepository = transactionRepository;
    }

    // CREATE
    public Transaction createTransaction(Transaction transaction) {
        return transactionRepository.save(transaction);
    }

    // GET ALL
    public List<Transaction> getAllTransactions() {
        return transactionRepository.findAll();
    }

    // GET BY ID
    public Transaction getTransactionById(Long id) {
        return transactionRepository.findById(id)
                .orElseThrow(() -> new TransactionNotFoundException(
                        "Transaction not found with id: " + id));
    }

    // UPDATE
    public Transaction updateTransaction(Long id, Transaction updatedTransaction) {
        Transaction existingTransaction = getTransactionById(id);

        existingTransaction.setMerchant(updatedTransaction.getMerchant());
        existingTransaction.setAmount(updatedTransaction.getAmount());
        existingTransaction.setCategory(updatedTransaction.getCategory());
        existingTransaction.setTransactionType(updatedTransaction.getTransactionType());
        existingTransaction.setTransactionDate(updatedTransaction.getTransactionDate());
        existingTransaction.setDescription(updatedTransaction.getDescription());

        return transactionRepository.save(existingTransaction);
    }

    // DELETE
    public void deleteTransaction(Long id) {
        Transaction existingTransaction = getTransactionById(id);
        transactionRepository.delete(existingTransaction);
    }
}
