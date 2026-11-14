package com.footballanalytics.backend.controller;

import java.util.List;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import com.footballanalytics.backend.model.Club;
import com.footballanalytics.backend.repository.ClubRepository;

@RestController
@RequestMapping("/api/clubs")
public class ClubController{
  
  private final ClubRepository clubRepository;
  
  public ClubController(ClubRepository clubRepository) {
    this.clubRepository = clubRepository;
  }
  
  // Retrieve all the 20 clubs from the database
  @GetMapping
  public List<Club> getAllClubs(){
    return clubRepository.findAll();
  }
  
}
