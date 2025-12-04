import { useEffect, useState } from "react"
import Axios from "axios"

const Get = () => {
    const [products, setProducts] = useState("")

    const toShow = async () => {
        console.log("lkjhgf");
        try {
            const product = await Axios.get("http://localhost:5678/api/product/getAll")
            setProducts(product.data)
        }
        catch (error) {
            console.error();
        }
    }
    useEffect(() => { toShow() }, [])
    const toAdd = async (i) => {
        try { 
            await Axios.post("http://localhost:5678/api/bag/create", { product: i, count: 1 }, { headers: { Authorization: "Bearer " + localStorage.getItem("token") } }) 
        }
        catch (error) {
            console.error();
        }
      
       
    }
    return (<>
        {products && products.map(i => {
            return (<>

                <div>{i.name}
                    {i.price}
                    {i.size}
                    {i.color}
                    <img src={i.image} /></div>
                <button onClick={()=>{toAdd(i._id)}}>הוספה לסל</button>

            </>)
        })
        }


    </>)
}
export default Get