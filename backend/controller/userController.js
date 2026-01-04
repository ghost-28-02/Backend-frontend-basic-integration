const User = require("../models/user");

exports.createUser = async (req, res) => {
    try {
        const {name,email,title, department, role} = req.body;
        const user = await User.create({
            name,
            email,
            title,
            department,
            role
        });
        
        console.log(user);

        res.status(200).json({
            message: "user created successfully",
        });

    } catch (error) {
        res.status(500).json({
            message: "Server Problem!",
            error: error.message
        })
    }
}

exports.getallUser = async (req, res) => {
    try {
        const users = await User.find({});
        res.status(200).json(users);

    } catch (error) {
        res.status(500).json({
            message: "Server Problem!",
            error: error.message
        })
    }
}