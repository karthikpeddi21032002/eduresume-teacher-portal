package com.eduresume.teacherportal.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "teacher_subjects")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class TeacherSubject {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "teacher_profile_id")
    private TeacherProfile teacherProfile;

    @Column(name = "subject_name", length = 100)
    private String subjectName;
}
