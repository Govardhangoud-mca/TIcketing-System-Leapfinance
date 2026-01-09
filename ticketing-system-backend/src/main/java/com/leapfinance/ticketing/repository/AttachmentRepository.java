package com.leapfinance.ticketing.repository;

import com.leapfinance.ticketing.entity.Attachment;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface AttachmentRepository extends JpaRepository<Attachment, Long> {

    // ❌ findByTicketId
    // ✅ correct way (nested property)
    List<Attachment> findByTicket_Id(Long ticketId);
}
