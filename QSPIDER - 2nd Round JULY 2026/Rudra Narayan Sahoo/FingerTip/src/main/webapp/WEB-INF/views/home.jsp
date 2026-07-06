<%@ page pageEncoding="UTF-8" contentType="text/html; charset=UTF-8" language="java" %>
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Document</title>
    <style>
        *{
            margin: 0px;
        }
        h3{
            border: 1px solid black;
        }
        #head{
            text-align: center;
        }
        .option-container{
            display: flex;
            height: 40px;
            width: 400px;
            justify-content: space-around;
        }
        .middle-sec{
           
            display: grid;
            grid-template-columns: 300px 300px 300px ;
            gap: 15px;
            grid-template-rows: 100px 500px;
        }
        div{
            border: 1px solid black;
        }
        .outer-sec{
            display: grid;
            grid-template-columns: 1000px 400px;
            justify-content: space-around;
        }
        .sel-sec{
            
            width: 300px;
        
        }
        .seat-sec{
            display: flex;
            justify-content: space-around;
            font-size: 20px;
            width: 900px;
        }


    </style>
</head>
<body>
    <h1 id="head">CINESEAT APPLICATION</h1>
    <div class="option-container">
        <form action="/booktickets"><input type="submit" value="Book Tickets"></form>
        <form action="/mybookings"><input type="submit" value="My Bookings"></form>
    </div>

    <div class="outer-sec">
        <div class="middle-sec">
     <h3>Interstellar
        <p>Screen 1 -wed 06:03 pm</p>
        <p><span>71</span> seats left</p>
     </h3>
     <h3>Inception
         <p>Screen 1 -wed 09:30 pm</p>
        <p><span>71</span> seats left</p>
     </h3>
     <h3>Dune:Part Two
         <p>Screen 1 -wed 05:00 pm</p>
        <p><span>71</span> seats left</p>
     </h3>
    
     <div class="seat-sec"> 
      <div><div>Economy </div>
      <form action="/economy/payment" id="economy">
      <select id="eco-seat">
        <option value="select seat">select seat</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        
    </select>
    <input type="submit" value="payment">
      </form></div>
      <div><div>Standard</div>
     <form action="/standard/payment" id="standard">
      <select id="sta-seat">
        <option value="select seat" >select seat</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        
    </select>
    <input type="submit" value="payment">
    </form>
    </div>
      <div><div>Premimum</div>
    <form action="/premium/payment" id="premium">
      <select id="prem-seat">
        <option value="select seat">select seat</option>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
        <option value="4">4</option>
        
    </select>
    <input type="submit" value="payment">
    </form>
    </div>
      
     </div>
    </div>

     <div class="=sel-sec" id="sel-sec"> your selection </div>
    </div>
<script>
   document.getElementById('economy').addEventListener('submit',(e)=>{
    e.preventDefault();
    const seatno=document.getElementById('eco-seat').value;
   // console.log(seatno);
   if(seatno==1||seatno==2||seatno==3||seatno==4)
    selbox(seatno);
});

function selbox(seat){
    let price=150;
    document.getElementById('sel-sec').innerHTML=`<h2>Your Selection</h2>  <p>Seat No :- ${seat}</p><p>Total amount :- ${price}</p><p>Ecoomy Seat</p>`;
}

   document.getElementById('standard').addEventListener('submit',(e)=>{
    e.preventDefault();
    const seatno=document.getElementById('sta-seat').value;
   // console.log(seatno);
   if(seatno==1||seatno==2||seatno==3||seatno==4)
    selboxsta(seatno);
});
function selboxsta(seat){
    let price=250;
    document.getElementById('sel-sec').innerHTML=`<h2>Your Selection</h2>  <p>Seat No :- ${seat}</p><p>Total amount :- ${price}</p><p>Standard Seat</p>`;
}

   document.getElementById('premium').addEventListener('submit',(e)=>{
    e.preventDefault();
    const seatno=document.getElementById('prem-seat').value;
   // console.log(seatno);
   if(seatno==1||seatno==2||seatno==3||seatno==4)
    selboxpre(seatno);
});
function selboxpre(seat){
    let price=300;
    document.getElementById('sel-sec').innerHTML=`<h2>Your Selection</h2>  <p>Seat No :- ${seat}</p><p>Total amount :- ${price}</p><p>Premimum Seat</p>`;
}




</script>

</body>
</html>