
let  totalAmount = 0; 
let transactions = 0;
let addExpense = (e)=>{
    e.preventDefault();
     let desc = document.querySelector(".desc").value;
     let amount = document.querySelector(".amount").value;
     let category = document.querySelector(".category").value;
     let date = document.querySelector(".date").value;

let expenseList = document.querySelector(".big")

expenseList.innerHTML+=`  <ul class= "flex" type="none"><li>${desc}</li>
<li>${category}</li>
<li>${date}</li>
<li>${amount}</li>
</ul> <hr><hr>`
totalAmount +=Number(amount);
transactions++;
let total = document.querySelector(".total");
total.innerHTML = totalAmount;
let trans = document.querySelector(".trans");
trans.innerHTML = `${transactions} ttransactions`;

}