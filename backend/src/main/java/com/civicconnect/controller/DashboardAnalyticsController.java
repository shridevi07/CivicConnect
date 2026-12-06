
package com.civicconnect.controller;

import com.civicconnect.dto.response.ApiResponse;
import com.civicconnect.dto.response.DashboardAnalyticsResponse;
import com.civicconnect.security.DashboardAnalyticsService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/admin/dashboard")
@CrossOrigin(origins = "http://localhost:5173")
public class DashboardAnalyticsController {

    private final DashboardAnalyticsService dashboardAnalyticsService;

    public DashboardAnalyticsController(
            DashboardAnalyticsService dashboardAnalyticsService) {
        this.dashboardAnalyticsService = dashboardAnalyticsService;
    }

    @GetMapping("/analytics")
    public ResponseEntity<ApiResponse<DashboardAnalyticsResponse>> getDashboardAnalytics() {

        DashboardAnalyticsResponse analytics =
                dashboardAnalyticsService.getDashboardAnalytics();

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Dashboard analytics fetched successfully!",
                        analytics
                )
        );
    }
}

