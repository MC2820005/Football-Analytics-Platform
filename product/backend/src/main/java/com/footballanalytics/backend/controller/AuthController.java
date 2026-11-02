package com.footballanalytics.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.footballanalytics.backend.service.UserRegistration;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;

@RestController
@RequestMapping("/api/auth")
public class AuthController{
  
  private final UserRegistration userRegistration;
  
  public AuthController(UserRegistration userRegistration) {
    this.userRegistration = userRegistration;
  }
  
  // frontend sends the user data here to process once SignUp button clicked
  @PostMapping("/register")
  public ResponseEntity<String> registerUser(@RequestBody Map<String, String> request){
    
    String email = request.get("email");
    String password = request.get("password");
    
    userRegistration.registerUser(email, password);
    
    return ResponseEntity.ok("Registration successful");
  }
  
  @PostMapping("/login")
  public ResponseEntity<String> userLogIn(@RequestBody Map<String,String> request){
    
    String email = request.get("email");
    String password = request.get("password");
    
    if(userRegistration.loginUser(email, password)) {
      return ResponseEntity.ok("Login Successful");
    }
    
    // login Failed
    return ResponseEntity.status(401).body("Invalid Credentials");
  }
}
