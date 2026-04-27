import React from 'react'
import { useNavigate } from 'react-router-dom'

const Contact = () => {
  let navigate = useNavigate()
  function  handleClick(){
    navigate("/")
  }
  return (
    <div>
      <h1>Contact Page</h1>
      <button onClick={handleClick}>Go to Home Page</button>
    </div>
  )
}

export default Contact
