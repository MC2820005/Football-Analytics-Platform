package com.footballanalytics.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.footballanalytics.backend.model.Career;

public interface CareerRepository extends JpaRepository<Career, Integer> {
  
}