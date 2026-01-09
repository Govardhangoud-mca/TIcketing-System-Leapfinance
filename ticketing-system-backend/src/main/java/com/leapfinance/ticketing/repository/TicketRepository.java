package com.leapfinance.ticketing.repository;

import com.leapfinance.ticketing.entity.Ticket;
import com.leapfinance.ticketing.entity.User;
import com.leapfinance.ticketing.enums.TicketStatus;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface TicketRepository extends JpaRepository<Ticket, Long> {

    List<Ticket> findByOwner(User owner);

    List<Ticket> findByAssignee(User assignee);

    List<Ticket> findByStatus(TicketStatus status);

    List<Ticket> findByTitleContainingIgnoreCase(String title);
    List<Ticket> findByAssignee_Email(String email);

}
