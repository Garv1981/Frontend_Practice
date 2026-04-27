import React from 'react'
import {Link,Outlet} from "react-router-dom"

const Dashboard = () => {
  return (

    <div style={{height:"100vh",display:"flex",gap:"30px"}}>
      <div style={{backgroundColor:"#eee",padding:"20px",textAlign:"center"}}>
        <h1>Dashboard</h1>
        <Link to="users">Users</Link><br /><br />
        <Link to="settings">Settings</Link>
      </div>
      <div style={{backgroundColor:"lightgreen",padding:"20px",textAlign:"center",flex:"1"}}>
          <h1>Dashboard Content</h1>
          <Outlet/>
      </div>
    </div>
  )
}

export default Dashboard
