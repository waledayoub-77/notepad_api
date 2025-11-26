<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST, OPTIONS");

include 'inc.php';

$json_input = file_get_contents('php://input');
$obj = json_decode($json_input);

$note_title = $obj->title ?? null;
$note_content = $obj->content ?? null;

$stmt = $conn->prepare("INSERT INTO notes (db_title, db_content) VALUES (?, ?)");
$stmt->bind_param("ss", $note_title, $note_content);

if ($stmt->execute()) {
    echo json_encode(["status" => "success"]);
} else {
    echo json_encode([
        "status" => "error",
        "mysql_error" => $stmt->error
    ]);
}
