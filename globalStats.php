<?php
require __DIR__ . '/db.php';

try {
    $investigators = $pdo->query('SELECT COUNT(*) AS c FROM Investigator')->fetch()['c'];
    $totalSolved   = $pdo->query('SELECT COUNT(DISTINCT case_id) AS c FROM solved_cases')->fetch()['c'];

    $stmt = $pdo->query("
        SELECT c.id, c.title, COUNT(sc.investigator_id) AS solved_count
        FROM cases c
        LEFT JOIN solved_cases sc ON c.id = sc.case_id
        GROUP BY c.id, c.title
        ORDER BY solved_count DESC
    ");
    $casesPopularity = $stmt->fetchAll();

    foreach ($casesPopularity as &$row) {
        $row['id'] = (int) $row['id'];
        $row['solved_count'] = (int) $row['solved_count'];
    }

    echo json_encode([
        'success' => true,
        'total_investigators' => (int) $investigators,
        'total_solved' => (int) $totalSolved,
        'total_cases' => count($casesPopularity),
        'cases' => $casesPopularity
    ]);

} catch (PDOException $e) {
    error_log('globalStats error: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Server error.']);
}
