const { newModel} = require('../server')

async function create(req,res){    
    const userDetails = req.body;
    console.log("checked ", userDetails);
    const data =await newModel.create(userDetails)
    res.status(201).json(data)
}


module.exports = create