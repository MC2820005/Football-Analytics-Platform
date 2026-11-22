package com.footballanalytics.backend;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.dao.DaoAuthenticationProvider;
import org.springframework.security.config.annotation.authentication.configuration.AuthenticationConfiguration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.footballanalytics.backend.service.UserLookup;

// Class that authenticates users
@Configuration
public class AuthenticationConfig {

  // Spring security checks entered passwords against stored hashes in the database using BCrypt
    @Bean
    public PasswordEncoder passwordEncoder() {
        return new BCryptPasswordEncoder();
    }
  // handles the authentication process once someone logs in
    @Bean
    public AuthenticationManager authenticationManager(
            AuthenticationConfiguration configuration) throws Exception {

        return configuration.getAuthenticationManager();
    }
    
    // ensures Spring Security uses UserLookup to find the user and use BCrypt to check their 
    // entered password against the stored password hash in the database
    @Bean
    public DaoAuthenticationProvider authenticationProvider(UserLookup userLookup,
                                                            PasswordEncoder passwordEncoder) {
        DaoAuthenticationProvider provider = new DaoAuthenticationProvider(userLookup);
        provider.setPasswordEncoder(passwordEncoder);
        return provider;
    }
}
