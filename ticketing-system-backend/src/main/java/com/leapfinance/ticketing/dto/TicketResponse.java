package com.leapfinance.ticketing.dto;

import com.fasterxml.jackson.annotation.JsonIgnoreProperties;
import com.leapfinance.ticketing.entity.Ticket;

import java.time.LocalDateTime;

@JsonIgnoreProperties({"owner", "assignee", "lastUpdatedBy"})
public class TicketResponse {

    private Long id;
    private String title;
    private String status;
    private String priority;
    private String assigneeEmail;
    private String ownerEmail;

    // ✅ ADD THIS
    private LocalDateTime createdAt;

    public TicketResponse(Ticket ticket) {
        this.id = ticket.getId();
        this.title = ticket.getTitle();
        this.status = ticket.getStatus().name();
        this.priority = ticket.getPriority() != null
                ? ticket.getPriority().name()
                : null;
        this.assigneeEmail = ticket.getAssignee() != null
                ? ticket.getAssignee().getEmail()
                : null;
        this.ownerEmail = ticket.getOwner().getEmail();

        // ✅ IMPORTANT
        this.createdAt = ticket.getCreatedAt();
    }

    // ===== GETTERS =====
    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getStatus() {
        return status;
    }

    public String getPriority() {
        return priority;
    }

    public String getAssigneeEmail() {
        return assigneeEmail;
    }

    public String getOwnerEmail() {
        return ownerEmail;
    }

    // ✅ ADD GETTER
    public LocalDateTime getCreatedAt() {
        return createdAt;
    }
}
