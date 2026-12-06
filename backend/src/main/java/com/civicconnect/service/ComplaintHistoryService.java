

package com.civicconnect.service;

import com.civicconnect.dto.response.ComplaintHistoryResponse;
import com.civicconnect.entity.Complaint;
import com.civicconnect.entity.ComplaintHistory;
import com.civicconnect.entity.ComplaintStatus;
import com.civicconnect.entity.User;

import com.civicconnect.repository.ComplaintHistoryRepository;
import com.civicconnect.repository.ComplaintRepository;
import com.civicconnect.repository.UserRepository;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
public class ComplaintHistoryService {

    private final ComplaintHistoryRepository historyRepository;
    private final ComplaintRepository complaintRepository;
    private final UserRepository userRepository;

    public ComplaintHistoryService(
            ComplaintHistoryRepository historyRepository,
            ComplaintRepository complaintRepository,
            UserRepository userRepository) {

        this.historyRepository = historyRepository;
        this.complaintRepository = complaintRepository;
        this.userRepository = userRepository;
    }

    // Add a complaint status history record
    @Transactional
    public ComplaintHistory addHistory(
            Long complaintId,
            ComplaintStatus oldStatus,
            ComplaintStatus newStatus,
            String remarks,
            Long updatedById) {

        Complaint complaint = complaintRepository.findById(complaintId)
                .orElseThrow(() ->
                        new RuntimeException("Complaint not found"));

        ComplaintHistory history = new ComplaintHistory();

        history.setComplaint(complaint);
        history.setOldStatus(oldStatus);
        history.setNewStatus(newStatus);
        history.setRemarks(remarks);

        if (updatedById != null) {
            User user = userRepository.findById(updatedById)
                    .orElseThrow(() ->
                            new RuntimeException("User not found"));

            history.setUpdatedBy(user);
        }

        return historyRepository.save(history);
    }

    // Get history for a particular complaint
    public List<ComplaintHistoryResponse> getHistoryByComplaint(Long complaintId) {

    if (!complaintRepository.existsById(complaintId)) {
        throw new RuntimeException("Complaint not found");
    }

    return historyRepository
            .findByComplaint_IdOrderByUpdatedAtDesc(complaintId)
            .stream()
            .map(history -> {
                ComplaintHistoryResponse response =
                        new ComplaintHistoryResponse();

                response.setId(history.getId());
                response.setOldStatus(history.getOldStatus());
                response.setNewStatus(history.getNewStatus());
                response.setRemarks(history.getRemarks());
                response.setUpdatedAt(history.getUpdatedAt());

                if (history.getUpdatedBy() != null) {
                    response.setUpdatedByName(
                            history.getUpdatedBy().getName()
                    );
                }

                return response;
            })
            .toList();
}

    // Get all complaint history records
    public List<ComplaintHistory> getAllHistory() {
        return historyRepository.findAll();
    }
}
