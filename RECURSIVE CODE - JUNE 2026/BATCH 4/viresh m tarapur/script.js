
let total = 0;
let categories = [];

function addExpense(){
    let gst=5
    

    let category = document.getElementById("category").value.trim();
    let amount = document.getElementById("amount").value;
    let qity = document.getElementById("qity").value;

    if(category=="" || amount=="" || qity==""){
        alert("Please enter category and amount."); 
        return;
    }

    let table = document.getElementById("expenseTable");

    let row = table.insertRow();

    let total_sum=

    row.insertCell(0).innerHTML = category;
    row.insertCell(1).innerHTML = "₹ " + amount;
    row.insertCell(2).innerHTML = qity;
    row.insertCell(3).innerHTML = qity*amount;

    total += Number(qity*amount);

    document.getElementById("total").innerHTML = total+gst;

    if(!categories.includes(category)){

        categories.push(category);

        document.getElementById("categoryCount").innerHTML = categories.length;

        let li = document.createElement("li");
        li.innerHTML = category;

        document.getElementById("categoryList").appendChild(li);
    }

    document.getElementById("category").value="";
    document.getElementById("amount").value="";

    document.getElementById("category").focus();
}

