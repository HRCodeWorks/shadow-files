<?php
require __DIR__ . '/db.php';

try {
    $stmt = $pdo->query('SELECT name, cases_solved FROM Investigator ORDER BY cases_solved DESC LIMIT 3');
    $rows = $stmt->fetchAll();

    // Cast cases_solved to int for cleaner JSON
    foreach ($rows as &$row) {
        $row['cases_solved'] = (int) $row['cases_solved'];
    }

    echo json_encode(['success' => true, 'data' => $rows]);

} catch (PDOException $e) {
    error_log('Leaderboard error: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Server error, please try again.']);
}
