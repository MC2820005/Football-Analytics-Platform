package com.footballanalytics.backend.model;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "clubs")
public class Club{
  
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY) // as it is SERIAL datatype in postgresSQL
  @Column(name = "club_id")
  private int clubId;
  @Column(name = "club_name")
  private String clubName;
  @Column(name = "stadium_name")
  private String stadiumName;
  @Column(name = "starting_budget")
  private double startingBudget;
  
  public Club() {
    
  }
  
  // Getters
  
    public int getClubId() {
      return clubId;
  }
  
  public String getClubName() {
      return clubName;
  }
  
  public String getStadiumName() {
      return stadiumName;
  }
  
  public double getStartingBudget() {
      return startingBudget;
  }
  
}
