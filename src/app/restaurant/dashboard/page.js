"use client"
import RestaurantHeader from "@/_components/RestaurantHeader";
import React, { useState } from "react";
import "./../style.css";
import AddFooditem from "@/_components/AddFooditem";
import FooditemList from "@/_components/FooditemList";
import { useRouter } from 'next/navigation';

const Dashboard = () => {
  const router=useRouter()
  const [addItem, setAddItem] = useState(false);
  return (
    <div>
      <RestaurantHeader />

      <button onClick={()=>setAddItem(true)}>Add Food</button>
      <button onClick={()=>setAddItem(false)}>DashBoard</button>
      {
      addItem ? <AddFooditem setAddItem={setAddItem} /> : <FooditemList/>
      }
    </div>
  );
};

export default Dashboard;
