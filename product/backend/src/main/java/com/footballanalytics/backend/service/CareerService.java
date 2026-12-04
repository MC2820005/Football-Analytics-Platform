package com.footballanalytics.backend.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.http.HttpStatus;
import org.springframework.web.server.ResponseStatusException;

import com.footballanalytics.backend.model.Career;
import com.footballanalytics.backend.model.CareerClub;
import com.footballanalytics.backend.model.Club;
import com.footballanalytics.backend.model.Season;
import com.footballanalytics.backend.repository.CareerClubRepository;
import com.footballanalytics.backend.repository.CareerRepository;
import com.footballanalytics.backend.repository.ClubRepository;
import com.footballanalytics.backend.repository.SeasonRepository;

import java.util.Map;

@Service
public class CareerService {
  
  // inject repos so have access to the database
  private final CareerRepository careerRepository;
  private final ClubRepository clubRepository;
  private final SeasonRepository seasonRepository;
  private final CareerClubRepository careerClubRepository;
  
  // instantiate the repos
  public CareerService(CareerRepository careerRepository, ClubRepository clubRepository,
          SeasonRepository seasonRepository, CareerClubRepository careerClubRepository) {
      this.careerRepository = careerRepository;
      this.clubRepository = clubRepository;
      this.seasonRepository = seasonRepository;
      this.careerClubRepository = careerClubRepository;
  }
  
  // Adds record to the career relation in database when the user creates a new career
  // clubId is passed from frontend and userId from authenticated users's session
  // following annotation ensures both records are inserted into the relevant tables or 
  // neither are saved if something were to go wrong
  @Transactional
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
      Career savedCareer = careerRepository.save(career);
      
      // Create the career club record with the club's starting budget
      CareerClub careerClub = new CareerClub();
      careerClub.setCareerId(savedCareer.getCareerId());
      careerClub.setClubId(club.getClubId());
      careerClub.setTransferBudget(club.getStartingBudget());

      // Add the career club to the Postgres Database
      careerClubRepository.save(careerClub);
  
      // Add the career to the Postgres Database
      return savedCareer;
  }
  
  //Retrieves the information needed for the Main Dashboard
  public Map<String, Object> getCareerDashboard(Integer userId, Integer careerId) {
    
     // Retrieve the career
     Career career = careerRepository.findById(careerId)
             .orElseThrow(() -> new ResponseStatusException(
                     HttpStatus.NOT_FOUND, "Career not found"));
     // Check that the career belongs to the user thats currently logged in
     if (!career.getUserId().equals(userId)) {
         throw new ResponseStatusException(
                 HttpStatus.FORBIDDEN, "You do not have access to this career");
     }
     
     // Retrieve the career's club and current transfer budget
     CareerClub careerClub = careerClubRepository.findByCareerId(careerId);
     if (careerClub == null) {
         throw new ResponseStatusException(
                 HttpStatus.NOT_FOUND, "Career club not found");
     }
  
     // Retrieve the current season
     Season season = seasonRepository.findById(career.getSeasonId())
             .orElseThrow(() -> new ResponseStatusException(
                     HttpStatus.NOT_FOUND, "Season not found"));
  
     // Return the dashboard information
     return Map.of(
             "transferBudget", careerClub.getTransferBudget(),
             "seasonName", season.getSeasonName()
     );
  }
}