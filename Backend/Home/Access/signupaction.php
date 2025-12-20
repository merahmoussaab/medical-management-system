<?php
ini_set('display_errors', 1);
ini_set('display_startup_errors', 1);
error_reporting(E_ALL);

require_once '../config/dbconn.php'; 

function signup($firstname, $lastname, $email, $phonenumber, $birthdate, $password, $address = "") {
    
    file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "=== SIGNUP FUNCTION CALLED ===\n", FILE_APPEND);
    file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Input Data: " . print_r([
        'firstname' => $firstname,
        'lastname' => $lastname,
        'email' => $email,
        'phonenumber' => $phonenumber,
        'birthdate' => $birthdate,
        'address' => $address
    ], true) . "\n", FILE_APPEND);
    
    try {
        $conn = Database::get();
        file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Database connection successful\n", FILE_APPEND);
    } catch (Exception $e) {
        file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Database connection failed: " . $e->getMessage() . "\n", FILE_APPEND);
        return ["status" => false, "message" => "Database connection failed"];
    }

    // Check if email exists
    try {
        $stmt = $conn->prepare("SELECT id FROM users WHERE email = :email");
        $stmt->bindParam(":email", $email);
        $stmt->execute();

        if ($stmt->rowCount() > 0) {
            file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Email already exists\n", FILE_APPEND);
            return ["status" => false, "message" => "Email already registered"];
        }
        file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Email check passed\n", FILE_APPEND);
    } catch (Exception $e) {
        file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Email check error: " . $e->getMessage() . "\n", FILE_APPEND);
        return ["status" => false, "message" => "Error checking email"];
    }

    // Format birthdate
    if ($birthdate) {
        $birthdate = date('Y-m-d', strtotime(str_replace('/', '-', $birthdate)));
        file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Formatted birthdate: " . $birthdate . "\n", FILE_APPEND);
    }

    // Hash password
    $hashedPassword = password_hash($password, PASSWORD_BCRYPT);
    file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Password hashed\n", FILE_APPEND);

    // Insert into users table
    try {
        $stmt = $conn->prepare("INSERT INTO users (email, password) VALUES (:email, :password)");
        $stmt->bindParam(":email", $email);
        $stmt->bindParam(":password", $hashedPassword);
        $stmt->execute();
        
        $userId = $conn->lastInsertId();
        file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "User inserted successfully. User ID: " . $userId . "\n", FILE_APPEND);
    } catch (Exception $e) {
        file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Users insert error: " . $e->getMessage() . "\n", FILE_APPEND);
        return ["status" => false, "message" => "Registration failed at users table: " . $e->getMessage()];
    }

    // Set default address
    $address = $address ?: "N/A";
    
    // Insert into patient table
    try {
        $stmt = $conn->prepare(
            "INSERT INTO patient (id, name, last_name, pn, address, dob) 
            VALUES (:id, :name, :last_name, :pn, :address, :dob)"
        );

        $stmt->bindParam(":id", $userId);
        $stmt->bindParam(":name", $firstname);
        $stmt->bindParam(":last_name", $lastname);
        $stmt->bindParam(":pn", $phonenumber);
        $stmt->bindParam(":address", $address);
        $stmt->bindParam(":dob", $birthdate);
        
        $stmt->execute();
        file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Patient inserted successfully\n", FILE_APPEND);
    } catch (Exception $e) {
        file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "Patient insert error: " . $e->getMessage() . "\n", FILE_APPEND);
        return ["status" => false, "message" => "Registration failed at patient table: " . $e->getMessage()];
    }

    file_put_contents('../API/debug_log.txt', date('[Y-m-d H:i:s] ') . "=== SIGNUP SUCCESSFUL ===\n", FILE_APPEND);
    return ["status" => true, "message" => "Registration successful"];
}       
?>