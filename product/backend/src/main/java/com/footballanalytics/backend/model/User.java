package com.footballanalytics.backend.model;

import java.time.LocalDateTime;
import jakarta.persistence.*;
import jakarta.validation.constraints.Email;

@Entity
@Table(name = "users")
public class User{
  
  @Id
  @Column(name = "user_id")
  private Integer userId;
  @Email // checks whether the email has a valid email-like format
  @Column(name = "email")
  private String email;
  @Column(name = "password_hash")
  private String passwordHash;
  @Column(name = "created_at")
  private LocalDateTime createdAt;
  
  public User() {
    
  }

  public String getEmail(){
    return email;
  }
  

}
