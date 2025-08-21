const { MongoClient } = require('mongodb');
const url = "mongodb://127.0.0.1:27017"
const clint =new  MongoClient(url)

const dbconnection=async()=>{
    const dbconnect = await clint.connect()
    console.log("database connected");

    const db=dbconnect.db("school")
    
    return db;

}

module.exports=dbconnection;