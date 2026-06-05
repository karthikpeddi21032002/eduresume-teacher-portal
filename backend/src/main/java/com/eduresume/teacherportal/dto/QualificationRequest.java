package com.eduresume.teacherportal.dto;

import lombok.Data;

@Data
public class QualificationRequest {
    private String qualificationName;
    private String institutionName;
    private Integer passingYear;
    private Double percentage;
}
