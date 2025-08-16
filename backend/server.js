const mongoose = require("mongoose");
const dotenv = require("dotenv");
dotenv.config();

const connectDatabase = async () => {
    try {
        await mongoose.connect(process.env.DB_URL, {
            useNewUrlParser: true,
            useUnifiedTopology: true 
        });
        console.log("✅ Database connected");
    } catch (error) {
        console.error("❌ Database not connected:", error);
    }
};

const newSchema = new mongoose.Schema({
    name: { type: String, required: true },
    age: { type: String, required: true },
    city: { type: String, required: true }
});

const newModel = mongoose.model('users', newSchema);

module.exports = { connectDatabase, newSchema, newModel };
