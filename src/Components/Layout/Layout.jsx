import React, { useState } from 'react'
import NavBar from '../NavBar/NavBar'
import { Outlet } from 'react-router-dom'
import Footer from '../Footer/Footer'

const Layout = () => {

  const [cart, setcart] = useState(false)
  const [dark, setDark] = useState(false)

  return (
    <div className={`${dark ? "dark" : ""}`}>
      
      <NavBar 
        dark={dark} 
        setDark={setDark} 
        cart={cart} 
        setcart={setcart} 
      />

     
      <Outlet context={{ cart, setcart }} />
      <Footer />

    </div>
  )
}

export default Layout