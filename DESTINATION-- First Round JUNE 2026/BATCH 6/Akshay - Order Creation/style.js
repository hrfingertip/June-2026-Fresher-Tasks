let count=0;
const line=450;
const gst=69;

function positive(){
    count++;
    document.getElementById("Qty").innerHTML=count;
    document.getElementById("linetotal").innerHTML="Rupees "+(line*count);
    document.getElementById("items").innerHTML=count;
    document.getElementById("subtotal").innerHTML=(line*count);
    document.getElementById("gst").innerHTML=gst;
    document.getElementById("total").innerHTML=gst+(line*count);
}
function negative(){
    if(count<1){
        alert("atleast select one item");
        return;
    }
    count--;
    document.getElementById("Qty").innerHTML=count;
    document.getElementById("linetotal").innerHTML="Rupees "+(line/count);
    document.getElementById("items").innerHTML=count;
    document.getElementById("subtotal").innerHTML=(line/count);
    document.getElementById("gst").innerHTML=gst;
    document.getElementById("total").innerHTML=gst+(line/count);
}