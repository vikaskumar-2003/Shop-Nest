import React from 'react'
import { Link } from 'react-router-dom'
const Navbar = () => {
  return (
    <div>
      
          <nav className='navbar'>
              <div className='navbar-brand'>
                  <Link to="/">
                      <img src='/logo.png' alt='ShopNest Logo' className='navbar-logo' />
                      ShopNest</Link>
              </div>
              <ul className='navbar-link'>
                  <li><Link to="/shop">Shop</Link></li>
                  <li><Link to="/cart">Cart</Link></li>
                   <li><Link to="/shop">Profile</Link></li>
              </ul>
         </nav>
          
    </div>
  )
}

export default Navbar
