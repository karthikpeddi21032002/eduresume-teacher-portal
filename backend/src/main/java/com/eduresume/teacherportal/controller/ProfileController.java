package com.eduresume.teacherportal.controller;

import com.eduresume.teacherportal.dto.TeacherProfileRequest;
import com.eduresume.teacherportal.dto.TeacherProfileResponse;
import com.eduresume.teacherportal.exception.GlobalExceptionHandler.ErrorResponse;
import com.eduresume.teacherportal.service.TeacherProfileService;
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
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.security.Principal;

@RestController
@RequestMapping("/api/profile")
@RequiredArgsConstructor
@Tag(name = "Teacher Profile", description = "Manage teacher personal info and resume upload")
@SecurityRequirement(name = "bearerAuth")
public class ProfileController {

    private final TeacherProfileService profileService;

    @Operation(summary = "Get my profile", description = "Returns profile with completionPercentage (0–100). Auto-creates an empty profile if first login.")
    @ApiResponse(responseCode = "200", description = "Profile data")
    @GetMapping
    public ResponseEntity<TeacherProfileResponse> get(Principal principal) {
        return ResponseEntity.ok(profileService.getByEmail(principal.getName()));
    }

    @Operation(summary = "Create or update my profile")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Profile saved"),
        @ApiResponse(responseCode = "400", description = "Invalid fields",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "401", description = "Unauthorized",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PutMapping
    public ResponseEntity<TeacherProfileResponse> update(@RequestBody TeacherProfileRequest request, Principal principal) {
        return ResponseEntity.ok(profileService.createOrUpdate(request, principal.getName()));
    }

    @Operation(summary = "Upload resume (PDF/DOC)", description = "Multipart file upload. Max size 10MB. Returns the file URL.")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Resume URL"),
        @ApiResponse(responseCode = "400", description = "File is empty or unsupported type",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class))),
        @ApiResponse(responseCode = "500", description = "File upload failed",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PostMapping("/resume")
    public ResponseEntity<String> uploadResume(@RequestParam("file") MultipartFile file, Principal principal) throws IOException {
        return ResponseEntity.ok(profileService.uploadResume(file, principal.getName()));
    }
}
