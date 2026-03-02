import { useState } from "react";
import "./App.css";
import Dashboard from "./pages/Dashboard";
import Employees from "./pages/Employees";
import Records from "./pages/Recods";

function App() {
const [page,setPage]=useState("Dashboard")

  return (
    <div className="min-h-screen bg-gray-100 flex">
      <div className="w-64 text-white bg-blue-400 flex flex-col p-5  shadow-lg">
        <h1 className="text-2xl font-bold mb-8 text-center ">Leave Management System</h1>

      <button className={`p-3 mb-3 text-left transition rounded-lg ${page=== "Dashboard" ?"bg-white text-blue-600 font-bold":"hover:bg-blue-500"}`} 
      onClick={()=>setPage("Dashboard")}>Dashboard</button>
      <button className={`p-3 mb-3 text-left transition rounded-lg ${page=== "employees" ?"bg-white text-blue-600 font-bold":"hover:bg-blue-500"}`} 
      onClick={()=>setPage("employees")}>Employees</button>
      <button className={`p-3 mb-3 text-left transition rounded-lg ${page=== "records" ?"bg-white text-blue-600 font-bold":"hover:bg-blue-500"}`}  
      onClick={()=>setPage("records")}>Records</button>
      </div>

      <div className=" flex-1  p-8">
        <div className="bg-white p-5 mb-6 rounded-xl shadow flex justify-between items-center">
          <h2 className="text-2xl font-bold text-blue-600 capitalize">{page}</h2>
          <span className="text-gray-500 text-2xl">Leave Management System</span>
        </div>
        <div className="bg-white p-6 rounded-xl shadow ">
          {page==="Dashboard" && <Dashboard key="Dashboard"/>}
          {page==="employees" && <Employees/>}
          {page==="records" && <Records/>}
          {!page && <Dashboard/>}
        </div>
      
      </div> 
    </div>
  );
}

export default App;