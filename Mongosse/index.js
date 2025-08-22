const express = require('express')
const app = express()
require('dotenv').config()
app.use(express.json())

const mongoose = require('mongoose');
const userModel = require('./Models/user.module');
app.post('/api/insert', (req, res) => {
    const dataPass = new userModel({
        name: req.body.name,
        age: req.body.age,
        add: req.body.add
    })
    dataPass.save().then((data) => {
        res.send({
            status: 1,
            message: "data succesfully submited",
            data
        })
    }).catch((err) => console.log(err))
})
app.get('/api/see', async (req, res) => {
    const datasee = await userModel.find().then((d) => {
        res.send({
            status: 1,
            Meassage: "this is aall dtaa",
            d
        })
    }).catch((err) => {
        res.send({
            staus: 0,
            message: "koi error h ",
            err
        })
    }
    )
})
app.delete('/api/delete/:id', async (req, res) => {
    try {
        const id = req.params.id;
        console.log("Deleting user with ID:", id);

        const del = await userModel.deleteOne({ _id: id });

        if (del.deletedCount > 0) {
            res.send({
                status: 1,
                message: 'User deleted successfully',
                del
            });
        } else {
            res.send({
                status: 0,
                message: 'User not found or already deleted',
                del
            });
        }
    } catch (err) {
        res.status(500).send({
            status: 0,
            message: 'Error deleting user',
            error: err.message
        });
    }
});
app.put('/api/Update/:id', async (req, res) => {
    const id = req.params.id;
    const dataUpdate = {
        name: req.body.name,
        age: req.body.age,
        add: req.body.add
    }
    const c = await userModel.updateOne({_id:id},dataUpdate)
    res.send({
        succes:1,
        msg:"updates",
        c
    })

});

//connect kiya h db
mongoose.connect(process.env.MongoDbUrl).then(() => {
    console.log("Data basse connected Sussecfully");
    app.listen(process.env.Port)

}).catch((err) => console.log(err))


