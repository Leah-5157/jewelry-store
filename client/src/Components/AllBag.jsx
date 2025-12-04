import { useEffect, useState } from "react"
import Axios from "axios"
import { OrderList } from 'primereact/orderlist';

const AllBag = () => {
    const [products, setProducts] = useState([])

    const toShow = async () => {
        try {
            const product = await Axios.get("http://localhost:5678/api/bag/getAllProduct", { headers: { Authorization: "Bearer " + localStorage.getItem("token") } })
            setProducts(product.data)
        }
        catch (error) {
          
            if (error.response.status === 400)
                setProducts([])
    
        }
    }
    useEffect(() => { toShow() }, [])
    const toDelete = async (_id) => {
        try {
            await Axios.delete(`http://localhost:5678/api/bag/delete/${_id}`, { headers: { Authorization: "Bearer " + localStorage.getItem("token") } })
            toShow()
        }
        catch (error) {

            console.log(error.response.data.message);
        }

    }
    const itemTemplate = (item) => {
        console.log(item);
        return (
            <div className="flex flex-wrap p-2 align-items-center gap-3">
                <img className="w-4rem shadow-2 flex-shrink-0 border-round" src={item.product.image} alt={item.product.name} />
                <div className="flex-1 flex flex-column gap-2 xl:mr-8">
                    <span className="font-bold">{item.product.name}</span>
                    <div className="flex align-items-center gap-2">
                        <span>{item.count}</span>
                    </div>
                </div>
                <span className="font-bold text-900">${item.product.price}</span>
                <button onClick={() => { toDelete(item.product._id) }}>
               
                    <icon className="pi pi-cart-minus text-sm"></icon>
                </button>
            </div>
        );
    };
    return (<>


        <div className="card xl:flex xl:justify-content-center" >
            <img src={"home1.png"} alt="home" style={{width:"94%",height:"25%"}}/>
            <OrderList dataKey="id" value={products} onChange={(e) => setProducts(e.value)} itemTemplate={itemTemplate} header="העגלה שלך"></OrderList>
        </div>
    </>)
}
export default AllBag



