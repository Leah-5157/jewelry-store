const jwt = require("jsonwebtoken")
const verifyJWT = (req, res, next) => {
    const authHeader = req.headers.Authorization || req.headers.authorization
    // console.log(authHeader);
    if (!authHeader?.startsWith('Bearer ')) 
        return res.status(401).json({ message: "Unauthorized" })
    const token = authHeader.split(" ")[1]
    jwt.verify(
        token,
        process.env.TOKEN_SECRET,
        (err, decode) => {
            if (err) return res.status(401).json({ message: "ForBidden" })
            req.user = decode
            next()
        }
    )
}
module.exports = verifyJWT