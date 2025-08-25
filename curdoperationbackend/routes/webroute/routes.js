const express = require('express')
const userauth = require('../../controllers/website/userauth.js')
const userModel = require('../../model/User.module.js')
const route = express.Router()

route.post('/insertdata',userauth)
route.get('/getdata', async (req, res) => {
    try {
        const data2 = await userModel.find();
        res.status(200).json(data2);
    } catch (err) {
        res.status(500).json({ message: 'Server error', error: err.message });
    }
});


module.exports=route