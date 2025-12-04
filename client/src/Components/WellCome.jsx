import { useSelector } from "react-redux";
import { useNavigate } from "react-router-dom"
import React from 'react';
import 'primeicons/primeicons.css';
import { Menubar } from 'primereact/menubar';
import { Button } from "primereact/button";

const WellCome = () => {
    const now = useSelector((x) => x.NameSlice)

    const navigate = useNavigate()

    const toLogout = () => {
        localStorage.clear()
        navigate("/")
    }

    const beforItems = [
        {
            label: <img alt="logo" src="e.png" height="50" className="mr-2"></img>,
            url: "/"
        },
        {
            label: "מוצרים",
            icon: "pi pi-search",
            url: "/get"
        },
        {
            label: `התחברות`,
            icon: "pi pi-user-edit",
            url: "/login"
        }
    ]
    const afterItems = [
        {
            label: <img alt="logo" src="e.png" height="50" ></img>,
            url: "/"
        },
        {
            label: "מוצרים",
            icon: "pi pi-search",
            url: "/get"
        },
        {
            label: `העגלה של ${now.Name}`,
            icon: "pi pi-shopping-cart",
            url: "/allBag"
        },
        {
            label: "ניהול מוצרים",
            icon: "pi pi-search",
            url: "/adminProduct"
        },
        {
            label: "ניהול משתמשים",
            icon: "pi pi-users",
            url: "/adminUsers"
        },
        {
            label: `שלום ${now.Name}`,
            icon: 'pi pi-user',
            items: [
                {
                    label: 'התחברות' ,
                    icon: "pi pi-user-edit",
                    url: '/login',
                },
                {
                    label: <Button rounded text onClick={toLogout} style={{color:"white"}}>התנתקות</Button>,
                    icon: 'pi pi-bolt',
                    url: '/'
                }
            ]
        }
    ];

    return (
        <>
            <div className="" style={{border:'7px solid rgb(255,255,255)' ,position:"fixed",width:"100%",zIndex:"100"}} >
                {!localStorage.getItem("token") ? <Menubar model={beforItems} /> : <Menubar model={afterItems} />}

            </div>

        </>
    )
}
export default WellCome













