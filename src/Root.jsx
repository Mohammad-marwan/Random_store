import React from 'react'
import Navbar from './Components/User/Navbar/Navbar.jsx'
import { Outlet } from 'react-router-dom'
import Footer from './Components/User/Footer/Footer.jsx'

export default function Root() {
  return (
    <>
    <Navbar/>
    <Outlet/>
    <Footer/>
    
    
    </>
  )
}
