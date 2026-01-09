package com.leapfinance.ticketing.repository;

import com.leapfinance.ticketing.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.Optional;
import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {

    Optional<User> findByEmail(String email);

    boolean existsByEmail(String email);

    @Query("SELECT u.email FROM User u WHERE u.role = 'ADMIN'")
    List<String> findAdminsEmails();

    Optional<User> findByEmailAndIsActiveTrue(String email);
}
