const express = require("express");
const router = express.Router();
const { getAllUsers, deleteUser } = require("../controllers/userController");
const { auth, adminAuth } = require("../middleware/auth");

router.get("/", auth, adminAuth, getAllUsers);
router.delete("/:id", auth, adminAuth, deleteUser);

module.exports = router;
