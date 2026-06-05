package com.eduresume.teacherportal.service;

import com.eduresume.teacherportal.dto.QualificationRequest;
import com.eduresume.teacherportal.model.Qualification;
import com.eduresume.teacherportal.model.TeacherProfile;
import com.eduresume.teacherportal.model.User;
import com.eduresume.teacherportal.repository.QualificationRepository;
import com.eduresume.teacherportal.repository.TeacherProfileRepository;
import com.eduresume.teacherportal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class QualificationService {

    private final QualificationRepository qualificationRepository;
    private final TeacherProfileRepository profileRepository;
    private final UserRepository userRepository;

    public Qualification add(QualificationRequest request, String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        Qualification q = Qualification.builder()
                .teacherProfile(profile)
                .qualificationName(request.getQualificationName())
                .institutionName(request.getInstitutionName())
                .passingYear(request.getPassingYear())
                .percentage(request.getPercentage())
                .build();
        return qualificationRepository.save(q);
    }

    public List<Qualification> getAll(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        return qualificationRepository.findByTeacherProfileId(profile.getId());
    }

    public void delete(Long id, String email) {
        qualificationRepository.deleteById(id);
    }
}
