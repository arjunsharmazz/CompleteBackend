const express = require('express');
const app = express();
app.use(express.json());
const token = "12345";
const pass = "123";
const middle = (req,res,next)=>{
console.log(req.query);

    if(req.query.token==="" || req.query.token === undefined){
        return res.status(401).send("Unauthorized: No token provided");
    }
    if(req.query.token!= token){
        return res.status(401).send("Unauthorized: No token provided not equal to the token");
    }
    next();
}
const passmiddle = (req,res,next)=>{
    if(req.query.pass==="" || req.query.pass=== undefined){
      return res.status(401).send("Unauthorized: No password provided");
    }
    if(req.query.pass!=pass){
        return res.status(401).send("Unauthorized: Password is incorrect");
    }
    next()
}
app.use(middle);
app.use(passmiddle);
app.get('/', (req, res) => {
  res.send('Hello World!');
});
app.get('/news', (req, res) => {
  res.send('News Cahal rhi h ');
});
app.listen(3000, () => {
  console.log('Server is running on port 3000');
});