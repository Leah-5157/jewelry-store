import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import Axios from "axios"


const AdminProduct = () => {
    const navigate = useNavigate()
    const [products, setProducts] = useState("")

    const all=async()=>{
        try {
        const product = await Axios.get("http://localhost:5678/api/product/getAll")
            setProducts(product.data)
    }
    catch (error) {
        console.error();
    }
    }
    const toDelete = async(i) => {
        alert("Are you sure?")
        try {
            await Axios.delete(`http://localhost:5678/api/product/delete/${i}`,{headers:{Authorization:"Bearer "+localStorage.getItem("token")}}) 
            all()
        }
        catch (error) {
            console.error();
        }
    }

    useEffect(()=>{all()},[])

    return (<>
    <div>ניהול מוצרים</div>
        {products && products.map((i)=> {
            return (<>

                <div>{i.name}
                    {i.price}
                    {i.size}
                    {i.color}
                    <img src={i.image} />
                    <button onClick={()=>{navigate(`/updateProduct/${i.code}`)}}>עדכון</button>
                    <button onClick={()=>{toDelete(i.code)}}>הסרה</button>
                    <h1>_______________________________________</h1>
                </div>



            </>)
        })
        }
        <button onClick={()=>{navigate("/addProduct")}}>new</button>



    </>)
}
export default AdminProduct