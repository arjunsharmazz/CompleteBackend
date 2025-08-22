const express = require('express')
const app = express()
require('dotenv').config()
app.use(express.json())
const mongoose = require('mongoose');
const  route  = require('./routes/userroutes');
const connectDB = require('./connection/db');
//routes
app.use('/api',route)
//conecton to dattttabase 
connectDB().then(() => {
  app.listen(process.env.Port || 5000, () => {
    console.log(`🚀 Server running on port ${process.env.Port}`);
  });
});



