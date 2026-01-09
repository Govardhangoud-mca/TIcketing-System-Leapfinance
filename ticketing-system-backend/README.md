# 🎫 Ticketing System – Backend server (Spring Boot)
---

# 📙 BACKEND README  
### `backend/README.md`

```md
# 🎫 Ticketing System – Backend (Spring Boot)

A secure and scalable **Ticketing System Backend** built using **Spring Boot**, implementing **JWT authentication**, **role-based authorization**, and real-world ticket workflows.

---

## 📌 Project Overview

The backend handles authentication, authorization, ticket management, comments, file uploads, feedback, and email notifications.  
It exposes secure REST APIs consumed by the frontend application.

---

## 🧰 Tech Stack

- **Java**
- **Spring Boot**
- **Spring Security**
- **JWT Authentication**
- **PostgreSQL**
- **JPA / Hibernate**
- **Java Mail Sender**

---

## 🔐 Authentication & Authorization

- JWT-based authentication
- Role-based access control:
  - USER
  - ADMIN
  - SUPPORT_AGENT
- Secure API endpoints using Spring Security
- Token validation on every request

---

## 🎫 Ticket Management
- Create tickets
- Assign tickets to support agents
- Ticket lifecycle:
  - OPEN
  - IN_PROGRESS
  - RESOLVED
  - CLOSED
- Track ticket owner and assigned agent
- Admin can override ticket status
- Ticket status history maintained

---

## 💬 Comments
- Add comments to tickets
- Timestamped comment history
- Visible to Users, Agents, and Admins

---

## 📎 File Attachments
- Upload files:
  - PDF
  - DOC
  - Images
- Secure file storage
- Download attachments
- Image preview support

---

## ⭐ Feedback & Ratings
- Users can provide ratings (1–5 stars)
- Optional feedback after ticket closure
- Feedback visible to Agents and Admins

---

## 📩 Email Notifications
Automatic email notifications triggered for:
- Ticket creation
- Agent assignment
- Ticket status updates
- Ticket resolution
- Ticket closure

---

## ⚙️ How to Run the Backend

```bash
mvn clean install
mvn spring-boot:run
