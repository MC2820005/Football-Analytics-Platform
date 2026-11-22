package com.footballanalytics.backend.model;

import jakarta.persistence.*;

@Entity
@Table(name = "seasons")
public class Season {
  
  @Id
  @GeneratedValue(strategy = GenerationType.IDENTITY)
  @Column(name = "season_id")
  private Integer seasonId;
  
  @Column(name = "season_name")
  private String seasonName;

  public Season() {}
  
  public Integer getSeasonId() {
        return seasonId;
  }

  public String getSeasonName() {
        return seasonName;
  }
}