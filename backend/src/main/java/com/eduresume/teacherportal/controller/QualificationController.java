package com.eduresume.teacherportal.controller;

import com.eduresume.teacherportal.dto.QualificationRequest;
import com.eduresume.teacherportal.exception.GlobalExceptionHandler.ErrorResponse;
import com.eduresume.teacherportal.model.Qualification;
import com.eduresume.teacherportal.service.QualificationService;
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
@RequestMapping("/api/qualifications")
@RequiredArgsConstructor
@Tag(name = "Qualifications", description = "Manage educational qualifications on your profile")
@SecurityRequirement(name = "bearerAuth")
public class QualificationController {

    private final QualificationService qualificationService;

    @Operation(summary = "Get my qualifications")
    @ApiResponse(responseCode = "200", description = "List of qualifications")
    @GetMapping
    public ResponseEntity<List<Qualification>> getAll(Principal principal) {
        return ResponseEntity.ok(qualificationService.getAll(principal.getName()));
    }

    @Operation(summary = "Add a qualification")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Qualification added"),
        @ApiResponse(responseCode = "400", description = "Invalid request body",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PostMapping
    public ResponseEntity<Qualification> add(@RequestBody QualificationRequest request, Principal principal) {
        return ResponseEntity.ok(qualificationService.add(request, principal.getName()));
    }

    @Operation(summary = "Delete a qualification")
    @ApiResponses({
        @ApiResponse(responseCode = "204", description = "Deleted"),
        @ApiResponse(responseCode = "404", description = "Qualification not found",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id, Principal principal) {
        qualificationService.delete(id, principal.getName());
        return ResponseEntity.noContent().build();
    }
}
