"use client"
import { useRouter } from "next/navigation";
import React, { useState } from "react";

const RestaurantLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error,setError]=useState(false);
  const router=useRouter();
  const handleLogin = async (e) => {
    e.preventDefault();

    if(!email || !password){
      setError(true);
    }else{
      setError(false);
    }

    let response=await fetch("http://localhost:3000/api/restaurant",{
      method:"POST",
      body:JSON.stringify({email,password, login:true})
    })
     response=await response.json();
  if(response.success){
    //to set local storage 

    const {result} =response;
    delete result.password;
    localStorage.setItem("restaurantUser",JSON.stringify(result));
    router.push("/restaurant/dashboard")
    
  }else{

     alert("Login failed")
  }
  };
  
  return (
    <>
      <h3>Login components</h3>
      <form onSubmit={handleLogin}>
        <div className="input-wrapper">
          <input
            type="text"
            placeholder="Enter your email here"
            className="input-field"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {
            error && !email &&<span className="input-error">please Enter the valid email</span>
          }
        </div>
        <div className="input-wrapper">
          <input
            type="password"
            placeholder="Enter your password here"
            className="input-field"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
           {
            error && !password &&<span className="input-error">please Enter the valid passwprd</span>
          }
        </div>
        <div className="input-wrapper">
          <button type="submit" className="button">Login</button>
        </div>
      </form>
    </>
  );
};

export default RestaurantLogin;
