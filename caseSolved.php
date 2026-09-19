<?php
require __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'POST required.']);
    exit();
}

$body = json_decode(file_get_contents('php://input'), true) ?? [];

$investigator_id = filter_var($body['investigator_id'] ?? null, FILTER_VALIDATE_INT);
$case_id         = filter_var($body['case_id'] ?? null, FILTER_VALIDATE_INT);

if ($investigator_id === false || $case_id === false || $investigator_id === null || $case_id === null) {
    echo json_encode(['success' => false, 'message' => 'investigator_id and case_id must be valid numbers.']);
    exit();
}

try {
    $pdo->beginTransaction();

    $stmt = $pdo->prepare('INSERT INTO solved_cases (investigator_id, case_id) VALUES (?, ?)');
    $stmt->execute([$investigator_id, $case_id]);

    $stmt = $pdo->prepare('UPDATE Investigator SET cases_solved = cases_solved + 1 WHERE investigator_id = ?');
    $stmt->execute([$investigator_id]);

    $pdo->commit();
    echo json_encode(['success' => true]);

} catch (PDOException $e) {
    $pdo->rollBack();

    $code = (int) $e->errorInfo[1];

    if ($code === 1062) {
        // Duplicate entry -> already solved this case
        echo json_encode(['success' => false, 'message' => 'Case already solved by this detective.']);
    } elseif ($code === 1452) {
        // Foreign key constraint violation
        error_log('Foreign key violation: ' . $e->getMessage());
        echo json_encode(['success' => false, 'message' => 'Foreign key error: unknown investigator or case.']);
    } else {
        error_log('caseSolved error: ' . $e->getMessage());
        echo json_encode(['success' => false, 'message' => 'Server error, please try again.']);
    }
}
