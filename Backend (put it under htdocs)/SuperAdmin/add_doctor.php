<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");
$db = Database::get();


if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $stmtCabinets = $db->query("
            SELECT 
                c.cabinet_id, 
                c.cabinet_name, 
                (SELECT COUNT(*) FROM doctor d WHERE d.cabinet_id = c.cabinet_id) as doctor_count,
                (SELECT max_doctors FROM limits LIMIT 1) as max_doctors
            FROM cabinet c
            ORDER BY c.cabinet_name ASC
        ");
        $cabinets = $stmtCabinets->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode(['success' => true, 'cabinets' => $cabinets]);
    } catch (Exception $e) {
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit();
}

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    try {
        $db->beginTransaction();

        $email = trim($data['email'] ?? '');
        $password = $data['password'] ?? '';
        $cabinetId = $data['cabinet_id'] ?? null;
        $name = trim($data['name'] ?? '');
        $phone = trim($data['phone'] ?? '');
        $specialty = trim($data['specialty'] ?? '');
        $expYears = (int)($data['experience']['years'] ?? 0);
        $isSuperRequested = !empty($data['isSuperDoctor']);

        if ($isSuperRequested) {
            $stmtCheck = $db->prepare("SELECT super_doctor_id FROM cabinet WHERE cabinet_id = ?");
            $stmtCheck->execute([$cabinetId]);
            $existingSuperId = $stmtCheck->fetchColumn();

            if ($existingSuperId) {
                // Optional: Get the name of the current manager to make the error clear
                $stmtName = $db->prepare("SELECT fullname FROM doctor WHERE id = ?");
                $stmtName->execute([$existingSuperId]);
                $currentManagerName = $stmtName->fetchColumn();

                throw new Exception("This cabinet already has a Super Doctor (" . ($currentManagerName ?: "ID: ".$existingSuperId) . "). You cannot assign another one.");
            }
        }
       
        $globalLimit = $db->query("SELECT max_doctors FROM limits LIMIT 1")->fetchColumn() ?: 10;
        
        $stmtCnt = $db->prepare("SELECT COUNT(*) FROM doctor WHERE cabinet_id = ?");
        $stmtCnt->execute([$cabinetId]);
        $currentCount = (int)$stmtCnt->fetchColumn();

        if ($currentCount >= $globalLimit) {
            throw new Exception("Cabinet limit reached ($globalLimit doctors max).");
        }

    
        $hashedPass = password_hash($password, PASSWORD_BCRYPT);
        $stmtU = $db->prepare("INSERT INTO users (email, password) VALUES (?, ?)");
        $stmtU->execute([$email, $hashedPass]);
        $userId = $db->lastInsertId();

        
        $stmtD = $db->prepare("INSERT INTO doctor (id, fullname, pn, experience, specialty, cabinet_id) VALUES (?, ?, ?, ?, ?, ?)");
        $stmtD->execute([$userId, $name, $phone, $expYears, $specialty, $cabinetId]);

   
        if ($isSuperRequested) {
            $stmtSD = $db->prepare("INSERT INTO super_doctor (id, fullname, pn, specialty, cabinet_id) VALUES (?, ?, ?, ?, ?)");
            $stmtSD->execute([$userId, $name, $phone, $specialty, $cabinetId]);
            
            $updCab = $db->prepare("UPDATE cabinet SET super_doctor_id = ? WHERE cabinet_id = ?");
            $updCab->execute([$userId, $cabinetId]);
        }

        $db->commit();
        echo json_encode(['success' => true]);
    } catch (Exception $e) {
        if ($db->inTransaction()) $db->rollBack();
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit();
}