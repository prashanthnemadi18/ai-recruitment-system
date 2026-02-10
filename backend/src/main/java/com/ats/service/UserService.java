package com.ats.service;

import com.ats.model.User;
import com.ats.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class UserService {
    
    @Autowired
    private UserRepository userRepository;
    
    public User getUserByEmail(String email) {
        User user = userRepository.findByEmail(email);
        if (user == null) {
            throw new RuntimeException("User not found");
        }
        return user;
    }
    
    public User updateProfile(String email, User updatedUser) {
        User user = getUserByEmail(email);
        
        // Update profile fields
        if (updatedUser.getName() != null) user.setName(updatedUser.getName());
        if (updatedUser.getPhone() != null) user.setPhone(updatedUser.getPhone());
        if (updatedUser.getLocation() != null) user.setLocation(updatedUser.getLocation());
        if (updatedUser.getHeadline() != null) user.setHeadline(updatedUser.getHeadline());
        if (updatedUser.getAbout() != null) user.setAbout(updatedUser.getAbout());
        if (updatedUser.getSkills() != null) user.setSkills(updatedUser.getSkills());
        if (updatedUser.getEducation() != null) user.setEducation(updatedUser.getEducation());
        if (updatedUser.getCgpa() != null) user.setCgpa(updatedUser.getCgpa());
        if (updatedUser.getExperience() != null) user.setExperience(updatedUser.getExperience());
        if (updatedUser.getResumeUrl() != null) user.setResumeUrl(updatedUser.getResumeUrl());
        if (updatedUser.getWorkHistory() != null) user.setWorkHistory(updatedUser.getWorkHistory());
        
        return userRepository.save(user);
    }
}
