package com.ats.config;

import com.ats.model.User;
import com.ats.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.stream.Collectors;

@Component
public class AdminInitializer implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Override
    public void run(String... args) throws Exception {
        // Fixed admin credentials
        String adminEmail = "prashanthnemadi@gmail.com";
        String adminPassword = "Prashanthnemadi@1857";
        String adminName = "Prashanth Nemadi";
        String adminRole = "hr";

        try {
            // Find all users with admin email (to handle duplicates)
            List<User> allUsers = userRepository.findAll();
            List<User> adminUsers = allUsers.stream()
                .filter(u -> u.getEmail().equals(adminEmail))
                .collect(Collectors.toList());

            if (adminUsers.isEmpty()) {
                // Create admin user
                User admin = new User(adminName, adminEmail, adminPassword, adminRole);
                userRepository.save(admin);
                System.out.println("========================================");
                System.out.println("✅ Admin HR user created successfully!");
                System.out.println("Email: " + adminEmail);
                System.out.println("Password: " + adminPassword);
                System.out.println("Role: " + adminRole);
                System.out.println("========================================");
            } else if (adminUsers.size() == 1) {
                System.out.println("========================================");
                System.out.println("ℹ️  Admin HR user already exists");
                System.out.println("Email: " + adminEmail);
                System.out.println("Role: " + adminUsers.get(0).getRole());
                System.out.println("========================================");
            } else {
                // Multiple duplicates found - clean up
                System.out.println("⚠️  Found " + adminUsers.size() + " duplicate admin users. Cleaning up...");
                
                // Delete all duplicates
                for (User duplicate : adminUsers) {
                    userRepository.delete(duplicate);
                }
                
                // Create a single admin user
                User admin = new User(adminName, adminEmail, adminPassword, adminRole);
                userRepository.save(admin);
                
                System.out.println("========================================");
                System.out.println("✅ Cleaned up duplicates and created admin user");
                System.out.println("Email: " + adminEmail);
                System.out.println("Password: " + adminPassword);
                System.out.println("Role: " + adminRole);
                System.out.println("========================================");
            }
        } catch (Exception e) {
            System.err.println("Error initializing admin user: " + e.getMessage());
            e.printStackTrace();
        }
    }
}
