package com.footballanalytics.backend.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.footballanalytics.backend.model.Season;

// We search the database and locate the season by the unique season name attribute e.g.(2026/27).
public interface SeasonRepository extends JpaRepository<Season, Integer> {
    Optional<Season> findBySeasonName(String seasonName);
}