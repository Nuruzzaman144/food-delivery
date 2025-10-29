"use client"
import CustomerHeader from '@/_components/CustomerHeader'
import RestaurantFooter from '@/_components/RestaurantFooter';

import React, { useEffect, useState } from 'react'

const Page = () => {

    const [myOrder,setMyOrder]=useState([]);


   

 const getmyOrder= async ()=>{

    const userStorage=JSON.parse(localStorage.getItem("user"))
        let response=await fetch("http://localhost:3000/api/order?id="+userStorage._id);

        response=await response.json();

        if(response.success){
            setMyOrder(response.result)
        }


    }
     useEffect(()=>{
        getmyOrder()
    },[])

    
    
  return (
    <div>
        <CustomerHeader/>
        

        {
            myOrder.map((item,i)=>(
            <div className='restaurant-wrapper' style={{marginLeft:"auto",marginRight:"auto"}} key={i} >
                <h4>{item.data.name}</h4>
                <h4>{item.data.amount}</h4>
                <h4>{item.data.address}</h4>
                <h4>{item.data.status}</h4>

                {/* pore thik korte hobe  */}
                <h4>Name</h4>
                <h1> My profile page</h1>
               

            </div>))
        }

        <RestaurantFooter/>
    </div>
  )
}

export default Page