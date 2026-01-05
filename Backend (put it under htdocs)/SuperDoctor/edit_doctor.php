<?php
require_once __DIR__ . '/../config/cors.php'; 
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

$db = Database::get();

// Handle GET request: Fetch doctor data AND cabinet list
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

    if (!$id) {
        echo json_encode(['success' => false, 'error' => 'Invalid ID']);
        exit();
    }

    try {
        // 1. Fetch Doctor Details
        $docQuery = "
            SELECT d.*, u.email, 
            CASE WHEN sd.id IS NOT NULL THEN 1 ELSE 0 END as is_super 
            FROM doctor d 
            JOIN users u ON d.id = u.id 
            LEFT JOIN super_doctor sd ON d.id = sd.id
            WHERE d.id = ?
        ";
        $stmt = $db->prepare($docQuery);
        $stmt->execute([$id]);
        $doctor = $stmt->fetch(PDO::FETCH_ASSOC);

        // 2. FETCH CABINETS LIST (This is what was missing)
        $cabStmt = $db->query("SELECT cabinet_id, cabinet_name FROM cabinet ORDER BY cabinet_name ASC");
        $cabinets = $cabStmt->fetchAll(PDO::FETCH_ASSOC);

        if ($doctor) {
            echo json_encode([
                'success' => true,
                'doctor' => [
                    'id' => $doctor['id'],
                    'name' => $doctor['fullname'],
                    'email' => $doctor['email'],
                    'phone' => $doctor['pn'],
                    'specialty' => $doctor['specialty'],
                    'cabinet_id' => $doctor['cabinet_id'],
                    'isSuperDoctor' => (bool)$doctor['is_super']
                ],
                'cabinets' => $cabinets // Sending this allows the dropdown to populate
            ]);
        } else {
            echo json_encode(['success' => false, 'error' => 'Doctor not found']);
        }
    } catch (Exception $e) {
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit();
}

// Handle POST request: Update doctor data
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents("php://input"), true);
    $id = isset($_GET['id']) ? (int)$_GET['id'] : 0;

    if (!$id || !$data) {
        echo json_encode(['success' => false, 'error' => 'Missing data']);
        exit();
    }

    try {
        $db->beginTransaction();

        // Update doctor table
        $updateDoc = $db->prepare("UPDATE doctor SET fullname = ?, pn = ?, specialty = ?, cabinet_id = ? WHERE id = ?");
        $updateDoc->execute([$data['name'], $data['phone'], $data['specialty'], $data['cabinet_id'], $id]);

        // Update users table (email)
        $updateUser = $db->prepare("UPDATE users SET email = ? WHERE id = ?");
        $updateUser->execute([$data['email'], $id]);

        $db->commit();
        echo json_encode(['success' => true]);
    } catch (Exception $e) {
        $db->rollBack();
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit();
}
?>