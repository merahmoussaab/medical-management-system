<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *"); 
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once '../Access/loginaction.php';

$data = json_decode(file_get_contents("php://input"), true); 

$email = $data['email'] ?? '';
$password = $data['password'] ?? '';

$result = login($email, $password);

echo json_encode($result);

?>