
package com.civicconnect.dto.response;

import java.util.Map;

public class DashboardAnalyticsResponse {

    private long totalComplaints;
    private long submittedComplaints;
    private long underReviewComplaints;
    private long assignedComplaints;
    private long inProgressComplaints;
    private long resolvedComplaints;
    private long rejectedComplaints;

    private Map<String, Long> categoryStatistics;

    public DashboardAnalyticsResponse() {
    }

    public long getTotalComplaints() {
        return totalComplaints;
    }

    public void setTotalComplaints(long totalComplaints) {
        this.totalComplaints = totalComplaints;
    }

    public long getSubmittedComplaints() {
        return submittedComplaints;
    }

    public void setSubmittedComplaints(long submittedComplaints) {
        this.submittedComplaints = submittedComplaints;
    }

    public long getUnderReviewComplaints() {
        return underReviewComplaints;
    }

    public void setUnderReviewComplaints(long underReviewComplaints) {
        this.underReviewComplaints = underReviewComplaints;
    }

    public long getAssignedComplaints() {
        return assignedComplaints;
    }

    public void setAssignedComplaints(long assignedComplaints) {
        this.assignedComplaints = assignedComplaints;
    }

    public long getInProgressComplaints() {
        return inProgressComplaints;
    }

    public void setInProgressComplaints(long inProgressComplaints) {
        this.inProgressComplaints = inProgressComplaints;
    }

    public long getResolvedComplaints() {
        return resolvedComplaints;
    }

    public void setResolvedComplaints(long resolvedComplaints) {
        this.resolvedComplaints = resolvedComplaints;
    }

    public long getRejectedComplaints() {
        return rejectedComplaints;
    }

    public void setRejectedComplaints(long rejectedComplaints) {
        this.rejectedComplaints = rejectedComplaints;
    }

    public Map<String, Long> getCategoryStatistics() {
        return categoryStatistics;
    }

    public void setCategoryStatistics(Map<String, Long> categoryStatistics) {
        this.categoryStatistics = categoryStatistics;
    }
}

