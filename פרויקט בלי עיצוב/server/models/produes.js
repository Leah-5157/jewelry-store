const mongoose=require("mongoose")
const productSchema = new mongoose.Schema({
    code:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    name:{
        type:String,
        required:true,
        lowercase:true,
        trim:true
    },
    price:{
        type:Number,
        required:true
    },
    size:{
        type:Number
    },
    color:{
        type:String
    },
    image:{
        type:String,
        required:true
    }
},
{
        timestamps:true
})
module.exports = mongoose.model("product",productSchema)