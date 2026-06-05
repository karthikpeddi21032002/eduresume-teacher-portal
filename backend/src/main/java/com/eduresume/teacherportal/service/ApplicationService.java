package com.eduresume.teacherportal.service;

import com.eduresume.teacherportal.dto.ApplicationResponse;
import com.eduresume.teacherportal.model.Application;
import com.eduresume.teacherportal.model.TeacherProfile;
import com.eduresume.teacherportal.model.User;
import com.eduresume.teacherportal.repository.ApplicationRepository;
import com.eduresume.teacherportal.repository.TeacherProfileRepository;
import com.eduresume.teacherportal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
@Slf4j
public class ApplicationService {

    private final ApplicationRepository applicationRepository;
    private final TeacherProfileRepository profileRepository;
    private final UserRepository userRepository;
    private final JobService jobService;
    private final RestTemplate restTemplate;

    @Value("${institution.api.url}")
    private String institutionApiUrl;

    public ApplicationResponse apply(Long jobId, String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow(
                () -> new RuntimeException("Complete your profile before applying"));
        if (applicationRepository.existsByTeacherProfileIdAndJobId(profile.getId(), jobId)) {
            throw new RuntimeException("Already applied to this job");
        }
        Map<String, Object> job = jobService.getJobById(jobId);
        Application application = Application.builder()
                .teacherProfile(profile)
                .jobId(jobId)
                .jobTitle(job.getOrDefault("title", "").toString())
                .institutionId(job.get("institutionId") != null
                        ? Long.parseLong(job.get("institutionId").toString()) : null)
                .institutionName(job.getOrDefault("institutionName", "").toString())
                .city(job.getOrDefault("city", "").toString())
                .status(Application.Status.APPLIED)
                .build();
        applicationRepository.save(application);

        // Notify institution portal
        try {
            Map<String, Object> payload = new HashMap<>();
            payload.put("teacherProfileId", profile.getId());
            payload.put("teacherName", user.getFirstName() + " " + user.getLastName());
            payload.put("teacherEmail", user.getEmail());
            payload.put("teacherPhone", user.getMobile());
            payload.put("jobId", jobId);
            HttpHeaders headers = new HttpHeaders();
            headers.setContentType(MediaType.APPLICATION_JSON);
            restTemplate.postForObject(institutionApiUrl + "/api/applications/from-teacher",
                    new HttpEntity<>(payload, headers), Object.class);
        } catch (Exception e) {
            log.warn("Could not notify institution portal: {}", e.getMessage());
        }

        return toResponse(application);
    }

    public List<ApplicationResponse> getMyApplications(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        return applicationRepository.findByTeacherProfileId(profile.getId())
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public List<ApplicationResponse> getByStatus(String status, String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        return applicationRepository.findByTeacherProfileIdAndStatus(
                profile.getId(), Application.Status.valueOf(status))
                .stream().map(this::toResponse).collect(Collectors.toList());
    }

    public void withdraw(Long id, String email) {
        Application app = applicationRepository.findById(id).orElseThrow();
        if (app.getStatus() != Application.Status.APPLIED) {
            throw new RuntimeException("Can only withdraw applications in APPLIED status");
        }
        applicationRepository.deleteById(id);
    }

    private ApplicationResponse toResponse(Application a) {
        return ApplicationResponse.builder()
                .id(a.getId())
                .jobId(a.getJobId())
                .jobTitle(a.getJobTitle())
                .institutionId(a.getInstitutionId())
                .institutionName(a.getInstitutionName())
                .city(a.getCity())
                .status(a.getStatus().name())
                .appliedAt(a.getAppliedAt())
                .interviewDate(a.getInterviewDate())
                .notes(a.getNotes())
                .build();
    }
}
