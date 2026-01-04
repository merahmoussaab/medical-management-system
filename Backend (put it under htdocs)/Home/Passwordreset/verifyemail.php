<?php
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type, Authorization, X-Requested-With");
header('Content-Type: application/json');

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

require_once __DIR__ . '/../../config/dbconn.php';

use PHPMailer\PHPMailer\PHPMailer;
use PHPMailer\PHPMailer\Exception;

require __DIR__ . '/PHPMailer/src/Exception.php';
require __DIR__ . '/PHPMailer/src/PHPMailer.php';
require __DIR__ . '/PHPMailer/src/SMTP.php';

$data = json_decode(file_get_contents("php://input"), true);
$email = isset($data['email']) ? trim($data['email']) : '';

if (empty($email)) {
    echo json_encode(['success' => false, 'message' => 'Email is required.']);
    exit();
}

try {
    $conn = Database::get();

    // 1. Verify User Exists in your 'users' table
    $stmt = $conn->prepare("SELECT id FROM users WHERE email = ? LIMIT 1");
    $stmt->execute([$email]);
    $user = $stmt->fetch(PDO::FETCH_ASSOC);

    if (!$user) {
        echo json_encode(['success' => false, 'message' => 'This email is not registered.']);
        exit();
    }

    // 2. Prepare Reset Data
    $code = random_int(100000, 999999);
    $expiresAt = date('Y-m-d H:i:s', strtotime('+2 minutes'));

    $conn->beginTransaction();
    $conn->prepare("DELETE FROM password_resets WHERE email = ?")->execute([$email]);
    $conn->prepare("INSERT INTO password_resets (email, code, expires_at) VALUES (?, ?, ?)")->execute([$email, $code, $expiresAt]);

    // 3. Optimized PHPMailer for Speed
    $mail = new PHPMailer(true);
    $mail->isSMTP();
    $mail->Host       = 'smtp.gmail.com';
    $mail->SMTPAuth   = true;
    $mail->Username   = 'medicalapp.esst@gmail.com'; 
    $mail->Password   = 'uejbddlgyjgeoupk';
    $mail->SMTPSecure = PHPMailer::ENCRYPTION_STARTTLS;
    $mail->Port       = 587;
    
    // SPEED FIXES: Avoids IPv6 and DNS delays
    $mail->SMTPConnectMethod = 'file'; 
    $mail->Timeout = 15; 
    $mail->SMTPOptions = array(
        'ssl' => array(
            'verify_peer' => false,
            'verify_peer_name' => false,
            'allow_self_signed' => true
        )
    );

    $mail->setFrom('medicalapp.esst@gmail.com', 'Medical App Support');
    $mail->addAddress($email);

    $mail->isHTML(true);
    $mail->Subject = 'Password Reset Code';
    $mail->Body    = "Your code is: <b>$code</b>. It expires in 2 minutes.";

    $mail->send();
    $conn->commit();

    echo json_encode(['success' => true]);

} catch (Exception $e) {
    if (isset($conn) && $conn->inTransaction()) $conn->rollBack();
    echo json_encode(['success' => false, 'message' => 'Mailer Error: ' . $mail->ErrorInfo]);
}