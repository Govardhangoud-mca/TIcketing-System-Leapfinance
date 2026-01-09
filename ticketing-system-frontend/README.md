# 🎫 Ticketing System – Frontend (Next.js)

A modern **role-based Ticketing System Frontend** built using **Next.js, TypeScript, and Tailwind CSS**.  
This application provides separate dashboards for **Users, Admins, and Support Agents**, ensuring a clean, secure, and user-friendly experience.

---

## 📌 Project Overview

The frontend starts with a **Home page**, followed by **Login and Register** pages.  
After successful authentication, users are redirected to their respective dashboards based on their roles.

The frontend communicates securely with backend APIs using **JWT authentication** and handles protected routes and role-based navigation.

---

## 🧰 Tech Stack

- **Next.js**
- **React (TypeScript)**
- **Tailwind CSS**
- **Axios**
- **JWT Authentication**
- **Role-Based Routing**
- **Protected Routes**

---

## 🚀 Features

### 🔐 Authentication
- Login page
- Register page
- JWT token handling
- Role-based redirection:
  - USER → User Dashboard
  - ADMIN → Admin Dashboard
  - SUPPORT_AGENT → Agent Dashboard
- Secure logout functionality

---

### 👤 User Dashboard
- Create new tickets
- View own tickets
- View ticket status and lifecycle
- View ticket details (date & time)
- Add comments on tickets
- Upload attachments:
  - PDF
  - DOC
  - Images
- Preview images and download files
- Provide feedback and rating after ticket closure
- View ticket history
- Email notifications for ticket actions
- Logout functionality

---

### 🛠 Admin Dashboard
- View all tickets
- Search and filter tickets
- Assign tickets to agents
- Force update ticket status
- Monitor overall ticket activity
- View:
  - Comments
  - Attachments
  - User feedback & ratings
- Logout functionality

---

### 🎧 Support Agent Dashboard
- View assigned tickets
- Update ticket status
- Add live comments
- Upload and download attachments
- View user feedback and ratings
- Track ticket history
- Logout functionality

---

### 🧭 Common Features
- Home navigation
- Role-based navbar
- Protected routes
- Responsive UI
- Clean and modern design

---

## ⚙️ How to Run the Frontend

```bash
npm install
npm run dev
