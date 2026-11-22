package com.footballanalytics.backend.controller;

import org.springframework.web.bind.annotation.RestController;

import com.footballanalytics.backend.service.UserRegistration;
import com.footballanalytics.backend.model.User;

import java.util.Map;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.PostMapping;

import jakarta.servlet.http.HttpServletRequest;
import jakarta.servlet.http.HttpSession;

import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContext;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;

@RestController
@RequestMapping("/api/auth")
public class AuthController{
  
  private final UserRegistration userRegistration;
  private final AuthenticationManager authenticationManager;
  
  public AuthController(UserRegistration userRegistration, AuthenticationManager authenticationManager) {
    this.userRegistration = userRegistration;
    this.authenticationManager = authenticationManager;
  }
  
  // frontend sends the user data here to process once SignUp button clicked
  @PostMapping("/register")
  public ResponseEntity<String> registerUser(@RequestBody Map<String, String> request){
    
    String email = request.get("email");
    String password = request.get("password");
    
    userRegistration.registerUser(email, password);
    
    return ResponseEntity.ok("Registration successful");
  }
  
  // Creates a session upon successful login (so we know user details throughout the application)
  @PostMapping("/login")
  public ResponseEntity<Object> userLogIn(@RequestBody Map<String, String> request,
                                          HttpServletRequest httpRequest) {

      String email = request.get("email");
      String password = request.get("password");
      // we authenticate the user
      Authentication authentication = authenticationManager.authenticate(
          new UsernamePasswordAuthenticationToken(email, password)
      );

      SecurityContext securityContext = SecurityContextHolder.createEmptyContext();
      securityContext.setAuthentication(authentication);
      SecurityContextHolder.setContext(securityContext);

      HttpSession session = httpRequest.getSession(true);
      // stores the authenticated user in the http session
      session.setAttribute(
          HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
          securityContext
      );

      return ResponseEntity.ok("Login successful");
  }
}
