package com.footballanalytics.backend.service;

import org.springframework.stereotype.Service;

import com.footballanalytics.backend.model.Career;
import com.footballanalytics.backend.model.Club;
import com.footballanalytics.backend.model.Season;

import com.footballanalytics.backend.repository.CareerRepository;
import com.footballanalytics.backend.repository.ClubRepository;
import com.footballanalytics.backend.repository.SeasonRepository;

@Service
public class CareerService {
  
  // inject repos so have access to the database
  private final CareerRepository careerRepository;
  private final ClubRepository clubRepository;
  private final SeasonRepository seasonRepository;
  
  // instantiate the repos
  public CareerService(CareerRepository careerRepository, ClubRepository clubRepository,
          SeasonRepository seasonRepository) {
      this.careerRepository = careerRepository;
      this.clubRepository = clubRepository;
      this.seasonRepository = seasonRepository;
  }
  
  // Adds record to the career relation in database when the user creates a new career
  // clubId is passed from frontend and userId from authenticated users's session
  public Career createCareer(Integer userId, Integer clubId) {
  
      // Retrieve the selected club
      Club club = clubRepository.findById(clubId)
              .orElseThrow(() -> new RuntimeException("Club not found"));
  
      // Retrieve the starting season (always start at season 2026/27)
      Season season = seasonRepository.findBySeasonName("2026/27")
              .orElseThrow(() -> new RuntimeException("Season not found"));
  
      Career career = new Career();
      career.setUserId(userId);
      career.setClubId(club.getClubId());
      career.setCareerName(club.getClubName());
      career.setSeasonId(season.getSeasonId());
  
      // Add the career to the Postgres Database
      return careerRepository.save(career);
  }
}