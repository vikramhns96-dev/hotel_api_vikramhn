const mongoose = require('mongoose');


const newGuestSchema = new mongoose.Schema({
    name:{
        type:String,
        required:true,
        description:"Name of the customer"
    },

    age:{
        type:Number,
        required:true,
        description:"Age of the customer"
    },

    phoneNumber:{
        type:Number,
        required:true,
        description:"Number of the guest",
        unique:true
    },
    stayDetails:{
        type:String,
        required:true,
        description:"Stay details of the customer"
    }
})


module.exports = mongoose.model("Guest",newGuestSchema);