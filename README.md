<<<<<<< HEAD
# 🏥 Medical Management System

**Home Page** allows you to log in as a  
_**Super Admin**_, _**Doctor**_, _**Assistant**_, or _**Patient**_.

---

## 1ˢᵗ — <mark>_**Super Admin**_</mark>

### 🔐 Login
Use your **{Name / Email / Password}**  
> The password must be created within the database first.

### 🧭 Super Admin Dashboard
Once logged in, you will have access to the following sections:

#### 1. <mark>Manage Doctors</mark>
- Choose a **Super Doctor** (only 1 can exist)
- Add new Doctor  
- Edit Doctor details  
- Delete Doctor  
- Manage the **maximum number of Doctors**

#### 2. <mark>Manage Assistants</mark>
- Add new Assistant  
- Modify Assistant information  
- Delete Assistant  

---

## 2ⁿᵈ — <mark>_**Doctor**_</mark>

Upon accessing the Doctor page, you can choose to log in as either a **Super Doctor** or a **Doctor**.

---

### 🩺 Option 1 — <mark>Super Doctor</mark>

**Login using** {Name / Email / Password}  
> Profile created by the Super Admin.  
> Can reset password if needed.

Once logged in, you will be redirected to the **Super Doctor Dashboard**, where you can:

#### 1. <mark>Manage Doctors</mark>
- View list of Doctors  
- Modify Doctor information  
- Delete Doctor  
- Add new Doctor  

#### 2. <mark>Manage Assistants</mark>
- View list of Assistants  
- Modify Assistant information  
- Delete Assistant  
- Add new Assistant  

#### 3. <mark>Manage Patients</mark>
- View Patients list  
- Add new Patient  
- Modify Patient information  
- Add new appointment for a specific Patient  
- View Patient’s Medical Record  
- Add new Consultation and view past Consultations  

#### 4. <mark>Appointment Calendar</mark>
- View personal appointments by week or month  

#### 5. <mark>Manage Availability</mark>
- Select available and unavailable days using the calendar  

---

### 🩺 Option 2 — <mark>Doctor</mark>

**Login using** {Name / Email / Password}  
> Profile created by the Super Admin or Super Doctor.  
> Can reset password if needed.

Once logged in, you will be redirected to the **Doctor Dashboard**, where you can:

#### 1. <mark>Manage Patients</mark>
- View Patients list  
- Add new Patient  
- Modify Patient information  
- Add new appointment for a specific Patient  
- View Patient’s Medical Record  
- Add new Consultation and view past Consultations  

#### 2. <mark>Appointment Calendar</mark>
- View personal appointments by week or month  

#### 3. <mark>Manage Availability</mark>
- Select available and unavailable days using the calendar  

---

## 3ʳᵈ — <mark>_**Assistant**_</mark>

### 🔐 Login
Use your **{Name / Email / Password}**  
> Profile created by the Super Admin or Super Doctor.  
> Can reset password if needed.

### 🧭 Assistant Dashboard
Once logged in, you will have access to:

#### 1. <mark>Patients List</mark>
- View list of Patients  
- Add new Patient  
- Modify Patient information  
- Modify current or future appointments for specific Patients  
- View past appointments  

#### 2. <mark>Add Appointment</mark>
- Add new Appointment  

#### 3. <mark>Appointment Calendar</mark>
- View Doctors’ availability and scheduled Appointments  

---

## 4ᵗʰ — <mark>_**Patient**_</mark>

### 📝 Sign Up
Provide:
- Name  
- Last Name  
- Email  
- Phone Number  
- Address  
- Birthdate  
- Create Password  

Or, **Login using** {Name / Email / Password}  
> Can reset password if needed.

### 🧭 Patient Dashboard
Once logged in, you will have access to:

#### 1. <mark>Manage Appointments</mark>
- View Past, Current, and Future Appointments  
- Delete Current or Future Appointments  
- View Appointment Information  
- Create a new Appointment  

#### 2. <mark>View Your Medical Record</mark>
- Access your personal medical history and results  

#### 3. <mark>Consultation</mark>
- View your Consultation History  

#### 4. <mark>Contact Assistant</mark>
- Access Cabinet Phone Number and Email  
- Easily contact the Assistant for any inquiries  

---
## 👥 Team Members & Roles

- Arab Abderrahim → Super Admin  
- Hammouche Mohamed → Super Doctor  
- EL MILOUDI Mohamed-Rayane → Doctor  
- Merah Moussaab → Assistant  
- Rezzoug Walid → Patient
---


## Mind map to summarize the system's user roles and functionalities :
[![Mind Map](https://github.com/ESSTSup/team1.3/blob/main/Mind%20Map.png?raw=true)](https://www.figma.com/board/fEN7L5nK8X1GWaAY25J5wG/WEB-project?node-id=0-1&p=f&t=YTxoehJBy1Vi1L9H-0)

[View the Mind Map on Figma](https://www.figma.com/board/fEN7L5nK8X1GWaAY25J5wG/WEB-project?node-id=0-1&p=f&t=YTxoehJBy1Vi1L9H-0)
> *(Zoom in and explore every detail of the system architecture.)*
=======
# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.
>>>>>>> f5b2f3a (comitted)
