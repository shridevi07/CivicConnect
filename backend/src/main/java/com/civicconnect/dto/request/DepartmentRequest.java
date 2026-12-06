
package com.civicconnect.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public class DepartmentRequest {

    @NotBlank(message = "Department name is required")
    @Size(
        min = 3,
        max = 100,
        message = "Department name must be between 3 and 100 characters"
    )
    private String departmentName;

    @Size(
        max = 500,
        message = "Description cannot exceed 500 characters"
    )
    private String description;

    public DepartmentRequest() {
    }

    public String getDepartmentName() {
        return departmentName;
    }

    public void setDepartmentName(String departmentName) {
        this.departmentName = departmentName;
    }

    public String getDescription() {
        return description;
    }

    public void setDescription(String description) {
        this.description = description;
    }
}

