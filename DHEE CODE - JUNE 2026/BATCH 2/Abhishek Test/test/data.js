const categories=[{id:"beverages",name:"Beverages"},{id:"snacks",name:"Snacks"},{id:"dairy",name:"Dairy"},{id:"bakery",name:"Bakery"}];

const products=[{id:1,categoryid:"Beverages",name="coffee beans(250g)",price:450},{id:2,categoryid:"Beverages",name="green tea(25bags)",price:180},{id:3,categoryid:"Beverages",name="orange juice(1l)",price:120},{id:4,categoryid:"Beverages",name="Cola(2l)",price:90},{id:5,categoryid:"Snacks",name="potato chips(100g)",price:40},{id:6,categoryid:"Snacks",name="salted peanuts(200g)",price:85}]

function userchoice(){
    let table=document.createElement("table");
    let tr1=document.createElement("tr");
     let tr2=document.createElement("tr");
      let tr3=document.createElement("tr");

    let th1=document.createElement("th");
    th1.innerHTML="product"

        let th2=document.createElement("th")
         th2.innerHTML="unit price"

            let th3=document.createElement("th")
             th3.innerHTML="qty"
    let th4=document.createElement("th")
    th4.innerHTML="line total";
    tr1.appendChild(th1);
      tr1.appendChild(th2);
        tr1.appendChild(th3);
          tr1.appendChild(th4);
          


    

}