import React from 'react'

const Models = (prop) => {
  return (
    <div style={{display: "flex",
    height: "100vh",
    justifyContent: "center",
    alignItems: "center"}}>
      {
        prop.data.map((ele, index) => {
          return (
            <div style={{ backgroundColor: ele.bgColor , height:"300px", width:"200px",padding:"20px"}} key={index}>
              
              <h1 style={{color:"white"}}>{ele.title}</h1>
              <p  style={{color:"white"}}>{ele.desc}</p>

              <button style={{marginTop:"50px",padding:"8px",borderRadius:"16px",border:"none"}}>Learn More</button>

            </div>
          );
        })
      }
    </div>
  )
}

export default Models