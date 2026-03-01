package com.ats.service;

import com.ats.model.Job;
import com.ats.repository.JobRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class JobService {

    @Autowired
    private JobRepository jobRepository;

    public Job createJob(String title, String description, List<String> requiredSkills, String hrId,
                         java.time.LocalDate validUntil, int totalVacancies, String location, String salary) {
        Job job = new Job(title, description, requiredSkills, hrId, validUntil, totalVacancies, location, salary);
        return jobRepository.save(job);
    }

    public List<Job> getAllJobs() {
        return jobRepository.findAll();
    }

    public Job getJobById(String id) {
        return jobRepository.findById(id).orElseThrow();
    }

    public void deleteJob(String id) {
        jobRepository.deleteById(id);
    }
}
