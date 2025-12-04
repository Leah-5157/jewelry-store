const express=require("express")
const productController=require("../Controller/productController")
const route=express.Router()
const verifyJWT=require("../middeelware/verifyJWT")
route.get("/getAll",productController.getAll)
route.use(verifyJWT)

route.post("/create",productController.create)
route.put("/update/:code",productController.updateProduct)
route.get("/getOne/:code",productController.getOne)
route.delete("/delete/:code",productController.deleteProduct)




module.exports=route