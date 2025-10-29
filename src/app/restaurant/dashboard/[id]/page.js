"use client"
import React, { useEffect, useState } from "react";
import "./../../style.css";
import {useParams, useRouter } from "next/navigation";



const EditFooditem = (props) => {
  const params = useParams();
  const id = params.id;
  console.log(id)
    
  const [name, setName] = useState("");
  const [price,setPrice]=useState("");
  const [path,setPath]=useState("");
  const [description,setDescription]=useState("");
  const [error,setError]=useState(false);
  const router=useRouter();

  useEffect(()=>{
    handleloadFunc();
    
  },[])
  const handleloadFunc=async ()=>{
    let response=await fetch("http://localhost:3000/api/restaurant/foods/edit/"+id) 
    response=await response.json();
    if(response.success){
      console.log(response.result);
      setName(response.result.name);
      setPrice(response.result.price);
      setPath(response.result.img_path);
      setDescription(response.result.description);
    }
  }

  const handleEditfooditem=async ()=>{

    console.log(name,price,path,description);
    

    
    if(!name || !price || !path || !description){
      setError(true);
      return false;
    }else{
      setError(false);
    }
    console.log(name,price,path,description);
    let response=await fetch("http://localhost:3000/api/restaurant/foods/edit/"+id,{
      method:"PUT",
      body:JSON.stringify({name,price,img_path:path,description})
    });
    response=await response.json();
    if(response.success){
     
      router.push('../dashboard/')
    }else{
       alert("data is mot update something went wrong")
    }
    
  }
  return (
    <div className="container">
      <h1>Edit new food item</h1>
      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          placeholder="Enter food name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        {
          error && !name &&<span className="input-error">Please fill the Name</span>
        }
        </div>
      
    
      <div className="input-wrapper">
        <input  
          type="text"
          className="input-field"
          placeholder="Enter food price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        {
          error && !price &&<span className="input-error">Please fill the price</span>
        }
      </div>
       <div className="input-wrapper">
    
        <input
          type="text"
          className="input-field"
          placeholder="Enter food item path"
          value={path}
          onChange={(e) => setPath(e.target.value)}
        />
        {
          error && !path &&<span className="input-error">Please fill the Valid Path</span>
        }
         </div>
     
    
      <div className="input-wrapper">
        <input
          type="text"
          className="input-field"
          placeholder="Enter food description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />
        {
          error && !description &&<span className="input-error">Please fill the Description of this item</span>
        }
         </div>


       <div className="input-wrapper">
        <button type="submit" onClick={handleEditfooditem} className="button" >Edit Food Item</button>
       </div>
       <div className="input-wrapper">
        <button type="submit" onClick={()=>router.push('../dashboard/')} className="button" >Back Food Item</button>
       </div>
   
     
    </div>
  );
};

export default EditFooditem;
