package com.eduresume.teacherportal.service;

import com.eduresume.teacherportal.model.SavedJob;
import com.eduresume.teacherportal.model.TeacherProfile;
import com.eduresume.teacherportal.model.User;
import com.eduresume.teacherportal.repository.SavedJobRepository;
import com.eduresume.teacherportal.repository.TeacherProfileRepository;
import com.eduresume.teacherportal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class SavedJobService {

    private final SavedJobRepository savedJobRepository;
    private final TeacherProfileRepository profileRepository;
    private final UserRepository userRepository;
    private final JobService jobService;

    public SavedJob save(Long jobId, String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        if (savedJobRepository.existsByTeacherProfileIdAndJobId(profile.getId(), jobId)) {
            throw new RuntimeException("Job already saved");
        }
        Map<String, Object> job = jobService.getJobById(jobId);
        SavedJob savedJob = SavedJob.builder()
                .teacherProfile(profile)
                .jobId(jobId)
                .jobTitle(job.getOrDefault("title", "").toString())
                .institutionName(job.getOrDefault("institutionName", "").toString())
                .city(job.getOrDefault("city", "").toString())
                .build();
        return savedJobRepository.save(savedJob);
    }

    public List<SavedJob> getAll(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        return savedJobRepository.findByTeacherProfileId(profile.getId());
    }

    public void remove(Long id, String email) {
        savedJobRepository.deleteById(id);
    }
}
