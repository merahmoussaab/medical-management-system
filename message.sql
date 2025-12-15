CREATE DATABASE IF NOT EXISTS medicalapp;
USE medicalapp;

-- ================== CABINET ==================
CREATE TABLE cabinet (
  cabinet_id INT AUTO_INCREMENT PRIMARY KEY,
  cabinet_name VARCHAR(50) NOT NULL,
  cabinet_location VARCHAR(200) NOT NULL,
  cabinet_latitude DOUBLE NOT NULL,
  cabinet_longitude DOUBLE NOT NULL
);

-- ================== DAYS ==================
CREATE TABLE days (
  day_id INT AUTO_INCREMENT PRIMARY KEY,
  day_name ENUM('sunday','monday','tuesday','wednesday','thursday','friday','saturday') NOT NULL,
  day_start TIME NOT NULL,
  day_end TIME NOT NULL
);

-- ================== CABINET_DAY ==================
CREATE TABLE cabinet_day (
  cabinet_id INT NOT NULL,
  day_id INT NOT NULL,
  PRIMARY KEY (cabinet_id, day_id),
  FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id),
  FOREIGN KEY (day_id) REFERENCES days(day_id)
);

-- ================== DOCTOR ==================
CREATE TABLE doctor (
  doctor_id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_fullname VARCHAR(100) NOT NULL,
  doctor_email VARCHAR(100) NOT NULL UNIQUE,
  doctor_pn VARCHAR(20) NOT NULL,
  doctor_experience TINYINT NOT NULL,
  doctor_password VARCHAR(120) NOT NULL
);

-- ================== SUPER DOCTOR ==================
CREATE TABLE sdoctor (
  doctor_id INT PRIMARY KEY,
  FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id)
);

-- ================== ADMIN ==================
CREATE TABLE sadmin (
  sadmin_id INT AUTO_INCREMENT PRIMARY KEY,
  sadmin_fullname VARCHAR(100) NOT NULL,
  sadmin_email VARCHAR(100) NOT NULL UNIQUE,
  sadmin_pn VARCHAR(20) NOT NULL,
  sadmin_password VARCHAR(255) NOT NULL
);

-- ================== PATIENT ==================
CREATE TABLE patient (
  patient_id INT AUTO_INCREMENT PRIMARY KEY,
  patient_name VARCHAR(50) NOT NULL,
  patient_last_name VARCHAR(50) NOT NULL,
  patient_email VARCHAR(100) NOT NULL UNIQUE,
  patient_pn VARCHAR(20) NOT NULL,
  patient_address TEXT NOT NULL,
  patient_dob DATE NOT NULL,
  patient_password VARCHAR(255) NOT NULL
);

-- ================== ASSISTANT ==================
CREATE TABLE assistant (
  assistant_id INT AUTO_INCREMENT PRIMARY KEY,
  assistant_fullname VARCHAR(100) NOT NULL,
  assistant_email VARCHAR(100) NOT NULL UNIQUE,
  assistant_pn VARCHAR(20) NOT NULL,
  assistant_password VARCHAR(255) NOT NULL
);

-- ================== APPOINTMENT ==================
CREATE TABLE appointment (
  appointment_id INT AUTO_INCREMENT PRIMARY KEY,
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  appointment_reason TEXT NOT NULL,
  appointment_status VARCHAR(20) DEFAULT 'Pending',
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  cabinet_id INT NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patient(patient_id),
  FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id),
  FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id)
);

-- ================== CONSULTATION ==================
CREATE TABLE consultation (
  consultation_id INT AUTO_INCREMENT PRIMARY KEY,
  consultation_date DATE NOT NULL,
  consultation_diagnosis TEXT NOT NULL,
  consultation_prescription TEXT NOT NULL,
  consultation_notes TEXT NOT NULL,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patient(patient_id),
  FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id)
);

-- ================== MEDICAL RECORD ==================
CREATE TABLE medical_record (
  record_id INT AUTO_INCREMENT PRIMARY KEY,
  record_notes TEXT,
  record_file VARCHAR(255),
  patient_id INT NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patient(patient_id)
);

-- ================== RATING ==================
CREATE TABLE rating (
  rating_id INT AUTO_INCREMENT PRIMARY KEY,
  rating_experience TINYINT NOT NULL,
  rating_punctuality TINYINT NOT NULL,
  rating_competence TINYINT NOT NULL,
  rating_communication TINYINT NOT NULL,
  rating_professionalism TINYINT NOT NULL,
  rating_hygiene TINYINT NOT NULL,
  rating_overall TINYINT NOT NULL,
  rating_comment TEXT,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  consultation_id INT NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patient(patient_id),
  FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id),
  FOREIGN KEY (consultation_id) REFERENCES consultation(consultation_id)
);
