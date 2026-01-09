package com.leapfinance.ticketing.controller;

import com.leapfinance.ticketing.dto.AttachmentResponseDTO;
import com.leapfinance.ticketing.entity.Attachment;
import com.leapfinance.ticketing.service.AttachmentService;
import org.springframework.core.io.Resource;
import org.springframework.core.io.UrlResource;
import org.springframework.http.*;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import java.nio.file.Path;
import java.nio.file.Paths;
import java.util.List;

@RestController
@RequestMapping("/api/attachments")
@CrossOrigin(origins = "*")
public class AttachmentController {

    private final AttachmentService attachmentService;

    public AttachmentController(AttachmentService attachmentService) {
        this.attachmentService = attachmentService;
    }

    /**
     * ✅ USER uploads attachment to his ticket
     */
    @PreAuthorize("hasRole('USER')")
    @PostMapping(
            value = "/{ticketId}",
            consumes = MediaType.MULTIPART_FORM_DATA_VALUE
    )
    public ResponseEntity<String> upload(
            @PathVariable Long ticketId,
            @RequestParam("file") MultipartFile file,
            Authentication authentication
    ) throws Exception {

        if (file == null || file.isEmpty()) {
            return ResponseEntity.badRequest().body("File is missing");
        }

        attachmentService.upload(ticketId, file, authentication.getName());
        return ResponseEntity.status(HttpStatus.CREATED)
                .body("File uploaded successfully");
    }

    /**
     * ✅ USER / ADMIN / SUPPORT_AGENT
     * View attachment list of a ticket
     */
    @PreAuthorize("isAuthenticated()")
    @GetMapping("/ticket/{ticketId}")
    public ResponseEntity<List<AttachmentResponseDTO>> getByTicket(
            @PathVariable Long ticketId
    ) {
        return ResponseEntity.ok(
                attachmentService.getByTicket(ticketId)
        );
    }

    /**
     * ✅ ADMIN & SUPPORT_AGENT can DOWNLOAD
     */
    @PreAuthorize("hasAnyRole('ADMIN','SUPPORT_AGENT')")
    @GetMapping("/{id}/download")
    public ResponseEntity<Resource> download(@PathVariable Long id) throws Exception {

        Attachment file = attachmentService.getById(id);
        Path path = Paths.get(file.getFilePath());
        Resource resource = new UrlResource(path.toUri());

        if (!resource.exists()) return ResponseEntity.notFound().build();

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        "attachment; filename=\"" + file.getFileName() + "\"")
                .contentType(MediaType.APPLICATION_OCTET_STREAM)
                .body(resource);
    }

    /**
     * ✅ ADMIN & SUPPORT_AGENT can PREVIEW
     */
    @PreAuthorize("hasAnyRole('ADMIN','SUPPORT_AGENT')")
    @GetMapping("/{id}/preview")
    public ResponseEntity<Resource> preview(@PathVariable Long id) throws Exception {

        Attachment file = attachmentService.getById(id);
        Path path = Paths.get(file.getFilePath());
        Resource resource = new UrlResource(path.toUri());

        if (!resource.exists()) return ResponseEntity.notFound().build();

        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(file.getFileType()))
                .body(resource);
    }

    /**
     * ✅ USER deletes attachment (only his ticket)
     */
    @PreAuthorize("hasRole('USER')")
    @DeleteMapping("/{id}")
    public ResponseEntity<String> deleteAttachment(
            @PathVariable Long id,
            Authentication authentication
    ) {
        attachmentService.deleteAttachment(id, authentication.getName());
        return ResponseEntity.ok("Attachment deleted successfully");
    }
}
