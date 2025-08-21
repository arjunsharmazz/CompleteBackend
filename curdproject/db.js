const { MongoClient } = require('mongodb');

const url = 'mongodb://127.0.0.1:27017';

const client = new MongoClient(url);

let dbconnection=async()=>{
    await client.connect();
    console.log('Connected to MongoDB');
    let db=client.db('curdproject');
    return db;
}
module.exports=dbconnection