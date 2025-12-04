import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Axios from "axios"

const Register = () => {
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")

    const navigate = useNavigate()

    const toRegister = async () => {
        try {
            await Axios.post("http://localhost:5678/api/auth/register", { userName, password, name, email, phone }).then(navigate("/login"))
        }
        catch (error) {
            console.error();
        }
    }

    return (
        <>
            <div>register</div>

            <input onChange={(e) => { setUserName(e.target.value) }} type="text" placeholder="userName" />
            <input onChange={(e) => { setPassword(e.target.value) }} type="text" placeholder="password" />
            <input onChange={(e) => { setName(e.target.value) }} type="text" placeholder="name" />
            <input onChange={(e) => { setEmail(e.target.value) }} type="text" placeholder="email" />
            <input onChange={(e) => { setPhone(e.target.value) }} type="text" placeholder="phone" />

            <button onClick={toRegister}>register</button>
            <button onClick={()=>{navigate("/login")}}>to login</button> 


        </>
    )
}
export default Register

