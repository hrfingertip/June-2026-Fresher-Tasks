let sum=0;

function addExpense(){
    const descr=document.getElementsById("descriptionn")
    const amount=document.getElementsById("amtt") 
    const category=document.getElementById("cat")
    const date=document.getElementById("d")
    sum += Number(amt)

    const t=document.getElementById("total")
    t.textContent=sum
    
    const d1=document.getElementById("getdesc")
    d1.textContent=descr.value
    const c1=document.getElementById("getcat")
    c1.textContent=amount.value

    const da1=document.getElementById("getdate")
    da1.textContent=category.value

    const a1=document.getElementById("getamt")
    a1.textContent=date.value


}