let products = [
    {price:450, qty:2},
    {price:180, qty:1},
    {price:120, qty:1},
    {price:90, qty:2}
];

function changeQty(index,value){

    products[index].qty += value;

    if(products[index].qty < 0)
        products[index].qty = 0;

    document.getElementById("qty"+index).innerHTML = products[index].qty;

    document.getElementById("total"+index).innerHTML =
    products[index].qty*products[index].price;

    updateSummary();
}

function updateSummary(){

    let subtotal=0;
    let items=0;

    products.forEach(p=>{
        subtotal += p.price*p.qty;
        items += p.qty;
    });

    let gst = subtotal*0.05;
    let grand = subtotal+gst;

    document.getElementById("items").innerHTML=items;
    document.getElementById("subtotal").innerHTML=subtotal;
    document.getElementById("gst").innerHTML=gst.toFixed(0);
    document.getElementById("grand").innerHTML=grand.toFixed(0);

}

updateSummary();