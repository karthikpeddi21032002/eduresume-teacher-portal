package com.eduresume.teacherportal.controller;

import com.eduresume.teacherportal.exception.GlobalExceptionHandler.ErrorResponse;
import com.eduresume.teacherportal.service.JobService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/jobs")
@RequiredArgsConstructor
@Tag(name = "Jobs", description = "Search and view job postings from institutions")
@SecurityRequirement(name = "bearerAuth")
public class JobController {

    private final JobService jobService;

    @Operation(summary = "Search job postings",
               description = "All query parameters are optional. Returns active jobs from the Institution Portal that match the filters.")
    @ApiResponse(responseCode = "200", description = "Matching job list")
    @GetMapping
    public ResponseEntity<List<Map<String, Object>>> search(
            @RequestParam(required = false) String city,
            @RequestParam(required = false) String subject,
            @RequestParam(required = false) String employmentType,
            @RequestParam(required = false) Double minSalary,
            @RequestParam(required = false) Double maxSalary) {
        return ResponseEntity.ok(jobService.searchJobs(city, subject, employmentType, minSalary, maxSalary));
    }

    @Operation(summary = "Get job details by ID")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Job details"),
        @ApiResponse(responseCode = "404", description = "Job not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @GetMapping("/{id}")
    public ResponseEntity<Map<String, Object>> getById(@PathVariable Long id) {
        return ResponseEntity.ok(jobService.getJobById(id));
    }
}
