const mongoose = require("mongoose")
const bagSchema = new mongoose.Schema({
    user: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: "Users"
    },
    product: {
        type: mongoose.Schema.Types.ObjectId,
        require: true,
        ref: "product"
    },
    count:{
        type:Number,
        require:true
    }
},
    {
        timestamps: true
    })
module.exports = mongoose.model("Bag", bagSchema)