
package com.civicconnect.service;

import com.civicconnect.entity.Department;
import com.civicconnect.exception.ResourceNotFoundException;
import com.civicconnect.repository.DepartmentRepository;
import com.civicconnect.repository.ComplaintRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class DepartmentService {

    private final DepartmentRepository departmentRepository;
    private final ComplaintRepository complaintRepository;

    public DepartmentService(
            DepartmentRepository departmentRepository,
            ComplaintRepository complaintRepository) {

        this.departmentRepository = departmentRepository;
        this.complaintRepository = complaintRepository;
    }

    // Add a new department
    public Department addDepartment(Department department) {

        if (departmentRepository.findByDepartmentName(
                department.getDepartmentName()).isPresent()) {

            throw new IllegalArgumentException(
                    "Department already exists!"
            );
        }

        return departmentRepository.save(department);
    }

    // Get all departments
    public List<Department> getAllDepartments() {
        return departmentRepository.findAll();
    }

    // Get department by ID
    public Department getDepartmentById(Long id) {

        return departmentRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Department not found with ID: " + id
                        )
                );
    }

    // Update department
    @Transactional
    public Department updateDepartment(
            Long id,
            Department updatedDepartment) {

        Department department = getDepartmentById(id);

        departmentRepository.findByDepartmentName(
                updatedDepartment.getDepartmentName()
        ).ifPresent(existing -> {

            if (!existing.getId().equals(id)) {
                throw new IllegalArgumentException(
                        "Department name already exists!"
                );
            }
        });

        department.setDepartmentName(
                updatedDepartment.getDepartmentName()
        );

        department.setDescription(
                updatedDepartment.getDescription()
        );

        return departmentRepository.save(department);
    }

    // Delete department
    @Transactional
    public void deleteDepartment(Long id) {

        // Check whether department exists
        getDepartmentById(id);

        // Check whether complaints are assigned to this department
        if (complaintRepository.existsByDepartment_Id(id)) {

            throw new IllegalArgumentException(
                    "Cannot delete department because complaints are assigned to it."
            );
        }

        // Delete department using ID
        departmentRepository.deleteById(id);
    }
}




