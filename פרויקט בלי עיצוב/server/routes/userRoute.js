const express = require("express")
const router = express.Router()
const Users = require("../models/Users")
const { models } = require("mongoose")
const userController = require("../Controller/userController")

router.get("/all", userController.getAllUsers)
router.get("/:id", userController.getUserById)
router.get("/getOne/:userName", userController.getUser)
router.post("/add", userController.creatNewUser)
router.put("/update", userController.updateUser)
router.put("/updeteComplete", userController.updateUserComplete)
router.delete("/delete", userController.deleteUser)


module.exports =router