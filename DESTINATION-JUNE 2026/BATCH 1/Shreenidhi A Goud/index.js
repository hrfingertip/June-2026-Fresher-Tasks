function calculation(){
    let entrydatetime=document.getElementById("entrydatetime").value;
    let exitdatetime=document.getElementById("exitdatetime").value;

    let totalduration=exitdatetime-entrydatetime;
    if(totalduration<15){
        alret("no fee required")
    }
    

}