
package com.finwise.backend.service;

import com.finwise.backend.entity.Transaction;
import com.finwise.backend.entity.User;
import com.finwise.backend.repository.TransactionRepository;
import com.finwise.backend.repository.UserRepository;
import com.finwise.backend.exception.TransactionNotFoundException;

import java.util.List;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

@Service
public class TransactionService {

    private final TransactionRepository transactionRepository;
    private final UserRepository userRepository;

    public TransactionService(
            TransactionRepository transactionRepository,
            UserRepository userRepository) {
        this.transactionRepository = transactionRepository;
        this.userRepository = userRepository;
    }

    private User getUserByEmail(String email) {
        return userRepository.findByEmail(email)
                .orElseThrow(() -> new RuntimeException("User not found"));
    }

    // CREATE
    public Transaction createTransaction(String email, Transaction transaction) {
        User user = getUserByEmail(email);
        transaction.setUser(user);
        return transactionRepository.save(transaction);
    }

    // GET ALL
    public List<Transaction> getAllTransactions(String email) {
        User user = getUserByEmail(email);
        return transactionRepository.findAllByUser(user);
    }

    // GET BY ID
    public Transaction getTransactionById(String email, Long id) {
        User user = getUserByEmail(email);

        return transactionRepository.findByIdAndUser(id, user)
                .orElseThrow(() -> new TransactionNotFoundException(
                        "Transaction not found with id: " + id));
    }

    // UPDATE
    public Transaction updateTransaction(
            String email, Long id, Transaction updatedTransaction) {

        Transaction existingTransaction = getTransactionById(email, id);

        existingTransaction.setMerchant(updatedTransaction.getMerchant());
        existingTransaction.setAmount(updatedTransaction.getAmount());
        existingTransaction.setCategory(updatedTransaction.getCategory());
        existingTransaction.setTransactionType(updatedTransaction.getTransactionType());
        existingTransaction.setTransactionDate(updatedTransaction.getTransactionDate());
        existingTransaction.setDescription(updatedTransaction.getDescription());

        return transactionRepository.save(existingTransaction);
    }

    // DELETE
    @Transactional
    public void deleteTransaction(String email, Long id) {
        Transaction existingTransaction = getTransactionById(email, id);
        transactionRepository.delete(existingTransaction);
    }
}
