# 👥 Full-Stack Employee Management System (EMS Pro)

A modern, full-stack enterprise **Employee & Department Management System** built with **Spring Boot 4 (Java 21)**, **MySQL**, and **React (Vite)** featuring real-time analytics dashboards, interactive charts, dark mode, export capabilities, and department management.

---

### 🌐 Live Production Application

- 🚀 **Live Web App**: [https://ems-frontend-gjok.onrender.com](https://ems-frontend-gjok.onrender.com)
- ⚡ **Live Backend REST API**: [https://ems-backend-1.onrender.com](https://ems-backend-1.onrender.com)
- 🗄️ **Cloud Database**: Aiven Managed MySQL Database

---

### 🎥 Live Application Preview

![EMS Pro Demo](assets/demo.gif)

---

## ✨ Features

- **📊 Executive Analytics Dashboard**: Real-time KPI metrics (Headcount, Active Staff, Departments, Annual Payroll) with interactive **Recharts** (Department Headcount Bar Chart & Employment Status Donut Chart).
- **🏢 Department Management**: Full CRUD operations for creating, updating, viewing, and deleting departments.
- **👤 Rich Employee Profiles**:
  - Employee First/Last Name, Email, **Indian (+91) Phone Number**, Designation, Salary, Department assignment, Employment Status (`Active`, `Inactive`, `On Leave`), and Avatar picture.
- **🔍 Search, Filter & Column Sorting**:
  - Real-time search across Name, Email, Designation, and Department.
  - Department filter dropdown.
  - Interactive table column sorting (ID, Name, Salary).
- **📄 One-Click Export**:
  - Download Employee Directory report as **CSV (`.csv`)**.
  - Generate printable PDF Directory report with table layouts **PDF (`.pdf`)**.
- **🌓 Dark / Light Mode Toggle**: Smooth theme switching with persistent local storage preference.
- **🔔 Toast Notifications**: Animated popups for instant visual feedback on Create, Update, and Delete actions.

---

## 🛠️ Tech Stack

### **Backend**
- **Framework**: Spring Boot 4.0.2
- **Language**: Java 21 (LTS)
- **Database**: MySQL Server 8.0 (with fallback H2 database support)
- **Persistence**: Spring Data JPA & Hibernate ORM
- **Utilities**: Lombok, Maven Wrapper

### **Frontend**
- **Framework**: React (Vite 7)
- **Styling**: Bootstrap 5 + Vanilla CSS Design System
- **Charts**: Recharts
- **PDF & CSV Export**: jsPDF, jsPDF-AutoTable
- **Icons**: Lucide React
- **HTTP Client**: Axios
- **Routing**: React Router DOM v6

---

## 🚀 Quick Start Guide

### Prerequisites
- **Java 21** or higher
- **Node.js** (v18+) & `npm`
- **MySQL Server** running on `localhost:3306`

---

### 1️⃣ Database Setup

Ensure MySQL is running on your machine. The Spring Boot backend will automatically create the database `ems` and required tables (`employees`, `departments`) on startup.

If you wish to configure credentials, edit `ems-backend/src/main/resources/application.properties`:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/ems?createDatabaseIfNotExist=true&useSSL=false&allowPublicKeyRetrieval=true
spring.datasource.username=root
spring.datasource.password=YOUR_MYSQL_PASSWORD
```

---

### 2️⃣ Start the Backend Server

```bash
cd ems-backend
.\mvnw.cmd spring-boot:run
```

The Spring Boot REST API will start at **`http://localhost:8080`**.

---

### 3️⃣ Start the Frontend Application

```bash
cd ems-frontend
npm install
npm run dev
```

Open your browser at **`http://localhost:4029/`** (or the URL output in your terminal).

---

## 📡 REST API Documentation

### **Employees API (`/api/employees`)**

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/employees` | Get all employees |
| `GET` | `/api/employees/{id}` | Get employee by ID |
| `POST` | `/api/employees` | Create new employee |
| `PUT` | `/api/employees/{id}` | Update employee details |
| `DELETE` | `/api/employees/{id}` | Delete employee |

### **Departments API (`/api/departments`)**

| Method | Endpoint | Description |
| :--- | :--- | :--- |
| `GET` | `/api/departments` | Get all departments |
| `GET` | `/api/departments/{id}` | Get department by ID |
| `POST` | `/api/departments` | Create new department |
| `PUT` | `/api/departments/{id}` | Update department details |
| `DELETE` | `/api/departments/{id}` | Delete department |

---

## 📁 Project Structure

```text
Employee_Management_System/
├── ems-backend/               # Spring Boot Application
│   ├── src/main/java/         # Controllers, Entities, DTOs, Mappers, Repositories, Services
│   └── src/main/resources/    # application.properties (MySQL config)
└── ems-frontend/              # React + Vite Application
    ├── src/Component/         # Dashboard, Employee, Department, Header, Footer, Toast Components
    └── src/Services/          # Axios API Services & Export Utilities (CSV/PDF)
```

---

## 📝 License

Distributed under the MIT License. See `LICENSE` for more information.
