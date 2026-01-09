package com.leapfinance.ticketing.service;

import com.leapfinance.ticketing.entity.Attachment;
import com.leapfinance.ticketing.entity.Comment;
import com.leapfinance.ticketing.entity.Ticket;
import org.springframework.mail.SimpleMailMessage;
import org.springframework.mail.javamail.JavaMailSender;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class EmailService {

    private final JavaMailSender mailSender;

    public EmailService(JavaMailSender mailSender) {
        this.mailSender = mailSender;
    }

    // ✅ Ticket Created / Assigned
    public void sendTicketCreatedEmail(Ticket ticket, List<String> recipients) {
        if (recipients == null || recipients.isEmpty()) return;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(recipients.toArray(new String[0]));
        message.setSubject("Ticket Created / Assigned: #" + ticket.getId());

        StringBuilder sb = new StringBuilder();
        sb.append("Ticket Title: ").append(ticket.getTitle()).append("\n")
          .append("Priority: ").append(ticket.getPriority()).append("\n")
          .append("Owner: ").append(ticket.getOwner() != null ? ticket.getOwner().getEmail() : "N/A").append("\n")
          .append("Assignee: ").append(ticket.getAssignee() != null ? ticket.getAssignee().getEmail() : "N/A").append("\n")
          .append("Status: ").append(ticket.getStatus());

        message.setText(sb.toString());
        mailSender.send(message);
    }

    // ✅ Ticket Status Updated
    public void sendTicketStatusUpdatedEmail(Ticket ticket, List<String> recipients) {
        if (recipients == null || recipients.isEmpty()) return;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(recipients.toArray(new String[0]));
        message.setSubject("Ticket Status Updated: #" + ticket.getId());

        StringBuilder sb = new StringBuilder();
        sb.append("Ticket Title: ").append(ticket.getTitle()).append("\n")
          .append("Updated Status: ").append(ticket.getStatus()).append("\n")
          .append("Last Updated By: ").append(
                  ticket.getLastUpdatedBy() != null ? ticket.getLastUpdatedBy().getEmail() : "System"
          );

        message.setText(sb.toString());
        mailSender.send(message);
    }

    // ✅ Comment Notification
    public void sendCommentNotificationEmail(Comment comment, List<String> recipients) {
        if (recipients == null || recipients.isEmpty()) return;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(recipients.toArray(new String[0]));
        message.setSubject("New Comment on Ticket #" + comment.getTicket().getId());

        StringBuilder sb = new StringBuilder();
        sb.append(comment.getAuthorEmail()).append(" added a comment:\n")
          .append(comment.getContent()).append("\n")
          .append("Ticket Title: ").append(comment.getTicket().getTitle());

        message.setText(sb.toString());
        mailSender.send(message);
    }

    // ✅ Attachment Upload Notification
    public void sendAttachmentUploadedEmail(Attachment attachment, List<String> recipients) {
        if (recipients == null || recipients.isEmpty()) return;

        SimpleMailMessage message = new SimpleMailMessage();
        message.setTo(recipients.toArray(new String[0]));
        message.setSubject("New Attachment Uploaded for Ticket #" + attachment.getTicket().getId());

        StringBuilder sb = new StringBuilder();
        sb.append("Ticket: ").append(attachment.getTicket().getTitle()).append("\n")
          .append("File Name: ").append(attachment.getFileName()).append("\n")
          .append("Uploaded By: ").append(
                  attachment.getTicket().getOwner() != null ? attachment.getTicket().getOwner().getEmail() : "Unknown"
          );

        message.setText(sb.toString());
        mailSender.send(message);
    }
}
