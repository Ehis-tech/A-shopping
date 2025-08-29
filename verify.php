<?php
require 'db.php';

if(isset($_GET['token'])) {
    $token = $_GET['token'];

    $sql = "UPDATE users SET verified = 1 WHERE verification_token = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("s", $token);
    $stmt->execute();

    if($stmt->affected_rows > 0) {
        echo "Account verified! <a href='shopping.php'>Go to Shopping Site</a>";
    } else {
        echo "Invalid or expired token.";
    }
}
?>
