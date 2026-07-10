#  OneFund — Business Management Platform

A modern full-stack business management platform built with **Flutter** and **Node.js**, designed to help businesses manage customers, orders, revenue, and daily operations from a single application.

![Flutter](https://img.shields.io/badge/Flutter-3.x-blue?logo=flutter)
![Node.js](https://img.shields.io/badge/Node.js-Express-green?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/Database-PostgreSQL-blue?logo=postgresql)
![Supabase](https://img.shields.io/badge/Supabase-Cloud-3ECF8E?logo=supabase)
![Redis](https://img.shields.io/badge/Cache-Redis-red?logo=redis)


---

## Overview

**OneFund** is a cross-platform business management platform that centralizes essential business operations into one intuitive dashboard.

The platform enables organizations to manage customers, track orders, monitor revenue, analyze business performance, and generate reports—all from a single system.

Built with a **Flutter MVVM** frontend and a **Node.js Clean Architecture** backend, OneFund is designed to be scalable, maintainable, and production-ready.

---

## Features

### Authentication
- JWT Authentication
- Access & Refresh Tokens
- Role-Based Access Control (Admin, Manager, Viewer)
- Forgot Password
- Reset Password
- Change Password
- Secure Token Refresh

### Dashboard
- Business overview
- Revenue summary
- Customer statistics
- Order statistics
- Monthly growth metrics
- Recent activities

### Order Management
- Create orders
- Update order status
- Order lifecycle management
- Search & filtering
- Order history

### Customer Management
- Customer profiles
- Customer CRUD operations
- Spending statistics
- Order history
- Customer insights

###  Reports & Analytics
- Monthly revenue reports
- Order analytics
- Customer growth trends
- Export reports to PDF
- Export reports to Excel

### Settings
- User profile
- Notification preferences
- Theme settings
- Account management

---

#  Architecture

## Frontend

Built using **Flutter** following the **MVVM (Model–View–ViewModel)** architecture.

Features include:

- MVVM Architecture
- Provider State Management
- Repository Pattern
- Centralized API Client
- Automatic Token Refresh
- Feature-based folder structure

---

## Backend

Built with **Node.js**, **Express**, and **Clean Architecture**.

Each module contains:

- Domain Entities
- Repository Interfaces
- Use Cases
- DTOs
- Repository Implementations
- Validators
- Mappers
- Controllers

The architecture ensures:

- Separation of concerns
- Testability
- Scalability
- Maintainability

---

# Modules

```
Authentication
Dashboard
Orders
Customers
Reports
Settings
```

---

#  Tech Stack

| Layer | Technologies |
|--------|--------------|
| Frontend | Flutter, Dart, Provider, MVVM |
| Backend | Node.js, Express.js |
| Architecture | Clean Architecture |
| Database | PostgreSQL (Supabase) |
| Cache | Redis (Upstash) |
| Authentication | JWT, RBAC |
| DevOps | Docker, GitHub Actions |
| API | RESTful API |

---

# 📂 Project Structure

```
onefund/
│
├── client/                 # Flutter Application
│   ├── lib/
│   ├── assets/
│   └── pubspec.yaml
│
├── server/                 # Node.js API
│   ├── src/
│   ├── prisma/
│   ├── Dockerfile
│   └── package.json
│
├── docker-compose.yml
└── README.md
```

---

# Getting Started

## Prerequisites

- Flutter 3.x
- Dart SDK
- Node.js 20+
- PostgreSQL
- Docker (optional)

---

## Clone the Repository

```bash
git clone https://github.com/yourusername/onefund.git

cd onefund
```

---

## Backend Setup

```bash
cd server

cp .env.example .env

npm install

npm run migrate

npm run seed

npm run dev
```

Backend runs at:

```
http://localhost:3000/api/v1
```

---

## Frontend Setup

```bash
cd client

flutter pub get

flutter run
```

---

# Demo Credentials

```
Email:
admin@onefund.co.ke

Password:
Admin@1234
```

---

#  API Features

- JWT Authentication
- RESTful API
- Request Validation
- Role-Based Authorization
- Pagination
- Search & Filtering
- Error Handling
- Redis Caching

---

#  Security

- Password Hashing (bcrypt)
- JWT Access Tokens
- Refresh Tokens
- Role-Based Access Control
- Input Validation
- Secure HTTP Headers
- Environment Variable Configuration

---

#  Future Enhancements

- Inventory Management
- Multi-Tenant Support
- Payment Integrations
- Barcode Scanning
- Push Notifications
- Mobile Offline Support
- Audit Logs
- AI Business Insights

---

# 📸 Screenshots

> Add screenshots of your application here.

```
/screenshots
    dashboard.png
    login.png
    orders.png
    customers.png
    reports.png
```

---

#  Contributing

Contributions are welcome!

1. Fork the repository
2. Create a feature branch

```bash
git checkout -b feature/new-feature
```

3. Commit your changes

```bash
git commit -m "Add new feature"
```

4. Push to your branch

```bash
git push origin feature/new-feature
```

5. Open a Pull Request

---

#  License

This project is licensed under the MIT License.
