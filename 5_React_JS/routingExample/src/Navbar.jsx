import React from 'react'
import { Link } from 'react-router-dom'

const Navbar = () => {
  return (
    <div style={{backgroundColor:"black",padding:"14px",display:"flex",gap:"20px"}}>
      <Link to="/" style={linkstyles}>HOME</Link>
      <Link to="/about" style={linkstyles}>ABOUT</Link>
      <Link to="/contact" style={linkstyles}>CONTACT</Link>
      <Link to="/dashboard" style={linkstyles}>DASHBOARD</Link>
    </div>
  )
}

export default Navbar

let linkstyles = {
  color:"white",
  textDecoration:"none"
}