const { newModel } = require('../server');

async function update(req, res) {
    try {
        const id = req.params.id;
        const updatedUser = await newModel.findByIdAndUpdate(
            id, // filter
            req.body, // update data
            { new: true } // return updated document
        );

        if (!updatedUser) {
            return res.status(404).json({ message: "User not found" });
        }

        res.status(200).json({
            message: "Updated details successfully",
            data: updatedUser
        });
    } catch (error) {
        console.error(error);
        res.status(500).json({ message: "Server error" });
    }
}

module.exports = update;
