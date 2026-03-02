const {ipcMain} =require("electron");
const db= require("../Db/database");

ipcMain.handle("add-record",(event,data)=>{
    const {employee_id,record_type,record_date, from_time,to_time,reason}=data;
    
    return new Promise ((resolve,reject)=>{
        if(!employee_id || !record_type || !record_date){
            return resolve({error:"Required fields missing"});
        }

        const query = `INSERT INTO records (employee_Id,record_Type,record_Date,from_Time,to_Time,reason) VALUES (?,?,?,?,?,?)`;

        db.run(query,[employee_id,record_type,record_date,from_time,to_time,reason],function(err){
            if(err){
                reject(err);
            }
            else{
                resolve({success:true});
            }
        });
    });
});


ipcMain.handle("get-record",()=>{
    return new Promise((resolve,reject)=>{
        db.all(`SELECT r.*, e.name, e.employee_type FROM records r JOIN employees e ON r.employee_Id = e.employee_Id ORDER BY r.id DESC`, (err,row)=>{
            if(err)reject(err);
            else resolve(row);
        });
    });
});


ipcMain.handle("delete-record",(event,id)=>{
    return new Promise ((resolve,reject)=>{
        db.run("DELETE FROM records WHERE id=?",[id],function(err){
            if(err)reject(err);
            else resolve({success:true});
        });
    });
});


ipcMain.handle("get-dashboard",()=>{
    return new Promise ((resolve,reject)=>{
        const today = new Date().toLocaleDateString("en-CA");

        db.all(`SELECT COUNT(*) as total,
            SUM(CASE WHEN record_type='LEAVE' THEN 1 ELSE 0 END) as leave_count,
            SUM(CASE WHEN record_type='PERMISSION' THEN 1 ELSE 0 END) as permission_count FROM records
            WHERE record_date='${today}'`,(err,summary)=>{
                if(err)reject(err);
                else{
                    db.all(`SELECT e.employee_type, COUNT(*) as count
            FROM records r
            JOIN employees e ON r.employee_id = e.employee_id
            WHERE r.record_date='${today}' GROUP BY e.employee_type`,(err,typeData)=>{
                if(err)reject(err);
                else resolve({summary:summary[0],types:typeData});
            });
                }
            });
    });
});


ipcMain.handle("get-record-by-date",(event,date)=>{
    return new Promise((resolve,reject)=>{
        const query=`SELECT r.*, e.name FROM records r
        JOIN employees e ON r.employee_id = e.employee_id WHERE r.record_date=? ORDER BY r.from_time`;

        db.all(query,[date],(err,row)=>{
            if(err)reject(err);
            else resolve(row);
        });
    });
});


ipcMain.handle("get-employee-month",(event,{emp,month})=>{
 return new Promise((resolve,reject)=>{

 db.get("SELECT * FROM employees WHERE employee_id=?",[emp],(err,empRow)=>{
   if(err) return reject(err);

   if(!empRow){
     return resolve({error:"Employee not found"});
   }

   const query=`
   SELECT 
   SUM(CASE WHEN record_type='LEAVE' THEN 1 ELSE 0 END) as leave_count,
   SUM(CASE WHEN record_type='PERMISSION' THEN 1 ELSE 0 END) as permission_count
   FROM records
   WHERE employee_id=? AND substr(record_date,1,7)=?
   `;

   db.get(query,[emp,month],(err,row)=>{
     if(err) reject(err);
     else resolve(row);
   });

 });

 });
});

