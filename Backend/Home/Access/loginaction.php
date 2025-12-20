<?php

require_once './config/dbconn.php';

function login($email, $password) {

    $conn = Database::get();

    $stmt = $conn->prepare("SELECT * FROM users WHERE email = :email LIMIT 1");
    $stmt->bindParam(':email', $email);
    $stmt->execute();

    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if ($user) {
        if (password_verify($password, $user['password'])) {
            return ['success' => true];
        }else{
            return [
                'success' => false,
                'message' => 'Invalid password'
            ];
        }
    }else{
        return [
            'success' => false,
            'message' => 'User not found'
        ];
    }
   

}   

?>