package com.footballanalytics.backend.model;

import java.time.LocalDate;

import jakarta.persistence.Column;
import jakarta.persistence.Entity;
import jakarta.persistence.GeneratedValue;
import jakarta.persistence.GenerationType;
import jakarta.persistence.Id;
import jakarta.persistence.Table;

@Entity
@Table(name = "players")
public class Player{
  
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY) // as it is SERIAL datatype in postgresSQL
  @Column(name = "player_id")
  private int playerId;
  @Column(name = "club_id")
  private int clubId;
  @Column(name = "first_name")
  private String firstName;
  @Column(name = "last_name")
  private String lastName;
  @Column(name = "position") 
  private String position; // Note that in our DB this is stored as either (G, D, M or F)
  @Column(name = "date_of_birth")
  private LocalDate dateOfBirth;
  @Column(name = "nationality")
  private String nationality;
  @Column(name = "market_value")
  private double marketValue;
  
  public Player() {
    
  }
  
}
