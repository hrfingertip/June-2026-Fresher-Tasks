let total=0;

function addExpense(){

let name=document.getElementById("description").value;
let amount=document.getElementById("amount").value;
let category=document.getElementById("category").value;
let date=document.getElementById("date").value;

let row=document.getElementById("expenseTable").insertRow();

row.insertCell(0).innerHTML=name;
row.insertCell(1).innerHTML=amount;
row.insertCell(2).innerHTML=category;
row.insertCell(3).innerHTML=date;

row.insertCell(4).innerHTML=
"<button onclick='deleteExpense(this,"+amount+")'>Delete</button>";

total+=Number(amount);

document.getElementById("total").innerText=total;

document.getElementById("description").value="";
document.getElementById("amount").value="";
document.getElementById("category").value="";
document.getElementById("date").value="";
}

function deleteExpense(button,amount){

button.parentNode.parentNode.remove();

total-=Number(amount);

document.getElementById("total").innerText=total;
}

