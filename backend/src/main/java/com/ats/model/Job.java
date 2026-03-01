package com.ats.model;

import org.springframework.data.annotation.Id;
import org.springframework.data.mongodb.core.mapping.Document;
import java.time.LocalDate;
import java.util.List;

@Document(collection = "jobs")
public class Job {
    @Id
    private String id;
    private String title;
    private String description;
    private List<String> requiredSkills;
    private String hrId;
    private String status;
    private LocalDate validUntil;
    private int totalVacancies;
    private int filledVacancies;
    private String location;
    private String salary;
    private LocalDate postedDate;

    public Job() {}

    public Job(String title, String description, List<String> requiredSkills, String hrId, 
               LocalDate validUntil, int totalVacancies, String location, String salary) {
        this.title = title;
        this.description = description;
        this.requiredSkills = requiredSkills;
        this.hrId = hrId;
        this.status = "ACTIVE";
        this.validUntil = validUntil;
        this.totalVacancies = totalVacancies;
        this.filledVacancies = 0;
        this.location = location;
        this.salary = salary;
        this.postedDate = LocalDate.now();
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

    public String getStatus() { return status; }
    public void setStatus(String status) { this.status = status; }

    public LocalDate getValidUntil() { return validUntil; }
    public void setValidUntil(LocalDate validUntil) { this.validUntil = validUntil; }

    public int getTotalVacancies() { return totalVacancies; }
    public void setTotalVacancies(int totalVacancies) { this.totalVacancies = totalVacancies; }

    public int getFilledVacancies() { return filledVacancies; }
    public void setFilledVacancies(int filledVacancies) { this.filledVacancies = filledVacancies; }

    public String getLocation() { return location; }
    public void setLocation(String location) { this.location = location; }

    public String getSalary() { return salary; }
    public void setSalary(String salary) { this.salary = salary; }

    public LocalDate getPostedDate() { return postedDate; }
    public void setPostedDate(LocalDate postedDate) { this.postedDate = postedDate; }
}
