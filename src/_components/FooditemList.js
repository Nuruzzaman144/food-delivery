
import { useRouter} from 'next/navigation';
import React, { useEffect, useState } from "react";

const FooditemList = () => {
  const [fooditem, setFooditem] = useState([]);
  const router=useRouter();

  useEffect(() => {
    loadFoodItem();
  }, []);

  const loadFoodItem = async () => {



   
    const restaurantData=JSON.parse(localStorage.getItem("restaurantUser"));
   const resto_id=restaurantData._id;
   console.log(restaurantData)

    let response = await fetch(
      "http://localhost:3000/api/restaurant/foods/"+resto_id
    );
    response = await response.json();
    if (response.success) {
      setFooditem(response.result);
    } else {
      alert("food item is not loading");
    }
  };

  const deleteItem=async (id)=>{
    let response=await fetch("http://localhost:3000/api/restaurant/foods/"+id,{
        method:"delete"
    });
    response=await response.json();
    if(response.success){
        loadFoodItem();
        
    }else{
        alert("food item not deleted,try again")
    }
  }

  return (
    <div>
      <h1>Food Item</h1>

      <table>
        <thead>
          <tr>
            <td>S.N</td>
            <td>name</td>
            <td>Price</td>
            <td>Description</td>
            <td>Image</td>
            <td>Operation</td>
          </tr>
        </thead>
        <tbody>
          {
            fooditem && fooditem.map((item,key)=>(
            <tr key={key}>
            <td>{key+1}</td>
            <td>{item.name}</td>
            <td>{item.price}</td>
            <td>{item.description}</td>
            <td><img src={item.img_path}/></td>
            <td>
              <button onClick={()=>deleteItem(item._id)}>Delete</button>
              <button onClick={()=>router.push("dashboard/"+item._id)}>Edit</button>
            </td>
          </tr>
            ))
          }
        </tbody>
      </table>
    </div>
  );
};

export default FooditemList;
