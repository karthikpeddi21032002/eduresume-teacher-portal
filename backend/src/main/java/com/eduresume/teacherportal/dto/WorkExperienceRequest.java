package com.eduresume.teacherportal.dto;

import lombok.Data;

@Data
public class WorkExperienceRequest {
    private String institutionName;
    private String designation;
    private String subject;
    private Integer fromYear;
    private Integer toYear;
    private Boolean currentlyWorking;
    private String description;
}
