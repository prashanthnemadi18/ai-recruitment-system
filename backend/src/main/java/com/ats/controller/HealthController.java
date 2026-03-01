package com.ats.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.mongodb.core.MongoTemplate;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/health")
public class HealthController {

    @Autowired
    private MongoTemplate mongoTemplate;

    @GetMapping
    public ResponseEntity<Map<String, Object>> checkHealth() {
        Map<String, Object> health = new HashMap<>();
        
        try {
            // Try to get database name - this will fail if MongoDB is not connected
            String dbName = mongoTemplate.getDb().getName();
            
            health.put("status", "UP");
            health.put("database", dbName);
            health.put("message", "MongoDB is connected successfully!");
            
            return ResponseEntity.ok(health);
        } catch (Exception e) {
            health.put("status", "DOWN");
            health.put("error", e.getMessage());
            health.put("message", "MongoDB connection failed!");
            
            return ResponseEntity.status(500).body(health);
        }
    }

    @GetMapping("/db-test")
    public ResponseEntity<Map<String, Object>> testDatabase() {
        Map<String, Object> result = new HashMap<>();
        
        try {
            // Get collection names
            var collections = mongoTemplate.getDb().listCollectionNames();
            result.put("status", "Connected");
            result.put("database", mongoTemplate.getDb().getName());
            result.put("collections", collections.into(new java.util.ArrayList<>()));
            
            return ResponseEntity.ok(result);
        } catch (Exception e) {
            result.put("status", "Error");
            result.put("error", e.getMessage());
            return ResponseEntity.status(500).body(result);
        }
    }
}
