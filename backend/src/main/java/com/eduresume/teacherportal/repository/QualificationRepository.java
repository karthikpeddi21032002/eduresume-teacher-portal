package com.eduresume.teacherportal.repository;

import com.eduresume.teacherportal.model.Qualification;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface QualificationRepository extends JpaRepository<Qualification, Long> {
    List<Qualification> findByTeacherProfileId(Long profileId);
}
