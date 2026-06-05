package com.eduresume.teacherportal.repository;

import com.eduresume.teacherportal.model.TeacherSubject;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface TeacherSubjectRepository extends JpaRepository<TeacherSubject, Long> {
    List<TeacherSubject> findByTeacherProfileId(Long profileId);
    void deleteByTeacherProfileId(Long profileId);
}
