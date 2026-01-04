const mongoose = require('mongoose');

const userSchema = new mongoose.Schema(
    {
        name: {
            type: String,
            req: true,
        },
        email: {
            type: String,
            req: true,
        },
        title: {
            type: String,
            req: true,
        },
        department: {
            type: String,
            req: true,
        },
        role: {
            type: String,
            req: true,
        },
    },
    {timestamps: true}
);

module.exports = mongoose.model("User",userSchema);