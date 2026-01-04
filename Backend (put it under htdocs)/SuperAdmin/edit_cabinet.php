<?php
require_once __DIR__ . '/../config/dbconn.php';
header("Access-Control-Allow-Origin: http://localhost:5173");
header("Access-Control-Allow-Credentials: true");
header("Access-Control-Allow-Methods: GET, POST, OPTIONS");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') exit();

$db = Database::get();
$id = isset($_GET['id']) ? (int)$_GET['id'] : null;

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $stmt = $db->prepare("SELECT * FROM cabinet WHERE cabinet_id = ?");
        $stmt->execute([$id]);
        $cabinet = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$cabinet) {
            echo json_encode(['success' => false, 'error' => 'Cabinet not found']);
            exit;
        }

        $stmtDoc = $db->prepare("SELECT id, fullname AS name, specialty FROM doctor WHERE cabinet_id = ?");
        $stmtDoc->execute([$id]);
        $assigned = $stmtDoc->fetchAll(PDO::FETCH_ASSOC);

        $stmtAll = $db->prepare("SELECT id, fullname AS name, specialty FROM doctor WHERE cabinet_id IS NULL OR cabinet_id = ?");
        $stmtAll->execute([$id]);
        $allDocs = $stmtAll->fetchAll(PDO::FETCH_ASSOC);

        $stmtDays = $db->prepare("SELECT d.day_name, d.day_start, d.day_end FROM days d JOIN cabinet_day cd ON d.day_id = cd.day_id WHERE cd.cabinet_id = ?");
        $stmtDays->execute([$id]);
        $dbDays = $stmtDays->fetchAll(PDO::FETCH_ASSOC);

        $daysMap = [];
        $weekDays = ['sunday','monday','tuesday','wednesday','thursday','friday','saturday'];
        foreach ($weekDays as $day) {
            $daysMap[$day] = ['active'=>false, 'from'=>'09:00', 'to'=>'17:00'];
            foreach ($dbDays as $dbDay) {
                if (strtolower($dbDay['day_name']) === $day) {
                    $daysMap[$day] = ['active'=>true, 'from'=>substr($dbDay['day_start'], 0, 5), 'to'=>substr($dbDay['day_end'], 0, 5)];
                }
            }
        }

        echo json_encode([
            'success' => true,
            'cabinet' => [
                'name' => $cabinet['cabinet_name'],
                'location' => $cabinet['cabinet_location'], // Address string
                'lat' => $cabinet['cabinet_latitude'],
                'lng' => $cabinet['cabinet_longitude'],
                'superDoctorId' => $cabinet['super_doctor_id'],
                'doctors' => $assigned,
                'workingDays' => $daysMap
            ],
            'allDoctors' => $allDocs,
            'limit' => 10
        ]);
    } catch (Exception $e) { 
        echo json_encode(['success'=>false, 'error'=>$e->getMessage()]); 
    }
} 

elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);
    try {
        $db->beginTransaction();
        $mgrId = !empty($data['superDoctorId']) ? (int)$data['superDoctorId'] : null;

        // Capture location address (fallback to existing or empty if somehow missing)
        $location = !empty($data['location']) ? $data['location'] : "Unknown Location";

        // 1. Remove ANY doctor currently marked as Super Doctor for this specific cabinet.
        $db->prepare("DELETE FROM super_doctor WHERE cabinet_id = ?")->execute([$id]);

        // 2. Insert the NEW manager if one is selected
        if ($mgrId) {
            $getD = $db->prepare("SELECT specialty, fullname FROM doctor WHERE id = ?");
            $getD->execute([$mgrId]);
            $d = $getD->fetch();
            if ($d) {
                $db->prepare("INSERT INTO super_doctor (id, specialty, fullname, cabinet_id) VALUES (?, ?, ?, ?)")
                   ->execute([$mgrId, $d['specialty'], $d['fullname'], $id]);
            }
        }

        // 3. Update Cabinet Table (Ensuring location string is saved)
        $stmt = $db->prepare("UPDATE cabinet SET cabinet_name=?, cabinet_location=?, cabinet_latitude=?, cabinet_longitude=?, super_doctor_id=? WHERE cabinet_id=?");
        $stmt->execute([
            $data['name'], 
            $location, 
            (float)$data['lat'], 
            (float)$data['lng'], 
            $mgrId, 
            $id
        ]);

        // 4. Handle Doctor Unlinking
        $stmtOld = $db->prepare("SELECT id FROM doctor WHERE cabinet_id = ?");
        $stmtOld->execute([$id]);
        $oldIds = $stmtOld->fetchAll(PDO::FETCH_COLUMN);
        $newIds = array_map(fn($d) => (int)$d['id'], $data['doctors'] ?? []);

        foreach ($oldIds as $oid) {
            if (!in_array($oid, $newIds)) {
                $db->prepare("UPDATE doctor SET cabinet_id = NULL WHERE id = ?")->execute([$oid]);
                $db->prepare("DELETE FROM super_doctor WHERE id = ?")->execute([$oid]);
            }
        }

        foreach ($newIds as $nid) {
            $db->prepare("UPDATE doctor SET cabinet_id = ? WHERE id = ?")->execute([$id, $nid]);
        }

        // 5. Working Days Cleanup and Re-insert
        $stmtOldDays = $db->prepare("SELECT day_id FROM cabinet_day WHERE cabinet_id = ?");
        $stmtOldDays->execute([$id]);
        $dayIds = $stmtOldDays->fetchAll(PDO::FETCH_COLUMN);
        
        if ($dayIds) {
            $placeholders = str_repeat('?,', count($dayIds) - 1) . '?';
            $db->prepare("DELETE FROM days WHERE day_id IN ($placeholders)")->execute($dayIds);
        }
        $db->prepare("DELETE FROM cabinet_day WHERE cabinet_id = ?")->execute([$id]);

        foreach ($data['workingDays'] as $name => $info) {
            if ($info['active']) {
                $ins = $db->prepare("INSERT INTO days (day_name, day_start, day_end) VALUES (?,?,?)");
                $ins->execute([$name, $info['from'], $info['to']]);
                $db->prepare("INSERT INTO cabinet_day (cabinet_id, day_id) VALUES (?,?)")->execute([$id, $db->lastInsertId()]);
            }
        }
        
        $db->commit();
        echo json_encode(['success' => true]);
    } catch (Exception $e) { 
        if ($db->inTransaction()) $db->rollBack(); 
        echo json_encode(['success'=>false, 'error'=>$e->getMessage()]); 
    }
}