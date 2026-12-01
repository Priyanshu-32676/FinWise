package com.finwise.backend.service;

import com.finwise.backend.dto.AuthResponse;
import com.finwise.backend.dto.LoginRequest;
import com.finwise.backend.dto.RegisterRequest;
import com.finwise.backend.entity.User;
import com.finwise.backend.repository.UserRepository;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.security.web.context.HttpSessionSecurityContextRepository;
import jakarta.servlet.http.HttpServletRequest;

@Service
public class AuthService {

    private final UserRepository userRepository;
    private final PasswordEncoder passwordEncoder;

    public AuthService(UserRepository userRepository, PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.passwordEncoder = passwordEncoder;
    }

    public String register(RegisterRequest request) {

        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email is already registered");
        }

        User user = new User();
        user.setFullName(request.getFullName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole("USER");

        userRepository.save(user);

        return "Registration successful";
    }

public AuthResponse login(LoginRequest request, HttpServletRequest httpRequest) {

    User user = userRepository.findByEmail(request.getEmail())
            .orElseThrow(() -> new RuntimeException("Invalid email or password"));

    if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
        throw new RuntimeException("Invalid email or password");
    }

    var authentication = new UsernamePasswordAuthenticationToken(
            user.getEmail(),
            null,
            java.util.List.of(
                    new org.springframework.security.core.authority.SimpleGrantedAuthority("ROLE_USER")
            )
    );

    SecurityContextHolder.getContext().setAuthentication(authentication);

    var context = SecurityContextHolder.getContext();

    var session = httpRequest.getSession(true);

    session.setAttribute(
            HttpSessionSecurityContextRepository.SPRING_SECURITY_CONTEXT_KEY,
            context
    );

    return new AuthResponse(
            user.getId(),
            user.getFullName(),
            user.getEmail(),
            user.getRole()
    );
}
}