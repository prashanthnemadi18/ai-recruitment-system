package com.ats.controller;

import com.ats.model.Job;
import com.ats.service.JobService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/jobs")
@CrossOrigin(origins = "*")
public class JobController {

    @Autowired
    private JobService jobService;

    @PostMapping
    public ResponseEntity<?> createJob(@RequestBody Map<String, Object> request) {
        Job job = jobService.createJob(
            (String) request.get("title"),
            (String) request.get("description"),
            (List<String>) request.get("requiredSkills"),
            (String) request.get("hrId"),
            request.get("validUntil") != null ? java.time.LocalDate.parse((String) request.get("validUntil")) : null,
            request.get("totalVacancies") != null ? (Integer) request.get("totalVacancies") : 1,
            (String) request.get("location"),
            (String) request.get("salary")
        );
        return ResponseEntity.ok(job);
    }

    @GetMapping
    public ResponseEntity<List<Job>> getAllJobs() {
        return ResponseEntity.ok(jobService.getAllJobs());
    }

    @GetMapping("/{id}")
    public ResponseEntity<Job> getJobById(@PathVariable String id) {
        return ResponseEntity.ok(jobService.getJobById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<?> deleteJob(@PathVariable String id) {
        jobService.deleteJob(id);
        return ResponseEntity.ok(Map.of("message", "Job deleted successfully"));
    }
}
