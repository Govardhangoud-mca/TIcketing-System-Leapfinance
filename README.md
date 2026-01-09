🎫 Ticketing System – Full Stack Application
## 🎥 Project Demo Video

▶️ **Demo Walkthrough:**  
https://drive.google.com/file/d/1UzqgX3Vhev5SP-iBsi2AfzONXgdLZCF0/view

This video explains:
- Project overview
- Frontend flow (Home → Login → Dashboards)
- Role-based access (User, Admin, Agent)
- Ticket creation and management
- Backend APIs & security


A full-stack Ticketing System built using Next.js (Frontend) and Spring Boot (Backend) with JWT-based authentication, role-based access control, and real-world ticket workflows for Users, Support Agents, and Admins.

This project was developed as part of an assignment and demonstrates enterprise-level architecture, secure APIs, and a modern user interface.

📌 Project Overview

The Ticketing System enables users to raise support tickets, track ticket status, communicate via comments, upload attachments, and receive automated email notifications.

Admins and Support Agents manage tickets efficiently through role-specific dashboards.

The application is designed to closely resemble real-world production systems.

🧱 Project Structure
Ticketing-System/
│
├── frontend/   → Next.js + TypeScript + Tailwind CSS
│
├── backend/    → Spring Boot + JWT + PostgreSQL
│
└── README.md   → Overall project documentation

🚀 Frontend Application
📘 Ticketing System – Frontend
🧰 Tech Stack

Next.js

React (TypeScript)

Tailwind CSS

Axios

JWT Authentication

Role-Based Routing

Protected Routes

🎯 Frontend Features
🔐 Authentication

Login & Register pages

JWT token handling

Role-based redirection:

USER → User Dashboard

ADMIN → Admin Dashboard

SUPPORT_AGENT → Agent Dashboard

Secure logout functionality

👤 User Dashboard

Create new tickets

View own tickets and status

View detailed ticket information (date & time)

Add comments on tickets

Upload attachments:

PDF

DOC

Images

Preview images and download files

Provide feedback & rating (1–5 stars) after ticket closure

View ticket history

Email notifications for ticket events

Logout functionality

🛠 Admin Dashboard

View all tickets

Search & filter tickets

Assign tickets to agents

Force update ticket status

Monitor overall ticket activity

View comments, attachments, and feedback

Logout functionality

🎧 Support Agent Dashboard

View assigned tickets

Update ticket status

Add live comments

Upload and download attachments

View user feedback & ratings

Track ticket lifecycle

Logout functionality

🧭 Common Frontend Features

Home page navigation

Role-based navbar

Protected routes

Clean & responsive UI

Modern design with Tailwind CSS

⚙️ Frontend Setup
cd frontend
npm install
npm run dev


Runs on:

http://localhost:3000

🔧 Backend Application
📙 Ticketing System – Backend
🧰 Tech Stack

Java

Spring Boot

Spring Security

JWT Authentication

PostgreSQL

JPA / Hibernate

Java Mail Sender

🔐 Authentication & Authorization

JWT-based authentication

Role-based access control:

USER

ADMIN

SUPPORT_AGENT

Secure APIs using Spring Security

Token validation on every request

🎫 Ticket Management

Create tickets

Assign tickets to support agents

Ticket lifecycle management:

OPEN

IN_PROGRESS

RESOLVED

CLOSED

Track ticket owner and assignee

Admin can override ticket status

Status history maintained

💬 Comments

Add comments to tickets

Timestamped comment history

Visible to Users, Agents, and Admins

📎 File Attachments

Upload files (PDF, DOC, Images)

Secure file storage

Download attachments

Image preview support

⭐ Feedback & Ratings

Users can rate tickets (1–5 stars)

Optional feedback after closure

Visible to agents and admins

📩 Email Notifications

Automatic email alerts for:

Ticket creation

Agent assignment

Ticket status updates

Ticket resolution

Ticket closure

⚙️ Backend Setup
cd backend
mvn clean install
mvn spring-boot:run


Runs on:

http://localhost:8080

🔐 Security Highlights

JWT token-based authentication

Role-based authorization

Protected endpoints

Secure frontend–backend communication

🧠 Real-World Use Cases

IT Helpdesk Systems

Customer Support Platforms

Internal Issue Tracking

Enterprise Ticketing Workflows

📝 Conclusion

This Ticketing System demonstrates a complete full-stack implementation with:

Secure authentication & authorization

Role-based dashboards

Ticket lifecycle management

File uploads & downloads

Email notifications

Clean UI & scalable backend

The project reflects real-world enterprise development standards.

👨‍💻 Developer

Suragowni Govardhan Goud