package com.example.user_profile_service.service;

import com.example.user_profile_service.model.UserProfile;
import com.example.user_profile_service.repository.UserProfileRepository;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
public class UserProfileService {
    private final UserProfileRepository repository;

    public UserProfileService(UserProfileRepository repository) {
        this.repository = repository;
    }

    public UserProfile saveProfile(UserProfile profile) {
        return repository.save(profile);
    }

    public Optional<UserProfile> getProfileByUserId(Long userId) {
        return repository.findByUserId(userId);
    }
}
