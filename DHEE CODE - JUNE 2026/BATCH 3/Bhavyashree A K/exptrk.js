function storeData() {

    let Inputdesc = document.getElementById("inputdesc");
    if (Inputdesc.value.trim() === "") {
        alert("Enter Description");
        return;
    }

    let CatInput = document.getElementById("inputcategory");
    if (CatInput.value.trim() === "") {
        alert("Enter Category");
        return;
    }

    let DateInput = document.getElementById("inputdate");
    if (DateInput.value.trim() === "") {
        alert("Enter Date");
        return;
    }

    let AmountInput=document.getElementById("inputamouont");
    if(AmountInput.value.trim() === ""){
       alert("Enter Amount");
       return;
    }

    alert("Data Submitted");    
    inputdesc.value="";
    inputcategory.value="";
    inputdate.value="";
    inputamount.value="";
    inputdesc.focus();
}