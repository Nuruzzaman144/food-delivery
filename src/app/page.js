
"use client"
import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";
import { useRouter } from "next/navigation";



import { useEffect, useState } from "react";

export default function Home() {

  const[location,setLocation]=useState([]);
  const [selectedlocation,setSelectedLocation]=useState("");
  const [showlocation,setShowlocation]=useState(false);
  const [showrestaurant,setShowrestaurant]=useState([])
  const router=useRouter();


  useEffect(()=>{
    loadLocation();
    loadrestaurant()
  },[])
   
  const loadLocation= async ()=>{
    let response=await fetch('http://localhost:3000/api/customer/location');
    response=await response.json();
    if(response.success){
      setLocation(response.result)

    }

  }

  const loadrestaurant=async (params)=>{

    let url="http://localhost:3000/api/customer";
    if(params?.location){
      url=url+"?location="+params.location;

    }else if(params?.restaurant){

       url=url+"?restaurant="+params.restaurant;

    }
    

    let response=await fetch(url);
    response=await response.json();
    if(response.success){
      setShowrestaurant(response.result);

    }

  }



  console.log(location)

  const handleListItem=(item)=>{
    setSelectedLocation(item)
    setShowlocation(false);
    loadrestaurant({location:item})
  }

  console.log(showrestaurant);
  
  return (
    <main>
      <CustomerHeader/>
     
      <div className="main-page-banner">
        <h1>Food Delivery App</h1>
        <div className="input-wrapper">
          <input type="text" value={selectedlocation}  onChange={(e)=>setSelectedLocation(e.target.value)} onClick={()=>setShowlocation(true)}   className="select-input" placeholder="select place"/>
          <ul className="location-list">
            {
              showlocation && location.map((item,i)=>(
                <li key={i} onClick={()=>handleListItem(item)}>{item}</li>
              ))
            }
          </ul>
           <input type="text" onChange={(e)=>loadrestaurant({restaurant:e.target.value})} className="search-input" placeholder="Enter Food Name Or Restaurant Name"/>

        </div>
      </div>
      <div className="restaurant-list-container">
        {
          showrestaurant.map((item,i)=>(
           <div  key={i} onClick={()=>router.push("explore/"+item.name+"?id="+item._id)}  className="restaurant-wrapper">
             <div className="heading-wrapper">
              <h3>{item.name}</h3>
             <h5>Contact:{item.contact}</h5>
             </div>
             <div className="address-wrapper">
              <div>City:{item.city} </div>
              <div className="address">{item.address} -email:{item.email}</div>

             </div>
           </div>
          )

          )
        }
      </div>
      <RestaurantFooter/>
    </main>
  );
}
