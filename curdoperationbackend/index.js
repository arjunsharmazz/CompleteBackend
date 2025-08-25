const express =require('express')
const connectDB = require('./connection/db')
var cors = require('cors')
const  route  = require('./routes/webroute/routes')
const app= express()

app.use(cors())
app.use(express.json())
require('dotenv').config()
app.use('/api',route)
connectDB().then(() => {
  app.listen(process.env.Port || 5000, () => {
    console.log(`🚀 Server running on port ${process.env.Port}`);
  });
});