package com.footballanalytics.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;
import com.footballanalytics.backend.model.User;

public interface UserRepository extends JpaRepository<User,Integer>{

  // checks if email parameter is already present in the database
  boolean existsByEmail(String email);
  // retrieves the User who has the attached email in the database
  // Optional keyword used as user with that email may not exist in the database
  Optional<User> findByEmail(String email); 
  
}
