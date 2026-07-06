<%@ page language="java" contentType="text/html; charset=UTF-8"
pageEncoding="UTF-8"%>
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Movie Ticket Booking For Fingertip</title>
<link rel="stylesheet" href="style.css">
</head>
<body>
<h1>Mukul Yadav:-Java Full Stack</h1>
<h1>mukulyadav0918@gmail.com</h1>

<h1 align="center">CINESEAT</h1>
<form action="BookingServlet" method="post">
<div class="container">
<label>Movie</label>
<select name="movieId">
    <option value="1">Pushpa 1</option>
    <option value="2">Kalki 2898 AD</option>
    <option value="3">Jawan</option>
    <option value="4">HeroPanti</option>
    <option value="5">Animal</option>
    <option value="6">Hera Pheri 2</option>
</select>
<br><br>
<label>Name</label>
<input type="text" name="name" id="name" required>
<br><br>
<label>Phone</label>
<input type="text" name="phone" id="phone" required>
<br><br>
<h2 align="center">SCREEN</h2>
<div class="screen"></div>
<div class="seats">
<button type="button" class="seat">A1</button>
<button type="button" class="seat">A2</button>
<button type="button" class="seat">A3</button>
<button type="button" class="seat">A4</button>
<button type="button" class="seat">A5</button>
<button type="button" class="seat">A6</button>
<button type="button" class="seat">A7</button>
<button type="button" class="seat">A8</button>
<br><br>
<button type="button" class="seat">B1</button>
<button type="button" class="seat">B2</button>
<button type="button" class="seat">B3</button>
<button type="button" class="seat">B4</button>
<button type="button" class="seat">B5</button>
<button type="button" class="seat">B6</button>
<button type="button" class="seat">B7</button>
<button type="button" class="seat">B8</button>
<br><br>
<button type="button" class="seat">C1</button>
<button type="button" class="seat">C2</button>
<button type="button" class="seat">C3</button>
<button type="button" class="seat">C4</button>
<button type="button" class="seat">C5</button>
<button type="button" class="seat">C6</button>
<button type="button" class="seat">C7</button>
<button type="button" class="seat">C8</button>
<br><br>
<button type="button" class="seat">D1</button>
<button type="button" class="seat">D2</button>
<button type="button" class="seat">D3</button>
<button type="button" class="seat">D4</button>
<button type="button" class="seat">D5</button>
<button type="button" class="seat">D6</button>
<button type="button" class="seat">D7</button>
<button type="button" class="seat">D8</button>
</div>
<br>
<h3>Selected Seats</h3>
<input type="text" name="seats" id="seats" >
<br><br>
<h3>Total Amount</h3>
<input type="text" name="total" id="total">
<br><br>
<input type="submit" value="Book Ticket" id="bookBtn">
</div>
</form>
<script src="script.js"></script>
</body>
</html>