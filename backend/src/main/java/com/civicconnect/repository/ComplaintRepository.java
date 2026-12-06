
package com.civicconnect.repository;

import com.civicconnect.entity.Complaint;
import com.civicconnect.entity.ComplaintStatus;
import com.civicconnect.entity.ComplaintCategory;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ComplaintRepository extends JpaRepository<Complaint, Long> {

    // Get complaints submitted by a particular citizen
    List<Complaint> findByUser_Id(Long userId);

    // Get complaints by status
    List<Complaint> findByStatus(ComplaintStatus status);

    // Get complaints assigned to a department
    List<Complaint> findByDepartment_Id(Long departmentId);

    // Check whether a department has assigned complaints
    boolean existsByDepartment_Id(Long departmentId);

    // Count complaints by status
    long countByStatus(ComplaintStatus status);

    // Count complaints by category
    long countByCategory(ComplaintCategory category);
}
