import React from 'react'
import Models from './Models';
const Car = () => {
  let cars = [
    {
      title: "SEDANS",
      desc: "Choose a sedan for its affordability and excellent fuel economy. Ideal for cruising in the city or on your next road trip.",
      bgColor: "#E38826"
    },
    {
      title: "SUVS",
      desc: "Take an SUV for its spacious interior, power, and versatility. Perfect for your next family vacation and off-road adventures.",
      bgColor: "#006970"
    },
    {
      title: "LUXURY",
      desc: "Cruise in the best car brands without the bloated prices. Enjoy the enhanced comfort of a luxury rental and arrive in style.",
      bgColor: "#004241"
    }
  ];
  return (
    <div>
      <Models data={cars}/>
    </div>
  )
}

export default Car
