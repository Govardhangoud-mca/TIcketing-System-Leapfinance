package com.leapfinance.ticketing.service;

import com.leapfinance.ticketing.entity.Comment;
import com.leapfinance.ticketing.entity.Ticket;
import com.leapfinance.ticketing.entity.User;
import com.leapfinance.ticketing.repository.CommentRepository;
import com.leapfinance.ticketing.repository.TicketRepository;
import com.leapfinance.ticketing.repository.UserRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;
import java.util.List;

@Service
public class CommentService {

    private final CommentRepository commentRepository;
    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;

    public CommentService(CommentRepository commentRepository,
                          TicketRepository ticketRepository,
                          UserRepository userRepository) {
        this.commentRepository = commentRepository;
        this.ticketRepository = ticketRepository;
        this.userRepository = userRepository;
    }

    // ================= ADD COMMENT =================
    // USER -> own ticket
    // SUPPORT_AGENT -> assigned ticket
    public Comment addComment(Long ticketId, String content, String authorEmail) {

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        User user = userRepository.findByEmail(authorEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // ❌ ADMIN NOT ALLOWED
        if ("ADMIN".equals(user.getRole().name())) {
            throw new AccessDeniedException("Admin cannot add comments");
        }

        // USER → must own ticket
        if ("USER".equals(user.getRole().name())
                && !ticket.getOwner().getEmail().equals(authorEmail)) {
            throw new AccessDeniedException("You can comment only on your own ticket");
        }

        // SUPPORT_AGENT → must be assigned
        if ("SUPPORT_AGENT".equals(user.getRole().name())
                && (ticket.getAssignee() == null
                || !ticket.getAssignee().getEmail().equals(authorEmail))) {
            throw new AccessDeniedException("Ticket not assigned to you");
        }

        Comment comment = new Comment();
        comment.setContent(content);
        comment.setAuthorEmail(authorEmail);
        comment.setTicket(ticket);
        comment.setCreatedAt(LocalDateTime.now());

        return commentRepository.save(comment);
    }

    // ================= VIEW COMMENTS =================
    public List<Comment> getComments(Long ticketId, String viewerEmail) {

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        User user = userRepository.findByEmail(viewerEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // ❌ ADMIN BLOCKED
        if ("ADMIN".equals(user.getRole().name())) {
            throw new AccessDeniedException("Admin cannot view comments");
        }

        // USER → own ticket
        if ("USER".equals(user.getRole().name())
                && !ticket.getOwner().getEmail().equals(viewerEmail)) {
            throw new AccessDeniedException("Not your ticket");
        }

        // SUPPORT_AGENT → assigned ticket
        if ("SUPPORT_AGENT".equals(user.getRole().name())
                && (ticket.getAssignee() == null
                || !ticket.getAssignee().getEmail().equals(viewerEmail))) {
            throw new AccessDeniedException("Ticket not assigned to you");
        }

        return commentRepository.findByTicketOrderByCreatedAtAsc(ticket);
    }

    // ================= DELETE COMMENT =================
    // USER / SUPPORT_AGENT -> only own comment
    public void deleteComment(Long commentId, String requesterEmail) {

        Comment comment = commentRepository.findById(commentId)
                .orElseThrow(() -> new RuntimeException("Comment not found"));

        User user = userRepository.findByEmail(requesterEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        // ❌ ADMIN BLOCKED
        if ("ADMIN".equals(user.getRole().name())) {
            throw new AccessDeniedException("Admin cannot delete comments");
        }

        // Must be comment owner
        if (!comment.getAuthorEmail().equals(requesterEmail)) {
            throw new AccessDeniedException("You can delete only your own comment");
        }

        Ticket ticket = comment.getTicket();

        // USER → own ticket
        if ("USER".equals(user.getRole().name())
                && !ticket.getOwner().getEmail().equals(requesterEmail)) {
            throw new AccessDeniedException("Not your ticket");
        }

        // SUPPORT_AGENT → assigned ticket
        if ("SUPPORT_AGENT".equals(user.getRole().name())
                && (ticket.getAssignee() == null
                || !ticket.getAssignee().getEmail().equals(requesterEmail))) {
            throw new AccessDeniedException("Ticket not assigned to you");
        }

        commentRepository.delete(comment);
    }
}
