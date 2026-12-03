package com.footballanalytics.backend.controller;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.footballanalytics.backend.model.Career;
import com.footballanalytics.backend.service.CareerService;
import com.footballanalytics.backend.service.CustomUserDetails;

@RestController
@RequestMapping("/api/careers")
public class CareerController {
  
  // Inject the Career Repo to have access to the database
  private final CareerService careerService;

  public CareerController(CareerService careerService) {
      this.careerService = careerService;
  }

  @PostMapping
  public ResponseEntity<Map<String, Object>> createCareer(@RequestBody Map<String, Integer> request,
          @AuthenticationPrincipal CustomUserDetails currentUser) {
    // Get clubID from the frontend
    Integer clubId = request.get("clubId");

    // Get the logged-in user's ID from their current session
    Integer userId = currentUser.getUserId();

    // Create and save the career
    Career career = careerService.createCareer(userId, clubId);

    return ResponseEntity.status(HttpStatus.CREATED).body(Map.of(
            "careerId", career.getCareerId(),
            "careerName", career.getCareerName(),
            "clubId", career.getClubId(),
            "seasonId", career.getSeasonId()
    ));
  }
  
  @GetMapping("/{careerId}/dashboard")
  public ResponseEntity<Map<String, Object>> getCareerDashboard(@PathVariable Integer careerId,
          @AuthenticationPrincipal CustomUserDetails currentUser) {
      // get ID of user loggedin
      Integer userId = currentUser.getUserId();
      // retrieve the required info (transferBudget, Current Season)
      Map<String, Object> dashboardData =
              careerService.getCareerDashboard(userId, careerId);
      return ResponseEntity.ok(dashboardData);
  }
}