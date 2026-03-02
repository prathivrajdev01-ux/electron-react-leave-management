import { useEffect, useState } from "react";
import RecordForm from "../components/RecordForm";

function Records(){
    const [records,setRecords]=useState([]);
    const [filterType,setFilterType]=useState("ALL");
    const [searchDate,setSearchDate]=useState("");
    const [dateRecords,setDateRecords]=useState([]);
    const [emp,setEmp]=useState("");
    const [month,setMonth]=useState("");
    const [report,setReport]=useState(null);
    const [dateError,setDateError] = useState("");
    const [reportError,setReportError] = useState("");




    const loadRecords = async ()=>{
        const data = await window.electronAPI.sendMessage("get-record");
        setRecords(data);
    }

    const deleteRecord= async (id)=>{
        await window.electronAPI.sendMessage("delete-record",id);
        loadRecords();
    }

   const loadReport= async ()=>{
    if(!emp || !month){
        setReportError("Enter employee id and month");
        return;
    }
    setReportError("");
    const res= await window.electronAPI.sendMessage("get-employee-month",{emp,month});
    if(res?.error){
         setReport(null);
         setReportError(res.error);
    }
    else{
        setReport(res);
    }
};


    const loadByDate = async ()=>{
        if(!searchDate){
            setDateError("Enter a Date");
            setDateRecords([]);
            return;
        }
        setDateError("");
        const res = await window.electronAPI.sendMessage("get-record-by-date",searchDate);
        setDateRecords(res);
    };


    const clearSearch = ()=>{
        setDateRecords([]);
        setSearchDate("");
        setDateError("");
    };

    const clearReport=()=>{
        setReport(null);
        setEmp("");
        setMonth("");
        setReportError("");
    };






    useEffect(()=>{
        loadRecords();
    },[]);

    return (
        <div className="max-w-4xl bg-white mx-auto p-6 rounded-2xl shadow-lg">
            <h2 className="text-3xl font-bold text-gray-800">Leave / Permission Record</h2>

            <RecordForm onAdd={loadRecords}/>

            <div className="bg-white p-4 rounded-xl shadow mb-4 flex gap-3">
                <input type="date"className="border p-2 rounded-lg" value={searchDate}
                onChange={(e)=>{setSearchDate(e.target.value);setDateError("");}}/>
                <button onClick={loadByDate}className="bg-blue-500 text-white px-4 rounded-lg">Search</button>
                <button onClick={clearSearch}className="bg-gray-400 text-white px-4 rounded-lg">Clear</button>
            </div>
            {dateError && (<p className="text-red-500 mb-3 ml-3 font-bold">{dateError}</p>)}

            <div className="bg-white p-4 rounded-xl shadow mb-6 flex gap-3">
                <input placeholder="Employee ID"value={emp}className="border p-2 rounded"onChange={(e)=>{ setEmp(e.target.value); setReportError("");}}/>
                <input type="month"value={month}className="border p-2 rounded"onChange={(e)=>{  setMonth(e.target.value);  setReportError("");}}/>
                <button onClick={loadReport}className="bg-green-500 text-white px-4 rounded">Check</button>
                <button onClick={clearReport}className="bg-gray-500 text-white px-4 rounded">Clear</button>
            </div>

            {dateRecords.length>0 && (<div className="bg-blue-50 p-4 rounded-lg mb-6">
                <h3 className="font-bold mb-2">Records</h3>
                {dateRecords.map(r=>(<p key={r.id}>{r.name} → {r.record_type} ({r.from_time}-{r.to_time})</p>
            ))}
            </div>)}

            {searchDate && dateRecords.length === 0 && !dateError && (<div className="bg-red-50 p-4 rounded-lg mb-6">
                <p className="text-red-600 font-semibold">No records for this date</p>
                </div>
            )}

            {reportError && (<p className="text-red-600 font-semibold mt-2">{reportError}</p>)}

            {report && (<div className="bg-green-50 p-4 rounded-lg">
                <p>Leave: {report.leave_count || 0}</p>
                <p>Permission: {report.permission_count || 0}</p>
            </div>)}



            <div className="flex justify-between items-center mb-4 mt-6">
                <h3 className="text-xl font-semibold text-gray-700">Record List </h3>
            <select className=" border p-2 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-400" onChange={(e)=>setFilterType(e.target.value)}>
                <option value="ALL">All</option>
                <option value="FREE_INTERN">Free Intern</option>
                <option value="PAID_INTERN">Paid Intern</option>
                <option value="FULL_TIME">Employee</option>
            </select>
            </div>
            <div className=" overflow-x-auto">
                <table className=" w-full border rounded-xl shadow overflow-hidden">
                <thead className="bg-linear-to-r from-blue-400 to-blue-600 text-white">
                    <tr>
                        <th className="p-3 text-center">ID</th>
                        <th className="p-3 text-center">Employee</th>
                        <th className="p-3 text-center">Type</th>
                        <th className="p-3 text-center">Date</th>
                        <th className="p-3 text-center">From</th>
                        <th className="p-3 text-center">To</th>
                        <th className="p-3 text-center">Reason</th>
                        <th className="p-3 text-center">Action</th>
                    </tr>
                </thead>
                <tbody>
                    {records.filter((rec)=>{
                        if(filterType==="ALL")return true;
                        return rec.employee_type === filterType;
                    })
                    .map((rec)=>(
                        <tr className=" border-b text-center hover:bg-gray-50" key={rec.id}>
                            <td className="p-2">{rec.employee_id}</td>
                            <td className="p-2 font-medium">{rec.name}</td>
                            <td className="p-2"><span className={`text-white text-sm px-2 py-1 rounded ${rec.record_type==='LEAVE'? "bg-red-500":"bg-yellow-500"} `}>
                                {rec.record_type}</span>
                             </td>
                            <td className="p-2">{rec.record_date}</td>
                            <td className="p-2">{rec.from_time}</td>
                            <td className="p-2">{rec.to_time}</td>
                            <td className="p-2">{rec.reason}</td>
                            <td className="p-2"><button className="bg-red-500 rounded-lg text-white px-3 py-1 hover:bg-red-600 transition" onClick={()=>deleteRecord(rec.id)}>Delete</button></td>
                        </tr>
                    ))}
                </tbody>
            </table>
            </div>
        </div>
    );
}
export default Records;