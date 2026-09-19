<?php
require __DIR__ . '/db.php';

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    echo json_encode(['success' => false, 'message' => 'POST required.']);
    exit();
}

$body = json_decode(file_get_contents('php://input'), true) ?? [];
$name     = trim($body['name'] ?? '');
$password = trim($body['password'] ?? '');

if ($name === '' || $password === '') {
    echo json_encode(['success' => false, 'message' => 'Name and password are required.']);
    exit();
}

try {
    $stmt = $pdo->prepare('SELECT * FROM Investigator WHERE name = ?');
    $stmt->execute([$name]);
    $detective = $stmt->fetch();

    if (!$detective) {
        echo json_encode(['success' => false, 'message' => 'Detective not found !']);
        exit();
    }

    if (!password_verify($password, $detective['password'])) {
        echo json_encode(['success' => false, 'message' => 'Wrong password !']);
        exit();
    }

    echo json_encode([
        'success' => true,
        'investigator_id' => (int) $detective['investigator_id']
    ]);

} catch (PDOException $e) {
    error_log('Login error: ' . $e->getMessage());
    echo json_encode(['success' => false, 'message' => 'Server error, please try again.']);
}
