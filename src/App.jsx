import React from 'react'
import './App.css'
import './assets/styles/mystyle.css'
import { Route, Routes } from 'react-router-dom'
import LandingPage from './Components/LandingPage'
import Header from './Components/Header'
import ViewMore from './Components/ViewMore'
import Cartitems from './Components/Cartitems'
import OrderSuccess from './Components/OrderSuccess'
import ErrorPage from "./Components/ErrorPage";
import Login from './Components/Login'
const App = () => {
  return (
    <>
      <Header/>
      <Routes>
        <Route element={<LandingPage/>} path='/' />
        <Route element={<ViewMore/>} path='/viewmore/:id'/>
        <Route path="*" element={<ErrorPage/>}/>
        <Route element={<Cartitems/>}  path='/cartitems' />
        <Route element={<OrderSuccess/>} path='/ordersuccess' />
        <Route element={<Login/>} path='/login'/>
      </Routes>
    </>
  )
}

export default App
