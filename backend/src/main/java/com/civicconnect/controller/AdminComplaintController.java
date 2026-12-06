
package com.civicconnect.controller;

import com.civicconnect.dto.request.ComplaintStatusUpdateRequest;
import com.civicconnect.dto.response.ApiResponse;
import com.civicconnect.dto.response.ComplaintHistoryResponse;
import com.civicconnect.dto.response.ComplaintResponse;

import com.civicconnect.entity.Complaint;
import com.civicconnect.entity.User;

import com.civicconnect.service.ComplaintService;
import com.civicconnect.service.ComplaintHistoryService;
import com.civicconnect.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/admin/complaints")
@CrossOrigin(origins = "http://localhost:5173")
public class AdminComplaintController {

    private final ComplaintService complaintService;
    private final ComplaintHistoryService complaintHistoryService;
    private final UserService userService;

    public AdminComplaintController(
            ComplaintService complaintService,
            ComplaintHistoryService complaintHistoryService,
            UserService userService) {

        this.complaintService = complaintService;
        this.complaintHistoryService = complaintHistoryService;
        this.userService = userService;
    }

    // Get all complaints (Admin)
    @GetMapping
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ComplaintResponse>>> getAllComplaints() {

        List<ComplaintResponse> complaints =
                complaintService.getAllComplaints()
                        .stream()
                        .map(this::mapToResponse)
                        .toList();

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "All complaints fetched successfully!",
                        complaints
                )
        );
    }

    // Assign complaint to a department (Admin)
  @PutMapping("/{complaintId}/assign/{departmentId}")
@Transactional
public ResponseEntity<ApiResponse<ComplaintResponse>> assignDepartment(
        @PathVariable Long complaintId,
        @PathVariable Long departmentId,
        Authentication authentication) {

    User admin = userService.getUserByEmail(authentication.getName())
            .orElseThrow(() -> new RuntimeException("Admin user not found"));

    Complaint complaint = complaintService.assignDepartment(
            complaintId,
            departmentId,
            admin.getId()
    );

    return ResponseEntity.ok(new ApiResponse<>(
            true,
            "Complaint assigned to department successfully!",
            mapToResponse(complaint)
    ));
}

    // Update complaint status and record admin identity
    @PutMapping("/{complaintId}/status")
    @Transactional
    public ResponseEntity<ApiResponse<ComplaintResponse>> updateComplaintStatus(
            @PathVariable Long complaintId,
            @Valid @RequestBody ComplaintStatusUpdateRequest request,
            Authentication authentication) {

        User admin = userService.getUserByEmail(authentication.getName())
                .orElseThrow(() ->
                        new RuntimeException("Admin user not found"));

        Complaint complaint = complaintService.updateComplaintStatus(
                complaintId,
                request.getStatus(),
                request.getRemarks(),
                admin.getId()
        );

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Complaint status updated successfully!",
                        mapToResponse(complaint)
                )
        );
    }

    // Get complaint status history (Admin)
    @GetMapping("/{complaintId}/history")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ComplaintHistoryResponse>>> getComplaintHistory(
            @PathVariable Long complaintId) {

        List<ComplaintHistoryResponse> history =
                complaintHistoryService.getHistoryByComplaint(complaintId);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Complaint history fetched successfully!",
                        history
                )
        );
    }

    // Convert Complaint entity to ComplaintResponse
    private ComplaintResponse mapToResponse(Complaint complaint) {

        ComplaintResponse response = new ComplaintResponse();

        response.setId(complaint.getId());
        response.setTitle(complaint.getTitle());
        response.setDescription(complaint.getDescription());
        response.setCategory(complaint.getCategory());
        response.setImageUrl(complaint.getImageUrl());
        response.setLocation(complaint.getLocation());
        response.setLatitude(complaint.getLatitude());
        response.setLongitude(complaint.getLongitude());
        response.setStatus(complaint.getStatus());

        if (complaint.getDepartment() != null) {
            response.setDepartmentName(
                    complaint.getDepartment().getDepartmentName()
            );
        }

        if (complaint.getUser() != null) {
            response.setCitizenName(
                    complaint.getUser().getName()
            );
        }

        response.setAdminRemarks(complaint.getAdminRemarks());
        response.setCreatedAt(complaint.getCreatedAt());
        response.setUpdatedAt(complaint.getUpdatedAt());

        return response;
    }
}
