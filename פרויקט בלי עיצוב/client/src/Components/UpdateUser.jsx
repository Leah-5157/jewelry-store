import { useState, useEffect } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"
import { useSelector } from "react-redux"

const UpdateUser = () => {
    
    const navigate = useNavigate()
    const now = useSelector((x) => x.NameSlice.globalName)
    console.log(now);
    // const findUser = async (now) => {
    //     try {
    //         console.log("polkjhhhhg");
    //         const user = await Axios.get(`http://localhost:5678/api/user/getOne/${now}`)
    //         console.log(user);
    //     }
    //     catch (error) {
    //         console.error();
    //     }
    // }
    // useEffect(()=>{
    //     findUser(now)
     
    // },[])
   
    const [userName, setUserName] = useState(now)
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")

    const toUpdate = async () => {
        try {
            await Axios.put(`http://localhost:5678/api/auth/update`, { userName, password, name, email, phone }).then(navigate("/adminUser"))
        }
        catch (error) {
            console.error();
        }
    }
    

    return (<>
        <div>עדכון פרטים אישיים</div>

        <input value={userName} onChange={(e) => { setUserName(e.target.value) }} type="text" placeholder="userName" />
        <input onChange={(e) => { setPassword(e.target.value) }} type="password" placeholder="password" />
        <input onChange={(e) => { setName(e.target.value) }} type="text" placeholder="name" />
        <input onChange={(e) => { setEmail(e.target.value) }} type="text" placeholder="email" />
        <input onChange={(e) => { setPhone(e.target.value) }} type="text" placeholder="phone" />

        <button onClick={toUpdate}>עדכן</button>


    </>)
}
export default UpdateUser