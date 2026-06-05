package com.eduresume.teacherportal.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "qualifications")
@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class Qualification {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "teacher_profile_id")
    private TeacherProfile teacherProfile;

    @Column(name = "qualification_name", length = 100)
    private String qualificationName;

    @Column(name = "institution_name", length = 255)
    private String institutionName;

    @Column(name = "passing_year")
    private Integer passingYear;

    private Double percentage;
}
