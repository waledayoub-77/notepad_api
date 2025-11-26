<?php 
include 'inc.php';
$data = json_decode(file_get_contents('php://input'), true);
$id = $data['id'];

$stmt=$conn->prepare ("SELECT * FROM notes WHERE id = ? ");
$stmt->bind_param("i" , $id);
$stmt->execute();
$result=$stmt->get_result();

if($result->num_rows > 0){
    $row = $result->fetch_assoc();
    echo json_encode([
        "status" => "success",
        "id" => $row['id'],
        "title" => $row['db_title'],
        "content" => $row['db_content']
    ]);
} else {
    echo json_encode(["status" => "error", "message" => "Note not found"]);
}
?>