package com.footballanalytics.backend.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.footballanalytics.backend.model.Club;

public interface ClubRepository extends JpaRepository<Club, Integer>{

}
