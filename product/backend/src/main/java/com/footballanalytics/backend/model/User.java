package com.footballanalytics.backend.model;

import java.time.LocalDateTime;
import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User{
  
  @Id
  @Column(name = "user_id")
  private Integer userId;
  @Column(name = "username")
  private String userName;
  @Column(name = "email")
  private String email;
  @Column(name = "password_hash")
  private String passwordHash;
  @Column(name = "created_at")
  private LocalDateTime createdAt;
  
  public User() {
    
  }
  

}
