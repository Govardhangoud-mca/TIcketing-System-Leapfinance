package com.leapfinance.ticketing.controller;

import com.leapfinance.ticketing.entity.TicketRating;
import com.leapfinance.ticketing.repository.TicketRatingRepository;
import com.leapfinance.ticketing.service.TicketRatingService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ratings")
public class TicketRatingController {

    private final TicketRatingService ratingService;
    private final TicketRatingRepository ratingRepo;

    public TicketRatingController(
            TicketRatingService ratingService,
            TicketRatingRepository ratingRepo) {
        this.ratingService = ratingService;
        this.ratingRepo = ratingRepo;
    }

    // ⭐ USER rates ticket
    @PostMapping("/{ticketId}")
    @PreAuthorize("hasAuthority('ROLE_USER')")
    public void rateTicket(
            @PathVariable Long ticketId,
            @RequestParam int rating,
            @RequestParam(required = false) String feedback,
            Authentication auth) {

        ratingService.rateTicket(ticketId, rating, feedback, auth.getName());
    }

    // 👀 AGENT / ADMIN view ratings
    @GetMapping("/agent/{agentId}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN','ROLE_SUPPORT_AGENT')")
    public Object getAgentRatings(@PathVariable Long agentId) {
        return ratingRepo.findByAgentId(agentId);
    }
    @GetMapping("/ticket/{ticketId}")
    @PreAuthorize("hasAnyAuthority('ROLE_ADMIN','ROLE_SUPPORT_AGENT')")
    public TicketRating getRatingByTicket(@PathVariable Long ticketId) {
        return ratingRepo.findByTicketId(ticketId).orElse(null);
    }
 // 💬 AGENT replies to rating
    @PutMapping("/ticket/{ticketId}/reply")
    @PreAuthorize("hasAuthority('ROLE_SUPPORT_AGENT')")
    public TicketRating replyToRating(
            @PathVariable Long ticketId,
            @RequestParam String reply) {

        return ratingService.replyToRating(ticketId, reply);
    }

}
