package com.eduresume.teacherportal.controller;

import com.eduresume.teacherportal.dto.WorkExperienceRequest;
import com.eduresume.teacherportal.exception.GlobalExceptionHandler.ErrorResponse;
import com.eduresume.teacherportal.model.WorkExperience;
import com.eduresume.teacherportal.service.WorkExperienceService;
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

@RestController
@RequestMapping("/api/experiences")
@RequiredArgsConstructor
@Tag(name = "Work Experience", description = "Manage your teaching and work experience entries")
@SecurityRequirement(name = "bearerAuth")
public class WorkExperienceController {

    private final WorkExperienceService experienceService;

    @Operation(summary = "Get my work experience entries")
    @ApiResponse(responseCode = "200", description = "List of work experience entries")
    @GetMapping
    public ResponseEntity<List<WorkExperience>> getAll(Principal principal) {
        return ResponseEntity.ok(experienceService.getAll(principal.getName()));
    }

    @Operation(summary = "Add a work experience entry")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Entry added"),
        @ApiResponse(responseCode = "400", description = "Invalid request body",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PostMapping
    public ResponseEntity<WorkExperience> add(@RequestBody WorkExperienceRequest request, Principal principal) {
        return ResponseEntity.ok(experienceService.add(request, principal.getName()));
    }

    @Operation(summary = "Delete a work experience entry")
    @ApiResponses({
        @ApiResponse(responseCode = "204", description = "Deleted"),
        @ApiResponse(responseCode = "404", description = "Entry not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Principal principal) {
        experienceService.delete(id, principal.getName());
        return ResponseEntity.noContent().build();
    }
}
