<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header("Content-Type: application/json");
$db = Database::get();

// GET: Fetch Cabinets for the Dropdown
if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $stmtCabinets = $db->query("
            SELECT 
                c.cabinet_id, 
                c.cabinet_name, 
                -- Count how many doctors are currently in this cabinet
                (SELECT COUNT(*) FROM doctor d WHERE d.cabinet_id = c.cabinet_id) as doctor_count,
                -- Get the global limit from your single-row 'limits' table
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

// POST: Create New Doctor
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

        // 1. Capacity Check against your global limits table
        $globalLimit = $db->query("SELECT max_doctors FROM limits LIMIT 1")->fetchColumn() ?: 10;
        
        $stmtCnt = $db->prepare("SELECT COUNT(*) FROM doctor WHERE cabinet_id = ?");
        $stmtCnt->execute([$cabinetId]);
        $currentCount = (int)$stmtCnt->fetchColumn();

        if ($currentCount >= $globalLimit) {
            throw new Exception("Cabinet limit reached ($globalLimit doctors max).");
        }

        // 2. User Creation (BCRYPT Hashing)
        $hashedPass = password_hash($password, PASSWORD_BCRYPT);
        $stmtU = $db->prepare("INSERT INTO users (email, password) VALUES (?, ?)");
        $stmtU->execute([$email, $hashedPass]);
        $userId = $db->lastInsertId();

        // 3. Insert Doctor
        $stmtD = $db->prepare("INSERT INTO doctor (id, fullname, pn, experience, specialty, cabinet_id) VALUES (?, ?, ?, ?, ?, ?)");
        $stmtD->execute([$userId, $name, $phone, $expYears, $specialty, $cabinetId]);

        // 4. Handle Super Doctor
        if (!empty($data['isSuperDoctor'])) {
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
