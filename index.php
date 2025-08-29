<?php
// Start session
session_start();

?>

<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Sign Up / Sign In</title>
<script src="https://kit.fontawesome.com/0afba3624a.js" crossorigin="anonymous"></script>
<link rel="stylesheet" href="style.css">
<link rel="stylesheet" href="mediaqueries.css" />
</head>
<body>

<div class="container" id="signupBox" style="display:none;">
    <h1 class="form-title"> Sign Up</h1>
    <form id="signupForm" action="signup.php" method="POST">
        <div class="form-group">
            <i class="fa-solid fa-user-astronaut"></i>
            <input type="text" name="first_name" id="first_name" placeholder="FirstName" required>
            <label for="first_name">First Name</label>
            <div class="invalid-feedback" id="fnameError"></div>
             
        </div>
        <div class="form-group">
             <i class="fa-solid fa-user-astronaut"></i>
            <input type="text" name="last_name" id="last_name"  placeholder="LastName" required>
             <label for="last_name">Last Name</label>
            <div class="invalid-feedback" id="lnameError"></div> 
        </div>
        <div class="form-group">
            <i class="fa-solid fa-envelope"></i>
            <input type="email" name="email" id="email"  placeholder="Email" required>
            <label for="email">Email</label>
            <div class="invalid-feedback" id="emailError"></div>   
        </div>
        <div class="form-group">
            <i class="fa-solid fa-lock"></i>
            <input type="password" name="password" id="password"  placeholder="Password" required>
             <label for="password">Password</label>
            <div class="invalid-feedback" id="passwordError"></div>
        </div>
        <button class="btn-inup" type="submit">Sign Up</button>
    </form>
     <div class="links">
            <p>Already have an Account?<p>
                <button class="btn-form" id="showSignin">Sign In</button>
        </div>
</div>


    <div class="container" id="signinBox">
     <h2 class="form-title">Sign In</h2>
    <form id="signinForm" action="signin.php" method="POST">
        <div class="form-group">
            <i class="fa-solid fa-envelope"></i>
            <input type="email" name="email"  placeholder="Email" required>
            <label>Email</label>
        </div>
        <div class="form-group">
            <i class="fa-solid fa-lock"></i>
            <input type="password" name="password"  placeholder="Password" required>
             <label>Password</label>
        </div>
        <button class="btn-inup" type="submit">Sign In</button>
    </form>
     <div class="links">
            <p>Don't have an Account?<p>
                <button class="btn-form" id="showSignup">Sign Up</button>
        </div>
</div>  


 <script src="app.js"></script>
</body>
</html>
