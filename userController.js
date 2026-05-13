const User = require("../model/userModel");

// CREATE USER
exports.createuser = async (req, res) => {
    try {
        const { name, email, phone } = req.body;

        const user = await User.create({
            name,
            email,
            phone
        });

        return res.status(201).json({
            message: "User created successfully",
            user
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};


// GET ALL USERS
exports.getAllUsers = async (req, res) => {
    try {
        const users = await User.find();
        res.status(200).json(users);

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};


// DELETE USER
exports.deleteUser = async (req, res) => {
    try {
        const { id } = req.params;

        const user = await User.findByIdAndDelete(id);

        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }

        return res.status(200).json({
            message: "User deleted successfully"
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};


// UPDATE USER
exports.updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { name, email, phone } = req.body;

        const user = await User.findByIdAndUpdate(
            id,
            { name, email, phone },
            { new: true, runValidators: true }
        );

        if (!user) {
            return res.status(404).json({ message: "user not found" });
        }

        return res.status(200).json({
            message: "User updated successfully",
            user
        });

    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};