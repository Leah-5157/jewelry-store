import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Axios from "axios"
import { useDispatch } from "react-redux"
import { change } from "../Store/NameSlice"

const Login = () => {
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")

    const navigate = useNavigate()
    const dispatch = useDispatch()
    const toLogin = async () => {

        try {
            await Axios.post("http://localhost:5678/api/auth/login", { userName, password }).then(res => {
                localStorage.setItem("token", res.data.token)
               console.log(res.data.thisUser.name);
                dispatch(change( {Name: res.data.thisUser.name}))
                navigate("/")
            })
        }
        catch (error) {
            console.error();
        }
    }
    
    
    return (
        <>

            <div>Login</div>
            <input onChange={(e) => { setUserName(e.target.value) }} type="text" placeholder="userName" />
            <input onChange={(e) => { setPassword(e.target.value) }} type="password" placeholder="password" />
            <button onClick={toLogin}>login</button>
            <div>או</div>
            <button onClick={()=>{navigate("/register")}}>to register</button> 

        </>
    )
}
export default Login