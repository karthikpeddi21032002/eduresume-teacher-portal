package com.eduresume.teacherportal.dto;

import lombok.Builder;
import lombok.Data;
import java.math.BigDecimal;

@Data @Builder
public class TeacherProfileResponse {
    private Long id;
    private Long userId;
    private String firstName;
    private String lastName;
    private String email;
    private String mobile;
    private String currentCity;
    private String currentState;
    private BigDecimal expectedSalary;
    private Double totalExperience;
    private String resumeUrl;
    private String profileSummary;
    private Boolean profileCompleted;
    private int completionPercentage;
}
