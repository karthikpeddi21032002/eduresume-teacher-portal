package com.eduresume.teacherportal.controller;

import com.eduresume.teacherportal.dto.ApplicationResponse;
import com.eduresume.teacherportal.exception.GlobalExceptionHandler.ErrorResponse;
import com.eduresume.teacherportal.service.ApplicationService;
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

import java.security.Principal;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/applications")
@RequiredArgsConstructor
@Tag(name = "Applications", description = "Apply to jobs, track status, and withdraw applications")
@SecurityRequirement(name = "bearerAuth")
public class ApplicationController {

    private final ApplicationService applicationService;

    @Operation(summary = "Apply to a job", description = "Submit a job application. Pass `{\"jobId\": 1}` in the request body.")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Application submitted"),
        @ApiResponse(responseCode = "409", description = "Already applied to this job",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "401", description = "Unauthorized",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PostMapping
    public ResponseEntity<ApplicationResponse> apply(@RequestBody Map<String, Long> body, Principal principal) {
        return ResponseEntity.ok(applicationService.apply(body.get("jobId"), principal.getName()));
    }

    @Operation(summary = "Get all my applications", description = "Returns every application regardless of status.")
    @ApiResponse(responseCode = "200", description = "List of applications")
    @GetMapping
    public ResponseEntity<List<ApplicationResponse>> getAll(Principal principal) {
        return ResponseEntity.ok(applicationService.getMyApplications(principal.getName()));
    }

    @Operation(summary = "Filter applications by status",
               description = "Valid statuses: APPLIED, SHORTLISTED, INTERVIEW_SCHEDULED, INTERVIEW_COMPLETED, SELECTED, REJECTED")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Filtered applications"),
        @ApiResponse(responseCode = "400", description = "Invalid status value",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @GetMapping("/status/{status}")
    public ResponseEntity<List<ApplicationResponse>> getByStatus(@PathVariable String status,
                                                                   Principal principal) {
        return ResponseEntity.ok(applicationService.getByStatus(status, principal.getName()));
    }

    @Operation(summary = "Withdraw an application", description = "Only applications in APPLIED status can be withdrawn.")
    @ApiResponses({
        @ApiResponse(responseCode = "204", description = "Withdrawn successfully"),
        @ApiResponse(responseCode = "404", description = "Application not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "403", description = "Not your application or status not withdrawable",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> withdraw(@PathVariable Long id, Principal principal) {
        applicationService.withdraw(id, principal.getName());
        return ResponseEntity.noContent().build();
    }
}
