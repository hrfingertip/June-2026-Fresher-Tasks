function Add(){

    let desc=document.getElementById("desp");
    let amt=document.getElementById("amount");
    let select=document.getElementById("category");
    let date=document.getElementById("date");
    

    if(desc=="" || amt==null  || select==null || date==selected){
        alert("please fill the all datas");
    }
    else{
        alert("data added succesfully");
        let table=document.getElementById("table");

        let tr=document.createElement("row");
        table.appendChild("tr")
    }    
}