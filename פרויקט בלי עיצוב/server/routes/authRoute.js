const express=require("express")
const authController=require("../Controller/authController")
const route=express.Router()

route.post("/login",authController.login)
route.post("/register",authController.register)
route.delete("/delete/:id",authController.deleteUser)
route.get("/getAll",authController.getAll)
route.put("/update/:userName",authController.updateUser)

module.exports=route
