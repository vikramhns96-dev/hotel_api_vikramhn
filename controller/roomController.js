const Room = require('../models/roomSchema.js');


exports.addRoom = async (req,res) =>{
    try{
    const newRoom = await Room.create(req.body);
    res.status(201).json(newRoom);
    }catch(error){
        res.status(500).json({error:error.message});
    }
}


exports.updateRoom = async(req,res) =>{
    try{
        const updated = await Room.findByIdAndUpdate(req.params.id,req.body,{new:true});

        if(!updated) return res.status(404).json({message:"Not Found"});

        res.status(201).json(updated);
    }catch(error){
        res.status(500).json({error:error.message});
    }
}


exports.deleteRoom = async(req,res) =>{
    try{
        const deleted = await Room.findById(req.params.id);

        if(!deleted) return res.status(404).json({message:"Not Found"});

        if(deleted.availability === true) return res.status(400).json({message:"Customer is available"})

            await Room.findByIdAndDelete(req.params.id);
            
        res.status(201).json(deleted);
    }catch(error){
        res.status(500).json({error:error.message});
    }
}

