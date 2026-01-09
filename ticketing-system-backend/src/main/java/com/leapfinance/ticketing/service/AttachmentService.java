package com.leapfinance.ticketing.service;

import com.leapfinance.ticketing.dto.AttachmentResponseDTO;
import com.leapfinance.ticketing.entity.Attachment;
import com.leapfinance.ticketing.entity.Ticket;
import com.leapfinance.ticketing.repository.AttachmentRepository;
import com.leapfinance.ticketing.repository.TicketRepository;
import com.leapfinance.ticketing.repository.UserRepository;
import org.springframework.security.access.AccessDeniedException;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.io.IOException;
import java.nio.file.*;
import java.util.ArrayList;
import java.util.List;

@Service
public class AttachmentService {

    private final AttachmentRepository attachmentRepository;
    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;

    public AttachmentService(
            AttachmentRepository attachmentRepository,
            TicketRepository ticketRepository,
            UserRepository userRepository,
            EmailService emailService
    ) {
        this.attachmentRepository = attachmentRepository;
        this.ticketRepository = ticketRepository;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    /**
     * ✅ USER uploads file to his own ticket
     */
    public void upload(Long ticketId, MultipartFile file, String userEmail)
            throws IOException {

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        // 🔐 Ownership check
        if (!ticket.getOwner().getEmail().equals(userEmail)) {
            throw new AccessDeniedException(
                    "You are not allowed to upload to this ticket"
            );
        }

        String uploadDir = "uploads/";
        Files.createDirectories(Paths.get(uploadDir));

        String filePath =
                uploadDir + System.currentTimeMillis()
                        + "_" + file.getOriginalFilename();

        Files.write(Paths.get(filePath), file.getBytes());

        Attachment attachment = new Attachment();
        attachment.setFileName(file.getOriginalFilename());
        attachment.setFileType(file.getContentType());
        attachment.setFilePath(filePath);
        attachment.setTicket(ticket);

        Attachment saved = attachmentRepository.save(attachment);

        // 📧 Email notification
        List<String> recipients = new ArrayList<>();
        if (ticket.getAssignee() != null)
            recipients.add(ticket.getAssignee().getEmail());
        if (ticket.getOwner() != null)
            recipients.add(ticket.getOwner().getEmail());
        recipients.addAll(userRepository.findAdminsEmails());

        emailService.sendAttachmentUploadedEmail(saved, recipients);
    }

    /**
     * ✅ View attachments of a ticket
     */
    public List<AttachmentResponseDTO> getByTicket(Long ticketId) {

        List<Attachment> attachments =
                attachmentRepository.findByTicket_Id(ticketId);

        List<AttachmentResponseDTO> response = new ArrayList<>();

        for (Attachment a : attachments) {
            AttachmentResponseDTO dto = new AttachmentResponseDTO();
            dto.setId(a.getId());
            dto.setFileName(a.getFileName());
            dto.setFileType(a.getFileType());
            dto.setPreviewUrl(
                    "/api/attachments/" + a.getId() + "/preview"
            );
            dto.setDownloadUrl(
                    "/api/attachments/" + a.getId() + "/download"
            );
            response.add(dto);
        }

        return response;
    }

    /**
     * ✅ Get attachment by ID
     */
    public Attachment getById(Long id) {
        return attachmentRepository.findById(id)
                .orElseThrow(() ->
                        new RuntimeException("Attachment not found"));
    }

    /**
     * 🗑️ USER deletes attachment (only if ticket owner)
     */
    public void deleteAttachment(Long attachmentId, String userEmail) {

        Attachment attachment = attachmentRepository.findById(attachmentId)
                .orElseThrow(() ->
                        new RuntimeException("Attachment not found"));

        Ticket ticket = attachment.getTicket();

        // 🔐 Ownership check
        if (!ticket.getOwner().getEmail().equals(userEmail)) {
            throw new AccessDeniedException(
                    "You are not allowed to delete this attachment"
            );
        }

        // 🗑️ Delete file from disk
        try {
            Path path = Paths.get(attachment.getFilePath());
            Files.deleteIfExists(path);
        } catch (IOException e) {
            throw new RuntimeException(
                    "Failed to delete file from storage", e
            );
        }

        // 🗑️ Delete DB record
        attachmentRepository.delete(attachment);
    }
}
