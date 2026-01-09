package com.leapfinance.ticketing.repository;

import com.leapfinance.ticketing.entity.TicketRating;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TicketRatingRepository extends JpaRepository<TicketRating, Long> {

    Optional<TicketRating> findByTicketId(Long ticketId);

    List<TicketRating> findByAgentId(Long agentId);
}
