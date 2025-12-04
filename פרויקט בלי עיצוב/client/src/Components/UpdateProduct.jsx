import { useEffect, useState } from "react"
import Axios from "axios"
import { useNavigate, useParams } from "react-router-dom"


const UpdateProduct = () => {
    const code = useParams()
    const navigate = useNavigate()
    const [product, setProduct] = useState({})

    const findproduct = async () => {
        try {
            const prod = await Axios.get(`http://localhost:5678/api/product/getOne/${code.code}`,{headers:{Authorization:"Bearer "+localStorage.getItem("token")}})
            setProduct(prod.data)
        }
        catch (error) {
            console.error();
        }
    }
    useEffect(() => {
        findproduct()
    }, [])

    const toUpdate = async () => {
        try {
            await Axios.put(`http://localhost:5678/api/product/update/${code.code}`, { name:product.name,  size:product.size, price:product.price,color:product.color,image:product.image   },{headers:{Authorization:"Bearer "+localStorage.getItem("token")}}).
            then(navigate("/adminProduct"))
        }
        catch (error) {
            console.error();
        }
    }

    return (
        <>
      <div>עדכון מוצר</div>
            <input defaultValue={product.name} onChange={(e) => { setProduct({...product, name : e.target.value})}} type="text" placeholder="name" />
            <input defaultValue={product.size} onChange={(e) => { setProduct({...product, size : e.target.value})}} type="text" placeholder="size" />
            <input defaultValue={product.price} onChange={(e) => { setProduct({...product, price : e.target.value})}} type="text" placeholder="price" />
            <input defaultValue={product.color} onChange={(e) => { setProduct({...product, color : e.target.value})}} type="text" placeholder="color" />
            <input defaultValue={product.image} onChange={(e) => { setProduct({...product, image : e.target.value})}} type="text" placeholder="image" />

            <button onClick={toUpdate}>עדכן</button>
        </>
    )
}
export default UpdateProduct