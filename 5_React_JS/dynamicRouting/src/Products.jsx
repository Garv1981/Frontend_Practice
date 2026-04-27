// import React from 'react'
// import {Link} from "react-router-dom"
// import items from './Data'

// const Products = () => {
//   return (
//     <div style={{display:"flex",justifyContent:"space-between",margin:"25px auto",width:"80%"}}>
//       {
//         items.map((p)=>{
//           return(
//             <div style={{
//               border: "1px solid #ddd",
//               borderRadius: "10px",
//               padding: "15px",
//               width: "220px",
//               textAlign: "center",
//               boxShadow: "0 4px 8px rgba(0,0,0,0.1)",
//               backgroundColor: "#fff"
//   }}>
//               <h1><b>{p.name}</b></h1>
//               <h1><b>{p.brand}</b></h1>
//               <h1><b>{p.price}</b></h1>
//               <Link to={`/product/${p.id}`}>View Details</Link>
//             </div>
//           )
//         })
//       }
//     </div>
//   )
// }

// export default Products


import React, { useState, useEffect } from 'react'
import { Link } from "react-router-dom"

const Products = () => {

  const [products, setProducts] = useState([])

  useEffect(() => {

    const fetchData = async () => {
      try {
        const res = await fetch("https://fakestoreapi.com/products")
        const data = await res.json()
        setProducts(data)
      } catch (error) {
        console.log("Error fetching data:", error)
      }
    }

    fetchData()

  }, [])

  return (
    <div style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "20px",
      justifyContent: "center",
      margin: "25px auto",
      width: "80%"
    }}>
      {
        products.map((p) => {
          return (
            <div key={p.id} style={{
              border: "1px solid black",
              borderRadius: "10px",
              padding: "15px",
              width: "220px",
              textAlign: "center",
            }}>
              <img src={p.image} alt="" style={{ height: "120px", objectFit: "contain" }} />

              <h3>{p.title}</h3>
              <p>price : <b>Rs. {p.price}</b></p>

              <Link to={`/product/${p.id}`}>View Details</Link>
            </div>
          )
        })
      }
    </div>
  )
}

export default Products
