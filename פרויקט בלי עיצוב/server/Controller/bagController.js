const Bag = require("../models/bag")
console.log("?הצור תא המ, דובעי ינא ךיא זא השפיט תא יכ דבוע אל ינא");
const create = async (req, res) => {
    const  {product,count} = req.body
    const products = await Bag.find({user:req.user}).populate("user product")
    debugger
    const doo = products?.find(p=>p.product?._id==product)
    if(doo)
    {   
        doo.count += count
        const addToDoo=await doo.save()
        return res.json(addToDoo)
    }
    
    const bag = await Bag.create({ count,user:req.user, product })
    //console.log(bag);
    // if (bag) { // Created
    //     return res.status(201).json({ message: bag.protuct + ' New product add to bag' })
    // } else {
    //     return res.status(400).json({ message: 'Invalid basket ' })
    // }
    res.json(bag)
}
const getAllProduct = async (req, res) => {
    const bag = await Bag.find({ user: req.user._id }).populate("user product")
    if (!bag?.length) {
        return res.status(400).json({ message: 'no product in bag' })
    }
    res.json(bag)
}
const deleteProduct = async (req, res) => {
    const{ productId } = req.params
    const bag = await Bag.findOne({ user: req.user._id, product: productId }).exec()
    if (bag) 
    {
        if(bag.count >1)
        {
            bag.count-=1
            const b= await bag.save()
            res.json("one product removed")
        }
        else{
             await bag.deleteOne()
        res.json("delete")
        }
       
    }
    else
        res.json("not found")
}

module.exports = { create, getAllProduct, deleteProduct }