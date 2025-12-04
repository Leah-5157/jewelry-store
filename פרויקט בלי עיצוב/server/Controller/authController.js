const User = require("../models/Users")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const login = async (req, res) => {
    const { userName, password } = req.body
    if (!userName || !password)
        return res.status(400).json({ messege: "All the filed are required " })
    const findUserName = await User.findOne({ userName: userName }).lean()
    if (!findUserName || !findUserName.active)
        return res.status(401).json({ message: "Unauthouized" })
    const match = await bcrypt.compare(password, findUserName.password)
    if (!match)
        return res.status(401).json({ message: "Unauthouized" })
    const thisUser = {
        _id: findUserName._id,
        userName: findUserName.userName,
        name: findUserName.name,
        role: findUserName.roles,
        email: findUserName.email
    }
    const token = jwt.sign(thisUser, process.env.TOKEN_SECRET)
    res.json({ token:token,thisUser })


}

const register = async (req, res) => {
    const { userName, password, name, email, phone } = req.body
    if (!userName || !password || !name || !email)
        return res.status(400).json({ messege: "The filed are required not full" })
    const duplicateUser = await User.findOne({ userName: userName }).lean()
    if (duplicateUser)
        return res.status(409).json({ message: "duplicate user" })
    const hashPassword = await bcrypt.hash(password, 10)
    const user = await User.create({ userName, password: hashPassword, name, email, phone })
    if (!user)
        return res.status(400).json({ messege: "error" })
    res.json({ message: `User ${user.name} created` })
}

const getAll = async (req, res) => {
    const users = await User.find()
    res.json(users)
}

const updateUser = async (req, res) => {
    const  userName1  = req.params.userName
    console.log(userName1);
    
    const {userName, password, name, email, phone } = req.body
    
    const duplicateUser = await User.findOne({ userName: userName }).lean()
    console.log(duplicateUser);
    if (duplicateUser)
        return res.status(409).json({ message: "duplicate user" })
    const user = await User.findOne({ userName: userName1 })
    console.log(user);
    const hashPassword = await bcrypt.hash(password, 10)
    
    user.userName = userName
    user.password = hashPassword
    user.name = name
    user.email = email
    user.phone = phone
    const pro = await user.save()
    res.json("updated")
}

const deleteUser = async (req, res) => {
    const {id}  = req.params
    const user = await User.findById(id).exec()
    if (!user)
        return res.status(400).json({ messege: "user not found" })

    const users = await user.deleteOne()
    res.json("delete")
}

module.exports = { login, register, deleteUser, getAll, updateUser }