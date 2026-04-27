import React from 'react'
import Trainer from './Trainer'
import Topper from './Topper'
import Duller from './Duller'


const ClassRoom = () => {
  return (
    <div style={{border:"1px solid black",textAlign:"center",width:"400px",borderRadius:"8px"}}>
      <h1 style={{backgroundColor:"cyan"}}>Class : 906A</h1>
      <hr />
      <Trainer/>
      <hr />
      <Topper/>
      <hr />
      <Duller/>
    </div>
  )
}

export default ClassRoom
