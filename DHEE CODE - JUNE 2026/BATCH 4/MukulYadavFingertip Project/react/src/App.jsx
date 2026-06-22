//Name:-Mukul Yadav
//Email:-mukulyadav0918@gmail.com
//mob:-8435091834


import React, { useState } from 'react'
import "./App.css"
const App = () => {
  const [type, settype] = useState("Two-Wheler");
  const[entry,setentry]=useState("")
  const[exit,setexist]=useState("")
const[cost,setcost]=useState(0)
  
const rates = {
  "two wheler": 20,
  "Car": 50,
  "SUV/Large": 70,
};
    const calculateCost = () => {
    if (!entry || !exit) {
      alert("please select both dates and times without both no dtaa");
      return;
    }
    const entrynew = new Date(entry);
    const leavenew = new Date(exit);

    if (leavenew <= entrynew) {
       alert("Leaving time must be after entry time brother");
       return;
     }
    const hours =(leavenew.getTime() - entrynew.getTime()) / (1000 * 60 * 60);
    const totalCost = hours * rates[type];
    setcost(totalCost.toFixed(2));
  };
  
  return (
    <div className='parking'>
      <h1>Parking Fee Calculatory</h1>

      <div className="table-container">
        <div className="row">
          <label >Vehicle Type</label>
         <select value={type} onChange={(e)=>settype(e.target.value)}>
     <option value="Two-Wheller">Two-Wheller</option>
     <option value="Car">Car</option>
     <option value="SUV/Large">SUV/Large</option>
      </select>
        </div>
        <div className="row">
          <label >Entry Time&Date</label>
          <input type="datetime-local" value={entry} onChange={(e)=>setentry(e.target.value)}/>
        </div>

        <div className="row">
          <label >Exit Time&Date</label>
          <input type="datetime-local" value={exit} onChange={(e)=>setexist(e.target.value)}/>
        </div>
        
     <div className="cost">
      <div className="cost">
        
      <h3>Total Cost:-${cost}</h3>
      </div>
      
      
     </div>
      </div>
      <button onClick={calculateCost}>Calculate</button>
      
    </div>
  )
}

export default App

