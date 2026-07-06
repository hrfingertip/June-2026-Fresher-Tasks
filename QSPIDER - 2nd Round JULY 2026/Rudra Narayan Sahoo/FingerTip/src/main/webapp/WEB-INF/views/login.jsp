<%@ page pageEncoding="UTF-8" contentType="text/html; charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Login</title>


</head>

<body>

<div class="container">

    <h1>🔐 Login</h1>

    <form action="login" method="post">

        <label>Email</label>
        <input type="email" name="email" placeholder="Enter your email" required>

        <label>Password</label>
        <input type="password" name="password" placeholder="Enter your password" required>

        <input type="submit" value="Login">

    </form>

    <div class="error">
        ${msg}
    </div>

   

</div>

</body>
</html>