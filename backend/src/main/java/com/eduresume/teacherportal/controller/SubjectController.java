package com.eduresume.teacherportal.controller;

import com.eduresume.teacherportal.exception.GlobalExceptionHandler.ErrorResponse;
import com.eduresume.teacherportal.service.SubjectService;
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
@RequestMapping("/api/subjects")
@RequiredArgsConstructor
@Tag(name = "Subjects", description = "Select the subjects you are qualified to teach")
@SecurityRequirement(name = "bearerAuth")
public class SubjectController {

    private final SubjectService subjectService;

    @Operation(summary = "Get my selected subjects")
    @ApiResponse(responseCode = "200", description = "List of subject names")
    @GetMapping
    public ResponseEntity<List<String>> getAll(Principal principal) {
        return ResponseEntity.ok(subjectService.getAll(principal.getName()));
    }

    @Operation(summary = "Replace subject list", description = "Pass `{\"subjects\": [\"Math\", \"Science\"]}`. Replaces the entire list.")
    @ApiResponses({
        @ApiResponse(responseCode = "200", description = "Updated subject list"),
        @ApiResponse(responseCode = "400", description = "Invalid request body",
                content = @Content(schema = @Schema(implementation = ErrorResponse.class)))
    })
    @PutMapping
    public ResponseEntity<List<String>> update(@RequestBody Map<String, List<String>> body,
                                                Principal principal) {
        return ResponseEntity.ok(subjectService.update(body.get("subjects"), principal.getName()));
    }
}
