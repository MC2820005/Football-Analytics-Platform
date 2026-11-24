package com.footballanalytics.backend.model;

import java.math.BigDecimal;

import jakarta.persistence.*;

@Entity
@Table(name = "career_clubs")
public class CareerClub {

  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "career_club_id")
  private Integer careerClubId;
  @Column(name = "career_id")
  private Integer careerId;
  @Column(name = "club_id")
  private Integer clubId;
  @Column(name = "transfer_budget")
  private BigDecimal transferBudget;
  @Column(name = "formation")
  private String formation;

  public CareerClub() {}

  // GETTERS

  public Integer getCareerClubId() {
      return careerClubId;
  }

  public Integer getCareerId() {
      return careerId;
  }

  public Integer getClubId() {
      return clubId;
  }

  public BigDecimal getTransferBudget() {
      return transferBudget;
  }

  public String getFormation() {
      return formation;
  }

  // SETTERS

  public void setCareerId(Integer careerId) {
      this.careerId = careerId;
  }

  public void setClubId(Integer clubId) {
      this.clubId = clubId;
  }

  public void setTransferBudget(BigDecimal transferBudget) {
      this.transferBudget = transferBudget;
  }

  public void setFormation(String formation) {
      this.formation = formation;
  }
}