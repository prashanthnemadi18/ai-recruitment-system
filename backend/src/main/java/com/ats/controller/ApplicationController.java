package com.ats.controller;

import com.ats.model.Application;
import com.ats.model.User;
import com.ats.service.ApplicationService;
import com.ats.service.UserService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import javax.crypto.SecretKey;
import java.nio.charset.StandardCharsets;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @Autowired
    private UserService userService;

    private static final String SECRET_KEY = "your-secret-key-here-must-be-at-least-256-bits-long-for-hs256";
    private final SecretKey key = Keys.hmacShaKeyFor(SECRET_KEY.getBytes(StandardCharsets.UTF_8));

    @PostMapping
    public ResponseEntity<?> submitApplication(
            @RequestHeader(value = "Authorization", required = false) String token,
            @RequestBody Map<String, Object> request) {
        
        try {
            System.out.println("=== Application Submission Request ===");
            System.out.println("Token: " + (token != null ? "Present" : "Missing"));
            System.out.println("Request body: " + request);
            
            if (token == null || token.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "Authorization token is missing"));
            }
            
            // Extract email from token and get user
            String email = extractEmailFromToken(token);
            System.out.println("Extracted email: " + email);
            
            User user = userService.getUserByEmail(email);
            System.out.println("Found user: " + user.getName() + " (ID: " + user.getId() + ")");
            
            String jobId = (String) request.get("jobId");
            String skills = (String) request.get("skills");
            String cgpaStr = request.get("cgpa") != null ? request.get("cgpa").toString() : "0";
            double cgpa = Double.parseDouble(cgpaStr);
            String education = (String) request.get("education");
            
            System.out.println("JobId: " + jobId);
            System.out.println("Skills: " + skills);
            System.out.println("CGPA: " + cgpa);
            System.out.println("Education: " + education);
            
            Application application = applicationService.submitApplication(
                jobId, user.getId(), skills, cgpa, education
            );
            
            System.out.println("Application created successfully with ID: " + application.getId());
            return ResponseEntity.ok(application);
        } catch (Exception e) {
            System.err.println("Error submitting application: " + e.getMessage());
            e.printStackTrace();
            return ResponseEntity.badRequest().body(Map.of("error", e.getMessage()));
        }
    }

    @GetMapping
    public ResponseEntity<List<Application>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }

    @PutMapping("/{id}/shortlist")
    public ResponseEntity<?> shortlistCandidate(@PathVariable String id) {
        applicationService.shortlistCandidate(id);
        return ResponseEntity.ok(Map.of("message", "Candidate shortlisted"));
    }

    private String extractEmailFromToken(String token) {
        try {
            if (token.startsWith("Bearer ")) {
                token = token.substring(7);
            }
            
            Claims claims = Jwts.parserBuilder()
                    .setSigningKey(key)
                    .build()
                    .parseClaimsJws(token)
                    .getBody();
            
            return claims.getSubject(); // Email is stored in subject
        } catch (Exception e) {
            throw new RuntimeException("Invalid token: " + e.getMessage());
        }
    }
}
