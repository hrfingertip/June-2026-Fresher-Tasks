function bill() {

    let Coffee = parseInt(document.getElementById("Coffee").value) || 0;
    let Tea = parseInt(document.getElementById("Tea").value) || 0;
    let Orange = parseInt(document.getElementById("Orange").value) || 0;
    let Cola = parseInt(document.getElementById("Cola").value) || 0;

    let sTotal = Coffee * 450;
    let cTotal = Tea * 45;
    let bTotal = Orange * 120;
    let coTotal = Cola* 80;
    document.getElementById("sTotal").innerHTML = sTotal;
    document.getElementById("cTotal").innerHTML = cTotal;
    document.getElementById("bTotal").innerHTML = bTotal;
    document.getElementById("coTotal").innerHTML = coTotal;
    let summary = document.getElementById("summary");
    summary.innerHTML = "";
    if(Coffee > 0){
        summary.innerHTML +=
        "<tr><td>Coffe</td><td>"+Coffee+
        "</td><td>"+sTotal+"</td></tr>";
    }

    if(Tea > 0){
        summary.innerHTML +=
        "<tr><td>Tea</td><td>"+Tea+
        "</td><td>"+cTotal+"</td></tr>";
    }

    if(Orange > 0){
        summary.innerHTML +=
        "<tr><td>Orange</td><td>"+Orange+
        "</td><td>"+bTotal+"</td></tr>";
    }

    if(Cola > 0){
        summary.innerHTML +=
        "<tr><td>Cola</td><td>"+Cola+
        "</td><td>"+coTotal+"</td></tr>";
    }

    let grandTotal = sTotal + cTotal + bTotal + coTotal;

    summary.innerHTML +=
    "<tr>" +
    "<th colspan='2'>Grand Total</th>" +
    "<th>" + grandTotal + "</th>" +
    "</tr>";

}