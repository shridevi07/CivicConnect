

package com.civicconnect.service;

import com.civicconnect.entity.Complaint;
import com.civicconnect.entity.ComplaintStatus;
import com.civicconnect.entity.Department;
import com.civicconnect.entity.User;

import com.civicconnect.repository.ComplaintRepository;
import com.civicconnect.repository.DepartmentRepository;
import com.civicconnect.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ComplaintService {

    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;
    private final DepartmentRepository departmentRepository;
    private final ComplaintHistoryService complaintHistoryService;

    public ComplaintService(
            ComplaintRepository complaintRepository,
            UserRepository userRepository,
            DepartmentRepository departmentRepository,
            ComplaintHistoryService complaintHistoryService) {

        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
        this.departmentRepository = departmentRepository;
        this.complaintHistoryService = complaintHistoryService;
    }

    // Submit a new complaint
    public Complaint createComplaint(Complaint complaint, Long userId) {

        User user = userRepository.findById(userId)
                .orElseThrow(() ->
                        new RuntimeException("User not found"));

        complaint.setUser(user);
        complaint.setStatus(ComplaintStatus.SUBMITTED);

        return complaintRepository.save(complaint);
    }

    // Get all complaints
    public List<Complaint> getAllComplaints() {
        return complaintRepository.findAll();
    }

    // Get complaints of a particular citizen
    public List<Complaint> getComplaintsByUser(Long userId) {
        return complaintRepository.findByUser_Id(userId);
    }

    // Get complaint by ID
    public Complaint getComplaintById(Long complaintId) {
        return complaintRepository.findById(complaintId)
                .orElseThrow(() ->
                        new RuntimeException("Complaint not found"));
    }

    // Get complaints by status
    public List<Complaint> getComplaintsByStatus(ComplaintStatus status) {
        return complaintRepository.findByStatus(status);
    }

    // Assign complaint to department
    @Transactional
public Complaint assignDepartment(
        Long complaintId,
        Long departmentId,
        Long updatedById) {

    Complaint complaint = getComplaintById(complaintId);

    Department department = departmentRepository.findById(departmentId)
            .orElseThrow(() -> new RuntimeException("Department not found"));

    ComplaintStatus oldStatus = complaint.getStatus();

    complaint.setDepartment(department);
    complaint.setStatus(ComplaintStatus.ASSIGNED);

    Complaint savedComplaint = complaintRepository.save(complaint);

    if (oldStatus != ComplaintStatus.ASSIGNED) {
        complaintHistoryService.addHistory(
                complaintId,
                oldStatus,
                ComplaintStatus.ASSIGNED,
                "Complaint assigned to department: " + department.getDepartmentName(),
                updatedById
        );
    }

    return savedComplaint;
}
  
    // Update complaint status and record admin history
@Transactional
public Complaint updateComplaintStatus(
        Long complaintId,
        ComplaintStatus newStatus,
        String remarks,
        Long updatedById) {

    Complaint complaint = getComplaintById(complaintId);

    ComplaintStatus oldStatus = complaint.getStatus();

    complaint.setStatus(newStatus);
    complaint.setAdminRemarks(remarks);

    Complaint savedComplaint = complaintRepository.save(complaint);

    if (oldStatus != newStatus) {
        complaintHistoryService.addHistory(
                complaintId,
                oldStatus,
                newStatus,
                remarks,
                updatedById
        );
    }

    return savedComplaint;
}
    // Delete complaint
    public void deleteComplaint(Long complaintId) {
        Complaint complaint = getComplaintById(complaintId);
        complaintRepository.delete(complaint);
    }
}
