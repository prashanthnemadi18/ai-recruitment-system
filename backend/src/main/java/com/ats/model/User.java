package com.ats.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "users")
public class User {
    @Id
    private String id;
    private String name;
    private String email;
    private String password;
    private String role; // candidate or hr
    
    // Extended profile fields for candidates
    private String phone;
    private String location;
    private String headline; // Professional headline
    private String about; // About/Summary
    private List<String> skills;
    private String education;
    private Double cgpa;
    private String experience; // Years of experience
    private String resumeUrl; // Path to uploaded resume
    private String profilePicture;
    private List<WorkExperience> workHistory;
    
    public User() {}

    public User(String name, String email, String password, String role) {
        this.name = name;
        this.email = email;
        this.password = password;
        this.role = role;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getName() { return name; }
    public void setName(String name) { this.name = name; }
    
    public String getEmail() { return email; }
    public void setEmail(String email) { this.email = email; }
    
    public String getPassword() { return password; }
    public void setPassword(String password) { this.password = password; }
    
    public String getRole() { return role; }
    public void setRole(String role) { this.role = role; }
    
    public String getPhone() { return phone; }
    public void setPhone(String phone) { this.phone = phone; }
    
    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }
    
    public String getHeadline() { return headline; }
    public void setHeadline(String headline) { this.headline = headline; }
    
    public String getAbout() { return about; }
    public void setAbout(String about) { this.about = about; }
    
    public List<String> getSkills() { return skills; }
    public void setSkills(List<String> skills) { this.skills = skills; }
    
    public String getEducation() { return education; }
    public void setEducation(String education) { this.education = education; }
    
    public Double getCgpa() { return cgpa; }
    public void setCgpa(Double cgpa) { this.cgpa = cgpa; }
    
    public String getExperience() { return experience; }
    public void setExperience(String experience) { this.experience = experience; }
    
    public String getResumeUrl() { return resumeUrl; }
    public void setResumeUrl(String resumeUrl) { this.resumeUrl = resumeUrl; }
    
    public String getProfilePicture() { return profilePicture; }
    public void setProfilePicture(String profilePicture) { this.profilePicture = profilePicture; }
    
    public List<WorkExperience> getWorkHistory() { return workHistory; }
    public void setWorkHistory(List<WorkExperience> workHistory) { this.workHistory = workHistory; }
    
    // Inner class for work experience
    public static class WorkExperience {
        private String company;
        private String position;
        private String duration;
        private String description;
        
        public WorkExperience() {}
        
        public String getCompany() { return company; }
        public void setCompany(String company) { this.company = company; }
        
        public String getPosition() { return position; }
        public void setPosition(String position) { this.position = position; }
        
        public String getDuration() { return duration; }
        public void setDuration(String duration) { this.duration = duration; }
        
        public String getDescription() { return description; }
        public void setDescription(String description) { this.description = description; }
    }
}
