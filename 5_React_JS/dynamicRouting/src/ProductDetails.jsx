// import React from 'react'
// import {useParams} from 'react-router-dom'
// import items from './Data'

// const ProductDetails = () => {
//   let obj = useParams()
//   console.log(obj)
//   let {id}=obj
//   console.log(id)
  
//   let actualProduct=items.find((item)=>{
//     return item.id ===Number(id)
//   })
//   function handleClick(){
//       console.log("item added successfully")
//   }
//   return (
//     <div style={{border:"1px solid black",width:"400px",textAlign:"center",margin:"40px auto",padding:"10px"}}>
//       <h1>Products Details Page</h1>
//       <hr />
//       <h1>Name: <b>{actualProduct.name}</b></h1>
//       <h1>Brand: <b>{actualProduct.brand}</b></h1>
//       <h1>Price: <b>{actualProduct.price}</b></h1>
//       <button onClick={handleClick} style={{backgroundColor:"green",padding:"6px 15px",color:"white"}}>Add to Cart</button>
//     </div>
//   )
// }

// export default ProductDetails

import React, { useState, useEffect } from 'react'
import { useParams } from 'react-router-dom'

const ProductDetails = () => {

  const { id } = useParams()
  const [product, setProduct] = useState(null)

  useEffect(() => {

    const fetchSingleProduct = async () => {
      try {
        const res = await fetch(`https://fakestoreapi.com/products/${id}`)
        const data = await res.json()
        setProduct(data)
      } catch (error) {
        console.log("Error fetching product:", error)
      }
    }

    fetchSingleProduct()

  }, [id])

  function handleClick() {
    console.log("item added successfully")
  }

  if (!product) {
  return <h2 style={{ textAlign: "center" }}>Loading...</h2>
}

  return (
    <div style={{
      border: "1px solid black",
      width: "400px",
      textAlign: "center",
      margin: "40px auto",
      padding: "10px"
    }}>
      <h1>Products Details Page</h1>
      <hr />

      <img src={product.image} alt={product.title} style={{ height: "150px" }} />

      <h2>{product.title}</h2>
      <h3>Rs. {product.price}</h3>
      <p>{product.description}</p>

      <button 
        onClick={handleClick} 
        style={{ backgroundColor: "green", padding: "6px 15px", color: "white" }}
      >
        Add to Cart
      </button>
    </div>
  )
}

export default ProductDetails