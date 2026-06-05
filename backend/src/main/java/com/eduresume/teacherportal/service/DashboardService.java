package com.eduresume.teacherportal.service;

import com.eduresume.teacherportal.model.Application;
import com.eduresume.teacherportal.model.TeacherProfile;
import com.eduresume.teacherportal.model.User;
import com.eduresume.teacherportal.repository.*;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.Map;

@Service
@RequiredArgsConstructor
public class DashboardService {

    private final UserRepository userRepository;
    private final TeacherProfileRepository profileRepository;
    private final ApplicationRepository applicationRepository;
    private final SavedJobRepository savedJobRepository;

    public Map<String, Object> getStats(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElse(null);
        if (profile == null) {
            return Map.of("totalApplications", 0, "shortlisted", 0, "interviews", 0,
                    "offers", 0, "savedJobs", 0, "completionPercentage", 0);
        }
        long total = applicationRepository.findByTeacherProfileId(profile.getId()).size();
        long shortlisted = applicationRepository.countByTeacherProfileIdAndStatus(
                profile.getId(), Application.Status.SHORTLISTED);
        long interviews = applicationRepository.countByTeacherProfileIdAndStatus(
                profile.getId(), Application.Status.INTERVIEW_SCHEDULED);
        long offers = applicationRepository.countByTeacherProfileIdAndStatus(
                profile.getId(), Application.Status.SELECTED);
        long saved = savedJobRepository.findByTeacherProfileId(profile.getId()).size();
        return Map.of(
                "totalApplications", total,
                "shortlisted", shortlisted,
                "interviews", interviews,
                "offers", offers,
                "savedJobs", saved,
                "profileCompleted", profile.getProfileCompleted()
        );
    }
}
