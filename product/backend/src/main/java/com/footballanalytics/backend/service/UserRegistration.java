package com.footballanalytics.backend.service;

import com.footballanalytics.backend.model.User;
import com.footballanalytics.backend.repository.UserRepository;

import java.time.LocalDateTime;
import java.util.Optional;

import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.stereotype.Service;

@Service
public class UserRegistration{
  
  // So we can gain access to the database
  private final UserRepository userRepository;
  // used to hash the password the user provided which we then store in our database
  // Implemented as a security measure
  private final BCryptPasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
  
  public UserRegistration(UserRepository userRepository) {
    this.userRepository = userRepository;
  }
  
  public User registerUser(String email, String password) {  
    
    if(userRepository.existsByEmail(email)) {
      throw new RuntimeException("Email is already registered");
    }
    
    String hashedPassword = passwordEncoder.encode(password);
    // Create new user
    User user = new User();

    user.setEmail(email);
    user.setCreatedAt(LocalDateTime.now());
    user.setPasswordHash(hashedPassword);
    
    // new user is inserted into the database
    return userRepository.save(user); 
  }
  
  public boolean loginUser(String email, String password) {
    Optional<User> userOptional = userRepository.findByEmail(email);
    
    // user with that email doesn't exist in the database
    if(userOptional.isEmpty()) {
      return false;
    }
    
    User user = userOptional.get();
    // Compare the entered password with the stored BCrpyt hash
    if(passwordEncoder.matches(password, user.getPasswordHash())) {
      return true;
    }
    // As the passwords didn't match we must return false
    return false;
  }

}
