<%@ page pageEncoding="UTF-8" contentType="text/html; charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Register</title>



</head>

<body>

<div class="container">

<h1>📝 Register</h1>

<form action="createuser" method="post">
	<label>Email</label>
	   <input type="email" name="email" placeholder="Enter your email" required>

    <label>Name</label>
    <input type="text" name="name" placeholder="Enter your name" required>

    <label>Phone No</label>
    <input type="text" name="phone" placeholder="Enter your Phone no" required>

   

    <label>Password</label>
    <input type="password" name="password" placeholder="Create a password" required>

    <input type="submit" value="Register">

</form>

<div class="login">
    Already have an account?
    <a href="haveAccount">Login Here</a>
</div>

</div>

</body>
</html>