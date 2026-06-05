package com.eduresume.teacherportal.dto;

import lombok.Builder;
import lombok.Data;
import java.time.LocalDateTime;

@Data @Builder
public class ApplicationResponse {
    private Long id;
    private Long jobId;
    private String jobTitle;
    private Long institutionId;
    private String institutionName;
    private String city;
    private String status;
    private LocalDateTime appliedAt;
    private LocalDateTime interviewDate;
    private String notes;
    private boolean alreadyApplied;
}
