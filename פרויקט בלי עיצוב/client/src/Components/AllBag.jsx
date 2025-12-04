import { useEffect, useState } from "react"
import Axios from "axios"

const AllBag = () => {
    const [products, setProducts] = useState([])

    const toShow = async () => {
        try {
            const product = await Axios.get("http://localhost:5678/api/bag/getAllProduct",{ headers: { Authorization: "Bearer " + localStorage.getItem("token") } })
            setProducts(product.data)
            console.log(product.data);
        }
        catch (error) {
            
             if(error.response.status==400)
            setProducts([])
            console.error();
        }
    }
     useEffect(() => { toShow() },[])
    const toDelete = async (i) => {
        try {
            await Axios.delete(`http://localhost:5678/api/bag/delete/${i}`, { headers: { Authorization: "Bearer " + localStorage.getItem("token") } })
           toShow()
        }
        catch (error) {
            
            console.error();
        }
 
    }
    return (<>
        {products && products.map(i => {
            return (<>

                <div>{i.product.name}
                    {i.product.price}
                    {i.product.size}
                    {i.product.color}
                    <img src={i.product.image} />
                    {i.count}</div>
                <button onClick={()=>{toDelete(i.product._id)}}>מחיקה מהסל</button>

            </>)
        })
        }


    </>)
}
export default AllBag