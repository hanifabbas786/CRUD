const express = require("express");
const router = express.Router();

const {
    createuser,
    getAllUsers,
    deleteUser,
    updateUser
} = require("../controller/userController");

// CREATE USER
router.post("/", createuser);

// GET ALL USERS
router.get("/", getAllUsers);

// DELETE USER (must use ID)
router.delete("/:id", deleteUser);

// UPDATE USER (must use ID)
router.put("/:id", updateUser);

module.exports = router;