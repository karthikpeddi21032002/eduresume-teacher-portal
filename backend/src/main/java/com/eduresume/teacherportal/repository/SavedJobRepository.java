package com.eduresume.teacherportal.repository;

import com.eduresume.teacherportal.model.SavedJob;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;
import java.util.Optional;

public interface SavedJobRepository extends JpaRepository<SavedJob, Long> {
    List<SavedJob> findByTeacherProfileId(Long profileId);
    Optional<SavedJob> findByTeacherProfileIdAndJobId(Long profileId, Long jobId);
    boolean existsByTeacherProfileIdAndJobId(Long profileId, Long jobId);
}
