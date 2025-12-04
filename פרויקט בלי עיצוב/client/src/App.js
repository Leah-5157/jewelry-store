import './App.css';
import React, { Suspense } from 'react'
import {Route, Routes } from "react-router-dom"
const LazyLogin = React.lazy(() => import("./Components/Login"))
const LazyRegister = React.lazy(() => import("./Components/Register"))
const LazyWellcome = React.lazy(() => import("./Components/WellCome"))
const LazyGet = React.lazy(() => import("./Components/Get"))
const LazyAdd = React.lazy(() => import("./Components/Add"))
const LazyUpdateProduct = React.lazy(() => import("./Components/UpdateProduct"))
const LazyAdminProduct = React.lazy(() => import("./Components/AdminProduct"))
const LazyAdminUsers = React.lazy(() => import("./Components/AdminUsers"))
const LazyLogOut = React.lazy(() => import("./Components/LogOut"))
const LazyUpdateUser = React.lazy(() => import("./Components/UpdateUser"))
const LazyAllBag = React.lazy(() => import("./Components/AllBag"))
const LazyHome = React.lazy(() => import("./Components/Home"))

function App() {
  return (
    <>
    <LazyWellcome/>
      <Routes>
        <Route path="/login" element={<Suspense fallback="loding..."><LazyLogin /></Suspense>} />
        <Route path="/register" element={<Suspense fallback="loding..."><LazyRegister /></Suspense>} />
        <Route path="/addProduct" element={<Suspense fallback="loding..."><LazyAdd /></Suspense>} />
        <Route path="/updateProduct/:code" element={<Suspense fallback="loding..."><LazyUpdateProduct /></Suspense>} />
        <Route path="/get" element={<Suspense fallback="loding..."><LazyGet /></Suspense>} />
        <Route path="/adminProduct" element={<Suspense fallback="loding..."><LazyAdminProduct /></Suspense>} />
        <Route path="/adminUsers" element={<Suspense fallback="loding..."><LazyAdminUsers /></Suspense>} />
        <Route path="/logOut" element={<Suspense fallback="loding..."><LazyLogOut /></Suspense>} />
        <Route path="/updateUser" element={<Suspense fallback="loding..."><LazyUpdateUser /></Suspense>} />
        <Route path="/allBag" element={<Suspense fallback="loding..."><LazyAllBag /></Suspense>} />
        <Route path="/" element={<Suspense fallback="loding..."><LazyHome /></Suspense>} />
        <Route path="/wellcome" element={<Suspense fallback="loding..."><LazyWellcome /></Suspense>} />


      </Routes>
    </>
  );
}

export default App;
