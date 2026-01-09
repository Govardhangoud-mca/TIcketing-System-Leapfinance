package com.leapfinance.ticketing.entity;

import jakarta.persistence.*;

@Entity
@Table(name = "ticket_ratings")
public class TicketRating {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // ⭐ 1–5
    private int rating;

    @Column(length = 500)
    private String feedback;

    @OneToOne
    @JoinColumn(name = "ticket_id", unique = true)
    private Ticket ticket;

    @ManyToOne
    @JoinColumn(name = "user_id")
    private User user; // who rated

    @ManyToOne
    @JoinColumn(name = "agent_id")
    private User agent; // who handled ticket
    @Column(length = 1000)
    private String agentReply;

    public String getAgentReply() {
		return agentReply;
	}

	public void setAgentReply(String agentReply) {
		this.agentReply = agentReply;
	}

	public void setId(Long id) {
		this.id = id;
	}

	public TicketRating() {}

    public Long getId() { return id; }

    public int getRating() { return rating; }
    public void setRating(int rating) { this.rating = rating; }

    public String getFeedback() { return feedback; }
    public void setFeedback(String feedback) { this.feedback = feedback; }

    public Ticket getTicket() { return ticket; }
    public void setTicket(Ticket ticket) { this.ticket = ticket; }

    public User getUser() { return user; }
    public void setUser(User user) { this.user = user; }

    public User getAgent() { return agent; }
    public void setAgent(User agent) { this.agent = agent; }
}
