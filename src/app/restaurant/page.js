"use client"

import RestaurantHeader from './../../_components/RestaurantHeader';
import RestaurantLogin from './../../_components/RestaurantLogin';
import RestaurantSignup from './../../_components/RestaurantSignup';

import RestaurantFooter from './../../_components/RestaurantFooter';

import { useState } from "react"
import "./style.css"








const Restaurant = () => {

    const [login ,setLogin]=useState(true)
  return (
    <>  
    <div className="container">
         <RestaurantHeader/>

   
        <h1>Restarant Page Login/Sign up page </h1>
        {
          login ? <RestaurantLogin/> : <RestaurantSignup/>
     

        }
      
      <button className="button-link" onClick={()=>setLogin(!login)}>{  
      login ? "Do not have account? sign up" :"already have account"

             }</button>

  
      
         </div>
          <RestaurantFooter/>
        
    
    </>
  )
}

export default Restaurant