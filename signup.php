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
    $hashed = password_hash($password, PASSWORD_BCRYPT);

    $stmt = $pdo->prepare('INSERT INTO Investigator (name, password) VALUES (?, ?)');
    $stmt->execute([$name, $hashed]);

    echo json_encode([
        'success' => true,
        'investigator_id' => (int) $pdo->lastInsertId()
    ]);

} catch (PDOException $e) {
    // MySQL duplicate-key error code
    if ((int) $e->errorInfo[1] === 1062) {
        echo json_encode(['success' => false, 'message' => 'This detective name is already taken !']);
    } else {
        error_log('Signup error: ' . $e->getMessage());
        echo json_encode(['success' => false, 'message' => 'Server error, please try again.']);
    }
}
