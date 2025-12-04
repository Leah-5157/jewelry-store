import React, { useState, useEffect, useRef } from 'react';
import { DataTable } from 'primereact/datatable';
import { Column } from 'primereact/column';
import Axios from "axios"
import { Button } from 'primereact/button';
import { ConfirmPopup, confirmPopup } from 'primereact/confirmpopup';
import { Toast } from 'primereact/toast';
import { Dialog } from 'primereact/dialog';
import { InputText } from 'primereact/inputtext';

export default function AdminProduct() {
    const [visible, setVisible] = useState(false);
    const [visible1, setVisible1] = useState(false);
    const [code, setCode] = useState("")
    const [name, setName] = useState("")
    const [size, setSize] = useState("")
    const [products, setProducts] = useState({});
    const [price, setPrice] = useState("")
    const [color, setColor] = useState("")
    const [image, setImage] = useState("")
    const [thisProduct, setThisProduct] = useState("")
    const toastCenter = useRef(null);
    const [id, setId] = useState("")
    

    const toDelete1 = async () => {
        try {
            await Axios.delete(`http://localhost:5678/api/product/delete/${id}`, { headers: { Authorization: "Bearer " + localStorage.getItem("token") } })
            all()
        }
        catch (error) {
            console.error();
        }
    }

    const accept = () => {
         toDelete1()
       
    };

     const reject = () => {
    };

    const confirm2 = (event) => {
        confirmPopup({
            target: event.currentTarget,
            message: 'Do you want to delete this record?',
            icon: 'pi pi-info-circle',
            defaultFocus: 'reject',
            acceptClassName: 'p-button-danger',
            accept,
            reject,

        });
    };

    const confirm1 = (event,id2) => {
        setId(id2)
        confirm2(event)
    };

    const all = async () => {
        try {
            const product = await Axios.get("http://localhost:5678/api/product/getAll")
            setProducts(product.data)
        }
        catch (error) {
            showMessage(error.response.data.message, toastCenter, 'error')
        }
    }

    const formatCurrency = (value) => {
        return value.toLocaleString('en-US', { style: 'currency', currency: 'USD' });
    };

    const imageBodyTemplate = (product) => {
        return <img src={`${product.image}`} alt={product.image} className="w-6rem shadow-2 border-round" />;
    };

    const priceBodyTemplate = (product) => {
        return formatCurrency(product.price);
    };

    const actionTemplate = (product) => {

        return (
            <>
                <ConfirmPopup />
                <div className="flex flex-wrap gap-2">
                    <Button type="button" icon="pi pi-pencil" severity="success" rounded onClick={() => {
                        setThisProduct(product);
                        setVisible(true);
                    }} className='myIconUpdate'></Button>
                    <Button type="button" icon="pi pi-trash" rounded onClick={(event) => { confirm1(event,product._id) }} className='myIconTrash'></Button>
                </div>
            </>
        );
    };

    useEffect(() => {all()  })

    const toUpdate = async () => {
        try {
            await Axios.put(`http://localhost:5678/api/product/update/${thisProduct.code}`,
                { name: thisProduct.name, size: thisProduct.size, price: thisProduct.price, color: thisProduct.color, image: thisProduct.image },
                { headers: { Authorization: "Bearer " + localStorage.getItem("token") } })
                .then(() => setVisible(false))
            all()
        }
        catch (error) {
            showMessage(error.response.data.message, toastCenter, 'error')
        }
    }

    const toAdd = async () => {
        try {
            await Axios.post("http://localhost:5678/api/product/create", { code, name, size, price, color, image }, { headers: { Authorization: "Bearer " + localStorage.getItem("token") } })
                .then(() => setVisible1(false))
            all()
        }
        catch (error) {
            showMessage(error.response.data.message, toastCenter, 'error')
        }
    }

    const showMessage = (event, ref, severity) => {
        const label = event;

        ref.current.show({ severity: severity, summary: label, detail: "נסה שנית", life: 2000 });
    };

    return (<>

        <div className="card myPadding">
        <img src={"admin.png"} alt='admin' style={{ width: "100%", height: "25%" }} />

            <DataTable value={products} sortField="price" sortOrder={-1} tableStyle={{ minWidth: '50rem' }}>

                <Column header="תמונה"  body={imageBodyTemplate} sortable style={{ width: '15%' }}></Column>
                <Column field="code" header="קוד" sortable style={{ width: '15%' }}></Column>
                <Column field="name" header="שם" sortable style={{ width: '15%' }}></Column>
                <Column field="price" header="מחיר" body={priceBodyTemplate} sortable style={{ width: '15%' }}></Column>
                <Column field="size" header="מידה" sortable style={{ width: '15%' }}></Column>
                <Column field="color" header="צבע" sortable style={{ width: '18%' }}></Column>
                <Column body={actionTemplate} headerClassName="w-10rem" />
            </DataTable>
        </div>
        <div className="new-button-wrapper">
            <Button label="חדש" icon="pi pi-plus" onClick={() => setVisible1(true)} style={{ marginTop: "-100%" }} />
            <Dialog
                visible={visible1}
                modal
                onHide={() => { if (!visible1) return; setVisible1(false); }}
                content={({ hide }) => (
                    <div className="flex flex-column px-8 py-5 gap-4" style={{ borderRadius: '12px', backgroundColor: "black", color: "pink" }}>
                        <h1>הוסף מוצר</h1>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                קוד
                            </label>
                            <InputText onChange={(e) => { setCode(e.target.value) }} className="bg-white-alpha-20 border-none p-3 text-primary-50"></InputText>
                        </div>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                שם
                            </label>
                            <InputText onChange={(e) => { setName(e.target.value) }} className="bg-white-alpha-20 border-none p-3 text-primary-50"></InputText>
                        </div>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                מחיר
                            </label>
                            <InputText onChange={(e) => { setPrice(e.target.value) }} className="bg-white-alpha-20 border-none p-3 text-primary-50"></InputText>
                        </div>

                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                צבע
                            </label>
                            <InputText onChange={(e) => { setColor(e.target.value) }} className="bg-white-alpha-20 border-none p-3 text-primary-50"></InputText>
                        </div>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                גודל
                            </label>
                            <InputText onChange={(e) => { setSize(e.target.value) }} className="bg-white-alpha-20 border-none p-3 text-primary-50"></InputText>
                        </div>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                תמונה
                            </label>
                            <InputText onChange={(e) => { setImage(e.target.value) }} className="bg-white-alpha-20 border-none p-3 text-primary-50"></InputText>
                        </div>
                        <div className="flex align-items-center gap-2">
                            <Button label="הוסף" onClick={toAdd} text className="buttonRegister p-3 w-full text-primary-50 border-1 border-white-alpha-30 hover:bg-white-alpha-10"></Button>
                            <Button label="בטל" onClick={(e) => hide(e)} text className="buttonRegister p-3 w-full text-primary-50 border-1 border-white-alpha-30 hover:bg-white-alpha-10"></Button>

                        </div>
                    </div>
                )}
            ></Dialog>
        </div>

        <div className="card flex justify-content-center">
            <Dialog
                visible={visible}
                modal
                onHide={() => { if (!visible) return; setVisible(false); }}
                content={({ hide }) => (
                    <div className="flex flex-column px-8 py-5 gap-4" style={{ color: "pink", backgroundColor: "black" }}>
                        <h1>עדכן מוצר</h1>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="name" className="text-primary-50 font-semibold">
                                שם
                            </label>
                            <InputText value={thisProduct.name} required onChange={(e) => { setThisProduct({ ...thisProduct, name: e.target.value }) }} className="bg-white-alpha-20 border-none p-3 text-primary-50"></InputText>
                        </div>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                מחיר
                            </label>
                            <InputText value={thisProduct.price} required onChange={(e) => { setThisProduct({ ...thisProduct, price: e.target.value }) }} type="number" className="bg-white-alpha-20 border-none p-3 text-primary-50" ></InputText>
                        </div>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                גודל
                            </label>
                            <InputText value={thisProduct.size} required onChange={(e) => { setThisProduct({ ...thisProduct, size: e.target.value }) }} type="number" className="bg-white-alpha-20 border-none p-3 text-primary-50" ></InputText>
                        </div>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                צבע
                            </label>
                            <InputText value={thisProduct.color} required onChange={(e) => { setThisProduct({ ...thisProduct, color: e.target.value }) }} className="bg-white-alpha-20 border-none p-3 text-primary-50" ></InputText>
                        </div>
                        <div className="inline-flex flex-column gap-2">
                            <label htmlFor="username" className="text-primary-50 font-semibold">
                                תמונה
                            </label>
                            <InputText value={thisProduct.image} required onChange={(e) => { setThisProduct({ ...thisProduct, image: e.target.value }) }} className="bg-white-alpha-20 border-none p-3 text-primary-50" ></InputText>
                        </div>
                        <div className="flex align-items-center gap-2">
                            <Button label="עדכן" onClick={toUpdate} text className="buttonRegister p-3 w-full text-primary-50 border-1 border-white-alpha-30 hover:bg-white-alpha-10"></Button>
                            <Button label="בטל" onClick={(e) => hide(e)} text className="buttonRegister p-3 w-full text-primary-50 border-1 border-white-alpha-30 hover:bg-white-alpha-10"></Button>
                        </div>
                    </div>
                )}
            ></Dialog>
        </div>


        <div className="card flex justify-content-center">
           
           <Toast ref={toastCenter} position="center" />
      
           
       </div>


    </>);
}


