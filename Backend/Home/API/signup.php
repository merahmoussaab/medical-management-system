<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *"); 
header("Access-Control-Allow-Methods: POST");
header("Access-Control-Allow-Headers: Content-Type");

require_once '../Access/signupaction.php';

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}


$rawInput = file_get_contents("php://input");
$data = json_decode($rawInput, true);


file_put_contents('debug_log.txt', date('[Y-m-d H:i:s] ') . "Request Method: " . $_SERVER['REQUEST_METHOD'] . "\n", FILE_APPEND);
file_put_contents('debug_log.txt', date('[Y-m-d H:i:s] ') . "Raw Input: " . $rawInput . "\n", FILE_APPEND);
file_put_contents('debug_log.txt', date('[Y-m-d H:i:s] ') . "Decoded Data: " . print_r($data, true) . "\n", FILE_APPEND);

$firstname = $data['firstname'] ?? '';
$lastname = $data['lastname'] ?? '';
$email = $data['email'] ?? '';
$phonenumber = $data['phonenumber'] ?? '';
$address = $data['address'] ?? '';
$birthdate = $data['birthdate'] ?? '';
$password = $data['password'] ?? '';

$result = signup($firstname, $lastname, $email, $phonenumber, $birthdate, $password, $address);

file_put_contents('debug_log.txt', date('[Y-m-d H:i:s] ') . "Result: " . print_r($result, true) . "\n", FILE_APPEND);

echo json_encode($result);
?>