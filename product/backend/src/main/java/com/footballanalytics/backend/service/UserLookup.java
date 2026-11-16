
package com.footballanalytics.backend.service;

import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.stereotype.Service;

import com.footballanalytics.backend.model.User;
import com.footballanalytics.backend.repository.UserRepository;

// Recieves user's email during login, finds that user in DB then converts that user into a 
// CustomerUserDetails object
@Service
public class UserLookup implements UserDetailsService {

    private final UserRepository userRepository; // get access to the DB

    public UserLookup(UserRepository userRepository) {
        this.userRepository = userRepository;
    }

    @Override
    public UserDetails loadUserByUsername(String email) throws UsernameNotFoundException {
        User user = userRepository.findByEmail(email)
            .orElseThrow(() -> new UsernameNotFoundException("User not found"));
        return new CustomUserDetails(user);
    }
}
