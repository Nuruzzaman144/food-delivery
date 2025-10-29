import React, { useState } from "react";


const AddFooditem = () => {
  const [name, setName] = useState("");
  const [price,setPrice]=useState("");
  const [path,setPath]=useState("");
  const [description,setDescription]=useState("");
  const [error,setError]=useState(false);

  const handleAddfooditem=async (e)=>{
    e.preventDefault();


    if(!name || !price || !path || !description){
      setError(true);
      return;
    }

    let resto_id;
    const restaurantData=JSON.parse(localStorage.getItem("restaurantUser"));
    if(restaurantData){
        resto_id=restaurantData._id;
    }


    let response=await fetch("http://localhost:3000/api/restaurant/foods",{
        method:"POST",
        body:JSON.stringify({name,price,img_path:path,description,resto_id})

    })
    response=await response.json();
    if(response.success){
      alert("Food item added")
    }else{
      alert("food item cannot do add")
    }


    console.log(name,price,path,description)

  }
  return (
    <form onSubmit={handleAddfooditem} className="container">
      <h1>Add new food item</h1>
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
        <button type="submit" className="button" >Add Button</button>
       </div>
   
     
    </form>
  );
};

export default AddFooditem;
