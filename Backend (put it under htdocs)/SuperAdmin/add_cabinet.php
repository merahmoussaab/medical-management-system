<?php
require_once __DIR__ . '/../config/dbconn.php';
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

$db = Database::get();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $stmtAll = $db->query("SELECT id, fullname, specialty FROM doctor WHERE cabinet_id IS NULL");
        $allDocs = $stmtAll->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'success' => true,
            'doctors' => $allDocs,
            'limit' => 10
        ]);
    } catch (Exception $e) { 
        echo json_encode(['success' => false, 'error' => $e->getMessage()]); 
    }
} 

elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    try {
        $db->beginTransaction();

        $mgrId = !empty($data['superDoctorId']) ? (int)$data['superDoctorId'] : null;
        
        // Ensure location isn't null if the JS forgot to send it
        $location = !empty($data['location']) ? $data['location'] : "Unknown Location";

        // STEP 1: Insert Cabinet
        $stmt = $db->prepare("INSERT INTO cabinet (cabinet_name, cabinet_location, cabinet_latitude, cabinet_longitude, super_doctor_id) VALUES (?, ?, ?, ?, NULL)");
        $stmt->execute([
            $data['name'], 
            $location, // Explicitly using the captured location variable
            (float)$data['coordinates']['lat'], 
            (float)$data['coordinates']['lng']
        ]);
        
        $newCabinetId = $db->lastInsertId();

        // STEP 2: Link doctors
        if (!empty($data['doctors'])) {
            foreach ($data['doctors'] as $doc) {
                $db->prepare("UPDATE doctor SET cabinet_id = ? WHERE id = ?")
                   ->execute([$newCabinetId, (int)$doc['id']]);
            }
        }

        // STEP 3 & 4: Manager Handling
        if ($mgrId) {
            $getD = $db->prepare("SELECT specialty, fullname FROM doctor WHERE id = ?");
            $getD->execute([$mgrId]);
            $d = $getD->fetch();

            if ($d) {
                $db->prepare("DELETE FROM super_doctor WHERE id = ?")->execute([$mgrId]);
                $db->prepare("INSERT INTO super_doctor (id, specialty, fullname, cabinet_id) VALUES (?, ?, ?, ?)")
                   ->execute([$mgrId, $d['specialty'], $d['fullname'], $newCabinetId]);

                $db->prepare("UPDATE cabinet SET super_doctor_id = ? WHERE cabinet_id = ?")
                   ->execute([$mgrId, $newCabinetId]);
            }
        }

        // STEP 5: Working Days
        foreach ($data['workingDays'] as $name => $info) {
            if ($info['active']) {
                $ins = $db->prepare("INSERT INTO days (day_name, day_start, day_end) VALUES (?,?,?)");
                $ins->execute([$name, $info['from'], $info['to']]);
                $db->prepare("INSERT INTO cabinet_day (cabinet_id, day_id) VALUES (?,?)")
                   ->execute([$newCabinetId, $db->lastInsertId()]);
            }
        }

        $db->commit();
        echo json_encode(['success' => true]);
    } catch (Exception $e) { 
        if ($db->inTransaction()) $db->rollBack(); 
        echo json_encode(['success' => false, 'error' => $e->getMessage()]); 
    }
}