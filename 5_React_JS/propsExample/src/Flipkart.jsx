import React from "react";
import Product from "./Product.jsx";

const Flipkart = () => {
  let products = [
    {
      name: "iPhone 14",
      price: "₹7000",
      image: "https://m.media-amazon.com/images/I/61bK6PMOC3L._SX679_.jpg",
    },
    {
      name: "Samsung S23",
      price: "₹6000",
      image: "https://m.media-amazon.com/images/I/61RZDb2mQxL._SX679_.jpg",
    },
    {
      name: "Boat Headphones",
      price: "₹2000",
      image: "https://m.media-amazon.com/images/I/711l4y8aNlL._AC_UY327_FMwebp_QL65_.jpg",
    },
    {
      name: "Nike Shoes",
      price: "₹5000",
      image: "https://m.media-amazon.com/images/I/61YDe2UIkAL._AC_UL480_FMwebp_QL65_.jpg",
    },
  ];

  return (
    <div >
      <h1 style={{textAlign:"center"}}>Flipkart Products</h1>
      <Product data={products} />
    </div>
  );
};

export default Flipkart;