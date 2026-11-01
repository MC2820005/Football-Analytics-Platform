package com.footballanalytics.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.footballanalytics.backend.service.UserRegistration;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;

@RestController
@RequestMapping("/api/auth")
public class AuthController{
  
  private final UserRegistration userRegistration;
  
  public AuthController(UserRegistration userRegistration) {
    this.userRegistration = userRegistration;
  }
  
  public ResponseEntity<String> registerUser(@RequestBody Map<String, String> request){
    
    String email = request.get("email");
    String password = request.get("password");
    
    userRegistration.registerUser(email, password);
    
    return ResponseEntity.ok("Registration request recieved");
  }
}
