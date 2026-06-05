package com.eduresume.teacherportal.controller;

import com.eduresume.teacherportal.exception.GlobalExceptionHandler.ErrorResponse;
import com.eduresume.teacherportal.model.SavedJob;
import com.eduresume.teacherportal.service.SavedJobService;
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
@RequestMapping("/api/saved-jobs")
@RequiredArgsConstructor
@Tag(name = "Saved Jobs", description = "Bookmark jobs to apply later")
@SecurityRequirement(name = "bearerAuth")
public class SavedJobController {

    private final SavedJobService savedJobService;

    @Operation(summary = "Save a job", description = "Pass `{\"jobId\": 1}` to bookmark a job posting.")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Job saved"),
        @ApiResponse(responseCode = "409", description = "Job already saved",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PostMapping
    public ResponseEntity<SavedJob> save(@RequestBody Map<String, Long> body, Principal principal) {
        return ResponseEntity.ok(savedJobService.save(body.get("jobId"), principal.getName()));
    }

    @Operation(summary = "Get all saved jobs")
    @ApiResponse(responseCode = "200", description = "List of saved job records")
    @GetMapping
    public ResponseEntity<List<SavedJob>> getAll(Principal principal) {
        return ResponseEntity.ok(savedJobService.getAll(principal.getName()));
    }

    @Operation(summary = "Remove a saved job", description = "Pass the saved-job record ID (not the job ID).")
    @ApiResponses({
        @ApiResponse(responseCode = "204", description = "Removed"),
        @ApiResponse(responseCode = "404", description = "Saved job record not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> remove(@PathVariable Long id, Principal principal) {
        savedJobService.remove(id, principal.getName());
        return ResponseEntity.noContent().build();
    }
}
