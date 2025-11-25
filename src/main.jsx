import React from 'react'
import ReactDOM from 'react-dom/client'
import FoodDeliveryApp from './front'
import './index.css'  // ← Make sure this line exists!

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <FoodDeliveryApp />
  </React.StrictMode>,
)