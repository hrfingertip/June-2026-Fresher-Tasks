let expenses=[{description:" ",amount:" ", category:" ", date:" "} ]
let amount=[]

function addExpense(){
   let names= document.querySelector("#bb").value
    expenses.push({description,amount,category,})
    displayExpenses()

}
function displayExpenses(){
    let output="";
    for(let i=0;i<expenses.length;i++){
    output+=`<li>
    ${expenses[{i}]}
    <button onclick="delExpense()">
    Delete</button></li>`
    }

    document.querySelector("#one").innerHTML=output
    document.querySelector("#two").innerHTML=output
    document.querySelector("#three").innerHTML=output
    document.querySelector("#four").innerHTML=output
    
}
function delExpenses(index){
    expenses.splice(index,1)
    displayExpenses()
}