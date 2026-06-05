package com.eduresume.teacherportal.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "work_experiences")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class WorkExperience {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "teacher_profile_id")
    private TeacherProfile teacherProfile;

    @Column(name = "institution_name", length = 255)
    private String institutionName;

    @Column(length = 255)
    private String designation;

    @Column(length = 100)
    private String subject;

    @Column(name = "from_year")
    private Integer fromYear;

    @Column(name = "to_year")
    private Integer toYear;

    @Column(name = "currently_working")
    @Builder.Default
    private Boolean currentlyWorking = false;

    @Column(columnDefinition = "TEXT")
    private String description;
}
