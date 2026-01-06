import React, { useState } from 'react'
import './Navbar.css'
import { FiSearch } from "react-icons/fi";
import { FaShoppingCart } from "react-icons/fa";


const Navbar = ({setShowLogin}) => {

    const [menu,setmenu] = useState("home")


  return (
    <div className='navbar'>
      <img src="" alt='' className='logo' />
      <ul className="navbar-menu">
        <a href='' onClick={()=>setmenu("home")} className={menu=="home"?"active":""}>home</a>
        <a href='#explore-menu' onClick={()=>setmenu("menu")} className={menu==="menu"?"active":""}>menu</a>
        <a href='#app-dowload' onClick={()=>setmenu("mobile-app")} className={menu==="mobile-app"?"active":""}>mobile-app</a>
        <a href='#footer' onClick={()=>setmenu("contact us")} className={menu==="contact us"?"active":""}>contact us</a>
      </ul>
      <div className="navbar-right">
        <p> <FiSearch /> </p>
        <div className="navbar-search-icon">
             <p> <FaShoppingCart/> </p>
            <div className="dot"></div>
        </div>
        <button onClick={()=>setShowLogin(true)}>Sign in</button>
      </div>
    </div>
  )
}

export default Navbar
