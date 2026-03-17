package com.ats.service;

import org.apache.pdfbox.pdmodel.PDDocument;
import org.apache.pdfbox.text.PDFTextStripper;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.util.*;
import java.util.regex.Matcher;
import java.util.regex.Pattern;

@Service
public class ResumeParsingService {

    private static final List<String> SKILL_KEYWORDS = Arrays.asList(
        "java", "python", "javascript", "react", "angular", "node", 
        "spring", "mongodb", "sql", "aws", "docker", "kubernetes",
        "html", "css", "typescript", "git", "rest", "api", "flask",
        "django", "vue", "express", "postgresql", "mysql", "springboot"
    );

    private static final List<String> EDUCATION_KEYWORDS = Arrays.asList(
        "bachelor", "master", "phd", "b.tech", "m.tech", "bsc", "msc", 
        "degree", "university", "college", "engineering", "computer science"
    );

    public Map<String, Object> parseResume(MultipartFile file) throws IOException {
        String text = extractTextFromPDF(file);
        return parseResumeData(text);
    }

    private String extractTextFromPDF(MultipartFile file) throws IOException {
        try (PDDocument document = PDDocument.load(file.getInputStream())) {
            PDFTextStripper pdfStripper = new PDFTextStripper();
            return pdfStripper.getText(document);
        }
    }

    private Map<String, Object> parseResumeData(String text) {
        Map<String, Object> data = new HashMap<>();
        String[] lines = text.split("\n");
        List<String> cleanLines = new ArrayList<>();
        
        for (String line : lines) {
            String cleanLine = line.trim();
            if (!cleanLine.isEmpty()) {
                cleanLines.add(cleanLine);
            }
        }

        // Extract basic information
        data.put("name", extractName(cleanLines));
        data.put("email", extractEmail(text));
        data.put("phone", extractPhone(text));
        data.put("skills", extractSkills(text));
        data.put("education", extractEducation(cleanLines));
        data.put("experience", extractExperience(text));
        data.put("location", extractLocation(cleanLines));
        data.put("about", extractSummary(cleanLines));
        data.put("resumeText", text);

        return data;
    }

    private String extractName(List<String> lines) {
        if (!lines.isEmpty()) {
            return lines.get(0);
        }
        return "";
    }

    private String extractEmail(String text) {
        Pattern emailPattern = Pattern.compile("\\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\\.[A-Z|a-z]{2,}\\b");
        Matcher matcher = emailPattern.matcher(text);
        if (matcher.find()) {
            return matcher.group();
        }
        return "";
    }

    private String extractPhone(String text) {
        Pattern phonePattern = Pattern.compile("[\\+\\(]?[1-9][0-9 .\\-\\(\\)]{8,}[0-9]");
        Matcher matcher = phonePattern.matcher(text);
        if (matcher.find()) {
            return matcher.group();
        }
        return "";
    }

    private List<String> extractSkills(String text) {
        List<String> foundSkills = new ArrayList<>();
        String textLower = text.toLowerCase();
        
        for (String skill : SKILL_KEYWORDS) {
            if (textLower.contains(skill)) {
                foundSkills.add(capitalize(skill));
            }
        }
        
        return new ArrayList<>(new HashSet<>(foundSkills)); // Remove duplicates
    }

    private String extractEducation(List<String> lines) {
        for (String line : lines) {
            String lineLower = line.toLowerCase();
            for (String keyword : EDUCATION_KEYWORDS) {
                if (lineLower.contains(keyword)) {
                    return line;
                }
            }
        }
        return "";
    }

    private String extractExperience(String text) {
        Pattern expPattern = Pattern.compile("(\\d+)\\+?\\s*(?:years?|yrs?)", Pattern.CASE_INSENSITIVE);
        Matcher matcher = expPattern.matcher(text);
        if (matcher.find()) {
            return matcher.group(1) + " years";
        }
        return "";
    }

    private String extractLocation(List<String> lines) {
        List<String> locationKeywords = Arrays.asList("location:", "address:", "city:");
        for (String line : lines) {
            String lineLower = line.toLowerCase();
            for (String keyword : locationKeywords) {
                if (lineLower.contains(keyword)) {
                    if (line.contains(":")) {
                        String[] parts = line.split(":", 2);
                        if (parts.length > 1) {
                            return parts[1].trim();
                        }
                    }
                    return line;
                }
            }
        }
        return "";
    }

    private String extractSummary(List<String> lines) {
        List<String> summaryKeywords = Arrays.asList("summary", "objective", "profile", "about");
        for (int i = 0; i < lines.size(); i++) {
            String lineLower = lines.get(i).toLowerCase();
            for (String keyword : summaryKeywords) {
                if (lineLower.contains(keyword)) {
                    StringBuilder summary = new StringBuilder();
                    for (int j = i + 1; j < Math.min(i + 4, lines.size()); j++) {
                        summary.append(lines.get(j)).append(" ");
                    }
                    return summary.toString().trim();
                }
            }
        }
        return "";
    }

    private String capitalize(String str) {
        if (str == null || str.isEmpty()) {
            return str;
        }
        return str.substring(0, 1).toUpperCase() + str.substring(1).toLowerCase();
    }

    public double calculateMatchScore(String resumeText, String jobDescription) {
        // Simple keyword matching algorithm
        String[] resumeWords = resumeText.toLowerCase().split("\\W+");
        String[] jobWords = jobDescription.toLowerCase().split("\\W+");
        
        Set<String> resumeSet = new HashSet<>(Arrays.asList(resumeWords));
        Set<String> jobSet = new HashSet<>(Arrays.asList(jobWords));
        
        // Find common words
        Set<String> commonWords = new HashSet<>(resumeSet);
        commonWords.retainAll(jobSet);
        
        // Calculate match percentage
        if (jobSet.isEmpty()) {
            return 0.0;
        }
        
        double matchScore = (double) commonWords.size() / jobSet.size() * 100;
        return Math.min(matchScore, 100.0); // Cap at 100%
    }
}