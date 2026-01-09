package com.leapfinance.ticketing.service;

import com.leapfinance.ticketing.dto.TicketResponse;
import com.leapfinance.ticketing.entity.Ticket;
import com.leapfinance.ticketing.entity.User;
import com.leapfinance.ticketing.enums.Priority;
import com.leapfinance.ticketing.enums.TicketStatus;
import com.leapfinance.ticketing.repository.TicketRepository;
import com.leapfinance.ticketing.repository.UserRepository;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Service
public class TicketService {

    private final TicketRepository ticketRepository;
    private final UserRepository userRepository;
    private final EmailService emailService;

    public TicketService(TicketRepository ticketRepository,
                         UserRepository userRepository,
                         EmailService emailService) {
        this.ticketRepository = ticketRepository;
        this.userRepository = userRepository;
        this.emailService = emailService;
    }

    // ================= CREATE TICKET =================
    public TicketResponse createTicket(
            String title,
            String description,
            String priority,
            MultipartFile file,
            String userEmail) {

        User owner = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Ticket ticket = new Ticket();
        ticket.setTitle(title);
        ticket.setDescription(description);
        ticket.setPriority(Priority.valueOf(priority.toUpperCase()));
        ticket.setStatus(TicketStatus.OPEN);
        ticket.setOwner(owner);

        Ticket savedTicket = ticketRepository.save(ticket);

        List<String> recipients = new ArrayList<>();
        recipients.addAll(userRepository.findAdminsEmails());
        emailService.sendTicketCreatedEmail(savedTicket, recipients);

        return new TicketResponse(savedTicket);
    }

    // ================= USER DASHBOARD =================
    public List<TicketResponse> getMyTickets(String userEmail) {
        User owner = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        return ticketRepository.findByOwner(owner)
                .stream()
                .map(TicketResponse::new)
                .collect(Collectors.toList());
    }

    // ================= ADMIN ASSIGN TICKET =================
    public Ticket assignTicket(Long ticketId, String agentEmail) {
        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        User agent = userRepository.findByEmail(agentEmail)
                .orElseThrow(() -> new RuntimeException("Agent not found"));

        ticket.setAssignee(agent);
        ticket.setStatus(TicketStatus.IN_PROGRESS);

        Ticket updatedTicket = ticketRepository.save(ticket);

        List<String> recipients = new ArrayList<>();
        recipients.add(agent.getEmail());
        recipients.addAll(userRepository.findAdminsEmails());

        emailService.sendTicketCreatedEmail(updatedTicket, recipients);

        return updatedTicket;
    }

    // ================= UPDATE STATUS =================
    public Ticket updateStatus(Long ticketId, String status, String updatedByEmail) {

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        User updatedBy = userRepository.findByEmail(updatedByEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        ticket.setStatus(TicketStatus.valueOf(status.toUpperCase()));
        ticket.setLastUpdatedBy(updatedBy);

        Ticket updatedTicket = ticketRepository.save(ticket);

        List<String> recipients = new ArrayList<>();
        recipients.add(ticket.getOwner().getEmail());
        if (ticket.getAssignee() != null) {
            recipients.add(ticket.getAssignee().getEmail());
        }
        recipients.addAll(userRepository.findAdminsEmails());

        emailService.sendTicketStatusUpdatedEmail(updatedTicket, recipients);

        return updatedTicket;
    }

    // ================= ADMIN FORCE CLOSE =================
    public Ticket forceCloseTicket(Long ticketId, String status) {

        TicketStatus ts = TicketStatus.valueOf(status.toUpperCase());
        if (ts != TicketStatus.RESOLVED && ts != TicketStatus.CLOSED) {
            throw new RuntimeException("Invalid status");
        }

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        ticket.setStatus(ts);
        Ticket updatedTicket = ticketRepository.save(ticket);

        List<String> recipients = new ArrayList<>();
        recipients.add(ticket.getOwner().getEmail());
        if (ticket.getAssignee() != null) {
            recipients.add(ticket.getAssignee().getEmail());
        }
        recipients.addAll(userRepository.findAdminsEmails());

        emailService.sendTicketStatusUpdatedEmail(updatedTicket, recipients);

        return updatedTicket;
    }

    // ================= AGENT DASHBOARD =================
    public List<TicketResponse> getTicketsByAssignee(String agentEmail) {
        User agent = userRepository.findByEmail(agentEmail)
                .orElseThrow(() -> new RuntimeException("Agent not found"));

        return ticketRepository.findByAssignee(agent)
                .stream()
                .map(TicketResponse::new)
                .collect(Collectors.toList());
    }

    // ================= ADMIN DASHBOARD =================
    public List<TicketResponse> getAllTickets() {
        return ticketRepository.findAll()
                .stream()
                .map(TicketResponse::new)
                .collect(Collectors.toList());
    }

    // ================= SEARCH =================
    public List<TicketResponse> searchByTitle(String title) {
        return ticketRepository.findByTitleContainingIgnoreCase(title)
                .stream()
                .map(TicketResponse::new)
                .collect(Collectors.toList());
    }

    // ================= FILTER BY STATUS (ADMIN / AGENT) =================
    public List<TicketResponse> filterByStatus(String status) {
        TicketStatus ts = TicketStatus.valueOf(status.toUpperCase());

        return ticketRepository.findByStatus(ts)
                .stream()
                .map(TicketResponse::new)
                .collect(Collectors.toList());
    }

    // ================= TICKET DETAILS (ROLE BASED SECURITY) =================
    public Ticket getMyTicketById(Long ticketId, String userEmail) {

        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new RuntimeException("User not found"));

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() -> new RuntimeException("Ticket not found"));

        String role = user.getRole().name();

        if (role.equals("USER")) {
            if (!ticket.getOwner().getId().equals(user.getId())) {
                throw new RuntimeException("Access denied");
            }
        }

        if (role.equals("SUPPORT_AGENT")) {
            if (ticket.getAssignee() == null ||
                !ticket.getAssignee().getId().equals(user.getId())) {
                throw new RuntimeException("Access denied");
            }
        }


        // ADMIN → full access
        return ticket;
    }
    
}
