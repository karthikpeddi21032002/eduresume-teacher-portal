package com.eduresume.teacherportal.service;

import com.eduresume.teacherportal.dto.TeacherProfileRequest;
import com.eduresume.teacherportal.dto.TeacherProfileResponse;
import com.eduresume.teacherportal.model.TeacherProfile;
import com.eduresume.teacherportal.model.User;
import com.eduresume.teacherportal.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.ArrayList;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class TeacherProfileService {

    private final TeacherProfileRepository profileRepository;
    private final UserRepository userRepository;
    private final QualificationRepository qualificationRepository;
    private final WorkExperienceRepository experienceRepository;
    private final TeacherSubjectRepository subjectRepository;

    @Value("${file.upload-dir}")
    private String uploadDir;

    public TeacherProfileResponse createOrUpdate(TeacherProfileRequest request, String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        Optional<TeacherProfile> existing = profileRepository.findByUserId(user.getId());
        TeacherProfile profile = existing.orElseGet(() -> TeacherProfile.builder().user(user).build());
        profile.setCurrentCity(request.getCurrentCity());
        profile.setCurrentState(request.getCurrentState());
        profile.setExpectedSalary(request.getExpectedSalary());
        profile.setTotalExperience(request.getTotalExperience());
        profile.setProfileSummary(request.getProfileSummary());
        profile = profileRepository.save(profile);
        updateCompletionStatus(profile);
        return toResponse(profile, user);
    }

    public TeacherProfileResponse getByEmail(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId())
                .orElseGet(() -> {
                    TeacherProfile p = TeacherProfile.builder().user(user).build();
                    return profileRepository.save(p);
                });
        return toResponse(profile, user);
    }

    public String uploadResume(MultipartFile file, String email) throws IOException {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        Path uploadPath = Paths.get(uploadDir);
        if (!Files.exists(uploadPath)) Files.createDirectories(uploadPath);
        String filename = "resume_" + user.getId() + "_" + file.getOriginalFilename();
        Path filePath = uploadPath.resolve(filename);
        Files.copy(file.getInputStream(), filePath,
                java.nio.file.StandardCopyOption.REPLACE_EXISTING);
        profile.setResumeUrl("/uploads/" + filename);
        profileRepository.save(profile);
        return profile.getResumeUrl();
    }

    private void updateCompletionStatus(TeacherProfile profile) {
        boolean hasCity = profile.getCurrentCity() != null;
        boolean hasSummary = profile.getProfileSummary() != null;
        boolean hasExperience = profile.getTotalExperience() != null;
        boolean hasSalary = profile.getExpectedSalary() != null;
        boolean hasQuals = !qualificationRepository.findByTeacherProfileId(profile.getId()).isEmpty();
        boolean hasSubjects = !subjectRepository.findByTeacherProfileId(profile.getId()).isEmpty();
        boolean completed = hasCity && hasSummary && hasExperience && hasSalary && hasQuals && hasSubjects;
        profile.setProfileCompleted(completed);
        profileRepository.save(profile);
    }

    private int calcCompletionPercentage(TeacherProfile profile, User user) {
        int score = 0;
        if (profile.getCurrentCity() != null) score += 15;
        if (profile.getProfileSummary() != null) score += 15;
        if (profile.getTotalExperience() != null) score += 15;
        if (profile.getExpectedSalary() != null) score += 15;
        if (profile.getResumeUrl() != null) score += 10;
        if (!qualificationRepository.findByTeacherProfileId(profile.getId()).isEmpty()) score += 15;
        if (!subjectRepository.findByTeacherProfileId(profile.getId()).isEmpty()) score += 15;
        return score;
    }

    private TeacherProfileResponse toResponse(TeacherProfile p, User user) {
        return TeacherProfileResponse.builder()
                .id(p.getId())
                .userId(user.getId())
                .firstName(user.getFirstName())
                .lastName(user.getLastName())
                .email(user.getEmail())
                .mobile(user.getMobile())
                .currentCity(p.getCurrentCity())
                .currentState(p.getCurrentState())
                .expectedSalary(p.getExpectedSalary())
                .totalExperience(p.getTotalExperience())
                .resumeUrl(p.getResumeUrl())
                .profileSummary(p.getProfileSummary())
                .profileCompleted(p.getProfileCompleted())
                .completionPercentage(calcCompletionPercentage(p, user))
                .build();
    }
}
