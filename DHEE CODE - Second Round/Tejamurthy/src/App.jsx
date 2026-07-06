import { Routes, Route } from "react-router-dom";

import Dashboard1 from "./pages/Dashboard1";


 
function App() {
  return (
    <div className="bg-slate-950 min-h-screen text-white">

     
      <Routes>
       
        <Route path="/" element={<Dashboard1/>}/>

      </Routes>
    </div>
  );
}
//
export default App;