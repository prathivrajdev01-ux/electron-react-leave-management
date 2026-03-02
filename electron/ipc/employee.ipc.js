const {ipcMain} = require("electron");
const db = require("../Db/database");

ipcMain.handle("add-employee",(event,data)=>{
    const{name,employee_type}=data;
    return new Promise((resolve, reject)=>{
        if(!name || !employee_type) {
            return resolve({error: "Name & type required"});
        }

        const query= `INSERT INTO employees (name,employee_type) VALUES (?,?)`;

        db.run(query,[name,employee_type],function(err){
            if(err){
                reject(err);
            }
            else{
                resolve({
                    success: true,
                    employee_id: this.lastID
                });
            }
        });
    });
});


ipcMain.handle("get-employee",()=>{
    return new Promise((resolve,reject)=>{
        db.all("SELECT * FROM employees",(err,row)=>{
            if(err)reject(err);
            else resolve(row);
        });
    });
});


ipcMain.handle("delete-employee",(event,id)=>{
    return new Promise((resolve,reject)=>{
        db.run("DELETE FROM employees WHERE employee_id=?",[id],function(err){
            if(err){
                reject(err);
            }
            else{
                resolve({success:true});
            }
        });
    });
});


ipcMain.handle("update-employee", (event, data) => {
  const { id, name, employee_type } = data;

  return new Promise((resolve, reject) => {

    if (!name || !employee_type) {
      return resolve({ error: "Name & type required" });
    }

    const query = `
      UPDATE employees
      SET name = ?, employee_type = ?
      WHERE employee_id = ?
    `;

    db.run(query, [name, employee_type, id], function(err) {
      if (err) {
        reject(err);
      } else {
        resolve({ success: true });
      }
    });

  });
});
