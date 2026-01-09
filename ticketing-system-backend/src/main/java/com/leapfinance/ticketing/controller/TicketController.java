package com.leapfinance.ticketing.controller;

import com.leapfinance.ticketing.dto.TicketResponse;
import com.leapfinance.ticketing.entity.Ticket;
import com.leapfinance.ticketing.service.TicketService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.util.List;

@RestController
@RequestMapping("/api/tickets")
public class TicketController {

    private final TicketService ticketService;

    public TicketController(TicketService ticketService) {
        this.ticketService = ticketService;
    }

    // ================= CREATE TICKET =================
    @PreAuthorize("hasAuthority('ROLE_USER')")
    @PostMapping
    public TicketResponse createTicket(
            @RequestPart("title") String title,
            @RequestPart("description") String description,
            @RequestPart("priority") String priority,
            @RequestPart(value = "file", required = false) MultipartFile file,
            Authentication authentication) {

        return ticketService.createTicket(
                title, description, priority, file, authentication.getName()
        );
    }

    // ================= USER DASHBOARD =================
    @PreAuthorize("hasAuthority('ROLE_USER')")
    @GetMapping("/my")
    public List<TicketResponse> getMyTickets(Authentication authentication) {
        return ticketService.getMyTickets(authentication.getName());
    }

    // ================= USER VIEW TICKET =================
 // ================= VIEW TICKET (USER / AGENT / ADMIN) =================
    @PreAuthorize("hasAnyAuthority('ROLE_USER','ROLE_SUPPORT_AGENT','ROLE_ADMIN')")
    @GetMapping("/{ticketId}")
    public TicketResponse getTicketById(
            @PathVariable Long ticketId,
            Authentication authentication) {

        return new TicketResponse(
                ticketService.getMyTicketById(ticketId, authentication.getName())
        );
    }


    // ================= ADMIN ASSIGN =================
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @PutMapping("/{ticketId}/assign")
    public Ticket assignTicket(@PathVariable Long ticketId,
                               @RequestParam String agentEmail) {
        return ticketService.assignTicket(ticketId, agentEmail);
    }

    // ================= UPDATE STATUS =================
    @PreAuthorize("hasAnyAuthority('ROLE_SUPPORT_AGENT','ROLE_ADMIN')")
    @PutMapping("/{ticketId}/status")
    public Ticket updateStatus(@PathVariable Long ticketId,
                               @RequestParam String status,
                               Authentication authentication) {

        return ticketService.updateStatus(
                ticketId, status, authentication.getName()
        );
    }

    // ================= SEARCH =================
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN','ROLE_SUPPORT_AGENT')")
    @GetMapping("/search")
    public List<TicketResponse> search(@RequestParam String title) {
        return ticketService.searchByTitle(title);
    }

    // ================= FILTER (FIXED) =================
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN','ROLE_SUPPORT_AGENT')")
    @GetMapping("/filter")
    public List<TicketResponse> filter(@RequestParam String status) {
        return ticketService.filterByStatus(status);
    }

    // ================= FORCE CLOSE =================
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @PutMapping("/{ticketId}/force-close")
    public Ticket forceCloseTicket(@PathVariable Long ticketId,
                                   @RequestParam String status) {
        return ticketService.forceCloseTicket(ticketId, status);
    }

    // ================= AGENT DASHBOARD =================
    @PreAuthorize("hasAuthority('ROLE_SUPPORT_AGENT')")
    @GetMapping("/assigned")
    public List<TicketResponse> getAssignedTickets(Authentication authentication) {
        return ticketService.getTicketsByAssignee(authentication.getName());
    }

    // ================= ADMIN DASHBOARD =================
    @PreAuthorize("hasAuthority('ROLE_ADMIN')")
    @GetMapping("/admin/all")
    public List<TicketResponse> getAllTicketsForAdmin() {
        return ticketService.getAllTickets();
    }
}
