package com.ats.service;

import com.ats.model.Application;
import com.ats.model.Job;
import com.ats.model.User;
import com.ats.repository.ApplicationRepository;
import com.ats.repository.JobRepository;
import com.ats.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.Arrays;
import java.util.List;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    @Autowired
    private JobRepository jobRepository;

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private ResumeParsingService resumeParsingService;

    public Application submitApplication(String jobId, String candidateId, 
                                        String skills, double cgpa, String education) {
        try {
            System.out.println("=== ApplicationService.submitApplication ===");
            System.out.println("JobId: " + jobId);
            System.out.println("CandidateId: " + candidateId);
            System.out.println("Skills: " + skills);
            
            // Get job and user details
            Job job = jobRepository.findById(jobId).orElseThrow(() -> {
                System.err.println("Job not found with ID: " + jobId);
                return new RuntimeException("Job not found with ID: " + jobId);
            });
            System.out.println("Found job: " + job.getTitle());
            
            User candidate = userRepository.findById(candidateId).orElseThrow(() -> {
                System.err.println("User not found with ID: " + candidateId);
                return new RuntimeException("User not found with ID: " + candidateId);
            });
            System.out.println("Found candidate: " + candidate.getName());
            
            // Calculate match score using the integrated resume parsing service
            String resumeText = skills + " " + education + " " + (candidate.getAbout() != null ? candidate.getAbout() : "");
            String jobDescription = job.getDescription() + " " + String.join(" ", job.getRequiredSkills());
            double matchScore = resumeParsingService.calculateMatchScore(resumeText, jobDescription);
            System.out.println("Calculated match score: " + matchScore);
            
            Application application = new Application();
            application.setCandidateId(candidateId);
            application.setCandidateName(candidate.getName());
            application.setCandidateEmail(candidate.getEmail());
            application.setJobId(jobId);
            application.setJobTitle(job.getTitle());
            application.setResumeText(resumeText);
            application.setSkills(Arrays.asList(skills.split(",")));
            application.setCgpa(cgpa);
            application.setEducation(education);
            application.setMatchScore(matchScore);
            application.setShortlisted(false);
            application.setStatus("PENDING");
            application.setAppliedDate(LocalDateTime.now());
            
            Application saved = applicationRepository.save(application);
            System.out.println("Application saved with ID: " + saved.getId());
            
            return saved;
        } catch (Exception e) {
            System.err.println("Error in submitApplication: " + e.getMessage());
            e.printStackTrace();
            throw new RuntimeException("Failed to process application: " + e.getMessage(), e);
        }
    }

    public List<Application> getAllApplications() {
        return applicationRepository.findAll();
    }

    public void shortlistCandidate(String id) {
        Application application = applicationRepository.findById(id).orElseThrow();
        application.setShortlisted(true);
        applicationRepository.save(application);
    }
}
