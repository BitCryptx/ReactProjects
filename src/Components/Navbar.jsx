import React from 'react'
import "./navbar.css"

const Navbar = () => {
  return (
    <>
        
        <nav className='navbar'>
            
            <img src="../public/Images/brand_logo.png" alt="brand-logo" />
            
            
            <ul className='menu-items'>
                <li>MENU</li>
                <li>LOCATION</li>
                <li>ABOUT</li>
                <li>CONTACT</li>
            </ul>
            
            
            <button type='submit'>Login</button>
            
        </nav>
    
    </>
    
  )
}

export default Navbar