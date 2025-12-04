import { useState } from "react"
import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"
import { useDispatch } from "react-redux"
import { change } from "../Store/AtHome"
import AdminProduct from "./AdminProduct";
const WellCome = () => {
    const now = useSelector((x) => x.NameSlice)
    const AtHome = useSelector((x) => x.AtHome)
    const dispatch = useDispatch()

    const navigate = useNavigate()

    const toConact = () => {
        dispatch(change({ Mode: !AtHome.AtHome}))
    }

    const toLogout = () => {
        localStorage.clear()
        navigate("/home")
    }

    const toFalse=() => {
        dispatch(change({ Mode: false }))
       
    }
    return (
        <>
    
            <button onClick={()=>{toFalse (navigate("/"))}}>לבית</button>
            <button onClick={()=>{toFalse (navigate("/get"))}}>צפיה במוצרים</button>
            {!localStorage.getItem("token") ?
                <button onClick={() => (navigate("/login"))}>להתחברות</button> : null}
            {localStorage.getItem("token") ? <>
                <button onClick={()=>{toFalse (navigate("/allBag"))}}>הסל של {now.Name}</button>
                <button onClick={()=>{toFalse (navigate("/adminProduct"))}}>ניהול מוצרים</button>
                <button onClick={() => {toFalse (navigate("/adminUsers")) }}>ניהול משתמשים</button>
                <button onClick={toConact}>שלום {now.Name}</button>
                { AtHome.AtHome ? <>
                    <button onClick={() => { navigate("/login") }}>התחברות</button>
                    <button onClick={toLogout}>התנתקות</button>
                </> : null}





                {/* {update ? <button onClick={()=>{navigate("/updateUser")}}>עריכת פרטים אישיים</button> : null} */}
            </> : null}
        </>
    )
}
export default WellCome

