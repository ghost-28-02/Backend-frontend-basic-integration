const express = require('express');
const router = express.Router();

const {
    createUser,
    getallUser
} = require("../controller/userController");

router.get("/employees",getallUser);
router.post("/createEmployee",createUser);

module.exports = router;
