function calculateparkingfee(hours){
    let hour=0;
    let vehicle = any;
    
    if (vehicle == "two wheeler"){
        if (hour = 1){
            fee = 20;
        }
        if (hour >= 2){
            fee = (20+(hours-1)*15)
        }
        else{
            return ("invalid hours")
        }

        if (fee >= 150){
            fee=min(fee,dailymax)
        }
    }

    if (vehicle == "car"){
        if (hour = 1){
            fee= 50;
        }
        if (hour >= 2){
            fee = (50+(hours-1)*30)
        }
        else{
            return("invalid hours")
        }

        if (fee >= 400){
            fee = min(fee,dailymax)
        }

    }

    if (vehicle == "SUV/Large"){
        if (hour = 1){
            fee = 70;
        }
        if (hour >= 2){
            fee = (70+(hours-1)*40)
        }
        else{
            return("invalid hours")
        }

        if (fee >= 500){
            fee = min(fee,dailymax)
        }
    }

    console.log("parking fee:rs. " + calculateparkingfee(hours))
}

function selectvehicle(type){
    vehicle = None;
    button = Toggle;
    vehicle = ["two wheeler","car","SUV/large"]
}