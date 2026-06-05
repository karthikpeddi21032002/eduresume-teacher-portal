package com.eduresume.teacherportal.dto;

import lombok.Data;
import java.math.BigDecimal;

@Data
public class TeacherProfileRequest {
    private String currentCity;
    private String currentState;
    private BigDecimal expectedSalary;
    private Double totalExperience;
    private String profileSummary;
}
