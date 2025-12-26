<?php
require_once __DIR__ . '/../config/cors.php';
require_once __DIR__ . '/../config/dbconn.php';

header('Content-Type: application/json');

$db = Database::get();

if ($_SERVER['REQUEST_METHOD'] === 'GET') {
    try {
        $stmtLim = $db->query("SELECT max_assistants FROM limits LIMIT 1");
        $limitRow = $stmtLim->fetch(PDO::FETCH_ASSOC);
        $assLimit = $limitRow ? (int)$limitRow['max_assistants'] : 10;

        $stmtC = $db->query("
            SELECT c.cabinet_id, c.cabinet_name, 
            (SELECT COUNT(*) FROM assistant a WHERE a.cabinet_id = c.cabinet_id) as assistant_count
            FROM cabinet c
        ");
        $cabinets = $stmtC->fetchAll(PDO::FETCH_ASSOC);

        $stmtD = $db->query("SELECT id, fullname, cabinet_id FROM doctor");
        $doctors = $stmtD->fetchAll(PDO::FETCH_ASSOC);

        echo json_encode([
            'success' => true, 
            'cabinets' => $cabinets, 
            'doctors' => $doctors, 
            'limit' => $assLimit
        ]);
    } catch (Exception $e) {
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }

} elseif ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $data = json_decode(file_get_contents('php://input'), true);

    try {
        $db->beginTransaction();

        $email = $data['email'];
        $password = password_hash($data['password'], PASSWORD_DEFAULT);
        $cabinetId = !empty($data['cabinet_id']) ? $data['cabinet_id'] : null;

        // 1. Check email uniqueness
        $stmtChk = $db->prepare("SELECT id FROM users WHERE email = ?");
        $stmtChk->execute([$email]);
        if ($stmtChk->fetch()) {
            throw new Exception('Email already registered.');
        }

        // 2. Check Assistant Limit
        if ($cabinetId) {
            $stmtLim = $db->prepare("SELECT max_assistants FROM limits WHERE cabinet_id = ?");
            $stmtLim->execute([$cabinetId]);
            $maxAllowed = $stmtLim->fetchColumn();
            if (!$maxAllowed) $maxAllowed = 10; // Default

            $stmtCnt = $db->prepare("SELECT COUNT(*) FROM assistant WHERE cabinet_id = ?");
            $stmtCnt->execute([$cabinetId]);
            if ((int)$stmtCnt->fetchColumn() >= (int)$maxAllowed) {
                throw new Exception("Cabinet limit reached.");
            }
        }

        // 3. Insert into USERS
        $stmtU = $db->prepare("INSERT INTO users (email, password) VALUES (?, ?)");
        $stmtU->execute([$email, $password]);
        $userId = $db->lastInsertId();

        // 4. Insert into ASSISTANT
        $stmtA = $db->prepare("INSERT INTO assistant (id, fullname, pn, cabinet_id) VALUES (?, ?, ?, ?)");
        $stmtA->execute([$userId, $data['name'], $data['phone'], $cabinetId]);

        // 5. Insert Relations (assistant_doctor)
        if (!empty($data['doctor_ids']) && is_array($data['doctor_ids'])) {
            $stmtRel = $db->prepare("INSERT INTO assistant_doctor (assistant_id, doctor_id) VALUES (?, ?)");
            foreach ($data['doctor_ids'] as $docId) {
                $stmtRel->execute([$userId, $docId]);
            }
        }

        $db->commit();
        echo json_encode(['success' => true]);

    } catch (Exception $e) {
        if ($db->inTransaction()) $db->rollBack();
        echo json_encode(['success' => false, 'error' => $e->getMessage()]);
    }
}