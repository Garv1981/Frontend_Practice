// import React from 'react'
// import {Link} from 'react-router-dom'

// const Navbar = () => {
//   return (
//     <div style={{backgroundColor:"black",padding:"14px",display:"flex",gap:"24px"}}>
//       <Link to="/" style={{color:"white",textDecoration:"none"}}>HOME</Link>
//       <Link to="/about" style={{color:"white",textDecoration:"none"}}>ABOUT</Link>
//       <Link to="/contact" style={{color:"white",textDecoration:"none"}}>CONTACT</Link>
//       <Link to="/login" style={{color:"white",textDecoration:"none"}}>LOGIN</Link>
//       <Link to="/services" style={{color:"white",textDecoration:"none"}}>SERVICES</Link>
//     </div>
//   )
// }

// export default Navbar

import React from 'react'
import { NavLink } from 'react-router-dom'

const Navbar = () => {
  return (
    <div style={{backgroundColor:"black",padding:"14px",display:"flex",gap:"24px"}}>
      <NavLink to="/" style={Navlinkstyles}>HOME</NavLink>
      <NavLink to="/about" style={Navlinkstyles}>ABOUT</NavLink>
      <NavLink to="/contact" style={Navlinkstyles}>CONTACT</NavLink>
      <NavLink to="/login" style={Navlinkstyles}>LOGIN</NavLink>
      <NavLink to="/services" style={Navlinkstyles}>SERVICES</NavLink>
    </div>
  )
}

export default Navbar

let Navlinkstyles = ({ isActive }) => ({
  color: isActive ? "yellow" : "white",
  textDecoration: "none"
})