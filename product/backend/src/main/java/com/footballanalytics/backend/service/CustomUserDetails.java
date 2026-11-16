
package com.footballanalytics.backend.service;

import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import com.footballanalytics.backend.model.User;

import java.util.Collection;
import java.util.List;

// This class acts a a bridge between User entity class and Spring Security.
public class CustomUserDetails implements UserDetails {
  
  // arbitrary value
  private static final long serialVersionUID = 1L;

  private final User user;

  public CustomUserDetails(User user) {
      this.user = user;
  }

  public Integer getUserId() {
      return user.getUserId();
  }

  @Override
  public String getUsername() {
      return user.getEmail();
  }

  @Override
  public String getPassword() {
      return user.getPasswordHash();
  }

  @Override
  public Collection<? extends GrantedAuthority> getAuthorities() {
      return List.of();
  }

  @Override
  public boolean isAccountNonExpired() {
      return true;
  }

  @Override
  public boolean isAccountNonLocked() {
      return true;
  }

  @Override
  public boolean isCredentialsNonExpired() {
      return true;
  }

  @Override
  public boolean isEnabled() {
      return true;
  }
}
