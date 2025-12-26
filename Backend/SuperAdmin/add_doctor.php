<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");

$db = Database::get();

// GET: Fetch Cabinets with Doctor Counts and Limits
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $stmtCabinets = $db->query("
            SELECT 
                c.cabinet_id, 
                c.cabinet_name, 
                (SELECT COUNT(*) FROM doctor d WHERE d.cabinet_id = c.cabinet_id) as doctor_count,
                COALESCE(l.max_doctors, 10) as max_doctors
            FROM cabinet c
            LEFT JOIN limits l ON c.cabinet_id = l.cabinet_id
            ORDER BY c.cabinet_name ASC
        ");
        $cabinets = $stmtCabinets->fetchAll(PDO::FETCH_ASSOC);
        
        echo json_encode(['success' => true, 'cabinets' => $cabinets]);
    } catch (Exception $e) {
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
    exit();
}

// POST: Create New Doctor
if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    try {
        $db->beginTransaction();

        $email = trim($data['email'] ?? '');
        $cabinetId = $data['cabinet_id'] ?? null;
        $name = trim($data['name'] ?? '');
        $phone = trim($data['phone'] ?? '');
        $specialty = trim($data['specialty'] ?? '');
        $password = $data['password'] ?? '';
        // Extract years from the experience object sent by React
        $expYears = (int)($data['experience']['years'] ?? 0);

        // 1. Capacity Check
        $stmtLim = $db->prepare("SELECT max_doctors FROM limits WHERE cabinet_id = ?");
        $stmtLim->execute([$cabinetId]);
        $maxAllowed = $stmtLim->fetchColumn() ?: 10;

        $stmtCnt = $db->prepare("SELECT COUNT(*) FROM doctor WHERE cabinet_id = ?");
        $stmtCnt->execute([$cabinetId]);
        if ((int)$stmtCnt->fetchColumn() >= (int)$maxAllowed) {
            throw new Exception("This cabinet has reached its maximum doctor limit ($maxAllowed).");
        }

        // 2. Duplicate Check
        $chk = $db->prepare("SELECT id FROM users WHERE email = ?");
        $chk->execute([$email]);
        if ($chk->fetch()) throw new Exception("Email already registered");

        // 3. User Creation (Hashed)
        $hashedPass = password_hash($password, PASSWORD_BCRYPT);
        $stmtU = $db->prepare("INSERT INTO users (email, password) VALUES (?, ?)");
        $stmtU->execute([$email, $hashedPass]);
        $userId = $db->lastInsertId();

        // 4. Doctor Profile Creation
        $stmtD = $db->prepare("INSERT INTO doctor (id, fullname, pn, experience, specialty, cabinet_id) VALUES (?, ?, ?, ?, ?, ?)");
        $stmtD->execute([
            $userId, 
            $name, 
            $phone, 
            $expYears, 
            $specialty, 
            $cabinetId
        ]);

        // 5. Super Doctor Profile (Optional Inheritance)
        if (!empty($data['isSuperDoctor'])) {
            $stmtSD = $db->prepare("INSERT INTO super_doctor (id, fullname, pn, specialty, cabinet_id) VALUES (?, ?, ?, ?, ?)");
            $stmtSD->execute([$userId, $name, $phone, $specialty, $cabinetId]);
            
            // Also update cabinet table to set this person as the super_doctor_id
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