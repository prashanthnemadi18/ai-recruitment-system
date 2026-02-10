package com.ats.service;

import com.ats.model.Application;
import com.ats.repository.ApplicationRepository;
import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.Arrays;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

@Service
public class ApplicationService {

    @Autowired
    private ApplicationRepository applicationRepository;

    private final RestTemplate restTemplate = new RestTemplate();
    private static final String AI_SERVICE_URL = "http://localhost:5000/api/analyze";

    public Application submitApplication(MultipartFile resume, String skills, 
                                        double cgpa, String education, 
                                        String jobId, String candidateId) {
        try {
            // Extract text from PDF
            String resumeText = extractTextFromPDF(resume);
            
            // Call AI service for match score
            double matchScore = getMatchScore(resumeText, jobId);
            
            Application application = new Application();
            application.setCandidateId(candidateId);
            application.setJobId(jobId);
            application.setResumeText(resumeText);
            application.setSkills(Arrays.asList(skills.split(",")));
            application.setCgpa(cgpa);
            application.setEducation(education);
            application.setMatchScore(matchScore);
            application.setShortlisted(false);
            
            return applicationRepository.save(application);
        } catch (Exception e) {
            throw new RuntimeException("Failed to process application", e);
        }
    }

    private String extractTextFromPDF(MultipartFile file) throws IOException {
        PDDocument document = PDDocument.load(file.getInputStream());
        PDFTextStripper stripper = new PDFTextStripper();
        String text = stripper.getText(document);
        document.close();
        return text;
    }

    private double getMatchScore(String resumeText, String jobId) {
        try {
            Map<String, String> request = new HashMap<>();
            request.put("resumeText", resumeText);
            request.put("jobId", jobId);
            
            Map<String, Object> response = restTemplate.postForObject(
                AI_SERVICE_URL, request, Map.class
            );
            
            return (double) response.get("matchScore");
        } catch (Exception e) {
            // Fallback if AI service is unavailable
            return 0.0;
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
