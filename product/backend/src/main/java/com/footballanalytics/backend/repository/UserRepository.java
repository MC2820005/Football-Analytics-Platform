package com.footballanalytics.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.footballanalytics.backend.model.User;

public interface UserRepository extends JpaRepository<User,Integer>{

  // checks if email parameter is already present in the database
  boolean existsByEmail(String email);

}
