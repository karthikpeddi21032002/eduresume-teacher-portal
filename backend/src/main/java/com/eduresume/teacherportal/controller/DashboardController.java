package com.eduresume.teacherportal.controller;

import com.eduresume.teacherportal.service.DashboardService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;
import java.util.Map;

@RestController
@RequestMapping("/api/dashboard")
@RequiredArgsConstructor
@Tag(name = "Dashboard", description = "Overview of your application pipeline and profile progress")
@SecurityRequirement(name = "bearerAuth")
public class DashboardController {

    private final DashboardService dashboardService;

    @Operation(summary = "Get dashboard stats",
               description = "Returns counts for total applications, shortlisted, interviews scheduled, selected, and profile completion percentage.")
    @ApiResponse(responseCode = "200", description = "Dashboard statistics")
    @GetMapping("/stats")
    public ResponseEntity<Map<String, Object>> getStats(Principal principal) {
        return ResponseEntity.ok(dashboardService.getStats(principal.getName()));
    }
}
