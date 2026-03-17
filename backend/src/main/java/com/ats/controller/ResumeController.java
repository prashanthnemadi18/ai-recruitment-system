package com.ats.controller;

import com.ats.service.ResumeParsingService;
import com.ats.service.JobService;
import com.ats.model.Job;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.Map;
import java.util.HashMap;

@RestController
@RequestMapping("/api/resume")
@CrossOrigin(origins = "*")
public class ResumeController {

    @Autowired
    private ResumeParsingService resumeParsingService;

    @Autowired
    private JobService jobService;

    @PostMapping("/parse")
    public ResponseEntity<?> parseResume(@RequestParam("resume") MultipartFile file) {
        try {
            if (file.isEmpty()) {
                return ResponseEntity.badRequest().body(Map.of("error", "No resume file provided"));
            }

            if (!file.getContentType().equals("application/pdf")) {
                return ResponseEntity.badRequest().body(Map.of("error", "Only PDF files are supported"));
            }

            Map<String, Object> parsedData = resumeParsingService.parseResume(file);
            
            return ResponseEntity.ok(Map.of(
                "status", "success",
                "data", parsedData
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                "error", "Failed to parse resume: " + e.getMessage()
            ));
        }
    }

    @PostMapping("/analyze")
    public ResponseEntity<?> analyzeResume(@RequestBody Map<String, Object> request) {
        try {
            String resumeText = (String) request.get("resumeText");
            String jobId = (String) request.get("jobId");

            if (resumeText == null || jobId == null) {
                return ResponseEntity.badRequest().body(Map.of(
                    "error", "resumeText and jobId are required"
                ));
            }

            // Get job description
            Job job = jobService.getJobById(jobId);
            if (job == null) {
                return ResponseEntity.badRequest().body(Map.of(
                    "error", "Job not found"
                ));
            }

            String jobDescription = job.getDescription() + " " + 
                                  String.join(" ", job.getRequiredSkills());

            double matchScore = resumeParsingService.calculateMatchScore(resumeText, jobDescription);

            return ResponseEntity.ok(Map.of(
                "matchScore", Math.round(matchScore * 100.0) / 100.0,
                "status", "success"
            ));
        } catch (Exception e) {
            return ResponseEntity.badRequest().body(Map.of(
                "error", "Failed to analyze resume: " + e.getMessage(),
                "status", "failed"
            ));
        }
    }
}