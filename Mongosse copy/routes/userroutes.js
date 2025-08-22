const express =require('express');
const { insertdata, datafind, userdelete, userUpdate } = require('../Controoler/usercontroler');
const route = express.Router()


route.post('/insert', insertdata)
route.get('/see',datafind)
route.delete('/delete/:id', userdelete);
route.put('/Update/:id',userUpdate);

module.exports=route