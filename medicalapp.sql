-- phpMyAdmin SQL Dump
-- version 5.2.1
-- https://www.phpmyadmin.net/
--
-- Host: 127.0.0.1
-- Generation Time: Dec 13, 2025 at 11:13 PM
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

-- ================== CABINET ==================
CREATE TABLE cabinet (
  cabinet_id INT AUTO_INCREMENT PRIMARY KEY,
  cabinet_name VARCHAR(50) NOT NULL,
  cabinet_location VARCHAR(200) NOT NULL,
  cabinet_latitude DOUBLE NOT NULL,
  cabinet_longitude DOUBLE NOT NULL,
  super_doctor_id INT UNIQUE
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

-- ================== DOCTOR ==================
CREATE TABLE doctor (
  doctor_id INT AUTO_INCREMENT PRIMARY KEY,
  doctor_fullname VARCHAR(100) NOT NULL,
  doctor_email VARCHAR(100) NOT NULL UNIQUE,
  doctor_pn VARCHAR(20) NOT NULL,
  doctor_experience TINYINT NOT NULL,
  doctor_password VARCHAR(120) NOT NULL,
  cabinet_id INT NOT NULL,
  FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ================== SUPER DOCTOR ==================
CREATE TABLE sdoctor (
  doctor_id INT PRIMARY KEY,
  FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ================== ADMIN ==================
CREATE TABLE sadmin (
  sadmin_id INT AUTO_INCREMENT PRIMARY KEY,
  sadmin_fullname VARCHAR(100) NOT NULL,
  sadmin_email VARCHAR(100) NOT NULL UNIQUE,
  sadmin_pn VARCHAR(20) NOT NULL,
  sadmin_password VARCHAR(255) NOT NULL
) ENGINE=InnoDB;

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
) ENGINE=InnoDB;

-- ================== ASSISTANT ==================
CREATE TABLE assistant (
  assistant_id INT AUTO_INCREMENT PRIMARY KEY,
  assistant_fullname VARCHAR(100) NOT NULL,
  assistant_email VARCHAR(100) NOT NULL UNIQUE,
  assistant_pn VARCHAR(20) NOT NULL,
  assistant_password VARCHAR(255) NOT NULL,
  cabinet_id INT NOT NULL,
  FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ================== ASSISTANT_DOCTOR ==================
CREATE TABLE assistant_doctor (
  assistant_id INT NOT NULL,
  doctor_id INT NOT NULL,
  PRIMARY KEY (assistant_id, doctor_id),
  FOREIGN KEY (assistant_id) REFERENCES assistant(assistant_id)
    ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id)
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
  FOREIGN KEY (patient_id) REFERENCES patient(patient_id)
    ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id)
    ON DELETE RESTRICT,
  FOREIGN KEY (cabinet_id) REFERENCES cabinet(cabinet_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ================== CONSULTATION ==================
CREATE TABLE consultation (
  consultation_id INT AUTO_INCREMENT PRIMARY KEY,
  consultation_date DATE NOT NULL,
  consultation_diagnosis TEXT NOT NULL,
  consultation_prescription TEXT NOT NULL,
  consultation_notes TEXT NOT NULL,
  patient_id INT NOT NULL,
  doctor_id INT NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patient(patient_id)
    ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id)
    ON DELETE RESTRICT
) ENGINE=InnoDB;

-- ================== MEDICAL RECORD ==================
CREATE TABLE medical_record (
  record_id INT AUTO_INCREMENT PRIMARY KEY,
  record_notes TEXT,
  record_file VARCHAR(255),
  patient_id INT NOT NULL,
  FOREIGN KEY (patient_id) REFERENCES patient(patient_id)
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
  FOREIGN KEY (patient_id) REFERENCES patient(patient_id)
    ON DELETE CASCADE,
  FOREIGN KEY (doctor_id) REFERENCES doctor(doctor_id)
    ON DELETE RESTRICT,
  FOREIGN KEY (consultation_id) REFERENCES consultation(consultation_id)
    ON DELETE CASCADE
) ENGINE=InnoDB;

-- ================== SUPER DOCTOR ↔ CABINET ==================
ALTER TABLE cabinet
ADD CONSTRAINT fk_cabinet_super_doctor
FOREIGN KEY (super_doctor_id) REFERENCES sdoctor(doctor_id)
ON DELETE RESTRICT;

COMMIT;

/*!40101 SET CHARACTER_SET_CLIENT=@OLD_CHARACTER_SET_CLIENT */;
/*!40101 SET CHARACTER_SET_RESULTS=@OLD_CHARACTER_SET_RESULTS */;
/*!40101 SET COLLATION_CONNECTION=@OLD_COLLATION_CONNECTION */;
  