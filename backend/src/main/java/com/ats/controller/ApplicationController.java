package com.ats.controller;

import com.ats.model.Application;
import com.ats.service.ApplicationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/applications")
@CrossOrigin(origins = "*")
public class ApplicationController {

    @Autowired
    private ApplicationService applicationService;

    @PostMapping
    public ResponseEntity<?> submitApplication(
            @RequestParam("resume") MultipartFile resume,
            @RequestParam("skills") String skills,
            @RequestParam("cgpa") double cgpa,
            @RequestParam("education") String education,
            @RequestParam("jobId") String jobId,
            @RequestParam("candidateId") String candidateId) {
        
        Application application = applicationService.submitApplication(
            resume, skills, cgpa, education, jobId, candidateId
        );
        
        return ResponseEntity.ok(application);
    }

    @GetMapping
    public ResponseEntity<List<Application>> getAllApplications() {
        return ResponseEntity.ok(applicationService.getAllApplications());
    }

    @PutMapping("/{id}/shortlist")
    public ResponseEntity<?> shortlistCandidate(@PathVariable String id) {
        applicationService.shortlistCandidate(id);
        return ResponseEntity.ok("Candidate shortlisted");
    }
}
