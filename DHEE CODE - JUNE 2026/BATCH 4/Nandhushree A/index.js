let entry = document.querySelector("#entry").value;
let exit = document.querySelector("#exit").value;
let firsthour = document.querySelector("#fhouramount")
let add_time = document.querySelector("#add_amt")
let dailymax = document.querySelector("#amount")
let total_amt = document.querySelector("#feese")
let phase = document.querySelector("#p1")
const Rates ={
bike:{label:"two-Wheeler",firstHour:20,additionalhour:15,dailyMax :150},
car:{label:"Car",firstHour:50,additionalhour:30,dailyMax :400},
suv:{label:"SUV/Large",firstHour:70,additionalhour:40,dailyMax :500}
}
function bike(){
     firsthour.innerHTML = Rates.bike.firstHour;
     add_time.innerHTML = Rates.bike.additionalhour;
     dailymax.innerHTML = Rates.bike.dailyMax;
     p1.innerHTML = Rates.bike.firstHour;
      total_amt.innerHTML =Rates.bike.dailyMax
      let total_time =ceil( exit-entry);
      if(total_time< 15){
        total_amt.innerHTML ="0"   
      }
      else{
        let billinghour = Date.toString().substring(0,2);
        let amt = Rates.bike.firstHour *1 + (billinghour-1) *Rates.bike.additionalhour;

        total_amt.innerHTML =Number.MIN_VALUE(amt ,Rates.bike.dailyMax)
      }
     

}
function car(){
     firsthour.innerHTML = Rates.car.firstHour;
     add_time.innerHTML = Rates.car.additionalhour;
     dailymax.innerHTML = Rates.car.dailyMax;
    p1.innerHTML = Rates.car.firstHour;
     total_amt.innerHTML =Rates.car.dailyMax
    
     let total_time =ceil( exit-entry);
      let 
      if(total_time< 15){
        total_amt.innerHTML ="0"   
      }
      else{
        let billinghour = Date.toString().substring(0,2);
        let amt = Rates.car.firstHour *1 + (billinghour-1) *Rates.car.additionalhour;

        total_amt.innerHTML =Number.MIN_VALUE(amt ,Rates.car.dailyMax)
      }
     
}
function bigger(){
     firsthour.innerHTML = Rates.suv.firstHour;
     add_time.innerHTML = Rates.suv.additionalhour;
     dailymax.innerHTML = Rates.suv.dailyMax;
      p1.innerHTML = Rates.suv.firstHour;
      total_amt.innerHTML =Rates.suv.dailyMax

     let total_time =ceil( exit-entry);
      let 
      if(total_time< 15){
        total_amt.innerHTML ="0"   
      }
      else{
        let billinghour = Date.toString().substring(0,2);
        let amt = Rates.suv.firstHour *1 + (billinghour-1) *Rates.suv.additionalhour;

        total_amt.innerHTML =Number.MIN_VALUE(amt ,Rates.suv.dailyMax)
      }
      
     
}
