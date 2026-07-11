package com.example.PasswordManager.repository;

import com.example.PasswordManager.model.PasswordEntry;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface PasswordRepository extends JpaRepository<PasswordEntry, Long> {
}
