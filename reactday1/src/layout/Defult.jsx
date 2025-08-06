import React from 'react'
import Navbar from '../components/Navbar'
import { Outlet } from 'react-router'
function Defult() {
  return (
    <>
    <Navbar/>
   <Outlet/>
    </>

  )
}

export default Defult