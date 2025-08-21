const express = require('express');
const dbconnection = require('./db');
const { ObjectId } = require('mongodb');
const app = express();
app.use(express.json());
app.get('/student-read', async(req, res) => {
    let connect = await dbconnection();
    let collection = connect.collection("arjun")
    let data = await collection.find().toArray()
    let obj=  {
        status:1,    
        msg:"Succes",
        data
    }
    res.send(obj);

});
app.delete('/student-delete/:id', async(req, res) => {
    let id= req.params
    let connect = await dbconnection();
    let collection = connect.collection("arjun")
    let data = await collection.deleteOne({_id:new ObjectId(id)})
    let obj=  {
        status:1,    
        msg:"delet ho gya h ",
        data
    }
    res.send(obj);

});
app.post('/student-insert', async(req, res) => {
    console.log('hello');
    
    let connect = await dbconnection();
    console.log("connect");
    
    let collection = connect.collection("arjun")
    let obj ={
        name:req.body.name,
        age:req.body.age
    }
    let result= collection.insertOne(obj)
    let resobj={
        status:1,
        msg:"inster one",
        result
    }

    res.send(resobj);
});
app.put('/student-update/:id', async(req, res) => {
    console.log('hello updaet karne aya hu');
    let connect = await dbconnection();
    console.log("connect in update route");
    let collection = connect.collection("arjun")
    let id=req.params.id
    let {name,age}=req.body
    let obj={}
    if(name!=="" && name!==undefined && name!==null){
        obj['name']=name
    }
    if(age!=="" && age!==undefined && age!==null){
        obj['age']=age
        obj['add']="modinagae"
    }
    let result= await collection.updateOne({_id:new ObjectId(id)},{$set: obj})
    let resobj={
        status:1,
        msg:"updated one",
        result
    }
    res.send(resobj);
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});