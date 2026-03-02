import { useEffect } from "react";
import { useState } from "react";

function RecordForm({onAdd}){
    const [employee,setEmployee]=useState([]);
    const [employeeId,setEmployeeId]=useState("");
    const [recordType,setRecordType]=useState("LEAVE");
    const [date,setDate]=useState("");
    const [fromTime,setFromeTime]=useState("");
    const [toTime,setToTime]=useState("");
    const [reason,setReason]=useState("");

    useEffect(()=>{
        loadEmployees();
    },[]);

    const loadEmployees = async()=>{
        const data= await window.electronAPI.sendMessage("get-employee");
        setEmployee(data);
    }

    const handleSubmit = async(e)=>{
        e.preventDefault();

        const today = new Date().toLocaleDateString("en-CA");
         if(date < today){
            alert("Past date record not allowed");
            return;
        }

        const day = new Date(date).getDay();
        if(day===0 || day===6){
             alert("Weekend leave not allowed");
             return;
        }


        const response= await window.electronAPI.sendMessage("add-record",{
            employee_id: employeeId,
            record_type: recordType.toUpperCase(),
            record_date: date,
            from_time: fromTime,
            to_time: toTime,
            reason: reason
        });
        
        


        if(response.error){
            alert(response.error);
        }
        else{
            alert("Record added");
            onAdd && onAdd();


            setEmployeeId("");
            setRecordType("LEAVE");
            setDate("");
            setFromeTime("");
            setToTime("");
            setReason("");

        }
    };
    return(
        <div className=" bg-white rounded-2xl shadow-lg p-6 mb-6">
            <h3 className=" text-xl font-bold mb-4 text-gray-700">Leave/Permission</h3>
            <form className="flex gap-4 flex-wrap items-end" onSubmit={handleSubmit}>
            
            <select className=" border p-2 rounded-lg w-48 focus:outline-none focus:ring-2 focus:ring-blue-400 " value={employeeId} onChange={(e)=>setEmployeeId(e.target.value)} required>
                <option value="">Select Employee</option>
                {employee.map(emp=>(
                    <option key={emp.employee_id} value={emp.employee_id}>
                        {emp.name}
                    </option>
                ))}
            </select>

            <select className=" border p-2 rounded-lg w-40 focus:outline-none focus:ring-2 focus:ring-blue-400 " value={recordType} onChange={(e)=>setRecordType(e.target.value)} required >
                <option value="LEAVE">Leave</option>
                <option value="PERMISSION">Permission</option>
            </select>

            <input className=" border p-2 rounded-lg w-40 focus:outline-none focus:ring-2 focus:ring-blue-400 " type="date"  value={date} onChange={(e)=>setDate(e.target.value)} required/>
            <div className="flex items-end gap-3 min-w-65">
                <div className="flex flex-col">
                    <label className="text-sm font-semibold text-gray-600 mb-1">From</label>
                    <input className="border p-2 rounded-lg w-32 focus:outline-none focus:ring-2 focus:ring-blue-400" type="time"
                     value={fromTime}onChange={(e)=>setFromeTime(e.target.value)}/>
                 </div>
                 <div className="flex flex-col">
                    <label className="text-sm font-semibold text-gray-600 mb-1">To</label>
                    <input className="border p-2 rounded-lg w-32 focus:outline-none focus:ring-2 focus:ring-blue-400"type="time"
                    value={toTime}onChange={(e)=>setToTime(e.target.value)}/>
                </div>
            </div>

            <input className=" border p-2 rounded-lg w-56 focus:outline-none focus:ring-2 focus:ring-blue-400 " type="text" placeholder="Reason" value={reason} onChange={(e)=>setReason(e.target.value)}/>

            <button className="bg-blue-500 text-white rounded-lg px-5 py-2 hover:bg-blue-700 " type="submit">Add Record</button>
            </form>
        </div>
    );
}
export default RecordForm;