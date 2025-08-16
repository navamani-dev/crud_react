const {newModel} = require('../server')

async function read(req,res) {
const userdetails =await newModel.find()
console.log("Your details is ",userdetails)
res.status(201).json(userdetails)
}

module.exports = read;