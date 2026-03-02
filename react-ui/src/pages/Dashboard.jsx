import { useEffect } from "react";
import { useState } from "react";
function Dashboard(){
    const [data,setData]=useState(null);
    
    const loadDashboard= async ()=>{
        const res= await window.electronAPI.sendMessage("get-dashboard");
        console.log(res);
        setData({
  summary: res?.summary || {},
  types: res?.types || []
});

    };

    useEffect(()=>{
        loadDashboard();
    },[]);

    if(!data) return(
        <div className="flex justify-center items-center h-screen">
            <h2 className="text-2xl font-semibold animate-pulse">loading.....</h2>
        </div>
);

    return(
        <div className="p-6 max-w-5xl mx-auto">
            <h1 className="text-3xl font-bold mb-6 text-blue-600 text-center">Dashboard</h1>

            <div className=" grid grid-cols-1 md:grid-cols-3 gap-5 mb-8">
                <div className=" bg-blue-400 p-6 text-white rounded-2xl shadow-lg text-center ">
                    <h3 className="text-lg font-semibold">Today Records:</h3> 
                    <p className="text-3xl font-bold mt-2">{data.summary.total || 0}</p>
                </div>
                <div className="bg-blue-400 p-6 text-white rounded-2xl shadow-lg text-center ">
                    <h3 className="text-lg font-semibold">Leave:</h3>
                    <p className="text-3xl font-bold mt-2">{data.summary.leave_count || 0}</p>
                </div>
                <div className="bg-blue-400 p-6 text-white rounded-2xl shadow-lg text-center ">
                    <h3 className="text-lg font-semibold">Permission:</h3>
                    <p className="text-3xl font-bold mt-2">{data.summary.permission_count || 0}</p>
                </div>
            </div>

            <div className="bg-white p-6 rounded-2xl shadow-md">
                <h3 className="text-xl mb-4 text-gray-700 font-bold ">Type Wise</h3>

                {data.types.length === 0 ? (
                    <p className="text-gray-500">
                    NO records today
                    </p>
                ):(
                <div className=" space-y-3">
                    {data.types.map(t=>(
                    <div className="flex justify-between bg-gray-100 p-3 rounded-lg " key={t.employee_type}>
                        <span className="font-medium">{t.employee_type}</span>
                        <span className="font-bold text-blue-600">{t.count}</span>
                    </div>
                ))}
                </div>
            )}
            </div>
            
        </div>
    );
}
export default Dashboard;