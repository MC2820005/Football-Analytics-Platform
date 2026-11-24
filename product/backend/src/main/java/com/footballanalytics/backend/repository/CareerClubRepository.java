package com.footballanalytics.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.footballanalytics.backend.model.CareerClub;

// allows us to get the career's club and update its budget
public interface CareerClubRepository extends JpaRepository<CareerClub, Integer> {
    CareerClub findByCareer_CareerId(Integer careerId);
}