package com.footballanalytics.backend.service;

import com.footballanalytics.backend.model.User;
import com.footballanalytics.backend.repository.UserRepository;

import org.springframework.stereotype.Service;

@Service
public class UserRegistration{
  
  // So we can gain access to the database
  private final UserRepository userRepository;
  
  public UserRegistration(UserRepository userRepository) {
    this.userRepository = userRepository;
  }
  
  public User registerUser(User user) {  
    
    if(userRepository.existsByEmail(user.getEmail())) {
      throw new RuntimeException("Email is already registered");
    }
    // new user is inserted into the database
    return userRepository.save(user); 
  }

}
