package com.ats.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.util.List;

@Document(collection = "jobs")
public class Job {
    @Id
    private String id;
    private String title;
    private String description;
    private List<String> requiredSkills;
    private String hrId;

    public Job() {}

    public Job(String title, String description, List<String> requiredSkills, String hrId) {
        this.title = title;
        this.description = description;
        this.requiredSkills = requiredSkills;
        this.hrId = hrId;
    }

    // Getters and Setters
    public String getId() { return id; }
    public void setId(String id) { this.id = id; }
    
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    
    public List<String> getRequiredSkills() { return requiredSkills; }
    public void setRequiredSkills(List<String> requiredSkills) { this.requiredSkills = requiredSkills; }
    
    public String getHrId() { return hrId; }
    public void setHrId(String hrId) { this.hrId = hrId; }
}
