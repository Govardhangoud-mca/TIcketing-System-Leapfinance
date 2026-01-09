package com.leapfinance.ticketing.controller;

import com.leapfinance.ticketing.entity.Comment;
import com.leapfinance.ticketing.service.CommentService;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/comments")
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    /**
     * ✅ ADD COMMENT
     * USER → own ticket
     * SUPPORT_AGENT → assigned ticket
     * (ADMIN not allowed)
     *
     * Frontend compatible:
     * POST /api/comments/{ticketId}?content=hi
     */
    @PreAuthorize("hasAnyAuthority('ROLE_USER','ROLE_SUPPORT_AGENT')")
    @PostMapping("/{ticketId}")
    public Comment addComment(
            @PathVariable Long ticketId,
            @RequestParam String content,
            Authentication authentication
    ) {
        return commentService.addComment(
                ticketId,
                content,
                authentication.getName()
        );
    }

    /**
     * ✅ VIEW COMMENTS
     * USER → own ticket
     * SUPPORT_AGENT → assigned ticket
     */
    @PreAuthorize("hasAnyAuthority('ROLE_USER','ROLE_SUPPORT_AGENT')")
    @GetMapping("/{ticketId}")
    public List<Comment> getComments(
            @PathVariable Long ticketId,
            Authentication authentication
    ) {
        return commentService.getComments(
                ticketId,
                authentication.getName()
        );
    }

    /**
     * ✅ DELETE COMMENT
     * USER / SUPPORT_AGENT → only own comment
     */
    @PreAuthorize("hasAnyAuthority('ROLE_USER','ROLE_SUPPORT_AGENT')")
    @DeleteMapping("/{commentId}")
    public String deleteComment(
            @PathVariable Long commentId,
            Authentication authentication
    ) {
        commentService.deleteComment(commentId, authentication.getName());
        return "Comment deleted successfully";
    }
}
