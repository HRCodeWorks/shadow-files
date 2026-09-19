<?php
require __DIR__ . '/db.php';

$name = trim($_GET['name'] ?? '');

if ($name === '') {
    echo json_encode(['success' => false, 'message' => 'Missing name parameter.']);
    exit();
}

try {
    $stmt = $pdo->prepare('SELECT investigator_id, cases_solved FROM Investigator WHERE name = ?');
    $stmt->execute([$name]);
    $row = $stmt->fetch();

    if (!$row) {
        echo json_encode(['success' => false, 'message' => 'Detective not found.']);
        exit();
    }

    echo json_encode([
        'success' => true,
        'investigator_id' => (int) $row['investigator_id'],
        'cases_solved' => (int) $row['cases_solved']
    ]);

} catch (PDOException $e) {
    error_log('getInvestigator error: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Server error.']);
}
