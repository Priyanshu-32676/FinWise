
package com.finwise.backend.repository;

import java.util.List;
import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.finwise.backend.entity.Budget;
import com.finwise.backend.entity.User;

public interface BudgetRepository extends JpaRepository<Budget, Long> {

    List<Budget> findAllByUser(User user);

    Optional<Budget> findByIdAndUser(Long id, User user);
}
