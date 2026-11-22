package com.footballanalytics.backend.model;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name = "careers")
public class Career {
  
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "career_id")
  private Integer careerId;
  @Column(name = "user_id")
  private Integer userId;
  @Column(name = "club_id")
  private Integer clubId;
  @Column(name = "career_name")
  private String careerName;
  @Column(name = "season_id")
  private Integer seasonId;
  // Postgres manages the following 2 attributes automatically.
  @Column(name = "created_at", insertable = false, updatable = false)
  private LocalDateTime createdAt;
  @Column(name = "updated_at", insertable = false, updatable = false)
  private LocalDateTime updatedAt;

  public Career() {}
  
  // GETTERS

  public Integer getCareerId() {
      return careerId;
  }

  public Integer getUserId() {
      return userId;
  }

  public Integer getClubId() {
      return clubId;
  }

  public String getCareerName() {
      return careerName;
  }

  public Integer getSeasonId() {
      return seasonId;
  }

  public LocalDateTime getCreatedAt() {
      return createdAt;
  }

  public LocalDateTime getUpdatedAt() {
      return updatedAt;
  }
  
  // SETTERS

  public void setUserId(Integer userId) {
      this.userId = userId;
  }

  public void setClubId(Integer clubId) {
      this.clubId = clubId;
  }

  public void setCareerName(String careerName) {
      this.careerName = careerName;
  }

  public void setSeasonId(Integer seasonId) {
      this.seasonId = seasonId;
  }
}