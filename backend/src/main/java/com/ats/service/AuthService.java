package com.ats.service;

import com.ats.model.User;
import com.ats.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.SignatureAlgorithm;
import io.jsonwebtoken.security.Keys;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.Date;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    private static final String SECRET_KEY = "your-secret-key-here-must-be-at-least-256-bits-long-for-hs256";
    private final SecretKey key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes(StandardCharsets.UTF_8));

    public User register(String name, String email, String password, String role) {
        // Prevent registration with admin email
        if (email.equals("prashanthnemadi@gmail.com")) {
            throw new RuntimeException("This email is reserved for admin use only");
        }
        
        // Check if user already exists
        User existingUser = userRepository.findByEmail(email);
        if (existingUser != null) {
            throw new RuntimeException("User with this email already exists");
        }
        
        User user = new User(name, email, password, role);
        return userRepository.save(user);
    }

    public User login(String email, String password) {
        User user = userRepository.findByEmail(email);
        if (user != null && user.getPassword().equals(password)) {
            // Ensure admin email can only login as HR
            if (email.equals("prashanthnemadi@gmail.com") && !user.getRole().equals("hr")) {
                System.out.println("Admin email must have HR role");
                return null;
            }
            return user;
        }
        return null;
    }

    public String generateToken(User user) {
        return Jwts.builder()
                .setSubject(user.getEmail())
                .claim("userId", user.getId())
                .claim("role", user.getRole())
                .setIssuedAt(new Date())
                .setExpiration(new Date(System.currentTimeMillis() + 86400000)) // 24 hours
                .signWith(key, SignatureAlgorithm.HS256)
                .compact();
    }
}
