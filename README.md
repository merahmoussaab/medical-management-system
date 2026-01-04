# 🏥 Medical Management System

## 📌 Project Overview

The **Medical Management System** is a role-based web application designed to manage medical staff, patients, appointments, and medical records in an organized and secure way.

The system supports **five roles**:

* Super Admin
* Super Doctor
* Doctor
* Assistant
* Patient

Each role has specific permissions and dashboards.


> ⚠️ **Note:** The login method based on email prefixes has been **removed**.
> User roles are now determined **strictly from the database**.


---

## 👥 User Roles & Features

### 🧑‍💼 Super Admin

**Purpose:** Full system control

**Main Features:**

* Manage Doctors (add / edit / delete)
* Assign **one Super Doctor only**
* Manage Assistants
* Define maximum number of Doctors

---

### 👨‍⚕️ Super Doctor

**Purpose:** Medical system supervisor

**Main Features:**

* Manage Doctors
* Manage Assistants
* Manage Patients
* Create & manage Appointments
* View Medical Records & Consultations
* Appointment Calendar (week / month)
* Manage personal availability

---

### 👨‍⚕️ Doctor

**Purpose:** Patient care

**Main Features:**

* Manage Patients
* Create & manage Appointments
* View Medical Records
* Add & view Consultations
* Appointment Calendar
* Manage availability

---

### 💼 Assistant

**Purpose:** Administrative support

**Main Features:**

* View & manage Patients
* Add / modify Appointments
* View Doctors’ schedules & availability

---

### 🧍‍♂️ Patient

**Purpose:** Appointment & medical record access

**Main Features:**

* Sign up & log in
* Manage Appointments (past / current / future)
* View Medical Records
* View Consultation History
* Contact Assistant

---

## 🛠️ Technologies Used

* **Frontend:** React + Vite
* **Routing:** React Router DOM
* **HTTP Requests:** Axios
* **Backend:** PHP
* **Database:** MySQL
* **Maps:** Leaflet / React-Leaflet

---

## 📦 Install Dependencies

```bash
npm install
npm install axios
npm install react-router-dom
npm install react-chartjs-2
npm install leaflet react-leaflet
```

---

## ▶️ How to Run the Project

### 1️⃣ Backend Setup

1. Move the **backend folder** to:

   ```
   xampp/htdocs/
   ```
2. Start **Apache** and **MySQL** from XAMPP
3. Import the database into **phpMyAdmin**

---

### 2️⃣ Database Initialization (IMPORTANT)

1. Manually insert a user into the **users** table:

   * `id = 1`
   * `email = superadmin@gmail.com`

2. Insert the same `id` into the **super_admin** table:

   * `user_id = 1` (Foreign Key)
   * Add the password (must be hashed in Bcrypt method : example (123 > $2a$12$Zc0acQdaYrZ5M8aju/iWn.60kgbiNDt1xEmZpEGzbkHF7D9MwwLuO))

> 🔑 The `super_admin.user_id` **must match** the `users.id`

---

### 3️⃣ System Usage Flow

1. Log in as **Super Admin**

2. From Super Admin Dashboard:

   * Add Doctors
   * Assign one Super Doctor
   * Add Assistants

3. From Doctors / Assistants dashboards:

   * Add Patients
   * Create Appointments
   * Manage Medical Records & Consultations

---

### 4️⃣ Frontend Run

```bash
npm run dev
```

---

## 🔐 Password Reset (Important)

> ⚠️ **Important Note**
> To properly test the **Forgot Password** functionality, you **must use real and valid email addresses** when creating users.
>
> Fake or non-existing emails will **not receive reset links**, and the feature may appear to be broken.

* Use **real email addresses** when creating users
* Required to test the **Forgot Password** functionality

---

## 👥 Team Members & Roles

* **Arab Abderrahim** → Super Admin
* **Hammouche Mohamed** → Super Doctor
* **EL MILOUDI Mohamed-Rayane** → Doctor
* **Merah Moussaab** → Assistant
* **Rezzoug Walid** → Patient

---

## 🧠 System Mind Map

![Mind Map](https://github.com/ESSTSup/team1.3/blob/main/Mind%20Map.png?raw=true)

🔗 **Figma Board:**
[https://www.figma.com/board/fEN7L5nK8X1GWaAY25J5wG/WEB-project](https://www.figma.com/board/fEN7L5nK8X1GWaAY25J5wG/WEB-project)

> Zoom in to explore the complete system architecture.

---

## ✅ Notes

* Roles are **database-driven**
* Foreign keys are enforced
* One Super Doctor only
* Secure password reset via email



