const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();


const connectDB = async() =>{
    try{
    await mongoose.connect(process.env.MONGO_URI)
    console.log("Connected Succesfully")
    
    }catch(error){
        console.log("Failed");
        
    }
}


module.exports = connectDB;