package com.leapfinance.ticketing.controller;

import com.leapfinance.ticketing.dto.TicketResponse;
import com.leapfinance.ticketing.entity.Comment;
import com.leapfinance.ticketing.entity.Ticket;
import com.leapfinance.ticketing.service.CommentService;
import com.leapfinance.ticketing.service.TicketService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/test")
public class TestController {

    private final TicketService ticketService;
    private final CommentService commentService;

    public TestController(TicketService ticketService,
                          CommentService commentService) {
        this.ticketService = ticketService;
        this.commentService = commentService;
    }

    /**
     * ✅ TEST: Create Ticket (Email Trigger)
     * NOTE: Used only for backend testing
     */
    @PostMapping("/ticket/create")
    public TicketResponse testCreateTicket(
            @RequestParam String title,
            @RequestParam String description,
            @RequestParam String priority,
            @RequestParam String userEmail) {

        return ticketService.createTicket(
                title,
                description,
                priority,
                null,     // no file for testing
                userEmail
        );
    }

    /**
     * ✅ TEST: Assign Ticket (Email Trigger)
     */
    @PutMapping("/ticket/{id}/assign")
    public Ticket testAssignTicket(
            @PathVariable Long id,
            @RequestParam String agentEmail) {

        return ticketService.assignTicket(id, agentEmail);
    }

    /**
     * ✅ TEST: Update Ticket Status (Email Trigger)
     */
    @PutMapping("/ticket/{id}/status")
    public Ticket testUpdateStatus(
            @PathVariable Long id,
            @RequestParam String status,
            @RequestParam String updatedByEmail) {

        return ticketService.updateStatus(id, status, updatedByEmail);
    }

    /**
     * ✅ TEST: Force Close Ticket (Email Trigger)
     */
    @PutMapping("/ticket/{id}/force-close")
    public Ticket testForceClose(
            @PathVariable Long id,
            @RequestParam String status) {

        return ticketService.forceCloseTicket(id, status);
    }

    /**
     * ✅ TEST: Add Comment (Email Trigger)
     */
    @PostMapping("/ticket/{id}/comment")
    public Comment testAddComment(
            @PathVariable Long id,
            @RequestParam String content,
            @RequestParam String authorEmail) {

        return commentService.addComment(id, content, authorEmail);
    }
}
