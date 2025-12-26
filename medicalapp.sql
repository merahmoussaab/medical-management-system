-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
-- Host: 127.0.0.1
-- Generation Time: Dec 20, 2025
-- Server version: 10.4.32-MariaDB
-- PHP Version: 8.2.12

SET SQL_MODE = "NO_AUTO_VALUE_ON_ZERO";
START TRANSACTION;
SET time_zone = "+00:00";

/*!40101 SET @OLD_CHARACTER_SET_CLIENT=@@CHARACTER_SET_CLIENT */;
/*!40101 SET @OLD_CHARACTER_SET_RESULTS=@@CHARACTER_SET_RESULTS */;
/*!40101 SET @OLD_COLLATION_CONNECTION=@@COLLATION_CONNECTION */;
/*!40101 SET NAMES utf8mb4 */;

-- ================== DATABASE ==================
CREATE DATABASE IF NOT EXISTS medicalapp;
USE medicalapp;

-- ================== PARENT TABLE: USERS ==================
CREATE TABLE users (
    id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(255) UNIQUE NOT NULL,
    password VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

-- ================== CABINET ==================
CREATE TABLE cabinet (
  cabinet_id INT AUTO_INCREMENT PRIMARY KEY,
  cabinet_name VARCHAR(50) NOT NULL,
  cabinet_location VARCHAR(200) NOT NULL,
  cabinet_latitude DOUBLE NOT NULL,
  cabinet_longitude DOUBLE NOT NULL,
  super_doctor_id INT DEFAULT NULL
) ENGINE=InnoDB;

-- ================== DAYS ==================
CREATE TABLE days (
  day_id INT AUTO_INCREMENT PRIMARY KEY,
  day_name ENUM(
    'sunday','monday','tuesday','wednesday',
    'thursday','friday','saturday'
  ) NOT NULL,
  day_start TIME NOT NULL,
  day_end TIME NOT NULL
) ENGINE=InnoDB;

-- ================== CABINET_DAY ==================
CREATE TABLE cabinet_day (
  cabinet_id INT NOT NULL,
  day_id INT NOT NULL,
  PRIMARY KEY (cabinet_id, day_id),
  FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id)
    ON DELETE CASCADE,
  FOREIGN KEY (day_id) REFERENCES days(day_id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ================== PASSWORD RESET ==================
CREATE TABLE password_resets (
  id INT AUTO_INCREMENT PRIMARY KEY,
  email VARCHAR(255) NOT NULL,
  code VARCHAR(6) NOT NULL,
  expires_at DATETIME NOT NULL
);

-- ================== ROLE TABLES (INHERITANCE) ==================

-- Super Admin
CREATE TABLE super_admin (
    id INT PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    pn VARCHAR(20) NOT NULL,
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- Super Doctor
CREATE TABLE super_doctor (
    id INT PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    pn VARCHAR(20) NOT NULL,
    specialty VARCHAR(255),
    cabinet_id INT,
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Doctor
CREATE TABLE doctor (
    id INT PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    pn VARCHAR(20) NOT NULL,
    specialty VARCHAR(255),
    experience TINYINT NOT NULL,
    cabinet_id INT,
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Assistant
CREATE TABLE assistant (
    id INT PRIMARY KEY,
    fullname VARCHAR(100) NOT NULL,
    pn VARCHAR(20) NOT NULL,
    cabinet_id INT,
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE,
    FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id) ON DELETE SET NULL
) ENGINE=InnoDB;

-- Patient
CREATE TABLE patient (
    id INT PRIMARY KEY,
    name VARCHAR(50) NOT NULL,
    last_name VARCHAR(50) NOT NULL,
    pn VARCHAR(20) NOT NULL,
    address TEXT NOT NULL,
    dob DATE NOT NULL,
    FOREIGN KEY (id) REFERENCES users(id) ON DELETE CASCADE
) ENGINE=InnoDB;

-- ================== ASSISTANT_DOCTOR RELATION ==================
CREATE TABLE assistant_doctor (
  assistant_id INT NOT NULL,
  doctor_id INT NOT NULL,
  PRIMARY KEY (assistant_id, doctor_id),
  FOREIGN KEY (assistant_id) REFERENCES assistant(id)
    ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctor(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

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
  FOREIGN KEY (patient_id) REFERENCES patient(id)
    ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctor(id)
    ON DELETE RESTRICT,
  FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ================== DOCTOR AVAILABILITY ==================

CREATE TABLE IF NOT EXISTS doctor_availability (
    id INT AUTO_INCREMENT PRIMARY KEY,
    doctor_id INT NOT NULL,
    week VARCHAR(20) NOT NULL,
    day VARCHAR(20) NOT NULL,
    works TINYINT(1) DEFAULT 1,
    from_time VARCHAR(20),
    to_time VARCHAR(20),
    UNIQUE KEY doctor_week_day (doctor_id, week, day)
) ENGINE=InnoDB;

-- ================== FEEDBACK ==================
CREATE TABLE feedback (
    feedback_id INT AUTO_INCREMENT PRIMARY KEY,
    patient_id INT NOT NULL,
    -- Optionnel : lier a un docteur pour le rate doctor
    doctor_id INT DEFAULT NULL, 

    -- Criteres (Valeurs de 0 a 5)
    equipment INT DEFAULT 0,
    reception INT DEFAULT 0,
    punctuality INT DEFAULT 0,
    hygiene INT DEFAULT 0,
    competence INT DEFAULT 0,
    disponibility INT DEFAULT 0,
    place INT DEFAULT 0,

    -- Metadonnees
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

    -- Contraintes de securite
    CONSTRAINT fk_patient FOREIGN KEY (patient_id) REFERENCES users(user_id) ON DELETE CASCADE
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
  FOREIGN KEY (patient_id) REFERENCES patient(id)
    ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctor(id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ================== MEDICAL RECORD ==================
CREATE TABLE medical_record (
  record_id INT AUTO_INCREMENT PRIMARY KEY,
  record_notes TEXT,
  record_file VARCHAR(255),
  patient_id INT NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patient(id)
    ON DELETE CASCADE
) ENGINE=InnoDB;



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
  FOREIGN KEY (patient_id) REFERENCES patient(id)
    ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctor(id)
    ON DELETE RESTRICT,
  FOREIGN KEY (consultation_id) REFERENCES consultation(consultation_id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

ALTER TABLE cabinet
ADD CONSTRAINT fk_cabinet_super_doctor
FOREIGN KEY (super_doctor_id) REFERENCES super_doctor(id)
ON DELETE SET NULL;



-- ================== LIMITS ==================
CREATE TABLE limits (
    id INT PRIMARY KEY DEFAULT 1,
    max_doctors INT NOT NULL DEFAULT 10,
    max_assistants INT NOT NULL DEFAULT 10
);
INSERT INTO limits (id, max_doctors, max_assistants) VALUES (1, 10, 10);

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;