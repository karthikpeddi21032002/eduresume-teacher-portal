package com.eduresume.teacherportal.service;

import com.eduresume.teacherportal.dto.WorkExperienceRequest;
import com.eduresume.teacherportal.model.TeacherProfile;
import com.eduresume.teacherportal.model.User;
import com.eduresume.teacherportal.model.WorkExperience;
import com.eduresume.teacherportal.repository.TeacherProfileRepository;
import com.eduresume.teacherportal.repository.UserRepository;
import com.eduresume.teacherportal.repository.WorkExperienceRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class WorkExperienceService {

    private final WorkExperienceRepository experienceRepository;
    private final TeacherProfileRepository profileRepository;
    private final UserRepository userRepository;

    public WorkExperience add(WorkExperienceRequest request, String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        WorkExperience exp = WorkExperience.builder()
                .teacherProfile(profile)
                .institutionName(request.getInstitutionName())
                .designation(request.getDesignation())
                .subject(request.getSubject())
                .fromYear(request.getFromYear())
                .toYear(request.getToYear())
                .currentlyWorking(Boolean.TRUE.equals(request.getCurrentlyWorking()))
                .description(request.getDescription())
                .build();
        return experienceRepository.save(exp);
    }

    public List<WorkExperience> getAll(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        return experienceRepository.findByTeacherProfileId(profile.getId());
    }

    public void delete(Long id, String email) {
        experienceRepository.deleteById(id);
    }
}
