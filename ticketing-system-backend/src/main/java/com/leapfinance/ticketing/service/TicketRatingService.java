package com.leapfinance.ticketing.service;

import com.leapfinance.ticketing.entity.*;
import com.leapfinance.ticketing.enums.TicketStatus;
import com.leapfinance.ticketing.repository.*;
import org.springframework.stereotype.Service;

@Service
public class TicketRatingService {

    private final TicketRepository ticketRepo;
    private final TicketRatingRepository ratingRepo;
    private final UserRepository userRepo;

    public TicketRatingService(
            TicketRepository ticketRepo,
            TicketRatingRepository ratingRepo,
            UserRepository userRepo) {
        this.ticketRepo = ticketRepo;
        this.ratingRepo = ratingRepo;
        this.userRepo = userRepo;
    }

    public void rateTicket(Long ticketId, int rating, String feedback, String userEmail) {

        if (rating < 1 || rating > 5)
            throw new RuntimeException("Rating must be between 1 and 5");

        Ticket ticket = ticketRepo.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));
         System.out.println("Ticket status while rating: [" + ticket.getStatus() + "]");

         if (ticket.getStatus() != TicketStatus.RESOLVED &&
        		    ticket.getStatus() != TicketStatus.CLOSED) {
        		    throw new RuntimeException("Ticket not resolved yet");
        		}

        if (ratingRepo.findByTicketId(ticketId).isPresent()) {
            throw new RuntimeException("Ticket already rated");
        }

        User user = userRepo.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        TicketRating tr = new TicketRating();
        tr.setTicket(ticket);
        tr.setRating(rating);
        tr.setFeedback(feedback);
        tr.setUser(user);
        tr.setAgent(ticket.getAssignee());

        ratingRepo.save(tr);
    }
    public TicketRating replyToRating(Long ticketId, String reply) {

        TicketRating rating = ratingRepo.findByTicketId(ticketId)
                .orElseThrow(() -> new RuntimeException("Rating not found"));

        rating.setAgentReply(reply);
        return ratingRepo.save(rating);
    }

}
