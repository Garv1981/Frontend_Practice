import React from "react";

const Product = (prop) => {
  console.log(prop);

  return (
    <div style={{display:"flex",gap:"20px",justifyContent:"center"}}>
      {
        prop.data.map((ele, index) => { 
          return (
            <div style={{border:"2px solid grey",padding:"10px",borderRadius:"8px",textAlign:"center"}} key={index}>
              <img src={ele.image} alt={ele.name} width="150" height="100" />
              <h3>{ele.name}</h3>
              <p>{ele.price}</p>
              <button style={{backgroundColor:"green",borderRadius:"6px",color:"white"}}>Buy Now</button>
            </div>
          );
        })
      }
    </div>
  );
};

export default Product;