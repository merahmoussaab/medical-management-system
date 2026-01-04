<?php

require_once __DIR__ . '/../config/cors.php';
header("Content-Type: application/json");

if ($_SERVER['REQUEST_METHOD'] === 'OPTIONS') {
    http_response_code(200);
    exit();
}


require_once __DIR__ . '/../config/dbconn.php';
$db = Database::get();

$id = isset($_GET['id']) ? (int)$_GET['id'] : null;

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    if (!$id) {
        echo json_encode(['success' => false, 'error' => 'Missing doctor ID']);
        exit;
    }

    try {
        // Fetch doctor info + super_doctor status
        $stmt = $db->prepare("
            SELECT d.*, COALESCE(s.specialty, d.specialty) AS unified_specialty,
                   CASE WHEN s.id IS NOT NULL THEN 1 ELSE 0 END AS isSuper
            FROM doctor d
            LEFT JOIN super_doctor s ON d.id = s.id
            WHERE d.id = ?
        ");
        $stmt->execute([$id]);
        $doc = $stmt->fetch(PDO::FETCH_ASSOC);

        if (!$doc) {
            echo json_encode(['success' => false, 'error' => 'Doctor not found']);
            exit;
        }

        // Fetch email from users table
        $stmtU = $db->prepare("SELECT email FROM users WHERE id = ?");
        $stmtU->execute([$id]);
        $user = $stmtU->fetch(PDO::FETCH_ASSOC);

        // Experience logic (reverse calculating year for the month input)
        $startDate = date("Y-m", strtotime("-" . $doc['experience'] . " years"));

        // Fetch cabinets for dropdown
        $stmtC = $db->query("SELECT cabinet_id, cabinet_name FROM cabinet ORDER BY cabinet_name");
        $cabinets = $stmtC->fetchAll(PDO::FETCH_ASSOC);

        $response = [
            'id'            => (int)$id,
            'name'          => $doc['fullname'],
            'email'         => $user['email'] ?? '',
            'phone'         => $doc['pn'],
            'specialty'     => $doc['unified_specialty'],
            'startDate'     => $startDate,
            'experience'    => ['years' => (int)$doc['experience'], 'months' => 0],
            'isSuperDoctor' => $doc['isSuper'] == 1,
            'cabinet_id'    => $doc['cabinet_id']
        ];

        echo json_encode(['success' => true, 'doctor' => $response, 'cabinets' => $cabinets]);

    } catch (Exception $e) {
        http_response_code(500);
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    if (!$id || !$data) {
        echo json_encode(['success' => false, 'error' => 'Missing data or doctor ID']);
        exit;
    }

    try {
        $db->beginTransaction();

        $fullname    = $data['name'];
        $email       = $data['email'];
        $phone       = $data['phone'];
        $specialty   = $data['specialty'];
        $isSuper     = !empty($data['isSuperDoctor']);
        $cabinetId   = $data['cabinet_id'] ?? null;
        $experience  = $data['experience']['years'] ?? 0;

        // Ensure we have a cabinet ID
        if (!$cabinetId) {
            $stmtOld = $db->prepare("SELECT cabinet_id FROM doctor WHERE id = ?");
            $stmtOld->execute([$id]);
            $old = $stmtOld->fetch(PDO::FETCH_ASSOC);
            $cabinetId = $old['cabinet_id'] ?? null;
        }

        if ($isSuper) {
            $stmtCheck = $db->prepare("
                SELECT d.fullname 
                FROM super_doctor sd
                JOIN doctor d ON sd.id = d.id
                WHERE sd.cabinet_id = ? AND sd.id != ?
            ");
            $stmtCheck->execute([$cabinetId, $id]);
            $existingSuper = $stmtCheck->fetch(PDO::FETCH_ASSOC);

            if ($existingSuper) {
                throw new Exception("This cabinet already has a Super Doctor assigned (" . $existingSuper['fullname'] . ").");
            }
        }

        // Update users table
        $stmtU = $db->prepare("UPDATE users SET email = ? WHERE id = ?");
        $stmtU->execute([$email, $id]);

        // Update doctor table
        $stmtD = $db->prepare("
            UPDATE doctor 
            SET fullname = ?, pn = ?, experience = ?, specialty = ?, cabinet_id = ?
            WHERE id = ?
        ");
        $stmtD->execute([$fullname, $phone, $experience, $specialty, $cabinetId, $id]);

        // Handle super_doctor table
        if ($isSuper) {
            $stmtChk = $db->prepare("SELECT id FROM super_doctor WHERE id = ?");
            $stmtChk->execute([$id]);
            
            if (!$stmtChk->fetch()) {
                $stmtIns = $db->prepare("
                    INSERT INTO super_doctor (id, fullname, pn, specialty, cabinet_id)
                    VALUES (?, ?, ?, ?, ?)
                ");
                $stmtIns->execute([$id, $fullname, $phone, $specialty, $cabinetId]);
            } else {
                $stmtUpd = $db->prepare("
                    UPDATE super_doctor SET fullname = ?, pn = ?, specialty = ?, cabinet_id = ? WHERE id = ?
                ");
                $stmtUpd->execute([$fullname, $phone, $specialty, $cabinetId, $id]);
            }
        } else {
            $stmtDel = $db->prepare("DELETE FROM super_doctor WHERE id = ?");
            $stmtDel->execute([$id]);
        }

        $db->commit();
        echo json_encode(['success' => true]);

    } catch (Exception $e) {
        if ($db->inTransaction()) {
            $db->rollBack();
        }
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
} else {
    http_response_code(405);
    echo json_encode(['success' => false, 'error' => 'Method not allowed']);
}