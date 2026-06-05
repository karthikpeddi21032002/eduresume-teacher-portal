package com.eduresume.teacherportal.repository;

import com.eduresume.teacherportal.model.TeacherProfile;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;

public interface TeacherProfileRepository extends JpaRepository<TeacherProfile, Long> {
    Optional<TeacherProfile> findByUserId(Long userId);
}
