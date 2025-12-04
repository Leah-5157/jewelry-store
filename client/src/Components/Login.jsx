import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Axios from "axios"
import { useDispatch } from "react-redux"
import { change } from "../Store/NameSlice"
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';
import { Toast } from 'primereact/toast';
import React, { useRef } from 'react';

const Login = () => {
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const toastCenter = useRef(null);
    const navigate = useNavigate()
    const dispatch = useDispatch()

    const toLogin = async (e) => {

        try {
            e.preventDefault()
            await Axios.post("http://localhost:5678/api/auth/login", { userName, password }).then(res => {
                localStorage.setItem("token", res.data.token)
                dispatch(change({ Name: res.data.thisUser.name }))
                navigate("/")
            })
        }
        catch (error) {
            showMessage(error.response.data.message, toastCenter, 'error')

        }
    }

    const showMessage = (event, ref, severity) => {
        const label = event;
        console.log(ref.current);
        ref.current.show({ severity: severity, summary: label, detail: "נסה שנית", life: 2000 });
    };
   
    return (
        <>
            <div style={{ color: "pink", paddingTop: "9%" }}>Login</div>

            <form onSubmit={toLogin} >
                <div className="card flex  md:flex-row gap-3" style={{ paddingTop: "2%", width: "65%", paddingLeft: "35%" }}>
                    <div className="p-inputgroup flex-1" style={{ height: "74px", paddingTop: "6%" }}>
                        <span className="p-inputgroup-addon" style={{ backgroundColor: "black", color: "pink" }}>
                            <i className="pi pi-user"></i>
                        </span>
                        <InputText className="register" required placeholder="userName" onChange={(e) => { setUserName(e.target.value) }} type="text" style={{ backgroundColor: "black", color: "pink" }} />
                    </div>

                    <div className="card flex justify-content-center" >
                        <span  className="p-inputgroup-addon" style={{height:39,top:41, backgroundColor: "black", color: "pink" }}>
                            <i className="pi pi-key"></i>
                        </span>
                        <Password style={{top:0}}required placeholder="password" onChange={(e) => setPassword(e.target.value)} feedback={false} toggleMask />
                    </div>
                </div>
                <div className="card flex flex-wrap justify-content-center gap-3" style={{ paddingTop: "2%" }}>
                    <Button className="buttonRegister" label="כניסה" icon="pi pi-check" rounded outlined aria-label="Search" />
                    <Button className="buttonRegister" label="חדש" icon="pi pi-user-plus" rounded outlined severity="success" aria-label="Search" onClick={() => { navigate("/register") }} />


                </div>

            </form>


            <div className="card flex justify-content-center">
                <Toast ref={toastCenter} position="center" />
            </div>
        </>
    )
}
export default Login