package com.eduresume.teacherportal.repository;

import com.eduresume.teacherportal.model.Application;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface ApplicationRepository extends JpaRepository<Application, Long> {
    List<Application> findByTeacherProfileId(Long profileId);
    List<Application> findByTeacherProfileIdAndStatus(Long profileId, Application.Status status);
    Optional<Application> findByTeacherProfileIdAndJobId(Long profileId, Long jobId);
    boolean existsByTeacherProfileIdAndJobId(Long profileId, Long jobId);
    long countByTeacherProfileIdAndStatus(Long profileId, Application.Status status);
}
