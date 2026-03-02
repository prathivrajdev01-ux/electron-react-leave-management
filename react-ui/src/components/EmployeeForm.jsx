import { useEffect, useState } from "react";
function EmployeeForm({onAdded,editData,setEditData}){
    const [name,setName]=useState("");
    const [employeeType,setEmployeeType]=useState("");

    const handleSubmit = async (e) => {
    e.preventDefault();

  let response;

  if(editData){
    response = await window.electronAPI.sendMessage("update-employee",{
      id: editData.employee_id,
      name,
      employee_type: employeeType
    });
  }
  else{
    response = await window.electronAPI.sendMessage("add-employee",{
      name,
      employee_type: employeeType
    });
  }

  if(response.error){
    alert(response.error);
  }else{
    alert(editData ? "Updated!" : "Added!");

    onAdded && onAdded();
    setName("");
    setEmployeeType("");

    if(setEditData) setEditData(null); 
  }
};

  

    useEffect(()=>{
        if(editData){
            setName(editData.name),
            setEmployeeType(editData.employee_type)
        }
    },[editData]);

    return(
        <form className="bg-gray-50 p-4 rounded-xl shadow-md flex flex-col md:flex-row gap-3 items-center" onSubmit={handleSubmit}>
            <input type="text" value={name} onChange={(e)=>
                setName(e.target.value) }
                placeholder="Employee Name" 
                required
                className=" border rounded-lg p-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400"/>
                <select
                className=" border rounded-lg p-2 w-full md:w-1/3 focus:outline-none focus:ring-2 focus:ring-blue-400" 
                value={employeeType} 
                onChange={(e)=>setEmployeeType(e.target.value)}
                >
                    <option value="FULL_TIME">Full Time</option>
                    <option value="FREE_INTERN">Free Intern</option>
                    <option value="PAID_INTERN">Paid Intern</option>
                </select>
                <button type="submit"
                className={` px-5 py-2 rounded-lg text-white font-semibold transition ${editData ? "bg-yellow-400 hover:bg-yellow-500" :"bg-blue-600 hover:bg-blue-700 "}`}>
                  {editData ? "Edit Employee":"Add Employee"}</button>
                  {editData && (
                <button 
                type="button" onClick={() => {
                   setEditData(null);
                   setName("");
                  setEmployeeType("");
                }}
                className="px-4 py-2 rounded-lg bg-gray-400 text-white hover:bg-gray-500">Cancel</button>
                )}
        </form>
      );
}
export default EmployeeForm;