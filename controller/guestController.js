const Guest = require('../models/guestSchema.js');


exports.addGuest = async (req,res) =>{
    try{
    const newGuest = await Guest.create(req.body);
    res.status(201).json(newGuest);
    }catch(error){
        res.status(500).json({error:error.message});
    }
}


exports.updateGuest = async(req,res) =>{
    try{
        const updated = await Guest.findByIdAndUpdate(req.params.id,req.body,{new:true});

        if(!updated) return res.status(404).json({message:"Not Found"});

        res.status(201).json(updated);
    }catch(error){
        res.status(500).json({error:error.message});
    }
}


exports.deleteGuest = async(req,res) =>{
    try{
        const deleted = await Guest.findByIdAndDelete(req.params.id);

        if(!deleted) return res.status(404).json({message:"Not Found"});


            
            
        res.status(201).json(deleted);
    }catch(error){
        res.status(500).json({error:error.message});
    }
}

