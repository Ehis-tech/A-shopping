<?php
require 'db.php';

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    $fname = $_POST['first_name'];
    $lname = $_POST['last_name'];
    $email = $_POST['email'];
    $password = password_hash($_POST['password'], PASSWORD_DEFAULT);
    $token = bin2hex(random_bytes(16));

    $sql = "INSERT INTO users (first_name, last_name, email, password, verification_token) 
            VALUES (?, ?, ?, ?, ?)";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("sssss", $fname, $lname, $email, $password, $token);

    if($stmt->execute()) {
        // Send verification email
        $subject = "Verify your account";
        $link = "http://localhost/verify.php?token=$token";
        $message = "Hi $fname, click this link to verify your account: $link";
        $headers = "From: noreply@yourwebsite.com";

        mail($email, $subject, $message, $headers);

        echo "Registration successful! Check your email for verification link.";
    } else {
        echo "Error: " . $stmt->error;
    }
}
?>
