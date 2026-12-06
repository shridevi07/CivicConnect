
package com.civicconnect.controller;

import com.civicconnect.dto.request.ComplaintRequest;
import com.civicconnect.dto.response.ApiResponse;
import com.civicconnect.dto.response.ComplaintHistoryResponse;
import com.civicconnect.dto.response.ComplaintResponse;

import com.civicconnect.entity.Complaint;
import com.civicconnect.entity.User;

import com.civicconnect.service.ComplaintService;
import com.civicconnect.service.ComplaintHistoryService;
import com.civicconnect.service.UserService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "http://localhost:5173")
public class ComplaintController {

    private final ComplaintService complaintService;
    private final UserService userService;
    private final ComplaintHistoryService complaintHistoryService;

    public ComplaintController(
            ComplaintService complaintService,
            UserService userService,
            ComplaintHistoryService complaintHistoryService) {

        this.complaintService = complaintService;
        this.userService = userService;
        this.complaintHistoryService = complaintHistoryService;
    }

    // Submit a new complaint
    @PostMapping
    public ResponseEntity<ApiResponse<ComplaintResponse>> createComplaint(
            @Valid @RequestBody ComplaintRequest request,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        Complaint complaint = new Complaint();

        complaint.setTitle(request.getTitle());
        complaint.setDescription(request.getDescription());
        complaint.setCategory(request.getCategory());
        complaint.setImageUrl(request.getImageUrl());
        complaint.setLocation(request.getLocation());
        complaint.setLatitude(request.getLatitude());
        complaint.setLongitude(request.getLongitude());

        Complaint savedComplaint =
                complaintService.createComplaint(complaint, user.getId());

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(
                        true,
                        "Complaint submitted successfully!",
                        mapToResponse(savedComplaint)
                ));
    }

    // Get complaints submitted by logged-in citizen
    @GetMapping("/my")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ComplaintResponse>>> getMyComplaints(
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        List<ComplaintResponse> complaints =
                complaintService.getComplaintsByUser(user.getId())
                        .stream()
                        .map(this::mapToResponse)
                        .toList();

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Your complaints fetched successfully!",
                        complaints
                )
        );
    }

    // Get a particular complaint belonging to logged-in citizen
    @GetMapping("/{id}")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<ComplaintResponse>> getComplaintById(
            @PathVariable Long id,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        Complaint complaint = complaintService.getComplaintById(id);

        if (!complaint.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to view this complaint."
            );
        }

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Complaint fetched successfully!",
                        mapToResponse(complaint)
                )
        );
    }

    // Get status history of logged-in citizen's own complaint
    @GetMapping("/{id}/history")
    @Transactional(readOnly = true)
    public ResponseEntity<ApiResponse<List<ComplaintHistoryResponse>>> getComplaintHistory(
            @PathVariable Long id,
            Authentication authentication) {

        User user = getLoggedInUser(authentication);

        Complaint complaint = complaintService.getComplaintById(id);

        if (!complaint.getUser().getId().equals(user.getId())) {
            throw new ResponseStatusException(
                    HttpStatus.FORBIDDEN,
                    "You are not allowed to view this complaint history."
            );
        }

        List<ComplaintHistoryResponse> history =
                complaintHistoryService.getHistoryByComplaint(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Complaint history fetched successfully!",
                        history
                )
        );
    }

    // Get currently logged-in user
    private User getLoggedInUser(Authentication authentication) {

        return userService.getUserByEmail(authentication.getName())
                .orElseThrow(() ->
                        new ResponseStatusException(
                                HttpStatus.NOT_FOUND,
                                "User not found"
                        ));
    }

    // Convert Complaint entity to response DTO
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
