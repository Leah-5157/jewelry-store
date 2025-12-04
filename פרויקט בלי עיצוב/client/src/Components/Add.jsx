import { useState } from "react"
import Axios from "axios"
import { useNavigate } from "react-router-dom"




const Add = () => {
    const navigate=useNavigate()
    const [code, setCode] = useState("")
    const [name, setName] = useState("")
    const [size, setSize] = useState("")
    const [price, setPrice] = useState("")
    const [color, setColor] = useState("")
    const [image, setImage] = useState("")
   
    const toAdd = async () => {
        try {
            await Axios.post("http://localhost:5678/api/product/create", { code, name, size, price, color,image },{headers:{Authorization:"Bearer "+localStorage.getItem("token")}}).then(navigate("/adminProduct"))
        }
        catch (error) {
            console.error();
        }
    }

    return (
        <>
<div>הוספת מוצר</div>

            <input onChange={(e) => { setCode(e.target.value) }} type="text" placeholder="code" />
            <input onChange={(e) => { setName(e.target.value) }} type="text" placeholder="name" />
            <input onChange={(e) => { setSize(e.target.value) }} type="text" placeholder="size" />
            <input onChange={(e) => { setPrice(e.target.value) }} type="text" placeholder="price" />
            <input onChange={(e) => { setColor(e.target.value) }} type="text" placeholder="color" />
            <input onChange={(e) => { setImage(e.target.value) }} type="text" placeholder="image" />

            <button onClick={toAdd}>הוספה</button>
        </>
    )
}
export default Add