const express = require("express")
const bagController = require("../Controller/bagController")
const route = express.Router()
const verifyJWT=require("../middeelware/verifyJWT")
route.use(verifyJWT)
route.post("/create", bagController.create)
route.delete("/delete/:productId", bagController.deleteProduct)
route.get("/getAllProduct", bagController.getAllProduct)
module.exports = route