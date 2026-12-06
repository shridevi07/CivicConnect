
package com.civicconnect.controller;

import com.civicconnect.dto.request.DepartmentRequest;
import com.civicconnect.dto.response.ApiResponse;
import com.civicconnect.dto.response.DepartmentResponse;
import com.civicconnect.entity.Department;
import com.civicconnect.service.DepartmentService;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "http://localhost:5173")
public class DepartmentController {

    private final DepartmentService departmentService;

    public DepartmentController(DepartmentService departmentService) {
        this.departmentService = departmentService;
    }

    // Add department
    @PostMapping
    public ResponseEntity<ApiResponse<DepartmentResponse>> addDepartment(
            @Valid @RequestBody DepartmentRequest request) {

        Department department = new Department();
        department.setDepartmentName(request.getDepartmentName());
        department.setDescription(request.getDescription());

        Department savedDepartment =
                departmentService.addDepartment(department);

        DepartmentResponse response = mapToResponse(savedDepartment);

        return ResponseEntity.status(HttpStatus.CREATED)
                .body(new ApiResponse<>(
                        true,
                        "Department added successfully!",
                        response
                ));
    }

    // Get all departments
    @GetMapping
    public ResponseEntity<ApiResponse<List<DepartmentResponse>>> getAllDepartments() {

        List<DepartmentResponse> departments =
                departmentService.getAllDepartments()
                        .stream()
                        .map(this::mapToResponse)
                        .toList();

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Departments fetched successfully!",
                        departments
                )
        );
    }

    // Get department by ID
    @GetMapping("/{id}")
    public ResponseEntity<ApiResponse<DepartmentResponse>> getDepartmentById(
            @PathVariable Long id) {

        Department department =
                departmentService.getDepartmentById(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department fetched successfully!",
                        mapToResponse(department)
                )
        );
    }

    // Update department
    @PutMapping("/{id}")
    public ResponseEntity<ApiResponse<DepartmentResponse>> updateDepartment(
            @PathVariable Long id,
            @Valid @RequestBody DepartmentRequest request) {

        Department updatedDepartment = new Department();
        updatedDepartment.setDepartmentName(request.getDepartmentName());
        updatedDepartment.setDescription(request.getDescription());

        Department savedDepartment =
                departmentService.updateDepartment(id, updatedDepartment);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department updated successfully!",
                        mapToResponse(savedDepartment)
                )
        );
    }

    // Delete department
    @DeleteMapping("/{id}")
    public ResponseEntity<ApiResponse<Void>> deleteDepartment(
            @PathVariable Long id) {

        departmentService.deleteDepartment(id);

        return ResponseEntity.ok(
                new ApiResponse<>(
                        true,
                        "Department deleted successfully!",
                        null
                )
        );
    }

    // Convert Entity to Response DTO
    private DepartmentResponse mapToResponse(Department department) {

        return new DepartmentResponse(
                department.getId(),
                department.getDepartmentName(),
                department.getDescription()
        );
    }
}

