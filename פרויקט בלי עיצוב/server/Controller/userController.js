const User=require("../models/Users")

const getAllUsers = async (req, res) => {
    const users = await User.find()
    res.json(users)
}

const creatNewUser = async (req, res) => {
    const {userName,password,name,email} = req.body
    const user = await User.create({ userName,password,name,email })
    res.json(user)
}

const getUserById = async (req, res) => {
    const {id}= req.params
    const user = await User.findById(id)
    res.json(user)
}

const updateUser = async (req, res) => {
    const {id,userName,password,name,email}= req.body
    const user = await User.findById(id)
    user.userName = userName
    user.password = password
    user.name = name
    user.email = email
    const updatedUser = await user.save()
    res.json(`'${updatedUser.name}' updated`)
}

const updateUserComplete = async (req, res) => {
    const { id } = req.body
    const user = await User.findById(id)
    user.active = !user.active
    const updatedUserComplete = await user.save()
    res.json(`'${updatedUserComplete.name}' updated`)
}

const deleteUser = async (req, res) => {
    const { id } = req.body
    const user = await User.findById(id)
    const result = await user.deleteOne()
    const reply=`Task '${result.name}' ID ${result.id} deleted`
    res.json(reply)
}

const getUser = async (req, res) => {
    const {userName}= req.params
    const user = await User.findOne({userName:userName})
    res.json(user)
}


module.exports={getAllUsers,creatNewUser,getUserById,updateUser,updateUserComplete,deleteUser,getUser}