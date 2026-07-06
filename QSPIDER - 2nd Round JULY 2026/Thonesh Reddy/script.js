let amount = 0;
let selectSeat = (x)=>{
amount += 100;
 let seats = document.querySelector(".seats");
 let totalSeats = document.querySelectorAll(".selected");
 let total = document.querySelector(".total")
 let convienence = 25 * (totalSeats.length+1) ;
 let gst = (amount+convienence) * 18 / 100;
 let payable = amount + convienence+gst;

 seats.innerHTML += `
                  <button class = "selected"> ${x}</button>
 				  `	  
	total.innerHTML = `
	                    <p>seats subtotal (${totalSeats.length+1})  <b> $ ${amount}</b></p>
						<p>convienence fee ($25 *  ${totalSeats.length+1}) <b>$ ${convienence}</b></p>
						<p> GST(18%) <b>$ ${gst}</b> </p> 
						<h3>TOTAL   <b>  $ ${payable}  </b> </h3>
						`
	}
 
 				 