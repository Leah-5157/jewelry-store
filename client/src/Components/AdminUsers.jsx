import React, { useState, useEffect } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import Axios from "axios"
import { Button } from 'primereact/button';
import { IconField } from 'primereact/iconfield';


export default function AdminProduct() {
    const toDelete = async(id) => {
                try {
                    await Axios.delete(`http://localhost:5678/api/auth/delete/${id}`) 
                    all()
                }
                catch (error) {
                    console.error();
                }
                
            }
            
            const all=async()=>{
                        try {
                        const user = await Axios.get("http://localhost:5678/api/auth/getAll")
                            setUsers(user.data)
                    }
                    catch (error) {
                        console.error();
                    }
                    }
   
    const actionTemplate = (user) => {
        return (
            <div className="flex flex-wrap gap-2">
                <Button type="button" icon="pi pi-trash" rounded onClick={()=>{toDelete(user._id)}} className='myIconTrash'></Button>
            </div>
        );
    };

    const [users, setUsers] = useState("")

    useEffect(()=>{all()},[])

    return (
        <div className="card"> 
            <img src={"user.png"} alt='user' style={{ width: "100%", height: "25%" }}/>
            <DataTable value={users} sortField="price" sortOrder={-1} tableStyle={{ minWidth: '50rem' }}>  
                <Column field="userName" header="UserName" sortable style={{ width: '20%' }}></Column>
                <Column field="name" header="Name" sortable style={{ width: '20%' }}></Column>
                <Column field="email" header="Email"  sortable style={{ width: '20%' }}></Column> 
                <Column field="phone" header="Phone" sortable style={{ width: '20%' }}></Column>
                <Column field="roles" header="Roles" sortable style={{ width: '15%' }}></Column>
                <Column body={actionTemplate} headerClassName="w-10rem" />
            </DataTable> 
            <IconField iconPosition="left">
        </IconField>
        </div>
    );  
}
 
