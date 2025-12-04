import './App.css';
import React, { Suspense } from 'react'
import {Route, Routes } from "react-router-dom"
import "primereact/resources/themes/lara-light-cyan/theme.css";
import { PrimeReactProvider } from "primereact/api";
import "primereact/resources/themes/arya-blue/theme.css"
import "primereact/resources/primereact.min.css"
import "primeicons/primeicons.css"
import "primeflex/primeflex.css"


const LazyLogin = React.lazy(() => import("./Components/Login"))
const LazyRegister = React.lazy(() => import("./Components/Register"))
const LazyWellcome = React.lazy(() => import("./Components/WellCome"))
const LazyGet = React.lazy(() => import("./Components/Get"))
const LazyAdminProduct = React.lazy(() => import("./Components/AdminProduct"))
const LazyAdminUsers = React.lazy(() => import("./Components/AdminUsers"))
const LazyAllBag = React.lazy(() => import("./Components/AllBag"))
const LazyHome = React.lazy(() => import("./Components/Home"))

function App() {
  return (
    <>
    <PrimeReactProvider>
      <div className='App'>
    <LazyWellcome/>
      <Routes >
        <Route path="/login" element={<Suspense fallback="loding..."><LazyLogin /></Suspense>} />
        <Route path="/register" element={<Suspense fallback="loding..."><LazyRegister /></Suspense>} />
        <Route path="/get" element={<Suspense fallback="loding..."><LazyGet /></Suspense>} />
        <Route path="/adminProduct" element={<Suspense fallback="loding..."><LazyAdminProduct /></Suspense>} />
        <Route path="/adminUsers" element={<Suspense fallback="loding..."><LazyAdminUsers /></Suspense>} />
        <Route path="/allBag" element={<Suspense fallback="loding..."><LazyAllBag /></Suspense>} />
        <Route path="/" element={<Suspense fallback="loding..."><LazyHome /></Suspense>} />
        <Route path="/wellcome" element={<Suspense fallback="loding..."><LazyWellcome /></Suspense>} />
      </Routes>
      </div>
      </PrimeReactProvider>
    </>
  );
}

export default App;
