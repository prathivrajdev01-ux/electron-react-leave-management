const path=  require("path");
const fs= require("fs");
const sqlite3= require("sqlite3").verbose();

const dbpath = path.join(__dirname,"..","database.db");

const db = new sqlite3.Database(dbpath,(err)=>{
    if(err){
        console.error("DB connection failed");
    }
    else{
        console.log("SQLite DB connected");
    }
});

const schemaPath= path.join(__dirname,"schema.sql");
const schema= fs.readFileSync(schemaPath,"utf8");

db.exec(schema, (err)=>{
    if(err){
        console.error("Schema execution failed: ", err.message);
    }
    else{
        console.log("Tables ready");
    }
});

module.exports= db;