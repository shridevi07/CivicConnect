
package com.civicconnect.security;

import com.civicconnect.dto.response.DashboardAnalyticsResponse;
import com.civicconnect.entity.ComplaintCategory;
import com.civicconnect.entity.ComplaintStatus;
import com.civicconnect.repository.ComplaintRepository;

import org.springframework.stereotype.Service;

import java.util.LinkedHashMap;
import java.util.Map;

@Service
public class DashboardAnalyticsService {

    private final ComplaintRepository complaintRepository;

    public DashboardAnalyticsService(ComplaintRepository complaintRepository) {
        this.complaintRepository = complaintRepository;
    }

    public DashboardAnalyticsResponse getDashboardAnalytics() {

        DashboardAnalyticsResponse response = new DashboardAnalyticsResponse();

        // Total complaints
        response.setTotalComplaints(complaintRepository.count());

        // Status-wise statistics
        response.setSubmittedComplaints(
                complaintRepository.countByStatus(ComplaintStatus.SUBMITTED));

        response.setUnderReviewComplaints(
                complaintRepository.countByStatus(ComplaintStatus.UNDER_REVIEW));

        response.setAssignedComplaints(
                complaintRepository.countByStatus(ComplaintStatus.ASSIGNED));

        response.setInProgressComplaints(
                complaintRepository.countByStatus(ComplaintStatus.IN_PROGRESS));

        response.setResolvedComplaints(
                complaintRepository.countByStatus(ComplaintStatus.RESOLVED));

        response.setRejectedComplaints(
                complaintRepository.countByStatus(ComplaintStatus.REJECTED));

        // Category-wise statistics
        Map<String, Long> categoryStatistics = new LinkedHashMap<>();

        for (ComplaintCategory category : ComplaintCategory.values()) {
            categoryStatistics.put(
                    category.name(),
                    complaintRepository.countByCategory(category));
        }

        response.setCategoryStatistics(categoryStatistics);

        return response;
    }
}

