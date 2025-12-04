import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"
import Axios from "axios"
const AdminUsers=()=>{
    const navigate = useNavigate()
    const [users, setUsers] = useState("")

    const all=async()=>{
        try {
        const user = await Axios.get("http://localhost:5678/api/auth/getAll")
            setUsers(user.data)
    }
    catch (error) {
        console.error();
    }
    }
    const toDelete = async(id) => {
        alert("Are you sure?")
        try {
            await Axios.delete(`http://localhost:5678/api/auth/delete/${id}`) 
            all()
        }
        catch (error) {
            console.error();
        }
        
    }

    useEffect(()=>{all()},[])
    return(<>
<div>ניהול משתמשים</div>
        {users && users.map((i)=> {
            return (<>

                <div>{i.name}
                    {i.phone}
                    {i.email}
                    {i.role}
                    {/* <button onClick={()=>{navigate(`/updateUser/${i.userNme}`)}}>עדכון</button> */}
                    <button onClick={()=>{toDelete(i._id)}}>הסרה</button>
                    <h1>_______________________________________</h1>
                </div>
            </>)
        })
        }
    </>)
}
export default AdminUsers