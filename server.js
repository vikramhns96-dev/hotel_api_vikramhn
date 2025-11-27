const express = require('express');
require('dotenv').config();

const connectDB = require('./config/db.js');
const guestRoutes = require('./routes/guestRoutes.js');
const roomRoutes = require('./routes/roomRoutes.js');


const app =express();

app.use(express.json());

connectDB();

app.use('/guests',guestRoutes);
app.use('/rooms',roomRoutes)

const PORT = process.env.PORT || 3000;

app.listen(PORT , () =>{
    try{
    console.log(`Server Running in ${PORT}`);
    }catch(error){
        console.error(err);
    }
})