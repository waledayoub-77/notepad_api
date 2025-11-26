<?php 
include 'inc.php';
$data = json_decode(file_get_contents('php://input'), true);
$id = $data['id'];
$new_title = $data['editedTitle'];
$new_content = $data['editedContent'];

$stmt=$conn->prepare ("UPDATE notes SET db_title=? , db_content=? WHERE id=? ");
$stmt->bind_param("ssi" , $new_title , $new_content , $id);
$stmt->execute();
echo json_encode(["status" => "success"]);


?>