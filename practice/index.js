const express = require('express');
const dbconnection = require('./db');
const { ObjectId } = require('mongodb');
const app = express()
app.use(express.json())
app.get("/", (req, res) => {
    res.send("hello");
})
app.get("/datalena", async (req, res) => {
    const conncection = await dbconnection()
    const c = conncection.collection("name")
    let data = await c.find().toArray()
    res.send(data);
})
app.delete("/datadelete/:id", async (req, res) => {
    const conncection = await dbconnection()
    let id = req.params.id
    const c = conncection.collection("name")
    const data = await c.deleteOne({ _id: new ObjectId(id) })
    let obj = {
        status: 1,
        message: "delete ho gyaa h ",
        data
    }
    res.send(data);
})
app.post("/datadena", async (req, res) => {
    const dataconnect = await dbconnection()
    const collection = await dataconnect.collection('name')
    let d = { name, age, add } = req.body
    let obj = {
        name, age, add
    }
    let check = await collection.findOne({ "name":name })
    console.log("checking is under progrss ", check);
    if (check) {
        return res.status(404).send({
            status: 1,
            message: "Data already exixt"
        })
    }
    const data = await collection.insertOne(obj)
    let response = {
        status: 1,
        message: "Data Phuch gya h ",
        data
    }
    res.send(response);

})
app.put("/dataupdate/:id", async (req, res) => {
    const dataconnect = await dbconnection()
    const collection = await dataconnect.collection('name')
    let id = req.params.id
    let { name, age, add } = req.body
    let obj = {}
    if (name !== "" && name !== undefined && name !== null) {
        obj['name'] = name
    }
    if (age !== "" && age !== undefined && age !== null) {
        obj['age'] = age
    }
    if (add !== "" && add !== undefined && add !== null) {
        obj['addrese'] = add
    }
    const data = await collection.updateOne({ _id: new ObjectId(id) }, { $set: obj })
    let response = {
        status: 1,
        message: "Data update ho gya h ",
        data
    }
    res.send(response);
})

app.listen(3000);