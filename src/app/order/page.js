"use client";
import CustomerHeader from "@/_components/CustomerHeader";
import RestaurantFooter from "@/_components/RestaurantFooter";
import React, { useEffect, useState } from "react";
import { DELIVERY_CHARGE, TAX } from "../lib/constant";
import { useRouter } from "next/navigation";

const Page = () => {

    const [userStorage,setUserStorage]=useState({})
  const [cartStorage, setCartStorage] = useState();
  const router=useRouter()



  const [removeCartData,setRemoveCartData]=useState(false)
  

  const [total ,setTotal]=useState(0)

  // useEffect(() => {

  


  //   const store = JSON.parse(localStorage.getItem("cart"));
  //   setCartStorage(store);

  //   const sum = store.reduce((acc, item) => acc + item.price, 0);
  // setTotal(sum);
  
//     setTotal(cartStorage.length==1?cartStorage[0].price:cartStorage.reduce((a,b)=>{
// return a.price+b.price


    // }))
    
  // }, []);


  useEffect(() => {
  const store = JSON.parse(localStorage.getItem("cart")) || [];

  // Flatten in case of nested arrays
  const flatCart = store.flat(Infinity).filter(item => item && item.price != null);

  setCartStorage(flatCart);

  const sum = flatCart.reduce((acc, item) => acc + Number(item.price), 0);
  setTotal(sum);


    let userStore=JSON.parse(localStorage.getItem("user"));
  setUserStorage(userStore);
}, []);


  // useEffect(()=>{
  //   if(!total){
  //     router.push("/")

  //   }
  // },[total])

  useEffect(() => {
  if (!cartStorage || cartStorage.length === 0) {
    router.push("/");
  }
}, [cartStorage]);




  const placeorder=async ()=>{
    let user_id=JSON.parse(localStorage.getItem("user")).result._id;
    let cart=JSON.parse(localStorage.getItem("cart")) || [];

    let fooditem_id=cart.map((item)=>item._id).toString();
    let deliveryBoy_id="68e13fd70cd3f32d710a97e3";
    

    let resto_id=cart[0]?.resto_id;
    let collecton={
      user_id,
      resto_id,
      fooditem_id,
      deliveryBoy_id,
      status:"confirm",
      amount:total+DELIVERY_CHARGE+(total*TAX/100),
    }

    let response =await fetch("http://localhost:3000/api/order",{
      method:"POST",
      body:JSON.stringify(collecton)
    })

    response=await response.json();
    if(response.success){
      alert("order confirm");
      setRemoveCartData(true);
      router.push("/myprofile")

    }else{
      alert("order failed try again ")
    }
    console.log(collecton)
  }

  
  
  
  console.log(total);
  return (
    <div>
      <CustomerHeader removeCartData={removeCartData} />

      
      <div className="total-wrapper">
        <div className="block1">

            <h2>User Details</h2>
            <div className="row">
           
              <span>Name:</span>
              <span>{userStorage?.result?.name}</span>
              
        </div>
            <div className="row">
           
              <span>Address:</span>
              <span>{userStorage?.result?.address}</span>
              
        </div>
            <div className="row">
           
              <span>Mobile:</span>
              <span>{userStorage?.result?.mobile}</span>
              
        </div>
        <h2>Amount Details</h2>
        <div className="row">
            <span>Tax:</span>
            <span>{Number(total || 0) * TAX / 100}</span>

        </div>
        <div className="row">
            <span>Total Delivery Charge :</span>
            <span>{DELIVERY_CHARGE}</span>

        </div>
        <div className="row">
            <span>Total Amount: </span>
            <span>{total+DELIVERY_CHARGE+(total*TAX/100)}</span>

        </div>
        <h2>Payment Method</h2>
        <div className="row">
            <span>Cash on delivery -COD: </span>
            <span>{total+DELIVERY_CHARGE+(total*TAX/100)}</span>

        </div>
        
        </div>
        <div className="block2">
            <button onClick={placeorder}>Place your order now</button>
        </div>

      </div>

      <RestaurantFooter />
    </div>
  );
};

export default Page;
