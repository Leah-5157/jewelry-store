
import { useState } from "react"
import { useNavigate } from "react-router-dom"
import Axios from "axios"
import { Button } from 'primereact/button';
import { InputText } from 'primereact/inputtext';
import { Password } from 'primereact/password';


const Register = () => {
    const [userName, setUserName] = useState("")
    const [password, setPassword] = useState("")
    const [name, setName] = useState("")
    const [email, setEmail] = useState("")
    const [phone, setPhone] = useState("")
    const navigate = useNavigate()

    const toRegister = async () => {

        try {
           
            await Axios.post("http://localhost:5678/api/auth/register", { userName, password, name, email, phone }).then(navigate("/login"))
        }
        catch (error) {
           alert(error.response.data.message)
        }
    }


    return (
        <>
            <div style={{ color: "pink", paddingTop: "8%" }}>Register</div>

            <form onSubmit={toRegister} >
                <div className="card flex flex-column md:flex-row gap-3" style={{ paddingTop: "2%",height:"78px" }}>
                    <div className="p-inputgroup flex-1" >
                        <span className="p-inputgroup-addon" style={{ backgroundColor: "black", color: "pink" }}>
                            <i className="pi pi-user"></i>
                        </span>
                        <InputText className="register" required placeholder="userName" onChange={(e) => { setUserName(e.target.value) }} type="text" style={{ backgroundColor: "black", color: "pink", paddingTop: "1%" }} />
                    </div>

                    <div className="card flex justify-content-center" style={{marginTop:"-6%"}}>
                        <span className="p-inputgroup-addon" style={{ backgroundColor: "black", color: "pink" }}>
                            <i className="pi pi-key"></i>
                        </span>
                        <Password className="register" value={password} required placeholder="password" onChange={(e) => setPassword(e.target.value)} toggleMask />
                    </div>

                    <div className="p-inputgroup flex-1" >
                        <span className="p-inputgroup-addon" style={{ backgroundColor: "black", color: "pink" }}>
                            <i className="pi pi-pencil"></i>
                        </span>
                        <InputText required placeholder="name" onChange={(e) => { setName(e.target.value) }} type="text" style={{ backgroundColor: "black", color: "pink", paddingTop: "1%" }} />
                    </div>

                    <div className="p-inputgroup flex-1" >
                        <span className="p-inputgroup-addon" style={{ backgroundColor: "black", color: "pink" }}>
                            <i className="pi pi-at"></i>
                        </span>
                        <InputText className="register" required placeholder="email" onChange={(e) => { setEmail(e.target.value) }} type="email" style={{ backgroundColor: "black", color: "pink", paddingTop: "1%" }} />
                    </div>

                    <div className="  p-inputgroup flex-1 " >
                        <span className="p-inputgroup-addon" style={{ backgroundColor: "black", color: "pink" }}>
                            <i className="pi pi-phone"></i>
                        </span>
                        <InputText className="register" required placeholder="phone" onChange={(e) => { setPhone(e.target.value) }} type="number" style={{ backgroundColor: "black", color: "pink" }} />
                    </div>
                </div>
                <div className="card flex flex-wrap justify-content-center gap-3" style={{ paddingTop: "3%" }}>
                    <Button className="buttonRegister" label="תתחדש" icon="pi pi-check" rounded outlined aria-label="Search" />
                    <Button className="buttonRegister" label="משתמש רשום" icon="pi pi-user" rounded outlined aria-label="Search" onClick={() => { navigate("/login") }} />
                </div>


            </form>
       

        </>
    )
}
export default Register

