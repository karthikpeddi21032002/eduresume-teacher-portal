package com.eduresume.teacherportal.service;

import com.eduresume.teacherportal.model.TeacherProfile;
import com.eduresume.teacherportal.model.TeacherSubject;
import com.eduresume.teacherportal.model.User;
import com.eduresume.teacherportal.repository.TeacherProfileRepository;
import com.eduresume.teacherportal.repository.TeacherSubjectRepository;
import com.eduresume.teacherportal.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class SubjectService {

    private final TeacherSubjectRepository subjectRepository;
    private final TeacherProfileRepository profileRepository;
    private final UserRepository userRepository;

    @Transactional
    public List<String> update(List<String> subjects, String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        subjectRepository.deleteByTeacherProfileId(profile.getId());
        List<TeacherSubject> saved = subjects.stream()
                .map(s -> TeacherSubject.builder().teacherProfile(profile).subjectName(s).build())
                .map(subjectRepository::save)
                .collect(Collectors.toList());
        return saved.stream().map(TeacherSubject::getSubjectName).collect(Collectors.toList());
    }

    public List<String> getAll(String email) {
        User user = userRepository.findByEmail(email).orElseThrow();
        TeacherProfile profile = profileRepository.findByUserId(user.getId()).orElseThrow();
        return subjectRepository.findByTeacherProfileId(profile.getId())
                .stream().map(TeacherSubject::getSubjectName).collect(Collectors.toList());
    }
}
