<?php
header("Content-Type: application/json");
include 'inc.php';
$input = json_decode(file_get_contents('php://input'), true);
$search = $input['search'] ;
$search = "%{$search}%";

$stmt = $conn->prepare("SELECT * FROM notes WHERE db_title LIKE ? ORDER BY id DESC");
$stmt->bind_param("s" , $search);
$stmt-> execute();
$result = $stmt->get_result();
$notes = [];
while($row = $result->fetch_assoc()) {
    $notes[] = $row;
}

echo json_encode($notes);


?>