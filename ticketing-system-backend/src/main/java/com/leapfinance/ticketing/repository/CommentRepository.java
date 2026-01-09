package com.leapfinance.ticketing.repository;

import com.leapfinance.ticketing.entity.Comment;
import com.leapfinance.ticketing.entity.Ticket;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepository extends JpaRepository<Comment, Long> {

    List<Comment> findByTicketOrderByCreatedAtAsc(Ticket ticket);
}
