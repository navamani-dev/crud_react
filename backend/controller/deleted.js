const {newModel} = require('../server');

async function deleted(req,res){
    const id = req.params.id;
    const userDetails = await newModel.findByIdAndDelete({_id:id})
    res.status(201).json({message: "data deleted"})
}

module.exports = deleted;