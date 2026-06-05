package com.eduresume.teacherportal.repository;

import com.eduresume.teacherportal.model.WorkExperience;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface WorkExperienceRepository extends JpaRepository<WorkExperience, Long> {
    List<WorkExperience> findByTeacherProfileId(Long profileId);
}
