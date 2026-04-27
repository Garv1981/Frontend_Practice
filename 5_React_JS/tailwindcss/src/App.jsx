import React from "react";
import './index.css'

const App = () => {
  return (
    <nav className="bg-blue-600 text-white px-6 py-4">
      <div className="flex justify-between items-center">
        
  
        <h1 className="text-xl font-bold">MyApp</h1>


        <ul className="flex gap-6">
          <li className="hover:text-gray-200">Home</li>
          <li className="hover:text-gray-200">About</li>
          <li className="hover:text-gray-200">Contact</li>
          <li className="hover:text-gray-200">Login</li>
        </ul>

      </div>
    </nav>
  );
};

export default App;