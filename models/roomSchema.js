const mongoose = require('mongoose');


const newRoomSchema = new mongoose.Schema({
    availability: {
        type:Boolean,
        required:true,
        description:"Available Rooms"
    },
    price:{
        type:Number,
        required:true,
        description:"Price of the room"
    }
})


module.exports = mongoose.model("Room", newRoomSchema);