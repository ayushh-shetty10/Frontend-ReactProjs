import React from 'react'
import "../Navigation/Nav.css"
import { FiHeart } from "react-icons/fi";
import { AiOutlineShoppingCart, AiOutlineUserAdd } from "react-icons/ai";

const Nav = ({handleInputChange,query}) => {
  return (
    <nav>
      <div className="nav-container">
      <input  className="search-input"  onChange={handleInputChange} value={query} type="text" placeholder="Search..." />
      </div>

      <div className="profile-container">
        <a href="#"><FiHeart className="nav-icons"/></a>
        <a href="#"><AiOutlineShoppingCart className="nav-icons"/></a>
        <a href="#"><AiOutlineUserAdd className="nav-icons"/></a>
      </div>

    </nav>
  )
}

export default Nav