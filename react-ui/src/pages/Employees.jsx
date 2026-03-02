import { useEffect, useState } from "react";
import EmployeeForm from "../components/EmployeeForm";

function Employees(){
    const [employees,setEmployees]=useState([]);
    const [editData,setEditData]=useState(null);

    const loademployees= async()=>{
        const data=await window.electronAPI.sendMessage("get-employee");
        setEmployees(data);
    };
    const deleteEmp=  async(id)=>{
        await window.electronAPI.sendMessage("delete-employee",id);
        loademployees();
    };

    const editEmp= (emp)=>{
        setEditData(emp);
    };

    useEffect(()=>{
        loademployees();
    },[])
    return(
        <div className="max-w-4xl mx-auto bg-white p-6 rounded-2xl shadow">
            <h2 className="text-2xl font-bold mb-4">Employees</h2>

            <EmployeeForm onAdded={loademployees}
            editData={editData}
            setEditData={setEditData} />

            <table className="w-full border mt-4">
                <thead className="bg-gray-100">
                    <tr className="bg-gray-200">
                        <th>ID</th>
                        <th>Name</th>
                        <th>Type</th>
                        <th className="p-2 text-center">Action</th>
                    </tr>
                </thead>

                <tbody>
                     {employees.map(emp=>(
                        <tr key={emp.employee_id}>
                            <td className=" p-2 border text-center">{emp.employee_id}</td>
                            <td className=" p-2 border text-center">{emp.name}</td>
                            <td className=" p-2 border text-center">{emp.employee_type}</td>
                            <td className=" p-2 border text-center">
                                <div className=" flex justify-center gap-2 ">
                                    <button className="bg-yellow-300 text-white px-3 py-1 mr-2 rounded hover:bg-yellow-400 " onClick={()=>editEmp(emp)}>Edit</button>
                                    <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 " onClick={()=>deleteEmp(emp.employee_id)}>Delete</button>
                                </div>
                            </td>
                        </tr>
                     ))}
                </tbody>
            </table>
        </div>
    );
}
export default Employees;