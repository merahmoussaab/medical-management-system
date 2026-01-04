<?php
header('Content-Type: application/json');
header("Access-Control-Allow-Origin: *"); // allow your React dev server if needed
header("Access-Control-Allow-Methods: GET, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}

$lat = $_GET['lat'] ?? '';
$lon = $_GET['lon'] ?? '';

if (!$lat || !$lon) {
    echo json_encode(['error' => 'Missing coordinates']);
    exit();
}

// Nominatim API call
$url = "https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat={$lat}&lon={$lon}&accept-language=en";

$options = [
    "http" => [
        "header" => "User-Agent: MyApp/1.0\r\n"
    ]
];
$context = stream_context_create($options);

$response = @file_get_contents($url, false, $context);

if ($response === false) {
    echo json_encode(['error' => 'Failed to fetch from Nominatim']);
    exit();
}

echo $response;
?>
