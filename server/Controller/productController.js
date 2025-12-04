const product = require("../models/produes")
const bag = require("../models/bag")


const create = async (req,res) => {

    const {code, name, price, size, color, image } = req.body
    if (!code || !name || !price || !image)
        return res.status(400).json({ messege: "all filed are required" })
    const duplicate = await product.findOne({code: code}).lean()
    if (duplicate)
        return res.status(409).json({message:"duplicate product"})
    await product.create({code, name, price, size, color, image })
    res.json("new product")
}

const updateProduct =async(req,res)=>{
    const {code}=req.params
    const {name, price, size, color, image } = req.body
    if (!code || !name || !price || !image)
        return res.status(400).json({ messege: "all filed are required" })
    const prod=await product.findOne({code:code})
    console.log(prod);
    prod.name=name
    prod.price=price
    prod.size=size
    prod.color=color
    prod.image=image
    const pro= await prod.save()
    res.json("updated")
}

const getAll = async(req,res)=>{
    const products =await product.find()
    res.json(products)
}

const getOne = async (req, res) => {
    const {code}= req.params
    const prod = await product.findOne({code:code})
    res.json(prod)
}

const deleteProduct = async(req,res)=>{
    const {_id} = req.params
    const prod=await product.findById(_id).exec()
    if (!prod )
        return res.status(400).json({ messege: "product not found" })
   
    const products= await prod.deleteOne()
    const bag1= await bag.deleteMany({product:_id})
    res.json("delete")
}


module.exports = { create, updateProduct,getAll,deleteProduct,getOne}