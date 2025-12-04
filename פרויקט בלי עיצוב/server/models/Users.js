const mongoose=require("mongoose")
const userSchema = new mongoose.Schema({
    userName:{
        type:String,
        required:true,
        unique:true,
        lowercase:true,
        trim:true
    },
    password:{
        type:String,
        required:true
    },
    name:{
        type:String,
        required:true,
        lowercase:true,
        trim:true
    },
    email:{
        type:String,
        lowercase:true
    },
    phone:String,
    roles:{
        type:String,
        enum:["admit","user"],
        default:"user"
    },
    active:{
        type:Boolean,
        default:true
    }
},
{
        timestamps:true
})
module.exports = mongoose.model("Users",userSchema)