const userModel = require("../../model/User.module");

const userauth= async(req,res)=>{
    const {email,password}= req.body
    const data2 =await new userModel({
        email,
        password
    })
    console.log(data2);
    
    data2.save().then((data) => {
        res.send({
            status: 1,
            message: "data succesfully submited",
            data
        })
    }).catch((err) => console.log(err))
}

module.exports =userauth